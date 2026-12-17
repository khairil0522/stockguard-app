from datetime import UTC, datetime
from functools import wraps

from apscheduler.schedulers.asyncio import AsyncIOScheduler

from app.core.config import settings
from app.core.redis import redis_client
from app.scheduler.booking_scheduler import process_expired_bookings


async def scheduler_heartbeat():
    await redis_client.set(
        "scheduler:last_heartbeat",
        datetime.now(UTC).isoformat(),
    )


def log_scheduler(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print(">>> Starting StockGuard Scheduler...")

        result = func(*args, **kwargs)

        print(">>> StockGuard Scheduler started.")

        return result

    return wrapper


scheduler = AsyncIOScheduler()


@log_scheduler
async def start_scheduler():
    print(">>> REGISTERING EXPIRED BOOKING JOB")

    scheduler.add_job(
        process_expired_bookings,
        "interval",
        seconds=settings.scheduler_heart_beat,
    )

    scheduler.add_job(
        scheduler_heartbeat,
        "interval",
        seconds=settings.scheduler_heart_beat,
        id="scheduler_heartbeat",
        replace_existing=True,
    )

    print(">>> JOBS REGISTERED")

    scheduler.start()

    await scheduler_heartbeat()

    print(">>> SCHEDULER STARTED")