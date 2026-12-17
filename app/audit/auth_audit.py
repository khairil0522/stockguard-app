from app.services.audit_log_service import AuditLogService


class AuthAudit:

    def __init__(self, db):
        self.db = db


    async def login_failed_system(self, username):
        await AuditLogService.log(
            self.db,
            actor_type="SYSTEM",
            event_type="SECURITY",
            action="LOGIN_FAILED",
            entity_type="USER",
            description="Login failed: invalid username or password",
            severity="LOW",
            event_metadata={
                "username": username,
            },
        )


    async def login_failed_user(self, user_id, username):
        await AuditLogService.log(
            self.db,
            actor_type="USER",
            user_id=user_id,
            event_type="SECURITY",
            action="LOGIN_FAILED",
            entity_type="USER",
            entity_id=user_id,
            description="Login failed: invalid username or password",
            severity="LOW",
            event_metadata={
                "username": username,
            },
        )


    async def login_success(self, user_id, username):
        await AuditLogService.log(
            self.db,
            actor_type="USER",
            user_id=user_id,
            event_type="SECURITY",
            action="LOGIN_SUCCESS",
            entity_type="USER",
            entity_id=user_id,
            description=f"User {username} logged in successfully",
            severity="INFO",
        )


    async def register(self, user_id, username):
        await AuditLogService.log(
            self.db,
            actor_type="USER",
            user_id=user_id,
            event_type="ACTIVITY",
            action="REGISTER_USER",
            entity_type="USER",
            entity_id=user_id,
            description=f"User {username} registered",
        )


    async def register_failed(self, username, reason):
        await AuditLogService.log(
            self.db,
            actor_type="SYSTEM",
            event_type="SECURITY",
            action="REGISTER_FAILED",
            entity_type="USER",
            description="User registration failed",
            severity="LOW",
            event_metadata={
                "username": username,
                "reason": reason,
            },
        )


    async def password_changed(self, user_id, username):
        await AuditLogService.log(
            self.db,
            actor_type="USER",
            user_id=user_id,
            event_type="SECURITY",
            action="PASSWORD_CHANGED",
            entity_type="USER",
            entity_id=user_id,
            description=f"User {username} changed their password",
            severity="INFO",
        )


    async def password_change_failed(self, user_id, username, reason):
        await AuditLogService.log(
            self.db,
            actor_type="USER",
            user_id=user_id,
            event_type="SECURITY",
            action="PASSWORD_CHANGE_FAILED",
            entity_type="USER",
            entity_id=user_id,
            description="User password change failed",
            severity="LOW",
            event_metadata={
                "username": username,
                "reason": reason,
            },
        )        

    async def password_reset_requested(self, user_id, username):
        await AuditLogService.log(
            self.db,
            actor_type="SYSTEM",
            user_id=user_id,
            event_type="SECURITY",
            action="PASSWORD_RESET_REQUESTED",
            entity_type="USER",
            entity_id=user_id,
            description="Password reset requested",
            severity="INFO",
            event_metadata={
                "username": username,
            },
        )

    async def password_reset_completed(self, user_id, username):
        await AuditLogService.log(
            self.db,
            actor_type="USER",
            user_id=user_id,
            event_type="SECURITY",
            action="PASSWORD_RESET_COMPLETED",
            entity_type="USER",
            entity_id=user_id,
            description="User password reset successfully",
            severity="INFO",
            event_metadata={
                "username": username,
            },
        )

    async def password_reset_failed(self, user_id, username, reason):
        await AuditLogService.log(
            self.db,
            actor_type="USER",
            user_id=None,
            event_type="SECURITY",
            action="PASSWORD_RESET_FAILED",
            entity_type="USER",
            entity_id=user_id,
            description="Password reset failed",
            severity="LOW",
            event_metadata={
                "username": None,
                "reason": "INVALID_OR_EXPIRED_TOKEN",
            },
        )