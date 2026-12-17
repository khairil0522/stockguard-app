from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import get_db
from app.dependencies.auth import (
    get_current_user,
    get_current_user_permissions,
    get_current_user_roles,
)
from app.errors.auth import (
    EmailAlreadyUsedError,
    InvalidPasswordResetTokenError,
    InvalidUsernamePasswordError,
    PasswordResetAccountUnavailableError,
    RoleNotFoundError,
    UsernameAlreadyUsedError,
)
from app.models.users import User
from app.schemas.auth import (
    ChangePasswordRequest,
    ForgotPasswordRequest,
    ForgotPasswordResponse,
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    RegisterResponse,
    ResetPasswordRequest,
    ResetPasswordResponse,
    UpdateProfileRequest,
    UserMeResponse,
    ValidateResetTokenRequest,
    ValidateResetTokenResponse,
)
from app.services.auth_service import auth_service

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register", response_model=RegisterResponse)
async def register_user(
    payload: RegisterRequest,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    try:
        return await auth_service.register(db, payload)
    
    except UsernameAlreadyUsedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except EmailAlreadyUsedError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )

    except RoleNotFoundError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail,
        )


@router.post("/login", response_model=LoginResponse)
async def login_user(
    payload: LoginRequest,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    try:
        access_token = await auth_service.login(
        db,
        payload.username,
        payload.password,
        )

        return {
            "access_token": access_token,
            "token_type": "bearer",
        }
    except InvalidUsernamePasswordError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail=exc.detail
        )

@router.get("/me", response_model=UserMeResponse)
async def get_me(
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    user = await auth_service.get_profile(db, current_user.id)

    return auth_service.build_user_profile_response(user)


@router.patch("/me", response_model=UserMeResponse)
async def update_me(
    payload: UpdateProfileRequest,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    try:
        updated_user = await auth_service.update_profile(
            db,
            current_user.id,
            payload,
        )

        return auth_service.build_user_profile_response(updated_user)

    except PermissionError as exc:
        raise HTTPException(
            status_code=403,
            detail=str(exc),
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=422,
            detail=str(exc),
        )


@router.post(
    "/forgot-password",
    response_model=ForgotPasswordResponse,
)
async def forgot_password(
    payload: ForgotPasswordRequest,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    await auth_service.request_password_reset(
        db=db,
        email=payload.email,
    )

    return ForgotPasswordResponse(
        message=(
            "If an account with that email exists, "
            "a password reset link has been sent."
        )
    )


@router.patch("/change-password")
async def change_password(
    payload: ChangePasswordRequest,
    current_user: Annotated[User, Depends(get_current_user)],
    db: Annotated[AsyncSession, Depends(get_db)],
):
    try:
        await auth_service.change_password(
            db,
            current_user.id,
            payload.current_password,
            payload.new_password,
        )

        return {
            "message": "Password changed successfully."
        }

    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc),
        )


@router.post(
    "/reset-password",
    response_model=ResetPasswordResponse,
)
async def reset_password(
    payload: ResetPasswordRequest,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    try:
        await auth_service.reset_password(
            db=db,
            token=payload.token,
            new_password=payload.new_password,
        )

        return ResetPasswordResponse(
            message="Password has been reset successfully."
        )

    except InvalidPasswordResetTokenError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail={
                "code": exc.error_code,
                "message": exc.detail,
            },
        )

    except PasswordResetAccountUnavailableError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail={
                "code": exc.error_code,
                "message": exc.detail,
            },
        )


@router.post(
    "/validate-reset-token",
    response_model=ValidateResetTokenResponse,
)
async def validate_reset_token(
    payload: ValidateResetTokenRequest,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    try:
        await auth_service.validate_reset_token(
            db=db,
            token=payload.token,
        )

        return ValidateResetTokenResponse(
            valid=True,
            message="Reset token is valid.",
        )

    except InvalidPasswordResetTokenError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail={
                "code": exc.error_code,
                "message": exc.detail,
            },
        )

    except PasswordResetAccountUnavailableError as exc:
        raise HTTPException(
            status_code=exc.status_code,
            detail={
                "code": exc.error_code,
                "message": exc.detail,
            },
        )


@router.get("/roles")
async def get_my_roles(
    roles: Annotated[list, Depends(get_current_user_roles)],
):
    return [
        {
            "id": str(role.id),
            "name": role.name,
        }
        for role in roles
    ]

@router.get("/permissions")
async def get_my_permissions(
    permissions: Annotated[set, Depends(get_current_user_permissions)],
):
    return {
        "permissions": sorted(permissions)
    }