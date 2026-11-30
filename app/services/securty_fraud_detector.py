from decimal import Decimal

from app.errors.security import (
    BookingManipulationDetector,
    BookingMismatchDetector,
    InventoryManipulationDetection,
)


class SecurityFraudDetector:

    @staticmethod
    def detect_booking_total_mismatch(client_total: Decimal, calculated_total: Decimal):
        if client_total != calculated_total:
            raise BookingManipulationDetector(
                "Booking total does not match server calculation."
            )

    @staticmethod
    def detect_booking_mismatch(expected_reserved: int, actual_reserved: int) -> None:
        if expected_reserved != actual_reserved:
            raise BookingMismatchDetector(
                "Booking quantity does not match reserved inventory."
            )

    @staticmethod
    def detect_empty_booking(booking_items) -> None:
        if not booking_items:
            raise BookingMismatchDetector(
                "Booking contains no items."
            )

    @staticmethod
    def detect_excessive_quantity(reserved_qty: int, on_hand: int) -> None:
        if reserved_qty > on_hand:
            raise InventoryManipulationDetection(
                "Reserved quantity exceeds on-hand stock."
            )