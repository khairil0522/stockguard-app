from math import ceil
from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.errors.auth import (
    RoleAlreadyError,
    RoleInUseError,
    RoleNotFoundError,
    RoleProtectedError,
    RoleUsedAsDefaultError,
)
from app.models.roles import Role
from app.repositories.role_repository import role_repository
from app.repositories.workspace_setting_repository import workspace_setting_repository
from app.schemas.role import (
    RoleCreate,
    RoleListResponse,
    RoleLOVResponse,
    RoleRead,
    RoleUpdate,
)


class RoleService:
    async def get_lov(self, db: AsyncSession):
        result = []

        roles = await role_repository.get_lov(db)

        for role in roles:

            result.append(
                RoleLOVResponse(
                    id=role.id,
                    name=role.name,
                )
            )

        return result

    async def get_all(
            self,
            db: AsyncSession,
            page: int = 1,
            limit: int = 10,
            search : str | None = None,
            type : str | None = None
    ) -> RoleListResponse:
        
        get_roles = await role_repository.get_all(db, page, limit, search, type)
        total = await role_repository.count_all(db, search=search, type=type) 
        total_pages = ceil(total / limit) if total > 0 else 0

        items = []
        for role in get_roles:
            items.append(
                RoleRead(
                    id=role.id,
                    name=role.name,
                    description=role.description,
                    is_active=role.is_active,
                    is_system=role.is_system
                )
            )

        return RoleListResponse(
            items=items,
            page=page,
            limit=limit,
            total=total,
            total_pages=total_pages, 
        )


    async def get_by_id(self, db: AsyncSession, role_id: UUID) -> RoleRead:
        get_role = await role_repository.get_by_id(db, role_id)

        if not get_role:
            raise RoleNotFoundError()

        return get_role


    async def create(self, db: AsyncSession, payload: RoleCreate) -> RoleRead:

        existing_role = await role_repository.get_by_name(db, payload.name)

        if existing_role:
            raise RoleAlreadyError()

        role = Role(
            name=payload.name,
            description=payload.description,
            is_active=True,
            is_system=False,
        )

        db.add(role)

        await db.commit()
        await db.refresh(role)

        return RoleRead.model_validate(role)


    async def update(self, db: AsyncSession, payload: RoleUpdate, role_id: UUID) -> RoleRead:

        role = await role_repository.get_by_id(db, role_id)

        if not role:
            raise RoleNotFoundError()

        # System role tidak boleh diubah.
        if role.is_system:
            raise RoleProtectedError()

        existing_role = await role_repository.get_by_name_excluding_id(
            db, payload.name, role_id
        )

        if existing_role:
            raise RoleAlreadyError()

        role.name = payload.name
        role.description = payload.description

        await db.commit()
        await db.refresh(role)

        return RoleRead.model_validate(role)


    async def restatus(self, db: AsyncSession, role_id: UUID, is_active: bool) -> RoleRead:

        role = await role_repository.get_by_id(db, role_id)

        if role is None:
            raise RoleNotFoundError()

        if role.is_system:
            raise RoleProtectedError()

        if not is_active:
            setting = await workspace_setting_repository.get(db)

            if setting and setting.default_role_id == role_id:
                raise RoleUsedAsDefaultError()

        role.is_active = is_active

        await db.commit()
        await db.refresh(role)

        return role


    async def delete(self, db: AsyncSession, role_id: UUID) -> None:
        role = await role_repository.get_by_id(db, role_id)

        if not role:
            raise RoleNotFoundError()

        if role.is_system:
            raise RoleProtectedError()

        setting = await workspace_setting_repository.get(db)

        if setting and setting.default_role_id == role_id:
            raise RoleUsedAsDefaultError()

        if await role_repository.has_users(db, role_id):
            raise RoleInUseError()

        await role_repository.delete(db, role)

        await db.commit()

role_service = RoleService()