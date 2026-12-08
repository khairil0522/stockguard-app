from uuid import UUID

from pydantic import BaseModel, ConfigDict


class UserRoleRead(BaseModel):
    id: UUID
    name: str


class UserRead(BaseModel):
    id : UUID
    username : str
    full_name : str
    roles : list[UserRoleRead]
    is_active : bool
    is_block : bool


class UserDetailRead(BaseModel):
    id: UUID
    username: str
    email: str
    full_name: str
    roles: list[str]
    is_active: bool


class UserCreate(BaseModel):
    username: str
    email: str
    full_name: str
    password: str
    role_id: UUID
    phone_number: str | None = None
    address: str | None = None
    company_name: str | None = None


class UserUpdate(BaseModel):
    full_name: str | None = None
    phone_number: str | None = None
    address: str | None = None
    company_name: str | None = None
    password: str | None = None


class UserRoleUpdate(BaseModel):
    role_id: UUID
    reason: str | None = None


class UserLOVResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    
    id: UUID
    full_name: str


class UserListResponse(BaseModel):
    items: list[UserRead]
    page: int
    limit: int
    total: int
    total_pages: int


class UserPasswordChange(BaseModel):
    current_password: str
    new_password: str


class UserPasswordReset(BaseModel):
    token: str
    new_password: str
