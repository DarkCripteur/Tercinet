# Documentation des Commentaires en Français - Tercinet Coiffure

## Vue d'ensemble du projet
Ce fichier résume les commentaires en français ajoutés à tout le projet Tercinet Coiffure.

---

## 📄 index.html - Page d'accueil
**Commentaires principaux:**
- HEAD : Meta encodage, viewport, titre, favicon, polices Google Fonts, styles
- HEADER : Logo, titre du salon, navigation, menu hamburger
- MAIN : Hero section, galerie des coiffures, section conseil
- FOOTER : Liens rapides, formulaire newsletter, contact
- CHAT WIDGET : Bulle flottante pour l'assistant chatbot

**Sections commentées:**
```
<!-- EN-TÊTE -->
<!-- NAVIGATION -->
<!-- CONTENU PRINCIPAL -->
<!-- PIED DE PAGE -->
<!-- CHAT WIDGET FLOTTANT -->
```

---

## 📄 pages/contact.html - Page de réservation
**Commentaires principaux:**
- HEAD : Meta, title, favicon, polices
- HEADER : Navigation commune à toutes les pages
- SECTION HERO : Titre et description
- FORMULAIRE : 
  - Nombre de personnes (select)
  - Champs de modèle pour chaque personne (généré dynamiquement par JavaScript)
  - Champs : nom, téléphone, quartier
  - Bouton d'envoi
- SIDEBAR : Aide avec liens vers chatbot
- FOOTER : Navigation et contact
- CHAT WIDGET : Assistant disponible

**Nouvelles fonctionnalités commentées:**
- `<!-- Nombre de personnes pour la reservation -->` 
- `<!-- Conteneur pour les modeles de chaque personne (genere dynamiquement) -->`

---

## 📄 pages/coiffures.html - Catalogue des coiffures
**Structure commentée:**
- HEAD : Métadonnées
- HEADER : Navigation commune
- HERO : Titre page "Nos Coiffures"
- MAIN : 
  - Barre de recherche et filtrage
  - Grille de produits avec images
  - Descriptions et prix
- FOOTER : Navigation
- CHAT WIDGET : Assistant

---

## 📄 pages/conseils.html - Conseils de coiffure
**Structure commentée:**
- HEAD : Métadonnées  
- HEADER : Navigation
- HERO : Titre "Conseils de coiffure"
- MAIN : Articles de conseils en grid
- FOOTER : Navigation
- CHAT WIDGET : Assistant

---

## 📄 pages/chatbot.html - Page dédiée au chatbot
**Structure commentée:**
- HEAD : Métadonnées
- HEADER : Navigation
- HERO : Titre "Assistant coiffure"
- MAIN : Interface full-width du chatbot
- FOOTER : Navigation
- CHAT WIDGET : Assistant (plus grand que version widget)

---

## 🎨 style.css - Feuille de styles
**Sections commentées en français:**

### Variables et Reset
```css
/* VARIABLES DE COULEUR */
:root {
  --bg: #0a0a0a;
  --surface: #141414;
  --text: #f5f1eb;
  --gold: #d4af7f;
}

/* RESET CSS */
* { box-sizing: border-box; }
body { /* Style de base */ }
```

### En-tête et Navigation
```css
/* CONTENEUR PRINCIPAL */
.app-container { /* Structure flexible */ }

/* EN-TÊTE */
.site-header { /* Barre navigation fixe */ }

/* SECTION MARQUE */
.brand-section { /* Logo et titre */ }

/* BOUTON MENU HAMBURGER */
.menu-toggle { /* Apparait sur mobile */ }

/* LIEN NAVIGATION */
.nav-btn { /* Style des liens menu */ }
```

### Formulaire de Réservation
```css
/* FORMULAIRE DE RESERVATION */
.booking-form { /* Conteneur formulaire */ }

/* ETIQUETTE DU FORMULAIRE */
.booking-form label { /* Style des labels */ }

/* CHAMPS DE SAISIE */
.booking-form input,
.booking-form select { /* Inputs et selects */ }

/* SELECT DU FORMULAIRE */
.booking-form select { /* Listes deroulantes */ }

/* FOCUS DU FORMULAIRE */
.booking-form input:focus { /* Remplace bleu par gold */ }

/* BOUTON ENVOYER */
.form-submit { /* Bouton en couleur gold */ }
```

### Chat Widget
```css
/* CHAT WIDGET FLOTTANT */
.chat-widget { /* Bulle flottante */ }

/* BULLE DE CHAT */
.chat-bubble { /* Bouton pour ouvrir */ }

/* MESSAGES DE CHAT */
.message { /* Style des messages */ }
```

### Responsive Design
```css
/* RESPONSIVE MOBILE */
@media (max-width: 768px) {
  /* Affichage du menu hamburger */
  /* Masquage de la navigation horizontale */
  /* Adaptation du formulaire */
}

/* RESPONSIVE TABLET */
@media (max-width: 1024px) {
  /* Ajustements layout */
}
```

---

## 📜 script.js - Logique JavaScript
**Sections commentées en français:**

### Imports et Variables
```javascript
// IMPORTATION D'UNE FONCTION EXTERNE
import { getBotResponse } from './api/chatbot.js';

// BASE DE DONNÉES DU CATALOGUE
const catalogue = [...]

// RÉCUPÉRATION DES ÉLÉMENTS HTML
const bookingForm = document.getElementById('bookingForm');
```

### Gestion Multi-Personnes
```javascript
// GESTION DU FORMULAIRE MULTI-PERSONNES
const modelesOptions = [
  { value: 'nattes-bohemes', label: 'Nattes bohemes' },
  // ... autres modeles
];

// Gestionnaire pour la selection du nombre de personnes
if (bookingForm) {
  const quantitySelect = document.getElementById('quantitySelect');
  const modelsContainer = document.getElementById('modelsContainer');
  
  quantitySelect.addEventListener('change', (e) => {
    // Genere un champ pour chaque personne
  });
}
```

### Menu Hamburger Mobile
```javascript
// MENU HAMBURGER MOBILE
// - bascule la classe `.active` sur le conteneur
// - met à jour `aria-expanded` pour l'accessibilité
// - le CSS gère l'animation avec `max-height`
if (menuToggle && navButtons) {
  menuToggle.addEventListener('click', () => {
    navButtons.classList.toggle('active');
  });
}
```

### Chat et Messages
```javascript
// FONCTION POUR AJOUTER UN MESSAGE DANS LE CHAT
function addMessage(text, sender) {
  const message = document.createElement('div');
  message.className = `message ${sender}`;
  message.textContent = text;
  chatWindow.appendChild(message);
}

// FONCTION DES BOUTONS RAPIDES
function sendQuickMessage(text) {
  addMessage(text, 'user');
  setTimeout(() => {
    addMessage(getBotResponse(text), 'bot');
  }, 600);
}
```

### Catalogue et Filtrage
```javascript
// CATALOGUE DES PRODUITS
if (catalogueGrid) {
  function renderCatalogue() {
    const query = searchInput.value.trim().toLowerCase();
    const filter = filterSelect.value;
    // Filtrage et affichage des produits
  }
}
```

### Formulaire de Réservation
```javascript
// GESTION DES RESERVATIONS
if (bookingForm) {
  bookingForm.addEventListener('submit', event => {
    event.preventDefault();
    
    // Recupere tous les modeles pour chaque personne
    const models = [];
    for (let i = 1; i <= parseInt(quantity, 10); i++) {
      models.push(document.getElementById(`model-${i}`).value);
    }
    
    // Verification et envoi
    if (/* tous les champs completés */) {
      alert('Votre demande a été envoyée');
      bookingForm.reset();
    }
  });
}
```

### Chat Widget Flottant
```javascript
// CHAT WIDGET FLOTTANT
if (chatBubble) {
  // OUVERTURE DU WIDGET
  chatBubble.addEventListener('click', () => {
    chatWidgetPanel.classList.add('active');
  });
  
  // FERMETURE DU WIDGET
  closeChat.addEventListener('click', () => {
    chatWidgetPanel.classList.remove('active');
  });
}
```

---

## 💬 api/chatbot.js - Logique du Chatbot
**Sections commentées en français:**

### Export de Fonction
```javascript
// EXPORTATION DE LA FONCTION
export function getBotResponse(text) {
  // Normalisation du texte en minuscules
  const normalized = text.toLowerCase();
  
  // Reponses selon les mots-cles:
  // - Salutation (bonjour, salut, coucou)
  // - Styles (nattes, locks, tissage, etc.)
  // - Prix (tarif, cout, combien)
  // - Prise de rendez-vous
  // - Questions generales
}
```

---

## 🎯 Nouvelles Fonctionnalités Commentées

### 1. Réservation Multi-Personnes
- **HTML**: `<!-- Nombre de personnes pour la reservation -->`
- **HTML**: `<!-- Conteneur pour les modeles de chaque personne (genere dynamiquement) -->`
- **JavaScript**: Section "GESTION DU FORMULAIRE MULTI-PERSONNES"
- Permet à chaque personne de choisir son propre modèle de coiffure

### 2. Couleurs Transparentes du Formulaire
- **CSS**: Inputs et selects avec `background: rgba(255, 255, 255, 0.06);`
- **CSS**: Focus avec `border-color: rgba(212, 175, 127, 0.95);` (remplace le bleu)
- **CSS**: Accent color `rgba(212, 175, 127, 0.95)` pour tous les éléments du formulaire

### 3. Menu Hamburger Mobile
- **CSS**: `.menu-toggle { display: none; }` sur desktop, visible sur mobile
- **CSS**: `.nav-buttons.active { /* affichage du menu */ }`
- **JavaScript**: Bascule la classe `.active` au clic
- Ouverture vers le bas, aligné à droite

---

## 🔍 Navigation des Commentaires

Pour trouver les commentaires, recherchez:
- `<!-- ... -->` pour HTML
- `/* ... */` pour CSS
- `//` pour JavaScript
- Recherchez par section : "EN-TÊTE", "FORMULAIRE", "CHAT", "RESPONSIVE", etc.

---

## 📋 Checklist des Commentaires

✅ style.css
- ✅ Variables CSS
- ✅ En-tête et navigation  
- ✅ Logo et branding
- ✅ Menu hamburger
- ✅ Formulaire de réservation
- ✅ Champs de formulaire
- ✅ Focus et styling formulaire
- ✅ Chat widget
- ✅ Responsive design

✅ script.js  
- ✅ Imports et variables
- ✅ Gestion multi-personnes
- ✅ Menu hamburger
- ✅ Chat et messages
- ✅ Catalogue
- ✅ Réservation
- ✅ Chat widget

✅ api/chatbot.js
- ✅ Fonction export
- ✅ Normalisation texte
- ✅ Réponses par catégorie

✅ Pages HTML
- ✅ index.html
- ✅ pages/contact.html
- ✅ pages/coiffures.html
- ✅ pages/conseils.html
- ✅ pages/chatbot.html

---

## 💡 Prochaines Étapes

Pour ajouter plus de commentaires:
1. Recherchez `/* */ ` ou `<!-- -->` dans les fichiers
2. Ajoutez des commentaires explicatifs en français
3. Groupez par fonctionnalité ou section
4. Utilisez le format : `/* TITRE - Description succincte */`

---

*Dernière mise à jour: 17 Mai 2026*
