import os
from typing import List, Union
from pydantic import AnyHttpUrl, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "GOHOP Mobility Engine"
    API_V1_STR: str = "/api/v1"
    DEBUG: bool = True
    ENVIRONMENT: str = "development"

    # CORS
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:19000",
        "http://localhost:19006",
        "http://10.0.2.2:8000",
        "exp://localhost:19000",
        "*",
    ]

    # JWT Security
    SECRET_KEY: str = "gohop-super-secure-jwt-secret-key-change-in-production-2026"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24 hours for dev comfort
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # Database
    POSTGRES_SERVER: str = "localhost"
    POSTGRES_PORT: int = 5432
    POSTGRES_USER: str = "postgres"
    POSTGRES_PASSWORD: str = "password"
    POSTGRES_DB: str = "gohop_db"
    
    # Defaults to SQLite if postgres is not yet spun up
    DATABASE_URL: str = "sqlite+aiosqlite:///./gohop.db"
    SYNC_DATABASE_URL: str = "sqlite:///./gohop.db"

    # Services
    PAYMENT_PROVIDER: str = "mock"
    ENABLE_MOCK_LOCATION_BROADCAST: bool = True

    # SMS Gateway (MSG91)
    MSG91_AUTH_KEY: str = ""
    MSG91_TEMPLATE_ID: str = ""
    MSG91_SENDER_ID: str = "GOHOP"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="allow",
    )

settings = Settings()
