// ======================================================
// IMPORTATION D'UNE FONCTION EXTERNE
// ======================================================

// Ici on importe la fonction getBotResponse()
// depuis le fichier chatbot.js
//
// Cette fonction sert à générer les réponses du chatbot
//
// "./api/chatbot.js" signifie :
// - aller dans le dossier api
// - puis ouvrir le fichier chatbot.js

import { getBotResponse } from './api/chatbot.js';



// ======================================================
// BASE DE DONNÉES DU CATALOGUE
// ======================================================

// Tableau contenant toutes les coiffures
//
// Chaque élément du tableau est un objet
// avec plusieurs informations :
//
// name        = nom du modèle
// category    = catégorie
// price       = prix
// description = description du style

const catalogue = [

  {
    name: 'Natte bohème',
    category: 'luxe',
    price: '45 000 FCFA',
    description: 'Style chic et moderne pour toutes occasions.'
  },

  {
    name: 'Chignon élégant',
    category: 'adulte',
    price: '35 000 FCFA',
    description: 'Un chignon raffiné, idéal pour un événement spécial.'
  },

  {
    name: 'Boucles naturelles',
    category: 'promo',
    price: '28 000 FCFA',
    description: 'Boucles souples et volumineuses pour un look tendance.'
  },

  {
    name: 'Coupe enfant',
    category: 'enfant',
    price: '18 000 FCFA',
    description: 'Coupe confortable et facile à entretenir pour les enfants.'
  },

  {
    name: 'Look prestige',
    category: 'luxe',
    price: '55 000 FCFA',
    description: 'Un style premium qui met en valeur votre personnalité.'
  },

];



// ======================================================
// RÉCUPÉRATION DES ÉLÉMENTS HTML
// ======================================================

// document.getElementById()
// permet de récupérer un élément HTML grâce à son ID

const chatWindow = document.getElementById('chatWindow');

const chatInput = document.getElementById('chatInput');

const sendChat = document.getElementById('sendChat');

const bookingForm = document.getElementById('bookingForm');

const menuToggle = document.querySelector('.menu-toggle');

const navButtons = document.querySelector('.nav-buttons');

const footerNewsletterForms =
  document.querySelectorAll('.footer-newsletter');



// ======================================================
// GESTION DU FORMULAIRE MULTI-PERSONNES
// ======================================================

// Liste des modeles disponibles pour chaque personne
const modelesOptions = [
  { value: 'nattes-bohemes', label: 'Nattes bohemes' },
  { value: 'chignon-afro', label: 'Chignon Afro' },
  { value: 'knotless', label: 'Knotless braids' },
  { value: 'tissage', label: 'Tissage naturel' },
  { value: 'perruque-frontale', label: 'Pose perruque frontale' },
  { value: 'passion-twists', label: 'Passion twists' },
  { value: 'faux-locks', label: 'Faux locks' },
  { value: 'natural-locks', label: 'Natural locks' },
  { value: 'bora-braids', label: 'Bora braids' },
  { value: 'micro-twists', label: 'Micro twists' }
];

// Gestionnaire pour la selection du nombre de personnes
if (bookingForm) {
  const quantitySelect = document.getElementById('quantitySelect');
  const modelsContainer = document.getElementById('modelsContainer');

  quantitySelect.addEventListener('change', (e) => {
    const quantity = parseInt(e.target.value, 10);
    modelsContainer.innerHTML = '';

    // Genere un champ pour chaque personne
    for (let i = 1; i <= quantity; i++) {
      const label = document.createElement('label');
      label.innerHTML = `
        Modele personne ${i}
        <select id="model-${i}" name="model-${i}" required>
          <option value="">Selectionnez un modele</option>
          ${modelesOptions.map(opt => `<option value="${opt.value}">${opt.label}</option>`).join('')}
        </select>
      `;
      modelsContainer.appendChild(label);
    }
  });
}



// ======================================================
// MENU HAMBURGER MOBILE
// ======================================================

// Comportement du menu hamburger :
// - bascule la classe `.active` sur le conteneur `.nav-buttons`
// - met à jour `aria-expanded` sur le bouton pour l'accessibilité
// - le CSS gère l'animation de collapse/expand avec `max-height`
if (menuToggle && navButtons) {

  // Écoute l'activation utilisateur sur le bouton hamburger
  menuToggle.addEventListener('click', () => {

    // Bascule l'état visuel de la navigation (ouverture / fermeture)
    navButtons.classList.toggle('active');

    // Détermine l'état courant et le place dans aria-expanded
    const isOpen = navButtons.classList.contains('active');

    // Met à jour l'attribut d'accessibilité pour les lecteurs d'écran
    menuToggle.setAttribute('aria-expanded', String(isOpen));

  });

}



// ======================================================
// FONCTION POUR AJOUTER UN MESSAGE DANS LE CHAT
// ======================================================

function addMessage(text, sender) {
  if (!chatWindow) return;

  // Création d'une nouvelle div
  const message = document.createElement('div');

  // ==============================================
  // Ajoute des classes CSS
  //
  // Exemple :
  // "message user"
  // ou
  // "message bot"
  // ==============================================

  message.className = `message ${sender}`;

  // Texte du message
  message.textContent = text;

  // Ajoute le message dans la fenêtre du chat
  chatWindow.appendChild(message);

  // ==============================================
  // scrollTop permet de descendre automatiquement
  // en bas du chat
  // ==============================================

  chatWindow.scrollTop = chatWindow.scrollHeight;
}



// ======================================================
// FONCTION DES BOUTONS RAPIDES
// ======================================================

// Cette fonction est appelée lorsqu'on clique
// sur les boutons rapides du chatbot

function sendQuickMessage(text) {
  if (!chatWindow) return;

  // Affiche le message de l'utilisateur
  addMessage(text, 'user');

  // ==============================================
  // setTimeout() attend quelques millisecondes
  // avant d'exécuter du code
  //
  // Ici : 600 ms = 0.6 seconde
  // ==============================================

  setTimeout(() => {

    // Réponse automatique du bot
    addMessage(getBotResponse(text), 'bot');

  }, 600);
}



// ======================================================
// BOUTON ENVOYER DU CHAT
// ======================================================

// addEventListener()
// écoute un événement
//
// Ici : le clic sur le bouton envoyer

if (sendChat && chatInput) {
sendChat.addEventListener('click', () => {

  // ==============================================
  // trim() supprime les espaces inutiles
  // ==============================================

  const value = chatInput.value.trim();

  // Si le champ est vide -> arrêt
  if (!value) return;

  // Affiche le message utilisateur
  addMessage(value, 'user');

  // Vide le champ texte
  chatInput.value = '';

  // Réponse automatique du bot
  setTimeout(() => {

    addMessage(getBotResponse(value), 'bot');

  }, 600);

});
}



// ======================================================
// ENVOI AVEC LA TOUCHE ENTRÉE
// ======================================================

if (chatInput && sendChat) {
chatInput.addEventListener('keydown', event => {

  // Si la touche pressée est Enter
  if (event.key === 'Enter') {

    // Empêche le comportement normal
    event.preventDefault();

    // Simule automatiquement le clic
    sendChat.click();

  }

});
}



// ======================================================
// CATALOGUE DES PRODUITS
// ======================================================

// Récupération des éléments HTML

const catalogueGrid = document.getElementById('catalogueGrid');

const searchInput = document.getElementById('searchInput');

const filterSelect = document.getElementById('filterSelect');



// ======================================================
// SI LA PAGE CATALOGUE EXISTE
// ======================================================

if (catalogueGrid) {

  // ====================================================
  // FONCTION D'AFFICHAGE DU CATALOGUE
  // ====================================================

  function renderCatalogue() {

    // Texte recherché
    const query = searchInput.value.trim().toLowerCase();

    // Valeur du filtre
    const filter = filterSelect.value;

    // Vide la grille avant rechargement
    catalogueGrid.innerHTML = '';



    // ==================================================
    // FILTRAGE DES PRODUITS
    // ==================================================

    const filtered = catalogue.filter(item => {

      // Vérifie si le texte correspond
      const matchesText =

        item.name.toLowerCase().includes(query)

        ||

        item.description.toLowerCase().includes(query);

      // Vérifie si la catégorie correspond
      const matchesFilter =

        filter === 'all'

        ||

        item.category === filter;

      // Retourne vrai ou faux
      return matchesText && matchesFilter;

    });



    // ==================================================
    // SI AUCUN PRODUIT TROUVÉ
    // ==================================================

    if (filtered.length === 0) {

      catalogueGrid.innerHTML = `
        <p class="empty-state">
          Aucun modèle trouvé.
          Essayez une autre recherche.
        </p>
      `;

      return;
    }



    // ==================================================
    // AFFICHAGE DES PRODUITS
    // ==================================================

    filtered.forEach(item => {

      // Création d'une carte produit
      const card = document.createElement('article');

      // Classe CSS
      card.className = 'card';

      // ==============================================
      // innerHTML permet d'ajouter du HTML directement
      // ==============================================

      card.innerHTML = `

        <div class="card-image"></div>

        <span class="card-category">
          ${item.category}
        </span>

        <h3>${item.name}</h3>

        <p>${item.description}</p>

        <div class="card-footer">

          <strong>${item.price}</strong>

          <button
            class="button button-secondary"
            type="button"
          >
            Acheter
          </button>

        </div>
      `;

      // Ajoute la carte dans la page
      catalogueGrid.appendChild(card);

    });

  }



  // ====================================================
  // LANCE LE CATALOGUE AU CHARGEMENT
  // ====================================================

  renderCatalogue();



  // ====================================================
  // RECHERCHE EN TEMPS RÉEL
  // ====================================================

  searchInput.addEventListener('input', renderCatalogue);



  // ====================================================
  // FILTRE PAR CATÉGORIE
  // ====================================================

  filterSelect.addEventListener('change', renderCatalogue);

}



// ======================================================
// FORMULAIRE DE RENDEZ-VOUS
// ======================================================

if (bookingForm) {
  const params = new URLSearchParams(window.location.search);
  const selectedStyle = params.get('style');
  const modelSelect = document.getElementById('modelSelect');

  if (selectedStyle && modelSelect) {
    modelSelect.value = selectedStyle;
  }

  bookingForm.addEventListener('submit', event => {

    // Empêche le rechargement automatique
    event.preventDefault();



    // ==============================================
    // RÉCUPÉRATION DES VALEURS
    // ==============================================

    const quantity = document.getElementById('quantitySelect').value;
    
    // Recupere tous les modeles choisis pour chaque personne
    const models = [];
    if (quantity) {
      for (let i = 1; i <= parseInt(quantity, 10); i++) {
        const modelSelect = document.getElementById(`model-${i}`);
        if (modelSelect) {
          models.push(modelSelect.value);
        }
      }
    }

    const name = document.getElementById('nameInput').value.trim();

    const phone = document.getElementById('phoneInput').value.trim();

    const area = document.getElementById('areaInput').value.trim();



    // ==============================================
    // VÉRIFICATION DES CHAMPS
    // ==============================================

    if (!quantity || models.length === 0 || models.some(m => !m) || !name || !phone || !area) {

      alert(
        'Veuillez compléter tous les champs pour envoyer votre demande.'
      );

      return;
    }



    // ==============================================
    // MESSAGE DE SUCCÈS
    // ==============================================

    alert(
      'Votre demande de rendez-vous a été envoyée. Un conseiller vous contactera bientôt.'
    );



    // ==============================================
    // reset() vide automatiquement le formulaire
    // ==============================================

    bookingForm.reset();

  });

}



// ======================================================
// RENDRE LA FONCTION GLOBALE
// ======================================================

// Permet d'utiliser sendQuickMessage()
// directement depuis le HTML

window.sendQuickMessage = sendQuickMessage;



// ======================================================
// CHAT WIDGET FLOTTANT
// ======================================================

// Récupération des éléments HTML

const chatBubble = document.getElementById('chatBubble');

const closeChat = document.getElementById('closeChat');

const chatWidget = document.getElementById('chatWidget');

const chatWidgetPanel =
  document.querySelector('.chat-widget-panel');

const chatWidgetMessages =
  document.getElementById('chatWidgetMessages');

const chatWidgetInput =
  document.getElementById('chatWidgetInput');

const sendChatWidget =
  document.getElementById('sendChatWidget');



// ======================================================
// SI LE WIDGET EXISTE
// ======================================================

if (chatBubble) {

  // ====================================================
  // OUVERTURE DU WIDGET
  // ====================================================

  chatBubble.addEventListener('click', () => {

    // Ajoute la classe active
    chatWidgetPanel.classList.add('active');

    // Cache la bulle
    chatBubble.style.display = 'none';

    // Met automatiquement le curseur
    // dans le champ texte
    chatWidgetInput.focus();

  });



  // ====================================================
  // FERMETURE DU WIDGET
  // ====================================================

  closeChat.addEventListener('click', () => {

    // Retire la classe active
    chatWidgetPanel.classList.remove('active');

    // Réaffiche la bulle
    chatBubble.style.display = 'flex';

  });



  // ====================================================
  // AJOUT D'UN MESSAGE DANS LE WIDGET
  // ====================================================

  function addWidgetMessage(text, sender) {

    const message = document.createElement('div');

    message.className = `message ${sender}`;

    message.textContent = text;

    chatWidgetMessages.appendChild(message);

    // Scroll automatique
    chatWidgetMessages.scrollTop =
      chatWidgetMessages.scrollHeight;

  }



  // ====================================================
  // ENVOI D'UN MESSAGE DANS LE WIDGET
  // ====================================================

  sendChatWidget.addEventListener('click', () => {

    const value = chatWidgetInput.value.trim();

    // Si vide -> arrêt
    if (!value) return;

    // Affiche le message utilisateur
    addWidgetMessage(value, 'user');

    // Vide le champ
    chatWidgetInput.value = '';

    // Réponse automatique du bot
    setTimeout(() => {

      addWidgetMessage(
        getBotResponse(value),
        'bot'
      );

    }, 600);

  });



  // ====================================================
  // ENVOI AVEC ENTRÉE
  // ====================================================

  chatWidgetInput.addEventListener('keydown', event => {

    if (event.key === 'Enter') {

      event.preventDefault();

      sendChatWidget.click();

    }

  });

}

footerNewsletterForms.forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    alert('Merci ! Vous recevrez les nouveautes de Tercinet Coiffure.');
    form.reset();
  });
});
