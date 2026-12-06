from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict

from app.schemas.stock_movement import StockMovementRecentRead


class InventoryRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    on_hand: int
    reserved_qty: int
    available_qty: int


class InventoryListRead(BaseModel):
    product_id: UUID
    sku: str
    product_name: str
    min_stock: int
    on_hand: int
    available_qty: int
    is_active: bool

    model_config = ConfigDict(from_attributes=True)


class InventoryDetailRead(BaseModel):
    product_id: UUID
    sku: str
    product_name: str
    on_hand: int
    reserved_qty: int
    available_qty: int
    description: str | None
    updated_at: datetime
    recent_stock_movements: list[StockMovementRecentRead]


class InventoryListResponse(BaseModel):
    items: list[InventoryListRead]
    page: int
    limit: int
    total: int
    total_pages: int


class InventoryLOVResponse(BaseModel):
    product_id: UUID
    product_name: str
    sku: str
    on_hand: int

