from __future__ import annotations

from litestar import Litestar, get, post
from litestar.config.cors import CORSConfig
from litestar.di import Provide
import uvicorn

from app.schemas import ChatRequest, ChatResponse, HealthResponse
from app.services.chat_service import ChatService
from app.services.mistral_client import MistralChatClient
from app.settings import Settings, get_settings


def provide_settings() -> Settings:
    return get_settings()


def provide_chat_service(settings: Settings) -> ChatService:
    return ChatService(
        settings=settings,
        mistral_client=MistralChatClient(settings),
    )


@get("/health")
async def health(settings: Settings) -> HealthResponse:
    return HealthResponse(
        status="ok",
        model=settings.mistral_model,
        model_configured=settings.model_is_configured,
    )


@post("/api/chat")
async def chat(data: ChatRequest, chat_service: ChatService, settings: Settings) -> ChatResponse:
    answer, used_fallback = await chat_service.answer(data.message, data.history)
    return ChatResponse(
        answer=answer,
        model=settings.mistral_model,
        used_fallback=used_fallback,
    )


settings = get_settings()

app = Litestar(
    route_handlers=[health, chat],
    dependencies={
        "settings": Provide(provide_settings, use_cache=True, sync_to_thread=False),
        "chat_service": Provide(provide_chat_service, sync_to_thread=False),
    },
    cors_config=CORSConfig(
        allow_origins=settings.allowed_origins,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["*"],
    ),
)
