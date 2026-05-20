from __future__ import annotations

import os
from dataclasses import dataclass
from functools import lru_cache
from pathlib import Path
from dotenv import load_dotenv


PROJECT_ROOT = Path(__file__).resolve().parents[1]
ENV_PATH = PROJECT_ROOT / ".env"


def _as_bool(value: str | None, default: bool) -> bool:
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "y", "on"}


def _as_float(value: str | None, default: float) -> float:
    if value is None or value.strip() == "":
        return default
    return float(value)


def _as_int(value: str | None, default: int) -> int:
    if value is None or value.strip() == "":
        return default
    return int(value)


def _as_origins(value: str | None) -> list[str]:
    if not value:
        return ["http://127.0.0.1:5500", "http://localhost:5500"]
    return [origin.strip() for origin in value.split(",") if origin.strip()]


def _as_api_key(value: str | None) -> str | None:
    if value is None:
        return None

    key = value.strip().strip('"').strip("'")
    if not key or key == "your_mistral_api_key_here":
        return None

    # Handles accidental values like:
    # MISTRAL_API_KEY=mistral_api_key=xxxxx
    if key.lower().startswith("mistral_api_key="):
        key = key.split("=", maxsplit=1)[1].strip()

    return key or None


def _as_model(value: str | None) -> str:
    if value is None:
        return "mistral-small-latest"
    model = value.strip().strip('"').strip("'")
    return model or "mistral-small-latest"


@dataclass(frozen=True)
class Settings:
    mistral_api_key: str | None
    mistral_model: str
    mistral_temperature: float
    mistral_max_tokens: int
    mistral_request_timeout_seconds: int
    allowed_origins: list[str]
    enable_fallback: bool

    @property
    def model_is_configured(self) -> bool:
        return bool(self.mistral_api_key)


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    load_dotenv(ENV_PATH)
    return Settings(
        mistral_api_key=_as_api_key(os.getenv("MISTRAL_API_KEY")),
        mistral_model=_as_model(os.getenv("MISTRAL_MODEL")),
        mistral_temperature=_as_float(os.getenv("MISTRAL_TEMPERATURE"), 0.35),
        mistral_max_tokens=_as_int(os.getenv("MISTRAL_MAX_TOKENS"), 500),
        mistral_request_timeout_seconds=_as_int(
            os.getenv("MISTRAL_REQUEST_TIMEOUT_SECONDS"),
            30,
        ),
        allowed_origins=_as_origins(os.getenv("CHATBOT_ALLOWED_ORIGINS")),
        enable_fallback=_as_bool(os.getenv("CHATBOT_ENABLE_FALLBACK"), True),
    )
