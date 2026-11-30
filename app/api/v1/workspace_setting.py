from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.dependencies.auth import require_permission
from app.schemas.workspace_setting import (
    WorkspaceSettingResponse,
    WorkspaceSettingUpdate,
)
from app.services.workspace_setting_service import workspace_setting_service

router = APIRouter(
    prefix="/settings",
    tags=["Workspace Settings"],
)

DB_SESSION_DEPENDENCY = Depends(get_db)


@router.get(
    "",
    response_model=WorkspaceSettingResponse,
    dependencies=[Depends(require_permission("dashboard.manage"))],
)
async def get_settings(
    db: AsyncSession = DB_SESSION_DEPENDENCY,
):
    return await workspace_setting_service.get(db)


@router.patch(
    "",
    response_model=WorkspaceSettingResponse,
    dependencies=[Depends(require_permission("dashboard.manage"))],
)
async def update_settings(
    payload: WorkspaceSettingUpdate,
    db: AsyncSession = DB_SESSION_DEPENDENCY,
):
    data = payload.model_dump(exclude_unset=True)

    return await workspace_setting_service.update(
        db=db,
        data=data,
    )