
from pydantic import BaseModel, Field


class LoginRequest(BaseModel):
    username: str
    password: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str


class UserMeResponse(BaseModel):
    id: str
    username: str
    email: str
    full_name: str
    is_active: bool
    avatar_key: str | None = None
    avatar_color: str | None = None

    phone_number: str | None = None
    address: str | None = None
    company_name: str | None = None


class UpdateProfileRequest(BaseModel):
    # General Profile
    full_name: str | None = Field(default=None, max_length=150)

    # Avatar
    avatar_key: str | None = Field(default=None, max_length=50)
    avatar_color: str | None = Field(default=None, max_length=20)

    # Customer Profile
    phone_number: str | None = Field(default=None, max_length=20)
    address: str | None = Field(default=None, max_length=255)
    company_name: str | None = Field(default=None, max_length=150)


class RegisterRequest(BaseModel):
    username: str
    email: str
    full_name: str
    password: str
    phone_number: str | None = None
    address: str | None = None
    company_name: str | None = None


class RegisterResponse(BaseModel):
    access_token: str
    token_type: str
    username: str


class ChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str = Field(min_length=8)


class ForgotPasswordRequest(BaseModel):
    email: str


class ForgotPasswordResponse(BaseModel):
    message: str


class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str = Field(min_length=8)


class ResetPasswordResponse(BaseModel):
    message: str


class ValidateResetTokenRequest(BaseModel):
    token: str


class ValidateResetTokenResponse(BaseModel):
    valid: bool
    message: str