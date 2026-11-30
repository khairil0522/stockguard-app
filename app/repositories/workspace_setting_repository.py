from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.workspace_setting import WorkspaceSetting


class WorkspaceSettingRepository:

    async def get(self, db: AsyncSession) -> WorkspaceSetting | None:
        result = await db.execute(
            select(WorkspaceSetting).where(
                WorkspaceSetting.id == 1
            )
        )
        return result.scalar_one_or_none()

    async def update(self, db: AsyncSession, setting: WorkspaceSetting, data: dict) -> WorkspaceSetting:
        for field, value in data.items():
            setattr(setting, field, value)

        await db.flush()

        return setting


workspace_setting_repository = WorkspaceSettingRepository()