from sqlalchemy.ext.asyncio import AsyncSession

from app.repositories.dashboard_customer_repository import dashboard_customer_repository


class DashboardCustomerService:

    async def get_dashboard(self, db: AsyncSession, user_id) -> dict:

        return await dashboard_customer_repository.get_dashboard(
            db=db,
            user_id=user_id,
        )


customer_dashboard = DashboardCustomerService()