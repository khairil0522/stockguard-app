from datetime import UTC, datetime, timedelta

from sqlalchemy import case, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.audit_logs import AuditLog
from app.models.booking_items import BookingItem
from app.models.bookings import Booking, BookingStatus
from app.models.inventory import Inventory
from app.models.products import Product
from app.models.stock_movement import StockMovement
from app.models.users import User


class DashboardRepository:

    async def count_active_products(self, db: AsyncSession) -> int:

        return (
            await db.scalar(
                select(func.count())
                .select_from(Product)
                .where(
                    Product.is_active.is_(True)
                )
            )
            or 0
        )

    async def get_total_stock(self, db: AsyncSession) -> int:

        return (
            await db.scalar(
                select(
                    func.coalesce(
                        func.sum(Inventory.on_hand),
                        0,
                    )
                )
            )
            or 0
        )

    async def get_reserved_stock(self, db: AsyncSession) -> int:

        return (
            await db.scalar(
                select(
                    func.coalesce(
                        func.sum(Inventory.reserved_qty),
                        0,
                    )
                )
            )
            or 0
        )

    async def count_low_stock_items(self, db: AsyncSession) -> int:

        return (
            await db.scalar(
                select(func.count())
                .select_from(Inventory)
                .join(Product, Product.id == Inventory.product_id)
                .where(
                    Product.is_active.is_(True),
                    Inventory.on_hand <= Product.min_stock,
                )
            )
            or 0
        )

# Baris kedua
    async def get_stock_movement_chart(
        self,
        db: AsyncSession,
        days: int = 30,
    ) -> list[dict]:

        start_date = datetime.now(UTC) - timedelta(days=days)

        result = await db.execute(
            select(
                func.date(StockMovement.created_at).label("date"),
                func.sum(
                    case(
                        (
                            StockMovement.movement_type == "INCREASE",
                            StockMovement.quantity,
                        ),
                        else_=0,
                    )
                ).label("increase"),
                func.sum(
                    case(
                        (
                            StockMovement.movement_type == "DECREASE",
                            StockMovement.quantity,
                        ),
                        else_=0,
                    )
                ).label("decrease"),
            )
            .where(StockMovement.created_at >= start_date)
            .group_by(func.date(StockMovement.created_at))
            .order_by(func.date(StockMovement.created_at))
        )

        return [
            {
                "date": row.date,
                "increase": row.increase or 0,
                "decrease": row.decrease or 0,
            }
            for row in result.all()
        ]


    async def get_low_stock_items(self,db: AsyncSession,page: int = 1, limit: int | None = 5) -> dict:
        filters = (
            Product.is_active.is_(True),
            Inventory.on_hand < Product.min_stock,
        )

        # Total data
        total_result = await db.execute(
            select(func.count())
            .select_from(Inventory)
            .join(Product, Product.id == Inventory.product_id)
            .where(*filters)
        )
        total = total_result.scalar_one()

        # Data query
        query = (
            select(
                Product.id.label("product_id"),
                Product.sku,
                Product.name,
                Inventory.on_hand,
                Product.min_stock,
            )
            .join(Product, Product.id == Inventory.product_id)
            .where(*filters)
            .order_by(Inventory.on_hand.asc(), Product.id.asc())
        )

        if limit is not None:
            offset = (page - 1) * limit
            query = query.offset(offset).limit(limit)

        result = await db.execute(query)

        items = [
            {
                "product_id": row.product_id,
                "sku": row.sku,
                "name": row.name,
                "on_hand": row.on_hand,
                "min_stock": row.min_stock,
            }
            for row in result.all()
        ]

        return {
            "items": items,
            "total": total,
            "page": page,
            "limit": limit,
        }

# Baris ketiga
    async def get_recent_activities(
        self,
        db: AsyncSession,
        limit: int = 3,
    ) -> list[dict]:
        result = await db.execute(
            select(
                AuditLog.created_at,
                User.full_name,
                AuditLog.action,
                AuditLog.entity_type,
                AuditLog.description,
            )
            .join(
                User,
                User.id == AuditLog.user_id,
                isouter=True,
            )
            .order_by(AuditLog.created_at.desc())
            .limit(limit)
        )

        return [
            {
                "time": row.created_at,
                "actor": row.full_name or "System",
                "action": row.action,
                "entity": row.entity_type,
                "description": row.description,
            }
            for row in result.all()
        ]

# Product Sales
    async def get_product_sales(self, db: AsyncSession, start_date: datetime, end_date: datetime, interval: str) -> list[dict]:

        period = func.date_trunc(
            interval,
            Booking.created_at,
        ).label("period")

        result = await db.execute(
            select(
                period,
                BookingItem.product_id,
                Product.name.label("product_name"),
                func.sum(BookingItem.qty).label("total_units"),
            )
            .join(
                Booking,
                Booking.id == BookingItem.booking_id,
            )
            .join(
                Product,
                Product.id == BookingItem.product_id,
            )
            .where(
                Booking.booking_status == BookingStatus.CONFIRMED,
                Booking.created_at >= start_date,
                Booking.created_at < end_date,
            )
            .group_by(
                period,
                BookingItem.product_id,
                Product.name,
            )
            .order_by(period)
        )

        return [
            {
                "period": row.period,
                "product_id": row.product_id,
                "product_name": row.product_name,
                "total_units": row.total_units or 0,
            }
            for row in result.all()
        ]

dashboard_repository = DashboardRepository()