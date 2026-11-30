from sqlalchemy.ext.asyncio import AsyncSession

from app.models.workspace_setting import WorkspaceSetting
from app.repositories.workspace_setting_repository import workspace_setting_repository


class WorkspaceSettingService:

    async def get(self, db: AsyncSession) -> WorkspaceSetting:

        setting = await workspace_setting_repository.get(db)

        if setting:
            return setting

        setting = WorkspaceSetting(
            id=1,
            workspace_name="StockGuard",
            contact_email="",
            timezone="Asia/Jakarta",
            language="en",
            date_format="YYYY-MM-DD",
            currency="IDR",
            sku_prefix="SKU",
            low_stock_threshold=10,
            prevent_negative_stock=True,
            track_stock_movement=True,
            reservation_expiry_minutes=15,
            release_stock_on_cancel=True,
            low_stock_alerts=True,
            booking_updates=True,
            stock_adjustment_summary=True,
            security_alerts=True,
            alert_delivery="IN_APP",
            session_timeout_minutes=30,
            require_two_step_verification=False,
            record_permission_changes=True,
            activity_log_retention_days=90,
            default_landing_page="dashboard",
            show_demo_data=False,
        )

        db.add(setting)
        await db.flush()

        return setting

    async def update(self, db: AsyncSession, data: dict) -> WorkspaceSetting:

        setting = await self.get(db)

        return await workspace_setting_repository.update(db, setting, data)


workspace_setting_service = WorkspaceSettingService()