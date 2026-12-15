from uuid import UUID

from sqlalchemy import func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.inventory import Inventory
from app.models.products import Product


class InventoryRepository:

    async def get_inventory_lov(self, db: AsyncSession):
        result = await db.execute(
            select(Product)
            .join(Product.inventory)
            .where(Product.is_active == True)
            .options(
                selectinload(Product.inventory)
            )
            .order_by(Product.name.asc())
        )

        return result.scalars().all()

    async def count_all(
        self,
        db: AsyncSession,
        search: str | None = None,
        availability: str | None = None,
        low_stock_only: bool = False,
    ):
        statement = (
            select(func.count(Inventory.product_id))
            .join(Inventory.product)
        )

        if search:
            keyword = f"%{search}%"

            statement = statement.where(
                or_(
                    Product.name.ilike(keyword),
                    Product.sku.ilike(keyword),
                )
            )

        if availability == "available":
            statement = statement.where(
                (Inventory.on_hand - Inventory.reserved_qty) > 0
            )

        elif availability == "empty":
            statement = statement.where(
                (Inventory.on_hand - Inventory.reserved_qty) == 0
            )

        if low_stock_only:
            statement = statement.where(
                (Inventory.on_hand - Inventory.reserved_qty) < Product.min_stock
            )        

        result = await db.execute(statement)

        return result.scalar_one()

    async def get_all_with_product(
        self,
        db: AsyncSession,
        offset: int,
        limit: int,
        search: str | None = None,
        availability: str | None = None,
        low_stock_only: bool = False,
    ) -> list[Inventory]:

        statement = (
            select(Inventory)
            .join(Inventory.product)
            .options(selectinload(Inventory.product))
        )

        if search:
            keyword = f"%{search}%"

            statement = statement.where(
                or_(
                    Product.name.ilike(keyword),
                    Product.sku.ilike(keyword),
                )
            )

        if availability == "available":
            statement = statement.where(
                (Inventory.on_hand - Inventory.reserved_qty) > 0
            )

        elif availability == "empty":
            statement = statement.where(
                (Inventory.on_hand - Inventory.reserved_qty) == 0
            )

        if low_stock_only:
            statement = statement.where(
                (Inventory.on_hand - Inventory.reserved_qty) < Product.min_stock
            )        

        statement = (
            statement
            .order_by(Inventory.product_id)
            .offset(offset)
            .limit(limit)
        )

        result = await db.execute(statement)

        return result.scalars().all()


    async def get_by_product_id_with_product(self, db: AsyncSession, product_id: UUID) -> Inventory | None:

        return await db.scalar(
            select(Inventory)
            .where(Inventory.product_id == product_id)
            .options(selectinload(Inventory.product))
        )

    async def get_by_product_id_for_update(self, db: AsyncSession, product_id: UUID) -> Inventory | None:

        result = await db.execute(
            select(Inventory)
            .where(Inventory.product_id == product_id)
            .with_for_update()
        )

        return result.scalar_one_or_none()


inventory_repository = InventoryRepository()