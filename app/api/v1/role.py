from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.dependencies.auth import require_permission
from app.errors.auth import (
    RoleAlreadyError,
    RoleInUseError,
    RoleNotFoundError,
    RoleProtectedError,
    RoleUsedAsDefaultError,
)
from app.schemas.role import (
    RoleCreate,
    RoleListResponse,
    RoleLOVResponse,
    RoleRead,
    RoleUpdate,
)
from app.services.role_service import role_service

router = APIRouter(prefix="/roles", tags=["Roles"])


@router.post(
    "/",
    response_model=RoleRead,
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_permission("role.create"))],
)
async def create_role(payload: RoleCreate, db: Annotated[AsyncSession, Depends(get_db)]):
    try:
        return await role_service.create(db, payload)
    except RoleAlreadyError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail = exc.detail
        )


@router.get(
    "",
    response_model=RoleListResponse,
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_permission("role.read"))],
)
async def get_roles(
    db: Annotated[AsyncSession, Depends(get_db)],
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    search: str | None = None,
    type: str | None = None,
):
    return await role_service.get_all(
        db,
        page=page,
        limit=limit,
        search=search,
        type=type,
    )

@router.get(
        "/lov", 
        response_model=list[RoleLOVResponse],
        status_code=status.HTTP_200_OK
)
async def get_role_lov(db: Annotated[AsyncSession, Depends(get_db)]):
    return await role_service.get_lov(db)

@router.get(
    "/{role_id}",
    response_model=RoleRead,
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_permission("role.read"))],
)
async def get_role_detail(
    role_id: UUID,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    try:
        return await role_service.get_by_id(db, role_id)
    except RoleNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )


@router.patch(
    "/{role_id}",
    response_model=RoleRead,
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_permission("role.update"))],
)
async def update_role(
    role_id: UUID,
    payload: RoleUpdate,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    try:
        return await role_service.update(db, payload, role_id)

    except RoleNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleAlreadyError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleProtectedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail
        )


@router.patch(
    "/{role_id}/status",
    response_model=RoleRead,
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_permission("role.update"))],
)
async def update_status_role(
    role_id: UUID,
    is_active: bool,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    try :
       return await role_service.restatus(db, role_id, is_active)

    except RoleNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleProtectedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleUsedAsDefaultError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

@router.delete(
    "/{role_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    dependencies=[Depends(require_permission("role.manage"))],
)
async def delete_role(
    role_id: UUID,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    try:
        await role_service.delete(db, role_id)

    except RoleNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleProtectedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleInUseError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleUsedAsDefaultError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )