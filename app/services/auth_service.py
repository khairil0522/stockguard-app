import random

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.audit.auth_audit import AuthAudit
from app.core.security import create_access_token, hash_password, verify_password
from app.errors.auth import (
    EmailAlreadyUsedError,
    InvalidUsernamePasswordError,
    RoleNotFoundError,
    UsernameAlreadyUsedError,
)
from app.models.roles import Role
from app.models.user_customers import UserCustomer
from app.models.user_roles import UserRole
from app.models.users import User
from app.repositories.role_repository import role_repository
from app.repositories.user_repository import user_repository
from app.schemas.auth import RegisterRequest, RegisterResponse, UpdateProfileRequest

invalid_list = [
    "Invalid username or password",
    "Maybe your password but maybe your username not good",
    "I think your password but username also annoying",
    "Your credentials are not feeling right today",
    "We know something is wrong, but we don't know what",
    "Username looks suspicious, password looks suspicious too",
    "Have you tried remembering your password?",
    "One of them is wrong. Maybe both. Who knows?",
    "Your login attempt has confused our system",
    "The password is incorrect, unless the username is",
    "We expected something different from you",
    "Something doesn't match, and we're not telling you what",
    "Your username and password are having an argument",
    "Authentication failed. Please reconsider your choices",
    "We checked your credentials. We regret to inform you nothing",
    "It could be you, it could be us. Probably you",
    "Your credentials have failed the vibe check",
    "We cannot confirm or deny your login credentials",
    "Nice try. Unfortunately, we need something else",
    "Wrong password. Or username. Don't make us guess.",
    "Your account remembers you differently.",
    "Authentication failed for reasons we cannot emotionally explain.",
    "Everything seems fine, except the part where it doesn't work.",
    "Please try again. We believe in you. Barely.",
    "Almost there, honey. You can get it",
    "Seriously ? How dare you forgot your password or username ? Nah..."
];

class AuthService:
    async def login(self, db: AsyncSession, username: str, password: str):
        statement = select(User).where(User.username == username)
        user = await db.scalar(statement)

        message = random.choice(invalid_list)
        
        if not user:
            auth_audit = AuthAudit(db)

            await auth_audit.login_failed_system(
                username=username,
            )

            await db.commit()
            raise InvalidUsernamePasswordError(message)

        if not verify_password(password, user.password_hash):
            auth_audit = AuthAudit(db)

            await auth_audit.login_failed_user(
                user_id=user.id,
                username=username,
            )

            await db.commit()
            raise InvalidUsernamePasswordError(message)

        access_token = create_access_token(str(user.id))

        auth_audit = AuthAudit(db)

        await auth_audit.login_success(
            user_id=user.id,
            username=user.username,
        )

        await db.commit()

        return access_token

    async def register(self, db: AsyncSession, payload: RegisterRequest) -> RegisterResponse:

        existing_username = await db.scalar(
            select(User).where(User.username == payload.username)
        )

        if existing_username:
            auth_audit = AuthAudit(db)

            await auth_audit.register_failed(
                username=payload.username,
                reason="USERNAME_ALREADY_USED",
            )

            await db.commit()

            raise UsernameAlreadyUsedError()

        existing_email = await db.scalar(
            select(User).where(User.email == payload.email)
        )

        if existing_email:
            auth_audit = AuthAudit(db)

            await auth_audit.register_failed(
                username=payload.username,
                reason="EMAIL_ALREADY_USED",
            )

            await db.commit()

            raise EmailAlreadyUsedError()

        registers = User(
            username=payload.username,
            email=payload.email,
            full_name=payload.full_name,
            password_hash=hash_password(payload.password),
            is_active=True
        )

        db.add(registers)
        await db.flush()

        get_role_id = await db.scalar(
            select(Role.id).where(Role.name == "CUSTOMER")
        )

        if not get_role_id:
            raise RoleNotFoundError()

        user_role = UserRole(
            user_id=registers.id,
            role_id=get_role_id
        )

        db.add(user_role)

        customers = UserCustomer(
            user_id=registers.id,
            phone_number=payload.phone_number,
            address=payload.address,
            company_name=payload.company_name,
        )

        db.add(customers)

        auth_audit = AuthAudit(db)

        await auth_audit.register(
            user_id=registers.id,
            username=registers.username,
        )

        await db.commit()

        get_access_token = create_access_token(str(registers.id))

        return RegisterResponse(
            access_token=get_access_token,
            token_type="Bearer",
            username=registers.username,
        )


    async def get_profile(self, db: AsyncSession, user_id) -> User:
        user = await user_repository.get_by_id(db, user_id)

        if not user:
            raise ValueError("User not found.")

        return user


    async def update_profile(
        self,
        db: AsyncSession,
        user_id,
        payload: UpdateProfileRequest,
    ) -> User:

        update_data = payload.model_dump(exclude_unset=True)

        # 1. Get user with customer profile
        current_user = await user_repository.get_by_id(
            db,
            user_id,
        )

        if not current_user:
            raise ValueError("User not found.")

        # 2. Separate customer fields
        customer_fields = {
            "phone_number",
            "address",
            "company_name",
        }

        submitted_customer_fields = (
            customer_fields.intersection(update_data)
        )

        # 3. Validate general profile
        if "full_name" in update_data:
            full_name = update_data["full_name"]

            if full_name is None or not full_name.strip():
                raise ValueError("Full name cannot be empty.")

            current_user.full_name = full_name.strip()

        if "avatar_key" in update_data:
            current_user.avatar_key = update_data["avatar_key"]

        if "avatar_color" in update_data:
            current_user.avatar_color = update_data["avatar_color"]

        # 4. Check customer role
        if submitted_customer_fields:
            is_customer = await role_repository.has_role(
                db,
                current_user.id,
                "CUSTOMER",
            )

            if not is_customer:
                raise PermissionError(
                    "Only customer accounts can update customer profile."
                )

            # 5. Update customer profile
            customer_profile = current_user.customer_profile

            if not customer_profile:
                raise ValueError("Customer profile not found.")

            for field in submitted_customer_fields:
                setattr(
                    customer_profile,
                    field,
                    update_data[field],
                )

        # 6. Commit transaction
        await db.commit()
        await db.refresh(current_user)

        return current_user


    async def change_password(
        self,
        db: AsyncSession,
        user_id,
        current_password: str,
        new_password: str,
    ):
        user = await user_repository.get_by_id(db, user_id)

        if not user:
            raise ValueError("User not found.")

        auth_audit = AuthAudit(db)

        if not verify_password(current_password, user.password_hash):
            await auth_audit.password_change_failed(
                user_id=user.id,
                username=user.username,
                reason="INVALID_CURRENT_PASSWORD",
            )

            await db.commit()

            raise ValueError("Current password is incorrect.")

        if verify_password(new_password, user.password_hash):
            raise ValueError(
                "New password must be different from current password."
            )

        user.password_hash = hash_password(new_password)

        await auth_audit.password_changed(
            user_id=user.id,
            username=user.username,
        )

        await db.commit()

        return True

    def build_user_profile_response(self, user: User):
        customer = user.customer_profile

        return {
            "id": str(user.id),
            "username": user.username,
            "email": user.email,
            "full_name": user.full_name,
            "is_active": user.is_active,
            "avatar_key": user.avatar_key,
            "avatar_color": user.avatar_color,
            "phone_number": customer.phone_number if customer else None,
            "address": customer.address if customer else None,
            "company_name": customer.company_name if customer else None,
        }


auth_service = AuthService()