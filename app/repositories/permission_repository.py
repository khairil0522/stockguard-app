from uuid import UUID

from sqlalchemy import func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.permissions import Permission


class PermissionRepository:

    async def count_all(self, db: AsyncSession, search: str | None = None, module: str | None = None):
        query = (
            select(func.count(Permission.id))
        )

        if search:
            keyword = f"%{search}%"

            query = query.where(
                or_(
                    Permission.name.ilike(keyword),
                    Permission.description.ilike(keyword)
                )
            )

        if module:
            query = query.where(
                Permission.code.ilike(f"{module}.%")
            )

        result = await db.execute(query)

        return result.scalar_one()


    async def get_all(self, db: AsyncSession, page: int, limit: int, search: str, module: str) -> list[Permission]:

        query = select(Permission)

        if search:
            search_pattern = f"%{search}%"

            query = query.where(
                or_(
                    Permission.name.ilike(search_pattern),
                    Permission.description.ilike(search_pattern),
                )
            )

        if module:
            query = query.where(
                Permission.code.ilike(f"{module}.%")
            )

        query = (
            query
            .order_by(Permission.name.asc())
            .offset((page - 1) * limit)
            .limit(limit)
        )

        result = await db.execute(query)

        return result.scalars().all()


    async def get_by_id(self, db: AsyncSession, permission_id: UUID) -> Permission | None:

        return await db.scalar(
            select(Permission).where(
                Permission.id == permission_id
            )
        )


    async def get_by_code(self, db: AsyncSession, code: str) -> Permission | None:

        return await db.scalar(
            select(Permission).where(
                Permission.code == code
            )
        )


    async def get_by_ids(self, db: AsyncSession, permission_ids: list[UUID]) -> list[Permission]:

        result = await db.execute(
            select(Permission).where(
                Permission.id.in_(permission_ids)
            )
        )

        return result.scalars().all()

    async def delete(self, db: AsyncSession, permission: Permission):
        await db.delete(permission)
        
        await db.flush()


    async def get_modules(self, db: AsyncSession) -> list[str]:
        module_expr = func.split_part(Permission.code, ".", 1)

        query = (
            select(module_expr)
            .distinct()
            .order_by(module_expr.asc())
        )

        result = await db.execute(query)

        return result.scalars().all()

permission_repository = PermissionRepository()