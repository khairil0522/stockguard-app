from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field

from app.schemas.inventory import InventoryRead


class ProductCreate(BaseModel):
    sku: str = Field(min_length=1, max_length=50)
    name: str = Field(min_length=1, max_length=150)
    unit_price: int
    min_stock: int
    description: str | None = None

class ProductRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    sku: str
    name: str
    description: str | None
    unit_price : int
    min_stock : int
    is_active: bool

class ProductDetailRead(ProductRead):
    inventory: InventoryRead | None = None

class ProductUpdate(BaseModel):
    name: str | None = None
    description: str | None = None
    unit_price: int | None = Field(default=None, ge=0)
    min_stock: int | None = Field(default=None, ge=0)
    is_active: bool | None = None

class ProductStatusUpdate(BaseModel):
    is_active: bool

class ProductResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    sku: str
    name: str
    is_active: bool

class ProductListResponse(BaseModel):
    items: list[ProductRead]
    page: int
    limit: int
    total: int
    total_pages: int

class ProductLOVResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    
    id: UUID
    sku: str
    name: str
    price: int
    image: str | None