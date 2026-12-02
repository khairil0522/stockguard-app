from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field

from app.models.bookings import BookingStatus


class BookingItemCreate(BaseModel):
    product_id : UUID
    qty : int = Field(gt=0)

class BookingCreate(BaseModel):
    customer_id : UUID
    items : list[BookingItemCreate] = Field(min_length=1)

class BookingItemRead(BaseModel):
    product_id: UUID
    product_name: str
    product_image: str | None = None
    qty: int
    unit_price: int

    model_config = ConfigDict(from_attributes=True)


class BookingRead(BaseModel):
    id: UUID
    booking_code: str
    booking_status: BookingStatus
    user_id: UUID
    expired_at: datetime
    created_at: datetime
    updated_at: datetime
    items: list[BookingItemRead]

    model_config = ConfigDict(from_attributes=True)

class BookingListItemResponse(BaseModel):
    id: UUID
    code: str
    customer: str
    total_payment: int
    status: str
    expiry_in: datetime
    created_by: str
    item_list: list[BookingItemRead]

class BookingListResponse(BaseModel):
    items: list[BookingListItemResponse]
    page: int
    limit: int
    total: int
    total_pages: int