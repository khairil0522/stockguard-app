from uuid import UUID

from sqlalchemy import String, cast, func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.audit_logs import AuditLog
from app.models.users import User


class AuditLogRepository:
    async def get_paginated(
        self,
        db: AsyncSession,
        page: int,
        limit: int,
        search: str | None = None,
        event_type: str | None = None,
    ):
        query = (
            select(AuditLog, User.full_name)
            .outerjoin(User, AuditLog.user_id == User.id)
        )

        if search:
            search_pattern = f"%{search}%"

            query = query.where(
                or_(
                    cast(AuditLog.actor_type, String).ilike(search_pattern),
                    cast(AuditLog.severity, String).ilike(search_pattern),
                    AuditLog.action.ilike(search_pattern),
                    AuditLog.entity_type.ilike(search_pattern),
                    AuditLog.description.ilike(search_pattern),
                    cast(AuditLog.event_metadata, String).ilike(search_pattern),
                    User.full_name.ilike(search_pattern),
                )
            )

        if event_type:
            query = query.where(AuditLog.event_type == event_type)

        count_query = select(func.count()).select_from(query.subquery())
        total = await db.scalar(count_query)

        query = (
            query
            .order_by(AuditLog.created_at.desc())
            .offset((page - 1) * limit)
            .limit(limit)
        )

        result = await db.execute(query)
        logs = result.all()

        return logs, total


    async def get_by_id(self, db: AsyncSession, audit_log_id: UUID):
        result = await db.execute(
            select(AuditLog).where(
                AuditLog.id == audit_log_id
            )
        )

        return result.scalar_one_or_none()


audit_log_repository = AuditLogRepository()