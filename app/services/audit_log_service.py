from math import ceil
from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.errors.auth import LogNotFoundError, PermissionDeniedError
from app.models.audit_logs import AuditLog
from app.models.users import User
from app.repositories.audit_log_repository import audit_log_repository
from app.repositories.user_repository import user_repository
from app.schemas.audit import AuditLogDetailResponse, AuditLogRead, AuditLogResponse


class AuditLogService:
    @staticmethod
    async def log(
        db: AsyncSession,
        *,
        actor_type: str,
        user_id: UUID | None = None,
        event_type: str,
        action: str,
        entity_type: str | None = None,
        entity_id: UUID | None = None,
        description: str,
        event_metadata: dict | None = None,
        severity: str = "INFO",
    ) -> AuditLog:

        audit_log = AuditLog(
            actor_type=actor_type,
            user_id=user_id,
            event_type=event_type,
            action=action,
            entity_type=entity_type,
            entity_id=entity_id,
            description=description,
            event_metadata=event_metadata,
            severity=severity,
        )

        db.add(audit_log)
        await db.flush()

        return audit_log

    @staticmethod
    async def show(db: AsyncSession, page:int, limit:int, search: str | None = None, event_type: str | None = None):
        logs, total = await audit_log_repository.get_paginated(
            db=db,
            page=page,
            limit=limit,
            search=search,
            event_type=event_type,
        )

        total_pages = ceil(total / limit) if total > 0 else 0

        return AuditLogResponse(
            logs=[
                AuditLogRead(
                    id=log.id,
                    actor=full_name or log.actor_type,
                    actor_type=log.actor_type,
                    user_id=log.user_id,
                    event_type=log.event_type,
                    action=log.action,
                    entity_type=log.entity_type,
                    entity_id=log.entity_id,
                    description=log.description,
                    created_at=log.created_at,
                )
                for log, full_name in logs
            ],
            page=page,
            limit=limit,
            total=total,
            total_pages=total_pages,
            message="Audit logs retrieved successfully",
        )

    @staticmethod
    async def detail(db: AsyncSession, log_id: UUID, current_user: User):
        current_roles = set(await user_repository.get_role_names(db, current_user.id))

        if "SUPERADMIN" not in current_roles:
            raise PermissionDeniedError()

        audit_log = await audit_log_repository.get_by_id(db, log_id)

        if audit_log is None:
            raise LogNotFoundError()

        return AuditLogDetailResponse(
            id=audit_log.id,
            actor_type=audit_log.actor_type,
            user_id=audit_log.user_id,
            event_type=audit_log.event_type,
            action=audit_log.action,
            entity_type=audit_log.entity_type,
            entity_id=audit_log.entity_id,
            description=audit_log.description,
            severity=audit_log.severity,
            event_metadata=audit_log.event_metadata,
            created_at=audit_log.created_at,
        )
