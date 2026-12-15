from datetime import date, datetime
from uuid import UUID

from pydantic import BaseModel


class DashboardStatsResponse(BaseModel):
    total_products: int
    total_stock: int
    reserved_stock: int
    low_stock_items: int


# Stock Movement
class StockMovementData(BaseModel):
    date: date
    increase: int
    decrease: int


class StockMovementChartResponse(BaseModel):
    period: str
    data: list[StockMovementData]


# Min Stock
class LowStockItemResponse(BaseModel):
    product_id: UUID
    sku: str
    name: str
    on_hand: int
    min_stock: int


class LowStockItemsResponse(BaseModel):
    items: list[LowStockItemResponse]
    total: int
    page: int
    limit: int | None


class RecentActivityResponse(BaseModel):
    time: datetime
    actor: str
    action: str
    entity: str
    description: str


class RecentActivitiesResponse(BaseModel):
    activities: list[RecentActivityResponse]



# Health Check
class HealthServiceResponse(BaseModel):
    status: str
    metric: str


class ApplicationHealthResponse(BaseModel):
    overall_status: str
    services: dict[str, HealthServiceResponse]


#Product Performances
class ProductPerformanceChartItem(BaseModel):
    period: datetime
    total_units: int


class TopProductResponse(BaseModel):
    product_id: UUID
    product_name: str
    total_units: int


class ProductPerformanceResponse(BaseModel):
    period: str
    total_units: int
    growth: float
    trend: str
    top_product: TopProductResponse | None
    chart: list[ProductPerformanceChartItem]