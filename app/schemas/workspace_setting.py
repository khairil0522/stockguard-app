from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class WorkspaceSettingResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int

    # General
    workspace_name: str | None = Field(default=None, min_length=1, max_length=150)
    contact_email: EmailStr | None = None
    timezone: str | None = Field(default=None, max_length=50)
    language: Literal["en", "id"] | None = None
    date_format: Literal[
        "YYYY-MM-DD",
        "DD/MM/YYYY",
        "MM/DD/YYYY"
    ] | None = None
    currency: Literal["IDR", "USD", "SGD"] | None = None

    # Inventory
    default_warehouse_id: UUID | None
    sku_prefix: str | None = Field(default=None, min_length=1, max_length=20)
    low_stock_threshold: int | None = Field(default=None, ge=0)
    prevent_negative_stock: bool | None = None
    track_stock_movement: bool | None = None
    reservation_expiry_minutes: int | None = Field(default=None, gt=0)
    release_stock_on_cancel: bool | None = None

    # Notifications
    low_stock_alerts: bool
    booking_updates: bool
    stock_adjustment_summary: bool
    security_alerts: bool
    alert_delivery: Literal["IN_APP", "EMAIL", "BOTH"] | None = None

    # Access & Security
    default_role_id: UUID | None
    session_timeout_minutes: int
    require_two_step_verification: bool
    record_permission_changes: bool

    # System
    activity_log_retention_days: int
    default_landing_page: str
    show_demo_data: bool

    created_at: datetime
    updated_at: datetime


class WorkspaceSettingUpdate(BaseModel):
    # General
    workspace_name: str | None = Field(default=None, min_length=1, max_length=150)
    contact_email: EmailStr | None = None
    timezone: str | None = Field(default=None, max_length=50)
    language: Literal["en", "id"] | None = None
    date_format: Literal[
        "YYYY-MM-DD",
        "DD/MM/YYYY",
        "MM/DD/YYYY"
    ] | None = None
    currency: Literal["IDR", "USD", "SGD"] | None = None

    # Inventory
    default_warehouse_id: UUID | None = None
    sku_prefix: str | None = None
    low_stock_threshold: int | None = Field(default=None, ge=0)
    prevent_negative_stock: bool | None = None
    track_stock_movement: bool | None = None
    reservation_expiry_minutes: int | None = Field(default=None, gt=0)
    release_stock_on_cancel: bool | None = None

    # Notifications
    low_stock_alerts: bool | None = None
    booking_updates: bool | None = None
    stock_adjustment_summary: bool | None = None
    security_alerts: bool | None = None
    alert_delivery: str | None = None

    # Access & Security
    default_role_id: UUID | None = None
    session_timeout_minutes: int | None = Field(default=None, gt=0)
    require_two_step_verification: bool | None = None
    record_permission_changes: bool | None = None

    # System
    activity_log_retention_days: int | None = Field(default=None, gt=0)
    default_landing_page: str | None = None
    show_demo_data: bool | None = None