from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    database_url: str
    redis_url: str

    #jwt
    access_token_expire_minutes: int
    jwt_secret_key: str
    jwt_algorithm: str

    #aws
    aws_access_key_id: str
    aws_secret_access_key: str
    aws_region: str
    aws_s3_bucket: str

    # Email
    mail_host: str
    mail_port: int = 587
    mail_username: str
    mail_password: str
    mail_from: str
    mail_from_name: str = "StockGuard"
    mail_starttls: bool = True

    # FE
    frontend_base_url: str = "http://localhost:5173"

    # Timer
    reservation_expiry_minutes: int = 15
    scheduler_heart_beat: int = 60
    password_reset_expiry_minutes: int = 15

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

settings = Settings()