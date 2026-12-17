import logging
from email.message import EmailMessage
from email.utils import formataddr
from html import escape

import aiosmtplib

from app.core.config import settings

logger = logging.getLogger(__name__)

class EmailService:

    async def send_email( self, recipient: str, subject: str, text_content: str, html_content: str) -> None:

        message = EmailMessage()

        message["From"] = formataddr(
            (
                settings.mail_from_name,
                settings.mail_from,
            )
        )

        message["To"] = recipient
        message["Subject"] = subject

        message.set_content(text_content)
        message.add_alternative(
            html_content,
            subtype="html",
        )

        try:
            await aiosmtplib.send(
                message,
                hostname=settings.mail_host,
                port=settings.mail_port,
                username=settings.mail_username,
                password=settings.mail_password,
                start_tls=settings.mail_starttls,
                timeout=20,
            )

        except aiosmtplib.SMTPException:
            logger.exception("Failed to send email through SMTP.")
            raise

        except OSError:
            logger.exception("SMTP connection failed.")
            raise

    async def send_password_reset_email(
        self,
        recipient: str,
        reset_url: str,
    ) -> None:

        safe_url = escape(reset_url, quote=True)

        subject = "Reset Your StockGuard Password"

        text_content = f"""
Hello,

We received a request to reset your StockGuard account password.

Use the following link to create a new password:

{reset_url}

This link will expire in 15 minutes.

If you did not request this change, you can safely ignore this email.

StockGuard Security Team
"""

        html_content = f"""
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="
    margin: 0;
    padding: 30px 15px;
    background-color: #f4f4f4;
    font-family: Arial, sans-serif;
">
    <div style="
        max-width: 560px;
        margin: auto;
        padding: 35px;
        background-color: #ffffff;
        border-radius: 12px;
    ">
        <h1 style="
            color: #d9a928;
            margin-bottom: 25px;
        ">
            StockGuard
        </h1>

        <h2 style="color: #222222;">
            Reset Your Password
        </h2>

        <p style="
            color: #555555;
            line-height: 1.7;
        ">
            We received a request to reset your StockGuard
            account password.
        </p>

        <p style="
            color: #555555;
            line-height: 1.7;
        ">
            Click the button below to create a new password.
        </p>

        <div style="margin: 30px 0;">
            <a href="{safe_url}"
               target="_blank"
               rel="noopener noreferrer"
            style="
                display: inline-block;
                padding: 14px 28px;
                background-color: #d9a928;
                color: #111111;
                text-decoration: none;
                font-weight: bold;
                border-radius: 8px;
            ">
                Reset Password
            </a>
        </div>

        <p style="
            color: #777777;
            font-size: 14px;
        ">
            This link will expire in 15 minutes.
        </p>

        <p style="
            color: #777777;
            font-size: 14px;
            line-height: 1.6;
        ">
            If you did not request this change,
            you can safely ignore this email.
        </p>

        <hr style="
            border: none;
            border-top: 1px solid #eeeeee;
            margin: 30px 0;
        ">

        <p style="
            color: #999999;
            font-size: 12px;
            text-align: center;
        ">
            StockGuard Security Team
        </p>
    </div>
</body>
</html>
"""

        await self.send_email(
            recipient=recipient,
            subject=subject,
            text_content=text_content,
            html_content=html_content,
        )

    async def send_password_reset_confirmation(
        self,
        recipient: str,
    ) -> None:

        subject = "Your StockGuard Password Has Been Changed"

        text_content = """
Hello,

Your StockGuard account password has been successfully changed.

If you did not make this change, please contact your administrator immediately.

StockGuard Security Team
"""

        html_content = """
<!DOCTYPE html>
<html>
<body style="
    margin: 0;
    padding: 30px 15px;
    background-color: #f4f4f4;
    font-family: Arial, sans-serif;
">
    <div style="
        max-width: 560px;
        margin: auto;
        padding: 35px;
        background-color: #ffffff;
        border-radius: 12px;
    ">
        <h1 style="color: #d9a928;">StockGuard</h1>

        <h2 style="color: #222222;">
            Password Successfully Changed
        </h2>

        <p style="color: #555555; line-height: 1.7;">
            Your StockGuard account password has been
            successfully changed.
        </p>

        <p style="color: #555555; line-height: 1.7;">
            If you did not make this change,
            please contact your administrator immediately.
        </p>

        <hr style="
            border: none;
            border-top: 1px solid #eeeeee;
            margin: 30px 0;
        ">

        <p style="
            color: #999999;
            font-size: 12px;
            text-align: center;
        ">
            StockGuard Security Team
        </p>
    </div>
</body>
</html>
"""

        await self.send_email(
            recipient=recipient,
            subject=subject,
            text_content=text_content,
            html_content=html_content,
        )


email_service = EmailService()