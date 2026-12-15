from datetime import UTC, datetime, timedelta

from sqlalchemy.ext.asyncio import AsyncSession

from app.helpers.app_health import health
from app.helpers.calculations import calculator
from app.repositories.dashboard_repository import dashboard_repository


class DashboardService:


    async def get_dashboard_stats(self, db: AsyncSession) -> dict:

        total_products = (await dashboard_repository.count_active_products(db))
        total_stock = (await dashboard_repository.get_total_stock(db))
        reserved_stock = (await dashboard_repository.get_reserved_stock(db))
        low_stock_items = (await dashboard_repository.count_low_stock_items(db))

        return {
            "total_products": total_products,
            "total_stock": total_stock,
            "reserved_stock": reserved_stock,
            "low_stock_items": low_stock_items,
        }


    async def get_stock_movement_chart(self, db: AsyncSession, days: int = 30) -> dict:
        
        data = await dashboard_repository.get_stock_movement_chart(db, days)

        return {
            "period": f"{days}d",
            "data": data,
        }


    async def get_low_stock_items(self, db: AsyncSession) -> dict:
        result = await dashboard_repository.get_low_stock_items(
            db=db,
            page=1,
            limit=5,
        )

        return result


    async def get_recent_activities(self, db: AsyncSession) -> dict:
        activities = await dashboard_repository.get_recent_activities(db)

        return {
            "activities": activities,
        }


# Application Health
    async def get_application_health(self, db: AsyncSession) -> dict:
        services = {}

        # API
        services["api"] = {
            "status": "Operational",
            "metric": "OK",
        }

        # Database
        services["database"] = await health._check_database(db)

        # Redis
        services["redis"] = await health._check_redis()

        # Storage
        services["storage"] = await health._check_storage()

        # Scheduler
        services["scheduler"] = await health._check_scheduler()

        overall_status = health._get_overall_status(services)

        return {
            "overall_status": overall_status,
            "services": services,
        }


# Sales
    async def get_product_performance(self, db: AsyncSession, period: str = "daily") -> dict:

        period_config = {
            "daily": {
                "interval": "day",
                "periods": 12,
            },
            "weekly": {
                "interval": "week",
                "periods": 7,
            },
            "monthly": {
                "interval": "month",
                "periods": 12,
            },
            "yearly": {
                "interval": "year",
                "periods": 3,
            },
        }

        config = period_config[period]

        end_date = datetime.now(UTC)

        if period == "daily":
            start_date = end_date - timedelta(days=11)

        elif period == "weekly":
            start_date = end_date - timedelta(weeks=6)

        elif period == "monthly":
            start_date = calculator.subtract_months(end_date, 11)

        elif period == "yearly":
            start_date = datetime(
                end_date.year - 2,
                1,
                1,
                tzinfo=UTC,
            )

        rows = await dashboard_repository.get_product_sales(
            db=db,
            start_date=start_date,
            end_date=end_date,
            interval=config["interval"],
        )

        # Aggregate total units per period
        period_totals = {}

        # Aggregate total units per product
        product_totals = {}

        for row in rows:
            period_key = row["period"]

            period_totals[period_key] = (
                period_totals.get(period_key, 0)
                + row["total_units"]
            )

            product_id = row["product_id"]

            if product_id not in product_totals:
                product_totals[product_id] = {
                    "product_id": product_id,
                    "product_name": row["product_name"],
                    "total_units": 0,
                }

            product_totals[product_id]["total_units"] += row["total_units"]

        # Chart
        chart = [
            {
                "period": period_key,
                "total_units": total_units,
            }
            for period_key, total_units in sorted(
                period_totals.items()
            )
        ]

        # Current period
        current_total = chart[-1]["total_units"] if chart else 0

        # Previous period
        previous_total = chart[-2]["total_units"] if len(chart) >= 2 else 0

        # Growth
        growth = 0

        if previous_total > 0:
            growth = round(
                ((current_total - previous_total) / previous_total) * 100,
                1,
            )

        # Top product
        top_product = None

        if product_totals:
            top_product = max(
                product_totals.values(),
                key=lambda item: item["total_units"],
            )

        # Trend
        trend = calculator.calculate_trend(chart)

        return {
            "period": period,
            "total_units": current_total,
            "growth": growth,
            "trend": trend,
            "top_product": top_product,
            "chart": chart,
        }


dashboard_service = DashboardService()