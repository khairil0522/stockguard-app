from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.dependencies.auth import get_current_user, require_permission
from app.errors.product import ProductNotFoundError
from app.errors.stock import InsufficientStockError, StockNotFoundError
from app.models.inventory import Inventory
from app.models.users import User
from app.schemas.stock_movement import (
    StockAdjustmentCreate,
    StockAdjustmentRead,
    StockMovementHistoryByProduct,
    StockMovementPaginationRead,
)
from app.services.stock_adjustment_service import stockadjustment_service

router = APIRouter(prefix="/stocks", tags=["Stock Adjustments"])

DB_DEPENDENCY = Depends(get_db)
CURRENT_USER_DEPENDENCY = Depends(get_current_user)

@router.post(
    "/products/{product_id}/stock-adjustments",
    response_model=StockAdjustmentRead,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(require_permission("stock.adjust"))],
)
async def create_stock_adjustment(
    product_id: UUID,
    payload: StockAdjustmentCreate,
    db: AsyncSession = DB_DEPENDENCY,
    current_user: User = CURRENT_USER_DEPENDENCY
):
    try:
        movement = await stockadjustment_service.adjust_stock(db, product_id, payload, current_user.id)
        inventory = await db.get(Inventory, product_id)

        return {
            "id": movement.id,
            "product_id": movement.product_id,
            "movement_type": movement.movement_type,
            "quantity": movement.quantity,
            "previous_on_hand": movement.previous_on_hand,
            "new_on_hand": movement.new_on_hand,
            "available_qty": (
                movement.new_on_hand
                - inventory.reserved_qty
            ),
            "reason": movement.reason,
        }

    except ProductNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except InsufficientStockError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail
        )

@router.get(
    "/",
    response_model=StockMovementPaginationRead,
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_permission("stock.history.read"))],
)
async def get_stocks(
    db: AsyncSession = DB_DEPENDENCY,
    page: int = Query(1, ge=1),
    limit: int = Query(1, ge=1, le=100),
    movement_type: str | None = Query(None),
    search: str | None = Query(None),
):
    try:
        return await stockadjustment_service.get_data(db, page, limit, movement_type, search)

    except StockNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail
        )

@router.get(
    "/{product_id}",
    response_model=list[StockMovementHistoryByProduct],
    status_code=status.HTTP_200_OK,
    dependencies=[Depends(require_permission("stock.history.read"))],
)
async def get_stocks_by_product_id(
    product_id: UUID,
    db: AsyncSession = DB_DEPENDENCY,
):
    try:
        return await stockadjustment_service.get_by_product(db, product_id)
    except StockNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail
        )