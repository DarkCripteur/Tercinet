from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, Field


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"] = Field(
        description="Role du message dans l'historique expose au modele.",
    )
    content: str = Field(min_length=1, max_length=2000)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=2000)
    history: list[ChatMessage] = Field(default_factory=list, max_length=12)


class ChatResponse(BaseModel):
    answer: str
    model: str
    used_fallback: bool = False


class HealthResponse(BaseModel):
    status: Literal["ok"]
    model: str
    model_configured: bool
