import json
from math import ceil
from uuid import UUID

from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession

from app.audit.product_audit import ProductAudit
from app.core.redis import redis_client
from app.errors.inventory import InventoryNotFoundError
from app.errors.product import (
    DuplicateSKUError,
    ProductHasStockError,
    ProductImageNotFoundError,
    ProductInactiveError,
    ProductNotFoundError,
)
from app.models import Inventory, Product
from app.repositories.inventory_repository import inventory_repository
from app.repositories.product_repository import product_repository
from app.schemas.product import (
    ProductCreate,
    ProductListResponse,
    ProductLOVResponse,
    ProductRead,
    ProductUpdate,
)
from app.services.storage_service import storage_service


class ProductService:

    async def invalidate_product_cache(self):
        cache_keys = await redis_client.smembers("products:keys")

        for key in cache_keys:
            await redis_client.delete(key)

        await redis_client.delete("products:keys")


    async def create(self, db: AsyncSession, payload: ProductCreate, user_id: UUID) -> Product:

        existing_product = await product_repository.get_by_sku(db, payload.sku)

        if existing_product is not None:
            product_audit = ProductAudit(db)

            await product_audit.create_failed(
                user_id=user_id,
                sku=payload.sku,
            )

            await db.commit()

            raise DuplicateSKUError(
                f"SKU {payload.sku} sudah digunakan oleh produk lain."
            )

        try:
            product = Product(
                sku=payload.sku,
                name=payload.name,
                unit_price=payload.unit_price,
                min_stock=payload.min_stock,
                description=payload.description,
                is_active=True,
            )

            db.add(product)
            await db.flush()

            inventory = Inventory(
                product_id=product.id,
                on_hand=0,
                reserved_qty=0,
            )

            db.add(inventory)
            await db.flush()

            product_audit = ProductAudit(db)

            await product_audit.create(
                user_id=user_id,
                product_id=product.id,
                sku=product.sku,
                name=product.name,
            )

            await db.commit()
            await self.invalidate_product_cache()
            print(">>> CACHE INVALIDATED") 
            await db.refresh(product)

            return product

        except IntegrityError as exc:
            await db.rollback()

            constraint = getattr(
                getattr(exc.orig, "diag", None),
                "constraint_name",
                None,
            )

            if constraint and "sku" in constraint.lower():
                raise DuplicateSKUError(
                    f"SKU {payload.sku} sudah digunakan oleh produk lain."
                ) from exc

            raise

    async def get_lov(self, db: AsyncSession):
        result = []

        products = await product_repository.get_lov(db)

        for product in products:
            image_url = None

            if product.image_key:
                image_url = storage_service.generate_presigned_url(
                    object_key=product.image_key,
                )

            result.append(
                ProductLOVResponse(
                    id=product.id,
                    name=product.name,
                    sku=product.sku,
                    price=product.unit_price,
                    image=image_url,
                )
            )

        return result


    async def get_all(
        self,
        db: AsyncSession,
        page: int = 1,
        limit: int = 10,
        search: str | None = None,
        activeStatus: str | None = None,
    ):
        cache_key = (
            f"products:page={page}:size={limit}"
            f":search={search or ''}:status={activeStatus or ''}"
        )

        cached_products = await redis_client.get(cache_key)

        if cached_products is not None:
            print(">>> CACHE HIT")
            return ProductListResponse.model_validate(
                json.loads(cached_products)
            )

        print(">>> CACHE MISS")

        products = await product_repository.get_all(
            db,
            page,
            limit,
            search,
            activeStatus,
        )

        total = await product_repository.count_all(
            db,
            search=search,
            activeStatus=activeStatus,
        )

        total_pages = ceil(total / limit) if total > 0 else 0

        items = [
            ProductRead.model_validate(product)
            for product in products
        ]

        response = ProductListResponse(
            items=items,
            page=page,
            limit=limit,
            total=total,
            total_pages=total_pages,
        )

        await redis_client.set(
            cache_key,
            response.model_dump_json(),
            ex=300,
        )

        await redis_client.sadd(
            "products:keys",
            cache_key,
        )

        print(">>> CACHE SET")

        return response


    async def get_detail(self, db: AsyncSession, product_id : UUID):
        product = await product_repository.get_by_id_with_inventory(db, product_id)
        if product is None:
            raise ProductNotFoundError()
        
        return product


    async def update(self, db: AsyncSession, product_id : UUID, payload : ProductUpdate, user_id : UUID):
        product = await product_repository.get_by_id(db, product_id)

        if product is None:
            product_audit = ProductAudit(db)

            await product_audit.update_failed(
                user_id=user_id,
                product_id=product_id,
            )

            await db.commit()
            raise ProductNotFoundError()
        
        update_data = payload.model_dump(exclude_unset=True)

        for field, value in update_data.items():
            setattr(product, field, value)

        product_audit = ProductAudit(db)

        await product_audit.update(
            user_id=user_id,
            product_id=product.id,
            sku=product.sku,
            updated_fields=update_data,
        )

        await db.commit()
        await self.invalidate_product_cache()
        print(">>> CACHE INVALIDATED")
        await db.refresh(product)

        return product


    async def update_status(self, db: AsyncSession, product_id: UUID, is_active: bool, user_id: UUID):
        product = await product_repository.get_by_id(db, product_id)

        if product is None:
            product_audit = ProductAudit(db)

            await product_audit.update_status_failed(
                user_id=user_id,
                product_id=product_id,
                requested_status=is_active,
            )

            await db.commit()
            
            raise ProductNotFoundError()

        inventory = await inventory_repository.get_by_product_id_for_update(db, product_id)

        if not is_active:
            if inventory is None:
                raise InventoryNotFoundError()

            if inventory.on_hand > 0 or inventory.reserved_qty > 0:
                product_audit = ProductAudit(db)

                await product_audit.deactivate_failed(
                    user_id=user_id,
                    product_id=product_id,
                    on_hand=inventory.on_hand,
                    reserved_qty=inventory.reserved_qty,
                )

                await db.commit()
                raise ProductHasStockError("Produk masih memiliki stok yang tersedia dan tidak dapat dinonaktifkan.")
        
        previous_status = product.is_active
        product.is_active = is_active

        product_audit = ProductAudit(db)

        if is_active:
            await product_audit.activate(
                user_id=user_id,
                product_id=product.id,
                sku=product.sku,
                previous_status=previous_status,
                new_status=product.is_active,
            )
        else:
            await product_audit.deactivate(
                user_id=user_id,
                product_id=product.id,
                sku=product.sku,
                previous_status=previous_status,
                new_status=product.is_active,
            )

        await db.commit()
        await self.invalidate_product_cache()
        print(">>> CACHE INVALIDATED")
        await db.refresh(product)

        if product.is_active == is_active:
            return product


    async def upload_image(self, db: AsyncSession, product_id: UUID, file_content: bytes, content_type: str, user_id: UUID):
        product = await product_repository.get_by_id(db, product_id)

        if product is None:
            raise ProductNotFoundError()

        object_key = f"products/{product_id}/main.jpg"

        storage_service.upload(
            file_content=file_content,
            object_key=object_key,
            content_type=content_type,
        )

        product.image_key = object_key

        product_audit = ProductAudit(db)

        await product_audit.upload_image(
            user_id=user_id,
            product_id=product_id,
            sku=product.sku,
            content_type=content_type,
        )

        await db.commit()
        await self.invalidate_product_cache()
        print(">>> CACHE INVALIDATED")        
        await db.refresh(product)

        return product


    async def get_image_url(self, db: AsyncSession, product_id: UUID):
        product = await product_repository.get_by_id(db, product_id)

        if product is None: 
            raise ProductNotFoundError()

        if product.image_key is None:
            return None

        return storage_service.generate_presigned_url(
            object_key=product.image_key,
        )


    async def delete_image(self, db: AsyncSession, product_id: UUID, user_id: UUID):
        product = await product_repository.get_by_id(db, product_id)

        if product is None:
            raise ProductNotFoundError()

        if not product.is_active:
            raise ProductInactiveError(
                "Image produk yang tidak aktif tidak dapat dihapus."
            )

        if product.image_key is None:
            raise ProductImageNotFoundError()

        image_key = product.image_key

        storage_service.delete(image_key)

        product.image_key = None #image key harus dikosongkan mengingat foto sudah dihapus dari S3

        product_audit = ProductAudit(db)

        await product_audit.delete_image(
            user_id=user_id,
            product_id=product_id,
            sku=product.sku,
            image_key=image_key,
        )

        await db.commit()
        await self.invalidate_product_cache()
        print(">>> CACHE INVALIDATED")        
        await db.refresh(product)

        return product



product_service = ProductService()