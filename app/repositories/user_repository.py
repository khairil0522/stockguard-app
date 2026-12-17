from uuid import UUID

from sqlalchemy import func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.models.roles import Role
from app.models.user_roles import UserRole
from app.models.users import User


class UserRepository:


    async def get_lov(self, db: AsyncSession) -> list[User]:

        result = await db.execute(
            select(User)
            .where(User.is_active.is_(True))
            .order_by(User.full_name)
        )

        return result.scalars().all()


    async def get_customer_lov(self, db: AsyncSession) -> list[User]:

        result = await db.execute(
                select(User)
                .join(User.roles)
                .where(
                    User.is_active.is_(True),
                    Role.name == "CUSTOMER",
                )
                .order_by(User.full_name)
                .options(
                    selectinload(User.roles)
                )
            )

        return result.scalars().all()


    async def get_user_roles_with_details(self, db: AsyncSession, user_id: UUID) -> list[UserRole]:

        result = await db.scalars(
            select(UserRole)
            .options(selectinload(UserRole.role))
            .where(UserRole.user_id == user_id)
            .order_by(UserRole.assigned_at.asc())
        )
        
        return result.all()


    async def get_by_id(self, db: AsyncSession, user_id: UUID) -> User | None:

        return await db.scalar(
            select(User)
            .options(
                selectinload(User.customer_profile)
            )
            .where(User.id == user_id)
        )


    async def get_by_id_for_update(self, db: AsyncSession, user_id: UUID) -> User | None:

        result = await db.execute(
            select(User)
            .where(User.id == user_id)
            .with_for_update()
        )

        return result.scalar_one_or_none()


    async def get_by_username(self, db: AsyncSession, username: str) -> User | None:

        return await db.scalar(
            select(User).where(
                User.username == username
            )
        )


    async def get_by_email(self, db: AsyncSession, email: str) -> User | None:

        return await db.scalar(
            select(User).where(
                User.email == email
            )
        )


    async def get_by_email_excluding_id(self, db: AsyncSession, email: str, user_id: UUID) -> User | None:

        return await db.scalar(
            select(User).where(
                User.email == email,
                User.id != user_id,
            )
        )


    async def get_by_email_for_update(
        self,
        db: AsyncSession,
        email: str,
    ) -> User | None:

        return await db.scalar(
            select(User)
            .where(User.email == email)
            .with_for_update()
        )


    async def get_by_username_excluding_id(self, db: AsyncSession, username: str, user_id: UUID) -> User | None:

        return await db.scalar(
            select(User).where(
                User.username == username,
                User.id != user_id,
            )
        )


    async def get_role_names(self, db: AsyncSession, user_id: UUID) -> list[str]:
        result = await db.scalars(
            select(Role.name)
            .join(UserRole, UserRole.role_id == Role.id)
            .where(UserRole.user_id == user_id)
        )

        return result.all()


    async def get_user_role(self, db: AsyncSession, user_id: UUID) -> UserRole | None:

        return await db.scalar(
            select(UserRole).where(
                UserRole.user_id == user_id
            )
        )


    async def get_user_role_by_role_id(self, db: AsyncSession, user_id: UUID, role_id: UUID) -> UserRole | None:

        return await db.scalar(
            select(UserRole).where(
                UserRole.user_id == user_id,
                UserRole.role_id == role_id
            )
        )


    async def get_all_with_roles(
        self,
        db: AsyncSession,
        exclude_roles: list[str] | None = None,
        page: int = 1,
        limit: int = 10,
        search: str | None = None,
        activeStatus: str | None = None,
    ):
        query = (
            select(User)
            .options(
                selectinload(User.user_roles)
                .selectinload(UserRole.role)
            )
        )

        if exclude_roles:
            query = query.where(
                ~User.id.in_(
                    select(UserRole.user_id)
                    .join(Role, Role.id == UserRole.role_id)
                    .where(Role.name.in_(exclude_roles))
                )
            )

        if search:
            search_pattern = f"%{search}%"

            query = query.where(
                or_(
                    User.username.ilike(search_pattern),
                    User.full_name.ilike(search_pattern),
                    User.email.ilike(search_pattern),
                )
            )

        if activeStatus == "Active":
            query = query.where(
                User.is_active.is_(True)
            )

        elif activeStatus == "Inactive":
            query = query.where(
                User.is_active.is_(False)
            )

        query = (
            query
            .order_by(User.full_name.asc())
            .offset((page - 1) * limit)
            .limit(limit)
        )

        result = await db.execute(query)

        return result.scalars().unique().all()


    async def count_all(
        self,
        db: AsyncSession,
        exclude_roles: list[str] | None = None,
        search: str | None = None,
        activeStatus: str | None = None,
    ):
        query = select(
            func.count(func.distinct(User.id))
        )

        if exclude_roles:
            query = query.where(
                ~User.id.in_(
                    select(UserRole.user_id)
                    .join(Role, Role.id == UserRole.role_id)
                    .where(Role.name.in_(exclude_roles))
                )
            )

        if search:
            search_pattern = f"%{search}%"

            query = query.where(
                or_(
                    User.username.ilike(search_pattern),
                    User.full_name.ilike(search_pattern),
                    User.email.ilike(search_pattern),
                )
            )

        if activeStatus == "Active":
            query = query.where(
                User.is_active.is_(True)
            )

        elif activeStatus == "Inactive":
            query = query.where(
                User.is_active.is_(False)
            )

        result = await db.execute(query)

        return result.scalar_one()


    async def delete_user_role( self,db: AsyncSession,user_role: UserRole ):
        await db.delete(user_role)
        await db.flush()


    async def delete(self, db: AsyncSession, user: User):
        await db.delete(user)
        await db.flush()


user_repository = UserRepository()