from uuid import UUID

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.products import Product
from app.models.stock_movement import StockMovement


class StockMovementRepository:
        
    async def count_all(self, db: AsyncSession, movement_type: str | None = None, search: str | None = None) -> int:
        query = (
            select(func.count(StockMovement.id))
            .join(
                Product,
                Product.id == StockMovement.product_id,
            )
        )

        if movement_type:
            query = query.where(StockMovement.movement_type == movement_type)

        if search:
            query = query.where(Product.name.ilike(f"%{search}%") | Product.sku.ilike(f"%{search}%") | StockMovement.reason.ilike(f"%{search}%"))

        result = await db.execute(query)

        return result.scalar_one()

    async def get_all(self, db: AsyncSession, offset: int, limit: int, movement_type: str | None = None, search: str | None = None) -> list[StockMovement]:

        query = (
            select(StockMovement, Product.name)
            .join(
                Product,
                Product.id == StockMovement.product_id,
            )
        )

        if movement_type:
            query = query.where(StockMovement.movement_type == movement_type)

        if search:
            query = query.where(Product.name.ilike(f"%{search}%") | Product.sku.ilike(f"%{search}%") | StockMovement.reason.ilike(f"%{search}%"))

        result = await db.execute(
            query
            .order_by(StockMovement.created_at.desc())
            .offset(offset)
            .limit(limit)
        )

        return result.all()

    async def get_recent_with_product_name(self, db: AsyncSession, limit: int):

        result = await db.execute(
            select(StockMovement, Product.name)
            .join(
                Product,
                Product.id == StockMovement.product_id,
            )
            .order_by(
                StockMovement.created_at.desc()
            )
            .limit(limit)
        )

        return result.all()

    async def get_by_product_with_product_name(self, db: AsyncSession, product_id: UUID):

        result = await db.execute(
            select(StockMovement, Product.name)
            .join(
                Product,
                Product.id == StockMovement.product_id,
            )
            .where(
                StockMovement.product_id == product_id
            )
            .order_by(
                StockMovement.created_at.desc()
            )
        )

        return result.all()


stock_movement_repository = StockMovementRepository()