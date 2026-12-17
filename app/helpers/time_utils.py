from datetime import UTC, datetime, timedelta


def utc_now() -> datetime:
    return datetime.now(UTC)


def calculate_expiry(minutes: int) -> datetime:
    return utc_now() + timedelta(minutes=minutes)