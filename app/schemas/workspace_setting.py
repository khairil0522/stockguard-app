from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict


class WorkspaceSettingResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int

    # General
    workspace_name: str
    contact_email: str
    timezone: str
    language: str
    date_format: str
    currency: str

    # Inventory
    default_warehouse_id: UUID | None
    sku_prefix: str
    low_stock_threshold: int
    prevent_negative_stock: bool
    track_stock_movement: bool
    reservation_expiry_minutes: int
    release_stock_on_cancel: bool

    # Notifications
    low_stock_alerts: bool
    booking_updates: bool
    stock_adjustment_summary: bool
    security_alerts: bool
    alert_delivery: str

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
    workspace_name: str | None = None
    contact_email: str | None = None
    timezone: str | None = None
    language: str | None = None
    date_format: str | None = None
    currency: str | None = None

    # Inventory
    default_warehouse_id: UUID | None = None
    sku_prefix: str | None = None
    low_stock_threshold: int | None = None
    prevent_negative_stock: bool | None = None
    track_stock_movement: bool | None = None
    reservation_expiry_minutes: int | None = None
    release_stock_on_cancel: bool | None = None

    # Notifications
    low_stock_alerts: bool | None = None
    booking_updates: bool | None = None
    stock_adjustment_summary: bool | None = None
    security_alerts: bool | None = None
    alert_delivery: str | None = None

    # Access & Security
    default_role_id: UUID | None = None
    session_timeout_minutes: int | None = None
    require_two_step_verification: bool | None = None
    record_permission_changes: bool | None = None

    # System
    activity_log_retention_days: int | None = None
    default_landing_page: str | None = None
    show_demo_data: bool | None = None