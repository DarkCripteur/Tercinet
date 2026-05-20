from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class CatalogueItem:
    name: str
    category: str
    price: str
    description: str
    style_slug: str
    compatible_hair_types: tuple[str, ...] = ()


CATALOGUE: tuple[CatalogueItem, ...] = (
    CatalogueItem(
        name="Nattes",
        category="Protecteur",
        price="A partir de 15 000 FCFA",
        description="Look chic, leger et feminin pour sorties, vacances et occasions.",
        style_slug="nattes",
        compatible_hair_types=("courts", "mi-longs", "longs", "naturels", "crépus", "défrisés"),
    ),
    CatalogueItem(
        name="Arabe",
        category="Evenement",
        price="A partir de 12 000 FCFA",
        description="Un chignon volumineux, elegant et parfait pour une ceremonie.",
        style_slug="chignon-afro",
        compatible_hair_types=(
            "lisses",
            "bouclés",
            "frisés",
            "épais",
            "noirs",
            "bruns",
            "longs",
            "mi-longs",
        ),
    ),
    CatalogueItem(
        name="Tissage",
        category="Premium",
        price="A partir de 18 000 FCFA",
        description="Confort, volume maitrise et rendu naturel pour longue tenue.",
        style_slug="knotless",
        compatible_hair_types=(
            "lisses",
            "bouclés",
            "frisés",
            "défrisés",
            "naturels",
            "synthétiques",
            "longs",
            "mi-longs",
            "courts",
            "crépus",
        ),
    ),
    CatalogueItem(
        name="Tsuist",
        category="Volume",
        price="A partir de 12 000 FCFA",
        description="Pose soignee pour un resultat elegant, souple et facile a porter.",
        style_slug="tissage",
        compatible_hair_types=(
            "naturels",
            "crépus",
            "frisés",
            "bouclés",
            "épais",
            "longs",
            "mi-longs",
            "courts",
        ),
    ),
    CatalogueItem(
        name="Perruque Frontale",
        category="Luxe",
        price="A partir de 20 000 FCFA",
        description="Ajustement, fixation frontale et finition naturelle.",
        style_slug="perruque-frontale",
        compatible_hair_types=("courts", "mi-longs", "longs", "naturels", "crépus", "défrisés"),
    ),
    CatalogueItem(
        name="Passion twists",
        category="Tendance",
        price="A partir de 17 000 FCFA",
        description="Twists souples, modernes et faciles a porter au quotidien.",
        style_slug="passion-twists",
        compatible_hair_types=("mi-longs", "longs", "naturels", "crépus", "défrisés"),
    ),
    CatalogueItem(
        name="Faux locks",
        category="Protecteur",
        price="A partir de 18 000 FCFA",
        description="Effet locks stylise, protecteur et elegant sans engagement permanent.",
        style_slug="faux-locks",
    ),
    CatalogueItem(
        name="Natural locks",
        category="Naturel",
        price="A partir de 16 000 FCFA",
        description="Un style naturel, affirme et soigne pour sublimer la texture.",
        style_slug="natural-locks",
    ),
    CatalogueItem(
        name="Bora braids",
        category="Boheme",
        price="A partir de 22 000 FCFA",
        description="Des braids legeres avec une finition feminine et raffinee.",
        style_slug="bora-braids",
    ),
    CatalogueItem(
        name="Micro twists",
        category="Precision",
        price="A partir de 25 000 FCFA",
        description="Twists fins, detailles et durables pour un rendu tres soigne.",
        style_slug="micro-twists",
    ),
    CatalogueItem(
        name="Cordans tressés",
        category="Artisan",
        price="A partir de 20 000 FCFA",
        description="Démo de tresses structurées et finition contrôlée.",
        style_slug="cordans",
    ),
    CatalogueItem(
        name="Finition dynamique",
        category="Motion",
        price="A partir de 22 000 FCFA",
        description="Exemple de coiffure tressee en mouvement.",
        style_slug="video-tresses",
    ),
)


def format_catalogue_for_prompt() -> str:
    lines = ["Catalogue actuel a utiliser pour les questions sur les coiffures et prix:"]
    for item in CATALOGUE:
        hair_types = ""
        if item.compatible_hair_types:
            hair_types = f" Types de cheveux compatibles: {', '.join(item.compatible_hair_types)}."
        lines.append(
            f"- {item.name} ({item.category}) : {item.price}. {item.description}{hair_types}",
        )
    return "\n".join(lines)
