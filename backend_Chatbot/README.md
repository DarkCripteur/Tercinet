# Backend Chatbot - Tercinet / Maison des Tresses

Backend Litestar pour connecter le chatbot du site a un modele Mistral.

## Objectif

- Recevoir les questions du widget chatbot.
- Injecter un prompt systeme strict et maintenable.
- Appeler Mistral via le SDK officiel.
- Renvoyer une reponse courte, chaleureuse et orientee client.

## Structure

```text
backend_Chatbot/
  app/
    main.py                    # Application Litestar et routes HTTP
    settings.py                # Configuration par variables d'environnement
    schemas.py                 # Schemas de requete/reponse
    catalogue.py               # Catalogue coiffures utilise dans le prompt
    prompts/system_prompt.md   # Prompt systeme de reference
    services/
      chat_service.py          # Orchestration prompt + historique + modele
      mistral_client.py        # Client Mistral isole
  tests/
    test_prompt_contract.py    # Verifie les contraintes critiques du prompt
  .env.example                 # Exemple de configuration locale
  pyproject.toml               # Dependances Python
```

## Installation

```bash
cd backend_Chatbot
python -m venv .venv
.venv\Scripts\activate
pip install -e ".[dev]"
copy .env.example .env
```

Renseigner ensuite `MISTRAL_API_KEY` dans `.env`.

## Demarrage

```bash
litestar --app app.main:app run --reload --host 127.0.0.1 --port 8000
uvicorn app.main:app --reload --port 4500 # disponible sur ce poste de travail en local
```

Endpoints principaux :

- `GET /health` : verifier l'etat du backend.
- `POST /api/chat` : envoyer une question au modele.

Exemple de payload :

```json
{
  "message": "Bonjour, c'est quoi la maison des tresses ?",
  "history": []
}
```

## Notes d'architecture

Le prompt systeme est separe du code pour pouvoir l'ajuster sans toucher a
l'orchestration backend. Le catalogue est dans `catalogue.py` pour eviter que
les prix soient disperses dans plusieurs chaines de texte.

La version actuelle suppose l'API Mistral distante. Si le modele doit tourner en
local via Ollama, vLLM, llama.cpp ou un endpoint OpenAI-compatible, il faudra
remplacer uniquement `services/mistral_client.py`.
