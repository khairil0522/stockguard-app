from uuid import UUID

from pydantic import BaseModel, ConfigDict


class RoleCreate(BaseModel):
    name: str
    description: str | None = None


class RoleUpdate(BaseModel):
    name: str
    description: str | None = None


class RoleRead(BaseModel):
    id: UUID
    name: str
    description: str | None
    is_active: bool
    is_system: bool

    model_config = ConfigDict(from_attributes=True)

class RoleListResponse(BaseModel):
    items: list[RoleRead]
    page: int
    limit: int
    total: int
    total_pages: int

class RoleLOVResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    
    id: UUID
    name: str
