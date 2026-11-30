from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.booking_items import BookingItem
from app.models.bookings import Booking, BookingStatus


class DashboardCustomerRepository:

    async def get_dashboard(self, db: AsyncSession, user_id) -> dict:

        outstanding_bookings = await db.scalar(
            select(func.count(Booking.id))
            .where(
                Booking.user_id == user_id,
                Booking.booking_status == BookingStatus.PENDING,
            )
        ) or 0

        total_purchases = await db.scalar(
            select(
                func.coalesce(
                    func.sum(
                        BookingItem.qty * BookingItem.unit_price
                    ),
                    0,
                )
            )
            .join(
                Booking,
                Booking.id == BookingItem.booking_id,
            )
            .where(
                Booking.user_id == user_id,
                Booking.booking_status == BookingStatus.CONFIRMED,
            )
        ) or 0

        active_booking = await db.execute(
            select(
                Booking.id,
                Booking.booking_status,
                Booking.created_at,
                Booking.expired_at,
            )
            .where(
                Booking.user_id == user_id,
                Booking.booking_status == BookingStatus.PENDING,
            )
            .order_by(Booking.created_at.desc())
            .limit(1)
        )

        active_row = active_booking.first()

        recent_bookings = await db.execute(
            select(
                Booking.id,
                Booking.booking_status,
                Booking.created_at,
                Booking.expired_at,
            )
            .where(
                Booking.user_id == user_id,
            )
            .order_by(Booking.created_at.desc())
            .limit(5)
        )

        return {
            "outstanding_bookings": outstanding_bookings,
            "total_purchases": total_purchases,
            "active_booking": (
                {
                    "booking_id": active_row.id,
                    "status": active_row.booking_status,
                    "created_at": active_row.created_at,
                    "expired_at": active_row.expired_at,
                }
                if active_row
                else None
            ),
            "recent_bookings": [
                {
                    "booking_id": row.id,
                    "status": row.booking_status,
                    "created_at": row.created_at,
                    "expired_at": row.expired_at,
                }
                for row in recent_bookings.all()
            ],
        }


dashboard_customer_repository = DashboardCustomerRepository()