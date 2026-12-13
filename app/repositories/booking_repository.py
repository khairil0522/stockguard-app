from uuid import UUID

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import aliased, selectinload

from app.models.booking_items import BookingItem
from app.models.bookings import Booking, BookingStatus
from app.models.products import Product
from app.models.users import User


class BookingRepository:

    async def count_all(
        self,
        db: AsyncSession,
        user_id: UUID | None = None,
        status: BookingStatus | None = None,
        booking_code: str | None = None,
        customer_name: str | None = None,
        created_by: str | None = None,
        product: str | None = None,
    ):
        Customer = User
        Creator = aliased(User)

        statement = (
            select(func.count(Booking.id))
            .join(Customer, Customer.id == Booking.user_id)
            .join(Creator, Creator.id == Booking.created_by)
        )

        if user_id is not None:
            statement = statement.where(
                Booking.user_id == user_id
            )

        if status is not None:
            statement = statement.where(
                Booking.booking_status == status
            )

        if booking_code:
            statement = statement.where(
                Booking.booking_code.ilike(f"%{booking_code}%")
            )

        if customer_name:
            statement = statement.where(
                Customer.full_name.ilike(f"%{customer_name}%")
            )

        if created_by:
            statement = statement.where(
                Creator.full_name.ilike(f"%{created_by}%")
            )

        if product:
            statement = statement.where(
                Booking.items.any(
                    BookingItem.product.has(
                        Product.name.ilike(f"%{product}%")
                    )
                )
            )

        result = await db.execute(statement)

        return result.scalar_one()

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


    async def get_all_with_items(
            self,
            db: AsyncSession,
            offset: int,
            limit: int,
            user_id: UUID | None = None,
            status: BookingStatus | None = None,
            booking_code: str | None = None,
            customer_name: str | None = None,
            created_by: str | None = None,
            product: str | None = None):

        Customer = User
        Creator = aliased(User)

        statement = (
            select(Booking, Customer, Creator)
            .join(Customer, Customer.id == Booking.user_id)
            .join(Creator, Creator.id == Booking.created_by)
            .options(selectinload(Booking.items)
                     .selectinload(BookingItem.product))
        )

        if user_id is not None:
            statement = statement.where(
                Booking.user_id == user_id
            )

        if status is not None:
            statement = statement.where(
                Booking.booking_status == status
            )

        if booking_code:
            statement = statement.where(
                Booking.booking_code.ilike(f"%{booking_code}%")
            )

        if customer_name:
            statement = statement.where(
                Customer.full_name.ilike(f"%{customer_name}%")
            )

        if created_by:
            statement = statement.where(
                Creator.full_name.ilike(f"%{created_by}%")
            )

        if product:
            statement = statement.where(
                Booking.items.any(
                    BookingItem.product.has(
                        Product.name.ilike(f"%{product}%")
                    )
                )
            )

        statement = (
            statement
            .order_by(Booking.created_at.desc())
            .offset(offset)
            .limit(limit)
        )

        result = await db.execute(statement)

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


    async def get_by_id_for_update(self, db: AsyncSession, booking_id: UUID) -> Booking | None:

        result = await db.execute(
            select(Booking)
            .where(Booking.id == booking_id)
            .with_for_update()
        )

        return result.scalar_one_or_none()


booking_repository = BookingRepository()
