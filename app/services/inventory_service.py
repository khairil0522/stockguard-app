
from math import ceil
from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.errors.inventory import InventoryNotFoundError
from app.repositories.inventory_repository import inventory_repository
from app.repositories.stock_movement_repository import stock_movement_repository
from app.schemas.inventory import (
    InventoryDetailRead,
    InventoryListRead,
    InventoryLOVResponse,
)
from app.schemas.stock_movement import StockMovementRecentRead


class InventoryService:
    async def get_lov(self, db: AsyncSession) -> list[InventoryLOVResponse]:

        result = await inventory_repository.get_inventory_lov(db)

        return [
            InventoryLOVResponse(
                product_id=product.id,
                product_name=product.name,
                sku=product.sku,
                on_hand=product.inventory.on_hand
            )
            for product in result
    ]

    async def get_all(
        self,
        db: AsyncSession,
        page: int = 1,
        limit: int = 10,
        search: str | None = None,
        availability: str | None = None,
        low_stock_only: bool = False,
    ):
        offset = (page - 1) * limit

        # Ambil inventory beserta relasi Product
        inventory_list = await inventory_repository.get_all_with_product(
            db,
            offset=offset,
            limit=limit,
            search=search,
            availability=availability,
            low_stock_only=low_stock_only,
        )

        total = await inventory_repository.count_all(
            db,
            search=search,
            availability=availability,
            low_stock_only=low_stock_only,
        )

        items = [
            InventoryListRead(
                product_id=inventory.product_id,
                sku=inventory.product.sku,
                product_name=inventory.product.name,
                min_stock=inventory.product.min_stock,
                on_hand=inventory.on_hand,
                available_qty=inventory.available_qty,
                is_active=inventory.product.is_active,
            )
            for inventory in inventory_list
        ]

        # Mapping ORM object ke response schema
        return {
            "items": items,
            "page": page,
            "limit": limit,
            "total": total,
            "total_pages": ceil(total / limit) if total else 0,
        }

    async def get_by_id(self, db: AsyncSession, product_id: UUID):
        # Ambil inventory beserta relasi Product
        get_inventory = await inventory_repository.get_by_product_id_with_product(db, product_id)

        if get_inventory is None:
            raise InventoryNotFoundError()

        # Ambil 3 stock movement terbaru
        recent_stock_movements = await stock_movement_repository.get_recent_by_product_id(
            db,
            product_id,
            limit=3,
        )

        # Mapping stock movement ke response schema
        movement_list = [
            StockMovementRecentRead(
                movement_type=movement.movement_type,
                quantity=movement.quantity,
                reason=movement.reason,
                created_at=movement.created_at,
            )
            for movement in recent_stock_movements
        ]

        # Mapping ORM object ke response schema
        inventory = InventoryDetailRead(
            product_id=get_inventory.product_id,
            sku=get_inventory.product.sku,
            product_name=get_inventory.product.name,
            on_hand=get_inventory.on_hand,
            reserved_qty=get_inventory.reserved_qty,
            description=get_inventory.product.description,
            available_qty=get_inventory.available_qty,
            updated_at=get_inventory.updated_at,
            recent_stock_movements=movement_list,
        )

        return inventory

inventory_service = InventoryService()