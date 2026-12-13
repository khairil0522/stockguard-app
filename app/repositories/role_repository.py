from uuid import UUID

from sqlalchemy import func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.role_permissions import RolePermission
from app.models.roles import Role
from app.models.user_roles import UserRole


class RoleRepository:

    async def get_lov(self, db: AsyncSession) -> list[Role]:

        result = await db.execute(
            select(Role)
            .where(Role.is_active.is_(True))
            .order_by(Role.name)
        )

        return result.scalars().all()

    async def count_all(self, db: AsyncSession, search: str | None = None, type: str | None = None):
        query = (
            select(func.count(Role.id))
        )

        if search:
            keyword = f"%{search}%"

            query = query.where(
                or_(
                    Role.name.ilike(keyword),
                    Role.description.ilike(keyword)
                )
            )

        if type == "System":
            query = query.where(
                Role.is_system == True
            )

        if type == "Custom":
            query = query.where(
                Role.is_system == False
            )

        result = await db.execute(query)

        return result.scalar_one()


    async def get_all(self, db: AsyncSession, page: int, limit: int, search: str, type: str) -> list[Role]:

        query = select(Role)

        if search:
            search_pattern = f"%{search}%"

            query = query.where(
                or_(
                    Role.name.ilike(search_pattern),
                    Role.description.ilike(search_pattern),
                )
            )

        if type == "System":
            query = query.where(
                Role.is_system == True
            )

        if type == "Custom":
            query = query.where(
                Role.is_system == False
            )

        query = (
            query
            .order_by(Role.name.asc())
            .offset((page - 1) * limit)
            .limit(limit)
        )

        result = await db.execute(query)

        return result.scalars().all()


    async def get_by_id(self, db: AsyncSession, role_id: UUID) -> Role | None:

        return await db.scalar(
            select(Role).where(
                Role.id == role_id
            )
        )

    async def get_by_name(self, db: AsyncSession, name: str) -> Role | None:

        return await db.scalar(
            select(Role).where(
                Role.name == name
            )
        )


    async def get_by_name_excluding_id(self, db: AsyncSession, name: str, role_id: UUID) -> Role | None:

        return await db.scalar(
            select(Role).where(
                Role.name == name,
                Role.id != role_id,
            )
        )


    async def delete(self, db: AsyncSession, role: Role):
        await db.delete(role)
        await db.flush()


    async def has_users(self, db: AsyncSession, role_id: UUID) -> bool:
        from app.models.user_roles import UserRole

        result = await db.scalar(
            select(UserRole)
            .where(UserRole.role_id == role_id)
            .limit(1)
        )

        return result is not None


    async def get_role_counting_permissions(
        self,
        db: AsyncSession,
        page: int,
        limit: int,
        search: str | None = None,
        type: str | None = None,
    ):
        query = (
            select(
                Role.id,
                Role.name,
                Role.description,
                func.count(RolePermission.permission_id).label("permissions"),
            )
            .outerjoin(
                RolePermission,
                RolePermission.role_id == Role.id,
            )
            .group_by(
                Role.id,
                Role.name,
                Role.description,
            )
        )

        if search:
            keyword = f"%{search}%"

            query = query.where(
                or_(
                    Role.name.ilike(keyword),
                    Role.description.ilike(keyword),
                )
            )

        if type == "System":
            query = query.where(Role.is_system.is_(True))

        if type == "Custom":
            query = query.where(Role.is_system.is_(False))

        query = (
            query
            .order_by(Role.name.asc())
            .offset((page - 1) * limit)
            .limit(limit)
        )

        result = await db.execute(query)

        return result.all()


    async def has_role( self, db: AsyncSession, user_id: UUID, role_name: str) -> bool:
        statement = (
            select(UserRole.role_id)
            .join(Role, Role.id == UserRole.role_id)
            .where(
                UserRole.user_id == user_id,
                Role.name == role_name,
            )
        )

        result = await db.scalar(statement)

        return result is not None


role_repository = RoleRepository()