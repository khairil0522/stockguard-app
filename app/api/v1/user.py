from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.dependencies.auth import get_current_user, require_permission
from app.errors.auth import (
    EmailAlreadyUsedError,
    PermissionDeniedError,
    RoleAlreadyAssignedError,
    RoleNotFoundError,
    RoleProtectedError,
    UsernameAlreadyUsedError,
    UserNotFoundError,
)
from app.models.users import User
from app.schemas.user import (
    UserCreate,
    UserDetailRead,
    UserListResponse,
    UserLOVResponse,
    UserRoleUpdate,
    UserUpdate,
)
from app.services.user_service import user_service

router = APIRouter(
    prefix="/users",
    tags=["User Management"],
)

CURRENT_USER_DEPENDENCY = Depends(get_current_user)

@router.get(
    "/",
    response_model=UserListResponse,
    dependencies=[Depends(require_permission("user.read"))],
)
async def get_users(
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: User = CURRENT_USER_DEPENDENCY,
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    search: str | None = None,
    activeStatus: str | None = None,
):
    return await user_service.get_all(
        db,
        user_id=current_user.id,
        page=page,
        limit=limit,
        search=search,
        activeStatus=activeStatus,
    )

@router.get(
    "/lov",
    response_model=list[UserLOVResponse],
)
async def get_users_lov(
    db: Annotated[AsyncSession, Depends(get_db)],
):
    return await user_service.get_lov(db)

@router.get(
    "/lov/customer",
    response_model=list[UserLOVResponse],
)
async def get_users_lov_customer(
    db: Annotated[AsyncSession, Depends(get_db)],
):
    return await user_service.get_lov_customer(db)

@router.get(
    "/{user_id}",
    response_model=UserDetailRead,
    dependencies=[Depends(require_permission("user.read"))],
)
async def get_user_detail(
    user_id: UUID,
    db: Annotated[AsyncSession, Depends(get_db)],
):

    try:
        return await user_service.get_detail(db, user_id)

    except UserNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )


@router.post(
    "/",
    response_model=UserDetailRead,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(require_permission("user.create"))],
)
async def create_user(
    payload: UserCreate,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    try:
        return await user_service.create( db, payload, current_user)

    except EmailAlreadyUsedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except UsernameAlreadyUsedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except PermissionDeniedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )


@router.patch(
    "/{user_id}",
    response_model=UserDetailRead,
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_permission("user.update"))],
)
async def update_user(
    user_id: UUID,
    payload: UserUpdate,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    try:
        return await user_service.update(db, payload, current_user, user_id)

    except UserNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except EmailAlreadyUsedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except UsernameAlreadyUsedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )


@router.patch(
    "/{user_id}/role",
    response_model=UserDetailRead,
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_permission("user.role.assign"))],
)
async def update_user_role(
    user_id: UUID,
    payload: UserRoleUpdate,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    try:
        return await user_service.update_userrole(db, payload, current_user, user_id)

    except UserNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleAlreadyAssignedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except PermissionDeniedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )
    

@router.delete(
    "/{user_id}/role/{role_id}",
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_permission("user.role.remove"))],
)
async def remove_user_role(
    user_id: UUID,
    role_id: UUID,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    try:
        return await user_service.remove_userrole(
            db,
            current_user,
            user_id,
            role_id
        )

    except UserNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except PermissionDeniedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )


@router.delete(
    "/{user_id}/remove",
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_permission("user.status"))],
)
async def remove_user(
    user_id: UUID,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    try:
        return await user_service.remove(db, user_id, current_user)

    except UserNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleProtectedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )


@router.put(
    "/{user_id}/restore",
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_permission("user.status"))],
)
async def restore_user(
    user_id: UUID,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    try:
        return await user_service.restore(db, user_id, current_user)

    except UserNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleProtectedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )


@router.put(
    "/{user_id}/block",
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_permission("user.status"))],
)
async def block_user(
    user_id: UUID,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    try:
        return await user_service.block(db, user_id, current_user)

    except UserNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleProtectedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )


@router.put(
    "/{user_id}/unblock",
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_permission("user.status"))],
)
async def unblock_user(
    user_id: UUID,
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user: Annotated[User, Depends(get_current_user)],
):
    try:
        return await user_service.unblock(db, user_id, current_user)

    except UserNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleProtectedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )


@router.delete(
    "/{user_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    dependencies=[Depends(require_permission("user.delete"))],
)
async def delete_role(
    user_id: UUID,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    try:
        await user_service.delete(db, user_id)

    except UserNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )