import asyncio
import time
from datetime import UTC, datetime

from botocore.exceptions import ClientError
from redis.exceptions import RedisError
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.awss3 import s3_client
from app.core.config import settings
from app.core.redis import redis_client


class Health_Check:
    async def _check_database(self, db: AsyncSession) -> dict:
        start = time.perf_counter()

        try:
            await db.execute(text("SELECT 1"))

            latency_ms = round(
                (time.perf_counter() - start) * 1000
            )

            return {
                "status": "Operational",
                "metric": f"{latency_ms} ms",
            }

        except SQLAlchemyError:
            return {
                "status": "Down",
                "metric": "Unavailable",
            }


    async def _check_redis(self) -> dict:
        start = time.perf_counter()

        try:
            await redis_client.ping()

            latency_ms = round(
                (time.perf_counter() - start) * 1000
            )

            return {
                "status": "Operational",
                "metric": f"{latency_ms} ms",
            }

        except RedisError:
            return {
                "status": "Down",
                "metric": "Unavailable",
            }


    async def _check_storage(self) -> dict:
        start = time.perf_counter()

        try:
            await asyncio.to_thread(
                s3_client.head_bucket,
                Bucket=settings.aws_s3_bucket,
            )

            latency_ms = round(
                (time.perf_counter() - start) * 1000
            )

            return {
                "status": "Operational",
                "metric": f"{latency_ms} ms",
            }

        except ClientError:
            return {
                "status": "Down",
                "metric": "Unavailable",
            }


    async def _check_scheduler(self) -> dict:
        try:
            heartbeat = await redis_client.get(
                "scheduler:last_heartbeat"
            )

            if not heartbeat:
                return {
                    "status": "Down",
                    "metric": "No heartbeat",
                }

            heartbeat_time = datetime.fromisoformat(
                heartbeat
            )

            elapsed = (
                datetime.now(UTC) - heartbeat_time
            ).total_seconds()

            if elapsed < 120:
                return {
                    "status": "Operational",
                    "metric": "On time",
                }

            return {
                "status": "Degraded",
                "metric": f"Last heartbeat {int(elapsed // 60)}m ago",
            }

        except RedisError:
            return {
                "status": "Down",
                "metric": "Unavailable",
            }


    def _get_overall_status(self, services: dict) -> str:
        statuses = {
            service["status"]
            for service in services.values()
        }

        if "Down" in statuses:
            return "Service Degraded"

        if "Degraded" in statuses:
            return "Degraded"

        return "All Systems Operational"

health = Health_Check()