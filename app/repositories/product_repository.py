from uuid import UUID

from sqlalchemy import func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.products import Product


class ProductRepository:

    async def get_lov(self, db: AsyncSession) -> list[Product]:

        result = await db.execute(
            select(Product)
            .where(Product.is_active.is_(True))
            .order_by(Product.name)
        )

        return result.scalars().all()


    async def count_all(self, db: AsyncSession, search: str | None = None, activeStatus: str | None = None):
        query = (
            select(func.count(Product.id))
        )

        if search:
            keyword = f"%{search}%"

            query = query.where(
                or_(
                    Product.name.ilike(keyword),
                    Product.sku.ilike(keyword),
                    Product.description.ilike(keyword)
                )
            )

        if activeStatus == "Active":
            query = query.where(
                Product.is_active == True
            )

        elif activeStatus == "Inactive":
            query = query.where(
                Product.is_active == False
            )

        result = await db.execute(query)

        return result.scalar_one()


    async def get_all(self, db: AsyncSession, page: int, limit: int, search: str, activeStatus: str):

        query = select(Product)

        if search:
            search_pattern = f"%{search}%"

            query = query.where(
                or_(
                    Product.sku.ilike(search_pattern),
                    Product.name.ilike(search_pattern),
                    Product.description.ilike(search_pattern),
                )
            )

        if activeStatus == "Active":
            query = query.where(
                Product.is_active == True
            )

        elif activeStatus == "Inactive":
            query = query.where(
                Product.is_active == False
            )

        query = (
            query
            .order_by(Product.created_at.desc())
            .offset((page - 1) * limit)
            .limit(limit)
        )

        result = await db.execute(query)

        return result.scalars().all()


    async def get_by_id(self, db: AsyncSession, product_id: UUID) -> Product | None:

        return await db.scalar(
            select(Product).where(
                Product.id == product_id
            )
        )


    async def get_by_id_with_inventory(self, db: AsyncSession, product_id: UUID) -> Product | None:

        return await db.scalar(
            select(Product)
            .options(selectinload(Product.inventory))
            .where(Product.id == product_id)
        )


    async def get_by_sku(self, db: AsyncSession, sku: str) -> Product | None:

        return await db.scalar(
            select(Product).where(
                Product.sku == sku
            )
        )


product_repository = ProductRepository()