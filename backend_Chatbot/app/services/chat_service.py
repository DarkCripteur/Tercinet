from __future__ import annotations

import logging
from pathlib import Path

from app.catalogue import format_catalogue_for_prompt
from app.schemas import ChatMessage
from app.services.mistral_client import MistralChatClient
from app.settings import Settings


PROMPT_PATH = Path(__file__).resolve().parents[1] / "prompts" / "system_prompt.md"
logger = logging.getLogger(__name__)


class ChatService:
    def __init__(self, settings: Settings, mistral_client: MistralChatClient) -> None:
        self._settings = settings
        self._mistral_client = mistral_client

    async def answer(self, message: str, history: list[ChatMessage]) -> tuple[str, bool]:
        if not self._mistral_client.is_configured:
            if self._settings.enable_fallback:
                return _fallback_answer(message), True
            raise RuntimeError("Mistral model is not configured.")

        messages = self._build_messages(message, history)
        try:
            answer = await self._mistral_client.complete(messages)
            return answer, False
        except Exception:
            logger.exception("Mistral completion failed.")
            if self._settings.enable_fallback:
                return _fallback_answer(message), True
            raise

    def _build_messages(self, message: str, history: list[ChatMessage]) -> list[dict[str, str]]:
        system_prompt = load_system_prompt()
        messages: list[dict[str, str]] = [{"role": "system", "content": system_prompt}]

        for item in history[-12:]:
            messages.append({"role": item.role, "content": item.content})

        messages.append({"role": "user", "content": message})
        return messages


def load_system_prompt() -> str:
    prompt = PROMPT_PATH.read_text(encoding="utf-8").strip()
    return f"{prompt}\n\n{format_catalogue_for_prompt()}"


def _fallback_answer(message: str) -> str:
    normalized = message.lower()
    if any(term in normalized for term in ("bonjour", "salut", "hello", "bonsoir")):
        return (
            "Bonjour et bienvenue chez Maison des Tresses. "
            "Je suis ravie de vous aider a choisir une coiffure, connaitre les prix "
            "ou preparer votre rendez-vous."
        )
    if "develop" in normalized or "développ" in normalized or "qui t'a" in normalized:
        return "J'ai ete developpe par l'entreprise YokkuteLabs."
    if "catalogue" in normalized or "prix" in normalized or "tarif" in normalized:
        return format_catalogue_for_prompt()
    if "maison des tresses" in normalized:
        return (
            "Maison des Tresses / Tercinet Coiffure est un espace dedie aux coiffures "
            "feminines: tresses, tissages, perruques et conseils capillaires."
        )
    return (
        "Je peux vous aider sur le catalogue, les prix, le choix d'une coiffure ou "
        "la reservation. Quelle information souhaitez-vous ?"
    )
