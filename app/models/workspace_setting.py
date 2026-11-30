import uuid
from datetime import datetime

from sqlalchemy import UUID, Boolean, DateTime, Integer, String, func
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class WorkspaceSetting(Base):
    __tablename__ = "workspace_settings"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        default=1,
    )

    # General
    workspace_name: Mapped[str] = mapped_column(
        String(150),
        nullable=False,
    )

    contact_email: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )

    timezone: Mapped[str] = mapped_column(
        String(50),
        nullable=False,
    )

    language: Mapped[str] = mapped_column(
        String(10),
        nullable=False,
    )

    date_format: Mapped[str] = mapped_column(
        String(30),
        nullable=False,
    )

    currency: Mapped[str] = mapped_column(
        String(10),
        nullable=False,
    )

    # Inventory
    default_warehouse_id: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True),
        nullable=True,
    )

    sku_prefix: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
    )

    low_stock_threshold: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        default=10,
    )

    prevent_negative_stock: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=True,
    )

    track_stock_movement: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=True,
    )

    reservation_expiry_minutes: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        default=15,
    )

    release_stock_on_cancel: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=True,
    )

    # Notifications
    low_stock_alerts: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=True,
    )

    booking_updates: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=True,
    )

    stock_adjustment_summary: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=True,
    )

    security_alerts: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=True,
    )

    alert_delivery: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
        default="IN_APP",
    )

    # Access & Security
    default_role_id: Mapped[uuid.UUID | None] = mapped_column(
        UUID(as_uuid=True),
        nullable=True,
    )

    session_timeout_minutes: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        default=30,
    )

    require_two_step_verification: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=False,
    )

    record_permission_changes: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=True,
    )

    # System
    activity_log_retention_days: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        default=90,
    )

    default_landing_page: Mapped[str] = mapped_column(
        String(50),
        nullable=False,
        default="dashboard",
    )

    show_demo_data: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=False,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )