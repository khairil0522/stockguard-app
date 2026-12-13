from sqlalchemy.ext.asyncio import AsyncSession

from app.errors.auth import RoleInactiveError, RoleNotFoundError
from app.models.workspace_setting import WorkspaceSetting
from app.repositories.role_repository import role_repository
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
        try:
            setting = await self.get(db)

            role_id = data.get("default_role_id")

            if role_id is not None:
                role = await role_repository.get_by_id(db, role_id)

                if role is None:
                    raise RoleNotFoundError()

                if not role.is_active:
                    raise RoleInactiveError()

            setting = await workspace_setting_repository.update(
                db,
                setting,
                data,
            )

            await db.commit()
            await db.refresh(
                setting,
                attribute_names=[
                    "id",
                    "workspace_name",
                    "contact_email",
                    "timezone",
                    "language",
                    "date_format",
                    "currency",
                    "default_warehouse_id",
                    "sku_prefix",
                    "low_stock_threshold",
                    "prevent_negative_stock",
                    "track_stock_movement",
                    "reservation_expiry_minutes",
                    "release_stock_on_cancel",
                    "low_stock_alerts",
                    "booking_updates",
                    "stock_adjustment_summary",
                    "security_alerts",
                    "alert_delivery",
                    "default_role_id",
                    "session_timeout_minutes",
                    "require_two_step_verification",
                    "record_permission_changes",
                    "activity_log_retention_days",
                    "default_landing_page",
                    "show_demo_data",
                    "created_at",
                    "updated_at",
                ],
            )

            return setting

        except Exception:
            await db.rollback()
            raise


workspace_setting_service = WorkspaceSettingService()