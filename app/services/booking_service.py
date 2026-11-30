import json
from datetime import UTC, datetime, timedelta
from uuid import UUID

from nanoid import generate
from sqlalchemy.ext.asyncio import AsyncSession

from app.audit.booking_audit import BookingAudit
from app.core.redis import redis_client
from app.errors.auth import RoleNotFoundError
from app.errors.booking import (
    BookingCannotBeCancelledError,
    BookingCannotBeConfirmedError,
    BookingExpirationError,
    BookingNotFoundError,
    InsufficientQtyError,
    StockNotFoundError,
)
from app.errors.inventory import InventoryNotFoundError
from app.errors.product import ProductNotFoundError
from app.errors.security import FraudDetectedError
from app.models import Booking, BookingItem, BookingStatus
from app.repositories.booking_repository import booking_repository
from app.repositories.inventory_repository import inventory_repository
from app.repositories.product_repository import product_repository
from app.repositories.user_repository import user_repository
from app.schemas.booking import BookingCreate, BookingItemRead, BookingRead
from app.services.audit_log_service import AuditLogService
from app.services.securty_fraud_detector import SecurityFraudDetector


class BookingService:
    def get_expiry_time(self):
        waktu_sekarang = datetime.now(UTC)
        waktu_kedaluwarsa = waktu_sekarang + timedelta(minutes=15)
        return waktu_kedaluwarsa

    async def create(
        self, db: AsyncSession, user_id: UUID, payload: BookingCreate
    ) -> Booking:
        async with db.begin():
            BOOKING_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"

            booking = Booking(
                booking_code=generate(alphabet=BOOKING_ALPHABET, size=30),
                booking_status=BookingStatus.PENDING,
                user_id=user_id,
                expired_at=self.get_expiry_time(),
            )

            db.add(booking)
            await db.flush()

            for item in payload.items:
                product = await product_repository.get_by_id(db, item.product_id)

                if product is None:
                    raise (ProductNotFoundError())

                cek_inventory = await inventory_repository.get_by_product_id_for_update(
                    db, item.product_id
                )

                if cek_inventory is None:
                    raise (StockNotFoundError())

                SecurityFraudDetector.detect_excessive_quantity(
                    reserved_qty=cek_inventory.reserved_qty,
                    on_hand=cek_inventory.on_hand,
                )

                if item.qty > cek_inventory.on_hand - cek_inventory.reserved_qty:
                    raise (InsufficientQtyError())

                booking_items = BookingItem(
                    booking_id=booking.id,
                    product_id=item.product_id,
                    qty=item.qty,
                    unit_price=product.unit_price,
                )

                db.add(booking_items)

                cek_inventory.reserved_qty += booking_items.qty

            booking_audit = BookingAudit(db)

            await booking_audit.create(
                user_id=user_id,
                booking_id=booking.id,
                booking_code=booking.booking_code,
                item_count=len(payload.items),
                expired_at=booking.expired_at,
            )

        await self.invalidate_booking_cache(f"bookings:CUSTOMER:{user_id}:keys")

        await self.invalidate_booking_role_caches()

        print(">>> CACHE INVALIDATED")

        return booking

    async def invalidate_booking_cache(self, cache_keys_key: str):
        cache_keys = await redis_client.smembers(cache_keys_key)

        for key in cache_keys:
            await redis_client.delete(key)

        await redis_client.delete(cache_keys_key)

    async def invalidate_booking_role_caches(self):
        roles = await redis_client.smembers("bookings:roles")

        for role in roles:
            await self.invalidate_booking_cache(f"bookings:{role}:keys")

    async def expired(self, db: AsyncSession, id: UUID):
        try :
            async with db.begin():
                waktu_sekarang = datetime.now(UTC)

                get_booking = await booking_repository.get_by_id_for_update(db, id)

                if get_booking is None:
                    raise BookingNotFoundError()

                print(f">>> BOOKING ID: {get_booking.id}")
                print(f">>> EXPIRED AT: {get_booking.expired_at}")
                print(f">>> NOW UTC: {waktu_sekarang}")
                print(f">>> STATUS BEFORE: {get_booking.booking_status}")

                if (
                    get_booking.expired_at is None
                    or get_booking.expired_at > waktu_sekarang
                    or get_booking.booking_status != BookingStatus.PENDING
                ):
                    raise BookingExpirationError()

                get_booking_items = await booking_repository.get_items(db, get_booking.id)

                SecurityFraudDetector.detect_empty_booking(get_booking_items)

                for item in get_booking_items:
                    get_inventory = await inventory_repository.get_by_product_id_for_update(
                        db,
                        item.product_id,
                    )

                    if get_inventory is None:
                        raise InventoryNotFoundError()

                    expected_reserved = await booking_repository.get_expected_reserved(
                        db,
                        item.product_id,
                    )

                    SecurityFraudDetector.detect_booking_mismatch(
                        expected_reserved=expected_reserved,
                        actual_reserved=get_inventory.reserved_qty,
                    )

                    get_inventory.reserved_qty -= item.qty

                get_booking.booking_status = BookingStatus.EXPIRED

                booking_audit = BookingAudit(db)

                await booking_audit.expire(
                    booking_id=get_booking.id,
                )

                await db.flush()

                await self.invalidate_booking_cache(
                    f"bookings:CUSTOMER:{get_booking.user_id}:keys"
                )

                await self.invalidate_booking_role_caches()

                print(">>> BOOKING EXPIRED")
                print(">>> CACHE INVALIDATED")

        except FraudDetectedError as error:

                await AuditLogService.log(
                    db,
                    actor_type="SYSTEM",
                    user_id=None,
                    event_type="FRAUD",
                    action=error.error_code,
                    entity_type="BOOKING",
                    entity_id=id,
                    description=error.detail,
                    severity="HIGH",
                )

                await db.commit()

                raise

    async def cancellation(self, db: AsyncSession, id: UUID, user_id: UUID):
        failed_booking_code = None
        failed_user_id = None

        try:
            async with db.begin():
                get_booking = await booking_repository.get_by_id_for_update(db, id)

                if get_booking is None:
                    raise BookingNotFoundError()

                get_booking_items = await booking_repository.get_items(db, get_booking.id)

                SecurityFraudDetector.detect_empty_booking(get_booking_items)

                if get_booking.booking_status == BookingStatus.PENDING:

                    for item in get_booking_items:
                        get_inventory = (
                            await inventory_repository.get_by_product_id_for_update(
                                db, item.product_id
                            )
                        )

                        if get_inventory is None:
                            raise InventoryNotFoundError()

                        expected_reserved = (
                            await booking_repository.get_expected_reserved(
                                db,
                                item.product_id,
                            )
                        )

                        SecurityFraudDetector.detect_booking_mismatch(
                            expected_reserved=expected_reserved,
                            actual_reserved=get_inventory.reserved_qty,
                        )

                        get_inventory.reserved_qty -= item.qty

                    get_booking.booking_status = BookingStatus.CANCELLED

                    booking_audit = BookingAudit(db)

                    await booking_audit.cancel(
                        user_id=user_id,
                        booking_id=get_booking.id,
                        booking_code=get_booking.booking_code,
                    )

                else:
                    failed_booking_code = get_booking.booking_code
                    failed_user_id = get_booking.user_id

                    raise BookingCannotBeCancelledError()

            await self.invalidate_booking_cache(
                f"bookings:CUSTOMER:{get_booking.user_id}:keys"
            )

            await self.invalidate_booking_role_caches()

            print(">>> CACHE INVALIDATED")

        except BookingCannotBeCancelledError:
            booking_audit = BookingAudit(db)

            await booking_audit.cancel_failed(
                user_id=failed_user_id,
                booking_id=id,
                booking_code=failed_booking_code,
            )

            await db.commit()

            raise

        except FraudDetectedError as error:
            await AuditLogService.log(
                db,
                actor_type="USER",
                user_id=user_id,
                event_type="FRAUD",
                action=error.error_code,
                entity_type="BOOKING",
                entity_id=id,
                description=error.detail,
                severity="HIGH",
            )

            await db.commit()

            raise

    async def confirmed(self, db: AsyncSession, id: UUID, user_id: UUID):
        failed_booking_code = None
        failed_user_id = None

        try:
            async with db.begin():
                get_booking = await booking_repository.get_by_id_for_update(db, id)

                if get_booking is None:
                    raise BookingNotFoundError()

                get_booking_items = await booking_repository.get_items(db, get_booking.id)

                SecurityFraudDetector.detect_empty_booking(get_booking_items)

                if get_booking.booking_status == BookingStatus.PENDING:

                    for item in get_booking_items:
                        get_inventory = (
                            await inventory_repository.get_by_product_id_for_update(
                                db, item.product_id
                            )
                        )

                        if get_inventory is None:
                            raise InventoryNotFoundError()

                        expected_reserved = (
                            await booking_repository.get_expected_reserved(
                                db,
                                item.product_id,
                            )
                        )

                        SecurityFraudDetector.detect_booking_mismatch(
                            expected_reserved=expected_reserved,
                            actual_reserved=get_inventory.reserved_qty,
                        )

                        get_inventory.on_hand -= item.qty
                        get_inventory.reserved_qty -= item.qty

                    get_booking.booking_status = BookingStatus.CONFIRMED

                    booking_audit = BookingAudit(db)

                    await booking_audit.confirm(
                        user_id=user_id,
                        booking_id=get_booking.id,
                        booking_code=get_booking.booking_code,
                    )

                else:
                    failed_booking_code = get_booking.booking_code
                    failed_user_id = get_booking.user_id

                    raise BookingCannotBeConfirmedError()

            await self.invalidate_booking_cache(
                f"bookings:CUSTOMER:{get_booking.user_id}:keys"
            )

            await self.invalidate_booking_role_caches()
            print(">>> CACHE INVALIDATED")

        except BookingCannotBeConfirmedError:
            booking_audit = BookingAudit(db)

            await booking_audit.confirm_failed(
                user_id=failed_user_id,
                booking_id=id,
                booking_code=failed_booking_code,
            )

            await db.commit()

            raise

        except FraudDetectedError as error:
            await AuditLogService.log(
                db,
                actor_type="USER",
                user_id=user_id,
                event_type="FRAUD",
                action=error.error_code,
                entity_type="BOOKING",
                entity_id=id,
                description=error.detail,
                severity="HIGH",
            )

            await db.commit()

            raise        

    async def get_all(
        self, db: AsyncSession, user_id: UUID, page: int = 1, limit: int = 10
    ):
        offset = (page - 1) * limit
        role_names = await user_repository.get_role_names(db, user_id)

        if not role_names:
            raise RoleNotFoundError()

        is_customer = "CUSTOMER" in role_names

        if is_customer:
            cache_key = f"bookings:CUSTOMER:{user_id}:page={page}:size={limit}"
        else:
            role_scope = role_names[0]
            cache_key = f"bookings:{role_scope}:page={page}:size={limit}"

        cached_bookings = await redis_client.get(cache_key)

        if cached_bookings is not None:
            # CACHE HIT
            return json.loads(cached_bookings)

        # CACHE MISS
        if is_customer:
            bookings = await booking_repository.get_all_with_items(
                db, offset, limit, user_id=user_id
            )
        else:
            bookings = await booking_repository.get_all_with_items(db, offset, limit)

        if not bookings:
            return []

        get_all = []

        for booking in bookings:
            get_all_items = []

            for item in booking.items:
                get_all_items.append(
                    BookingItemRead(
                        product_id=item.product_id,
                        qty=item.qty,
                        unit_price=item.unit_price,
                    )
                )

            get_all.append(
                BookingRead(
                    id=booking.id,
                    booking_code=booking.booking_code,
                    booking_status=booking.booking_status,
                    user_id=booking.user_id,
                    expired_at=booking.expired_at,
                    created_at=booking.created_at,
                    updated_at=booking.updated_at,
                    items=get_all_items,
                )
            )

        bookings_data = [booking.model_dump(mode="json") for booking in get_all]

        print(">>> CACHE KEY:", cache_key)

        await redis_client.set(
            cache_key, json.dumps(bookings_data), ex=180 if is_customer else 60
        )

        print(">>> CACHE SET:", cache_key)

        if is_customer:
            await redis_client.sadd(f"bookings:CUSTOMER:{user_id}:keys", cache_key)
        else:
            await redis_client.sadd(f"bookings:{role_scope}:keys", cache_key)
            await redis_client.sadd(
                "bookings:roles",
                role_scope,
            )

        print(">>> CACHE KEY REGISTERED")

        return get_all


booking_service = BookingService()
