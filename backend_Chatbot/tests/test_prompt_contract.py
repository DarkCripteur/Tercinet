from app.catalogue import format_catalogue_for_prompt
from app.services.chat_service import load_system_prompt


def test_prompt_contains_required_identity_rules() -> None:
    prompt = load_system_prompt()

    assert "Maison des Tresses" in prompt
    assert "Tercinet Coiffure" in prompt
    assert "YokkuteLabs" in prompt
    assert "salutations" in prompt.lower()


def test_catalogue_contains_prices_used_by_chatbot() -> None:
    catalogue = format_catalogue_for_prompt()

    assert "Nattes" in catalogue
    assert "15 000 FCFA" in catalogue
    assert "Perruque frontale" in catalogue
    assert "20 000 FCFA" in catalogue
