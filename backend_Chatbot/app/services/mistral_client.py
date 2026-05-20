from __future__ import annotations

import asyncio
from typing import Any

from app.settings import Settings

try:
    from mistralai import Mistral
except ImportError:  # pragma: no cover - compatibilite avec certains SDKs
    from mistralai.client import Mistral  # type: ignore[no-redef]


class MistralChatClient:
    def __init__(self, settings: Settings) -> None:
        self._settings = settings
        self._client = Mistral(api_key=settings.mistral_api_key) if settings.mistral_api_key else None

    @property
    def is_configured(self) -> bool:
        return self._client is not None

    async def complete(self, messages: list[dict[str, str]]) -> str:
        if self._client is None:
            raise RuntimeError("MISTRAL_API_KEY is not configured.")

        complete_async = getattr(self._client.chat, "complete_async", None)
        if complete_async is not None:
            response = await asyncio.wait_for(
                complete_async(**self._completion_kwargs(messages)),
                timeout=self._settings.mistral_request_timeout_seconds,
            )
        else:
            response = await asyncio.wait_for(
                asyncio.to_thread(self._complete_sync, messages),
                timeout=self._settings.mistral_request_timeout_seconds,
            )
        return _extract_content(response)

    def _complete_sync(self, messages: list[dict[str, str]]) -> Any:
        assert self._client is not None
        return self._client.chat.complete(**self._completion_kwargs(messages))

    def _completion_kwargs(self, messages: list[dict[str, str]]) -> dict[str, Any]:
        return {
            "model": self._settings.mistral_model,
            "messages": messages,
            "temperature": self._settings.mistral_temperature,
            "max_tokens": self._settings.mistral_max_tokens,
        }


def _extract_content(response: Any) -> str:
    content = response.choices[0].message.content
    if isinstance(content, str):
        return content.strip()
    if isinstance(content, list):
        text_parts = []
        for item in content:
            if isinstance(item, dict) and item.get("type") == "text":
                text_parts.append(str(item.get("text", "")))
            elif hasattr(item, "text"):
                text_parts.append(str(item.text))
        return "\n".join(part for part in text_parts if part).strip()
    return str(content).strip()
