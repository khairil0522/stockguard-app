from uuid import UUID

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.booking_items import BookingItem
from app.models.bookings import Booking, BookingStatus


class BookingRepository:

    async def get_by_id_for_update(self, db: AsyncSession, booking_id: UUID) -> Booking | None:

        result = await db.execute(
            select(Booking)
            .where(Booking.id == booking_id)
            .with_for_update()
        )

        return result.scalar_one_or_none()

    async def get_items(self, db: AsyncSession, booking_id: UUID) -> list[BookingItem]:

        result = await db.execute(
            select(BookingItem)
            .where(BookingItem.booking_id == booking_id)
        )

        return result.scalars().all()

    async def get_all(self, db: AsyncSession) -> list[Booking]:

        result = await db.execute(
            select(Booking)
            .order_by(Booking.created_at.desc())
        )

        return result.scalars().all()


    async def get_all_with_items(self, db: AsyncSession, offset: int, limit: int, user_id: UUID | None = None) -> list[Booking]:

        statement = (
            select(Booking)
            .options(selectinload(Booking.items))
        )

        if user_id is not None:
            statement = statement.where(
                Booking.user_id == user_id
            )

        statement = (
            statement
            .order_by(Booking.created_at.desc())
            .offset(offset)
            .limit(limit)
        )

        result = await db.scalars(statement)

        return result.all()


    async def get_expected_reserved(self, db: AsyncSession, product_id: UUID) -> int:

        result = await db.execute(
            select(func.coalesce(func.sum(BookingItem.qty), 0))
            .join(Booking, Booking.id == BookingItem.booking_id)
            .where(
                BookingItem.product_id == product_id,
                Booking.booking_status == BookingStatus.PENDING,
            )
        )

        return result.scalar_one()


booking_repository = BookingRepository()
