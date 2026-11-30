from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class ActiveBookingResponse(BaseModel):
    booking_id: UUID
    status: str
    created_at: datetime
    expired_at: datetime | None


class RecentBookingResponse(BaseModel):
    booking_id: UUID
    status: str
    created_at: datetime
    expired_at: datetime | None


class DashboardCustomerResponse(BaseModel):
    outstanding_bookings: int
    total_purchases: int
    active_booking: ActiveBookingResponse | None
    recent_bookings: list[RecentBookingResponse]