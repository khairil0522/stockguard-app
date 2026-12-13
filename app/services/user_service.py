#User Management
import logging
from math import ceil
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.audit.rbac_audit import RBACAudit
from app.audit.user_audit import UserAudit
from app.core.security import hash_password
from app.errors.auth import (
    EmailAlreadyUsedError,
    PermissionDeniedError,
    RoleAlreadyAssignedError,
    RoleNotFoundError,
    RoleProtectedError,
    UsernameAlreadyUsedError,
    UserNotFoundError,
)
from app.models.roles import Role
from app.models.user_customers import UserCustomer
from app.models.user_roles import UserRole
from app.models.users import User
from app.repositories.role_repository import role_repository
from app.repositories.user_repository import user_repository
from app.schemas.user import (
    UserCreate,
    UserDetailRead,
    UserListResponse,
    UserLOVResponse,
    UserRead,
    UserRoleRead,
    UserRoleUpdate,
    UserUpdate,
)

logger = logging.getLogger(__name__)


class UserService:
    def validate_role_assignment(self, existing_roles: set[str], new_role: str):

        # CUSTOMER tidak boleh dikombinasikan dengan role apa pun
        if "CUSTOMER" in existing_roles or new_role == "CUSTOMER":
            raise PermissionDeniedError()

        # SUPERADMIN tidak boleh menerima role tambahan
        if "SUPERADMIN" in existing_roles:
            raise PermissionDeniedError()

        # ADMIN dan SUPERADMIN hanya boleh menjadi role pertama
        if new_role in {"ADMIN", "SUPERADMIN"} and existing_roles:
            raise PermissionDeniedError()


    async def get_lov(
        self,
        db: AsyncSession,
    ) -> list[UserLOVResponse]:

        result = await user_repository.get_lov(db)

        return [
            UserLOVResponse(
                id=user.id,
                full_name=user.full_name,
            )
            for user in result
    ]

    async def get_lov_customer(
        self,
        db: AsyncSession,
    ) -> list[UserLOVResponse]:

        result = await user_repository.get_customer_lov(db)

        return [
            UserLOVResponse(
                id=user.id,
                full_name=user.full_name,
            )
            for user in result
    ]

    async def get_all(
        self,
        db: AsyncSession,
        user_id: UUID,
        page: int = 1,
        limit: int = 10,
        search: str | None = None,
        activeStatus: str | None = None,
    ) -> UserListResponse:

        role_names = set(
            await user_repository.get_role_names(db, user_id)
        )

        if "SUPERADMIN" in role_names:

            get_users = await user_repository.get_all_with_roles(
                db,
                exclude_roles=None,
                page=page,
                limit=limit,
                search=search,
                activeStatus=activeStatus,
            )

            total = await user_repository.count_all(
                db,
                exclude_roles=None,
                search=search,
                activeStatus=activeStatus,
            )

        else:

            get_users = await user_repository.get_all_with_roles(
                db,
                exclude_roles=["SUPERADMIN", "ADMIN"],
                page=page,
                limit=limit,
                search=search,
                activeStatus=activeStatus,
            )

            total = await user_repository.count_all(
                db,
                exclude_roles=["SUPERADMIN", "ADMIN"],
                search=search,
                activeStatus=activeStatus,
            )

        total_pages = ceil(total / limit) if total > 0 else 0

        items = []

        for user in get_users:

            roles = [
                UserRoleRead(
                    id=user_role.role.id,
                    name=user_role.role.name,
                )
                for user_role in user.user_roles
                if user_role.role
            ]

            if not roles:
                raise RoleNotFoundError()

            items.append(
                UserRead(
                    id=user.id,
                    username=user.username,
                    full_name=user.full_name,
                    roles=roles,
                    is_active=user.is_active,
                    is_block=user.is_block
                )
            )

        return UserListResponse(
            items=items,
            page=page,
            limit=limit,
            total=total,
            total_pages=total_pages,
        )

    async def get_detail(self, db: AsyncSession, user_id : UUID) -> UserDetailRead:
        user = await user_repository.get_by_id(db, user_id)

        if not user:
            raise UserNotFoundError()

        else:
            roles = []
            
            role_by_user = await db.execute(
                select(UserRole).where(user.id == UserRole.user_id)
            )

            get_role_by_user = role_by_user.scalars().all()

            if not get_role_by_user:
                raise RoleNotFoundError()

            else :

                for role_user in get_role_by_user:
                    get_role = await db.execute(
                        select(Role.name).where(Role.id == role_user.role_id)
                    )

                    role = get_role.scalar()

                    if not role:
                        raise RoleNotFoundError()
                    
                    roles.append(role)
                
            result = UserDetailRead(
                id = user.id,
                username = user.username,
                email = user.email,
                full_name = user.full_name,
                roles = roles,
                is_active = user.is_active
            )

            return result

    async def create(self, db: AsyncSession, payload: UserCreate, current_user: User) -> UserDetailRead:
        existing_email = await user_repository.get_by_email(db, payload.email)

        if existing_email:
            raise EmailAlreadyUsedError()

        existing_username = await user_repository.get_by_username(db, payload.username)

        if existing_username:
            raise UsernameAlreadyUsedError()

        role = await role_repository.get_by_id(db, payload.role_id)

        if not role:
            raise RoleNotFoundError()

        current_roles = set(
            await user_repository.get_role_names(db, current_user.id)
        )

        if "SUPERADMIN" in current_roles:
            if role.name == "SUPERADMIN":
                raise PermissionDeniedError()

        elif "ADMIN" in current_roles:
            if role.name in {"ADMIN", "SUPERADMIN"}:
                raise PermissionDeniedError()

        else:
            raise PermissionDeniedError()

        user = User(
            username=payload.username,
            email=payload.email,
            full_name=payload.full_name,
            password_hash=hash_password(payload.password),
            is_active=True
        )

        db.add(user)
        await db.flush()

        user_role = UserRole(
            user_id=user.id,
            role_id=role.id,
            assigned_by=current_user.id
        )

        db.add(user_role)

        if role.name == "CUSTOMER":
            user_customer = UserCustomer(
                user_id=user.id,
                phone_number=payload.phone_number,
                address=payload.address,
                company_name=payload.company_name
            )

            db.add(user_customer)

        user_audit = UserAudit(db)

        await user_audit.create(
            actor_id=current_user.id,
            user_id=user.id,
            username=user.username,
            role_name=role.name
        )

        await db.commit()

        result = UserDetailRead(
            id=user.id,
            username=user.username,
            email=user.email,
            full_name=user.full_name,
            roles=[role.name],
            is_active=user.is_active
        )

        return result

    async def update(self, db: AsyncSession, payload: UserUpdate, current_user: User, user_id: UUID) -> UserDetailRead:

        existing_user = await user_repository.get_by_id(db, user_id)

        if not existing_user:
            raise UserNotFoundError()

        updated_fields = []

        if payload.password:
            existing_user.password_hash = hash_password(payload.password)
            updated_fields.append("password")

        if payload.full_name is not None:
            existing_user.full_name = payload.full_name
            updated_fields.append("full_name")

        customer_fields = {
            "phone_number": payload.phone_number,
            "address": payload.address,
            "company_name": payload.company_name,
        }

        has_customer_data = any(
            value is not None for value in customer_fields.values()
        )

        if has_customer_data:
            if existing_user.customer_profile is None:
                raise PermissionDeniedError()

            for field, value in customer_fields.items():
                if value is not None:
                    setattr(existing_user.customer_profile, field, value)
                    updated_fields.append(field)

        if updated_fields:
            user_audit = UserAudit(db)

            await user_audit.update(
                actor_id=current_user.id,
                user_id=existing_user.id,
                username=existing_user.username,
                updated_fields=updated_fields,
            )

        await db.commit()
        await db.refresh(existing_user)

        roles = await user_repository.get_role_names(db, existing_user.id)

        result = UserDetailRead(
            id=existing_user.id,
            username=existing_user.username,
            email=existing_user.email,
            full_name=existing_user.full_name,
            roles=roles,
            is_active=existing_user.is_active
        )

        return result

    async def update_userrole(self, db: AsyncSession, payload: UserRoleUpdate, current_user: User, user_id: UUID) -> UserDetailRead:

        existing_user = await user_repository.get_by_id(db, user_id)

        if not existing_user:
            raise UserNotFoundError()

        role = await role_repository.get_by_id(db, payload.role_id)

        if not role:
            raise RoleNotFoundError()

        # Get actor roles
        current_roles = set(
            await user_repository.get_role_names(db, current_user.id)
        )

        # Get target roles
        existing_roles = set(
            await user_repository.get_role_names(db, existing_user.id)
        )

        # Check duplicate assignment
        user_role = await user_repository.get_user_role_by_role_id(
            db,
            existing_user.id,
            role.id
        )

        if user_role:
            raise RoleAlreadyAssignedError()

        # Store primitive values before rollback
        actor_user_id = current_user.id
        target_user_id = existing_user.id
        requested_role_name = role.name

        actor_roles_snapshot = list(current_roles)
        target_roles_snapshot = list(existing_roles)

        try:
            # Validate actor permission
            if "SUPERADMIN" in current_roles:
                if role.name == "CUSTOMER":
                    raise PermissionDeniedError()

            elif "ADMIN" in current_roles:
                if role.name in {"ADMIN", "SUPERADMIN", "CUSTOMER"}:
                    raise PermissionDeniedError()

            else:
                raise PermissionDeniedError()

            # SUPERADMIN cannot receive additional roles
            if "SUPERADMIN" in existing_roles:
                raise PermissionDeniedError()

            # Reason is mandatory when SUPERADMIN assigns
            # an operational role to an ADMIN
            if (
                "ADMIN" in existing_roles
                and "SUPERADMIN" in current_roles
                and not (payload.reason and payload.reason.strip())
            ):
                raise PermissionDeniedError()

            # Validate role combination
            self.validate_role_assignment(
                existing_roles=existing_roles,
                new_role=role.name
            )

        except PermissionDeniedError:
            # Rollback main transaction
            await db.rollback()

            # Record FRAUD using separate session
            rbac_audit = RBACAudit(
                db=db,
                actor_id=actor_user_id,
                target_id=target_user_id,
                target_type="USER",
            )

            await rbac_audit.reject_role_assignment(
                role_name=requested_role_name,
                reason="ROLE_ASSIGNMENT_POLICY_VIOLATION",
                actor_roles=actor_roles_snapshot,
                target_roles=target_roles_snapshot,
            )

            raise

        # Add new role assignment
        new_user_role = UserRole(
            user_id=existing_user.id,
            role_id=role.id,
            assigned_by=current_user.id
        )

        db.add(new_user_role)

        # Audit successful assignment
        rbac_audit = RBACAudit(
            db=db,
            actor_id=current_user.id,
            target_id=existing_user.id,
            target_type="USER",
        )

        await rbac_audit.assign_role(
            role_name=role.name,
            before={},
            after={
                "role_id": str(role.id),
                "role_name": role.name,
            },
            reason=payload.reason,
        )

        await db.commit()
        await db.refresh(existing_user)

        roles = await user_repository.get_role_names(
            db,
            existing_user.id
        )

        return UserDetailRead(
            id=existing_user.id,
            username=existing_user.username,
            email=existing_user.email,
            full_name=existing_user.full_name,
            roles=roles,
            is_active=existing_user.is_active
        )


    async def remove_userrole(self, db: AsyncSession, current_user: User, user_id: UUID, role_id: UUID):
        # Default snapshot agar tetap tersedia jika validasi awal gagal
        actor_roles_snapshot = []
        target_roles_snapshot = []
        requested_role_name = "UNKNOWN"

        try:
            # 1. Get target user
            existing_user = await user_repository.get_by_id(db, user_id)

            if not existing_user:
                raise UserNotFoundError()

            actor_user_id = current_user.id
            existing_user_id = existing_user.id

            # 2. Get role assignment
            user_role = await user_repository.get_user_role_by_role_id(
                db,
                user_id,
                role_id
            )

            if not user_role:
                raise RoleNotFoundError()

            # 3. Get actor roles
            actor_roles_snapshot = await user_repository.get_role_names(
                db,
                current_user.id
            )

            # 4. Get target roles
            user_roles = await user_repository.get_user_roles_with_details(
                db,
                user_id
            )

            target_roles_snapshot = [
                item.role.name for item in user_roles
            ]

            if not target_roles_snapshot:
                raise PermissionDeniedError()

            # 5. Get requested role
            role = await role_repository.get_by_id(db, role_id)

            if not role:
                raise RoleNotFoundError()

            requested_role_name = role.name

            # 6. Business rules validation

            # Target SUPERADMIN cannot have roles removed
            if "SUPERADMIN" in target_roles_snapshot:
                raise PermissionDeniedError()

            # Cannot remove the last remaining role
            if len(target_roles_snapshot) <= 1:
                raise PermissionDeniedError()

            # Protect the first assigned role
            first_role_name = target_roles_snapshot[0]

            if requested_role_name == first_role_name:
                raise PermissionDeniedError()

            # Actor authorization
            if "SUPERADMIN" in actor_roles_snapshot:
                pass

            elif "ADMIN" in actor_roles_snapshot:
                if requested_role_name in {"ADMIN", "SUPERADMIN"}:
                    raise PermissionDeniedError()

            else:
                raise PermissionDeniedError()

            # 7. Delete role assignment
            await user_repository.delete_user_role(db, user_role)

            await db.commit()

            return {
                "message": "User role successfully removed"
            }

        except PermissionDeniedError as exc:
            await db.rollback()

            rbac_audit = RBACAudit(
                db=db,
                actor_id=actor_user_id,
                target_id=existing_user_id,
                target_type="USER",
            )

            await rbac_audit.reject_role_removal(
                role_name=requested_role_name,
                reason=str(exc),
                actor_roles=actor_roles_snapshot,
                target_roles=target_roles_snapshot,
            )

            raise


    async def remove(self, db: AsyncSession, user_id: UUID, current_user: User) -> User:

        try:
            user = await user_repository.get_by_id_for_update(db, user_id)

            if not user:
                raise UserNotFoundError()

            roles = await user_repository.get_role_names(db, user_id)

            if "ADMIN" in roles or "SUPERADMIN" in roles:
                raise RoleProtectedError()

            user.is_active = False

            user_audit = UserAudit(db)

            await user_audit.deactivate(
                actor_id=current_user.id,
                user_id=user.id,
                username=user.username,
            )

            await db.commit()
            await db.refresh(user)

            return {
                "user": user,
                "message": f"{user.username} telah dinonaktifkan."
            }

        except RoleProtectedError:
            await db.rollback()

            user_audit = UserAudit(db)
            await user_audit.rejected_action(
                actor_id=current_user.id,
                user_id=user_id,
                action="USER_DEACTIVATION_REJECTED",
                description="Attempt to deactivate protected user.",
            )
            raise

        except UserNotFoundError:
            await db.rollback()
            raise

    async def block(self, db: AsyncSession, user_id: UUID, current_user: User) -> User:

        try:
            user = await user_repository.get_by_id_for_update(db, user_id)

            if not user:
                raise UserNotFoundError()

            roles = await user_repository.get_role_names(db, user_id)

            if "ADMIN" in roles or "SUPERADMIN" in roles:
                raise RoleProtectedError()

            user.is_block = True

            user_audit = UserAudit(db)

            await user_audit.block(
                actor_id=current_user.id,
                user_id=user.id,
                username=user.username,
            )

            await db.commit()
            await db.refresh(user)

            return {
                "user": user,
                "message": f"{user.username} telah diblokir."
            }

        except RoleProtectedError:
            await db.rollback()

            user_audit = UserAudit(db)
            await user_audit.rejected_action(
                actor_id=current_user.id,
                user_id=user_id,
                action="USER_BLOCK_REJECTED",
                description="Attempt to block protected user.",
            )
            raise

        except UserNotFoundError:
            await db.rollback()
            raise

    async def restore(self, db: AsyncSession, user_id: UUID, current_user: User) -> User:

        try:
            user = await user_repository.get_by_id_for_update(db, user_id)

            if not user:
                raise UserNotFoundError()

            roles = await user_repository.get_role_names(db, user_id)

            if "ADMIN" in roles or "SUPERADMIN" in roles:
                raise RoleProtectedError()

            user.is_active = True

            user_audit = UserAudit(db)

            await user_audit.reactivate(
                actor_id=current_user.id,
                user_id=user.id,
                username=user.username,
            )

            await db.commit()
            await db.refresh(user)

            return {
                "user" : user,
                "message": f"{user.username} telah diaktifkan kembali."
            }

        except RoleProtectedError:
            await db.rollback()

            user_audit = UserAudit(db)
            await user_audit.rejected_action(
                actor_id=current_user.id,
                user_id=user_id,
                action="USER_REACTIVATION_REJECTED",
                description="Attempt to reactivate protected user.",
            )
            raise

        except UserNotFoundError:
            await db.rollback()
            raise

    async def unblock(self, db: AsyncSession, user_id: UUID, current_user: User) -> User:

        try:
            user = await user_repository.get_by_id_for_update(db, user_id)

            if not user:
                raise UserNotFoundError()

            roles = await user_repository.get_role_names(db, user_id)

            if "ADMIN" in roles or "SUPERADMIN" in roles:
                raise RoleProtectedError()

            user.is_block = False

            user_audit = UserAudit(db)

            await user_audit.unblock(
                actor_id=current_user.id,
                user_id=user.id,
                username=user.username,
            )

            await db.commit()
            await db.refresh(user)

            return {
                "user" : user,
                "message" : f"{user.username} telah dibuka blokir."
            }

        except RoleProtectedError:
            await db.rollback()

            user_audit = UserAudit(db)
            await user_audit.rejected_action(
                actor_id=current_user.id,
                user_id=user_id,
                action="USER_UNBLOCK_REJECTED",
                description="Attempt to unblock protected user.",
            )
            raise

        except UserNotFoundError:
            await db.rollback()
            raise


    async def delete(self, db: AsyncSession, user_id: UUID) -> None:
        user = await user_repository.get_by_id(db, user_id)

        if not user:
            raise UserNotFoundError()

        await user_repository.delete(db, user_id)

        await db.commit()


user_service = UserService()