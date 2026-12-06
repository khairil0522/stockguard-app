from uuid import UUID

from pydantic import BaseModel


class RolePermissionAssign(BaseModel):
    permission_ids: list[UUID]


class RolePermissionRemove(BaseModel):
    permission_ids: list[UUID]


class RolePermissionRead(BaseModel):
    permission_id: UUID
    permission_code: str
    assigned: bool

class RolePRead(BaseModel):
    id: UUID
    name: str
    description: str | None = None
    permissions: int

class RolePermissionListResponse(BaseModel):
    items: list[RolePRead]
    page: int
    limit: int
    total: int
    total_pages: int