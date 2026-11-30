from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.dependencies.auth import require_permission
from app.schemas.dashboard import (
    ApplicationHealthResponse,
    DashboardStatsResponse,
    LowStockItemsResponse,
    ProductPerformanceResponse,
    RecentActivitiesResponse,
    StockMovementChartResponse,
)
from app.services.dashboard_service import dashboard_service

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"],
)

DB_SESSION_DEPENDENCY = Depends(get_db)

@router.get(
        "/stats",
        response_model=DashboardStatsResponse, 
        dependencies=[Depends(require_permission("dashboard.read"))],)
async def dashboard_stats(db: AsyncSession = DB_SESSION_DEPENDENCY):
    return await dashboard_service.get_dashboard_stats(db)


@router.get(
    "/stock-movement",
    response_model=StockMovementChartResponse,
    dependencies=[Depends(require_permission("dashboard.read"))],
)
async def stock_movement_chart(
    days: int = Query(30, ge=1, le=365),
    db: AsyncSession = DB_SESSION_DEPENDENCY,
):
    return await dashboard_service.get_stock_movement_chart(
        db,
        days,
    )


@router.get(
    "/low-stock",
    response_model=LowStockItemsResponse,
    dependencies=[Depends(require_permission("dashboard.read"))],
)
async def low_stock_items(
    db: AsyncSession = DB_SESSION_DEPENDENCY,
):
    return await dashboard_service.get_low_stock_items(db)


@router.get(
    "/recent-activities",
    response_model=RecentActivitiesResponse,
    dependencies=[Depends(require_permission("dashboard.manage"))],
)
async def recent_activities(
    db: AsyncSession = DB_SESSION_DEPENDENCY,
):
    return await dashboard_service.get_recent_activities(db)


@router.get(
    "/health",
    response_model=ApplicationHealthResponse,
    dependencies=[Depends(require_permission("dashboard.manage"))],
)
async def application_health(
    db: AsyncSession = DB_SESSION_DEPENDENCY,
):
    return await dashboard_service.get_application_health(db)


@router.get(
    "/product-performance",
    response_model=ProductPerformanceResponse,
    dependencies=[Depends(require_permission("dashboard.read"))],
)
async def product_performance(
    period: str = Query(
        "daily",
        pattern="^(daily|weekly|monthly|yearly)$",
    ),
    db: AsyncSession = DB_SESSION_DEPENDENCY,
):
    return await dashboard_service.get_product_performance(
        db=db,
        period=period,
    )