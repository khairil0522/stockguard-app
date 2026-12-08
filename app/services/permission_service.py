from math import ceil
from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.errors.auth import PermissionAlreadyError, PermissionNotFoundError
from app.models.permissions import Permission
from app.repositories.permission_repository import permission_repository
from app.schemas.permission import (
    PermissionCreate,
    PermissionListResponse,
    PermissionRead,
    PermissionUpdate,
)


class PermissionService:

    async def get_all(
            self,
            db: AsyncSession,
            page: int = 1,
            limit: int = 10,
            search : str | None = None,
            module : str | None = None
    ) -> PermissionListResponse:

        permissions = await permission_repository.get_all(db, page, limit, search, module)
        total = await permission_repository.count_all(db, search=search, module=module)
        total_pages = ceil(total / limit) if total > 0 else 0

        items = []
        for permission in permissions:
            items.append(
                PermissionRead(
                    id = permission.id,
                    code = permission.code,
                    name = permission.name,
                    description = permission.description,
                    created_at = permission.created_at
                )
            )
        
        return PermissionListResponse(
            items=items,
            page=page,
            limit=limit,
            total=total,
            total_pages=total_pages,
        )


    async def get_modules(self, db: AsyncSession) -> list[str]:
        return await permission_repository.get_modules(db)      


    async def get_by_id(self, db: AsyncSession, permission_id: UUID) -> PermissionRead:

        permission = await permission_repository.get_by_id(db, permission_id)

        if not permission:
            raise PermissionNotFoundError()

        return permission


    async def create(self, db: AsyncSession, payload: PermissionCreate) -> PermissionRead:

        existing_permission = await permission_repository.get_by_code(db, payload.code)

        if existing_permission:
            raise PermissionAlreadyError()

        permission = Permission(
            code=payload.code,
            name=payload.name,
            description=payload.description,
        )

        db.add(permission)
        await db.commit()
        await db.refresh(permission)

        return PermissionRead.model_validate(permission)


    async def update(self, db: AsyncSession, permission_id: UUID, payload: PermissionUpdate) -> PermissionRead:

        permission = await permission_repository.get_by_id(db, permission_id)

        if not permission:
            raise PermissionNotFoundError()

        permission.name = payload.name
        permission.description = payload.description

        await db.commit()
        await db.refresh(permission)

        return PermissionRead.model_validate(permission)


    async def delete(self, db: AsyncSession, permission_id: UUID) -> None:
        permission = await permission_repository.get_by_id(db, permission_id)

        if not permission:
            raise PermissionNotFoundError()

        await permission_repository.delete(db, permission)
        await db.commit()


permission_service = PermissionService()