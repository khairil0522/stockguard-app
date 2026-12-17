from datetime import datetime
from uuid import UUID

from sqlalchemy import select, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.helpers.time_utils import utc_now
from app.models.password_reset_token import PasswordResetToken

now = utc_now()

class PasswordResetRepository:

    async def invalidate_user_tokens(
        self,
        db: AsyncSession,
        user_id: UUID,
    ) -> None:

        await db.execute(
            update(PasswordResetToken)
            .where(
                PasswordResetToken.user_id == user_id,
                PasswordResetToken.used_at.is_(None),
                PasswordResetToken.expires_at > now,
            )
            .values(
                used_at=now
            )
        )

        await db.flush()

    async def create(
        self,
        db: AsyncSession,
        user_id: UUID,
        token_hash: str,
        expires_at: datetime,
    ) -> PasswordResetToken:

        reset_token = PasswordResetToken(
            user_id=user_id,
            token_hash=token_hash,
            expires_at=expires_at,
        )

        db.add(reset_token)

        await db.flush()

        return reset_token

    async def get_valid_token(
        self,
        db: AsyncSession,
        token_hash: str
    ) -> PasswordResetToken | None:

        return await db.scalar(
            select(PasswordResetToken)
            .where(
                PasswordResetToken.token_hash == token_hash,
                PasswordResetToken.used_at.is_(None),
                PasswordResetToken.expires_at > now,
            )
            .with_for_update()
        )


password_reset_repository = PasswordResetRepository()