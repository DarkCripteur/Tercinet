// =======================================================
// EXPORTATION DE LA FONCTION
// =======================================================
//
// "export" permet d'utiliser cette fonction
// dans d'autres fichiers JavaScript.
//
// Exemple :
// import { getBotResponse } from './api/chatbot.js';
//
// =======================================================

export function getBotResponse(text) {

  // =====================================================
  // NORMALISATION DU TEXTE
  // =====================================================
  //
  // text.toLowerCase()
  // transforme le texte en minuscules.
  //
  // Exemple :
  // "BONJOUR" devient "bonjour"
  //
  // Cela évite les erreurs de comparaison.
  //
  // =====================================================

  const normalized = text.toLowerCase();



  // =====================================================
  // SALUTATION
  // =====================================================
  //
  // includes() vérifie si un mot existe
  // dans le texte envoyé par l'utilisateur.
  //
  // Exemple :
  // "bonjour comment ça va"
  // contient "bonjour"
  //
  // =====================================================

  if (

    normalized.includes('bonjour') ||

    normalized.includes('salut') ||

    normalized.includes('hello')

  ) {

    // ===============================================
    // Réponse du chatbot
    // ===============================================

    return 'Bonjour !  Bienvenue chez Tercinet. Je suis ravi de vous aider. Que puis-je faire pour vous ?';

  }



  // =====================================================
  // CATALOGUE
  // =====================================================

  if (

    normalized.includes('catalogue') ||

    normalized.includes('voir')

  ) {

    return 'Je vous propose nos meilleurs modèles : la natte bohème (luxe), le chignon élégant (adulte), les boucles naturelles (promo), et bien d\'autres !  Quel style vous intéresse ?';

  }



  // =====================================================
  // MEILLEURES VENTES
  // =====================================================

  if (

    normalized.includes('meilleure vente') ||

    normalized.includes('populaire') ||

    normalized.includes('top')

  ) {

    return 'Nos meilleures ventes sont : 1️⃣ Natte bohème (luxe) 2️⃣ Boucles naturelles (promo) 3️⃣ Chignon élégant. Ces modèles sont très demandés !';

  }



  // =====================================================
  // NATTE BOHÈME
  // =====================================================

  if (

    normalized.includes('natte') ||

    normalized.includes('natte bohème')

  ) {

    return 'La natte bohème est notre signature !  Elle coûte 45 000 FCFA, elle est élégante, intemporelle et adaptée à tous les événements. Parfait pour un style luxe !';

  }



  // =====================================================
  // PRIX
  // =====================================================
  //
  // Ici le bot détecte :
  // prix, coût, tarif, combien
  //
  // =====================================================

  if (

    normalized.includes('prix') ||

    normalized.includes('coût') ||

    normalized.includes('tarif') ||

    normalized.includes('combien')

  ) {

    return `
Nos tarifs : 

- Coupe enfant : 18 000 FCFA
- Boucles naturelles : 28 000 FCFA
- Chignon : 35 000 FCFA
- Natte bohème : 45 000 FCFA
- Style luxe : 55 000 FCFA
`;

  }



  // =====================================================
  // RENDEZ-VOUS
  // =====================================================

  if (

    normalized.includes('rendez') ||

    normalized.includes('réservation') ||

    normalized.includes('booking') ||

    normalized.includes('appointment')

  ) {

    return "Pour réserver  c'est simple ! Allez dans la section 'Rendez-vous', choisissez votre modèle, donnez-moi vos infos (nom, WhatsApp, quartier) et nous vous confirmerons rapidement.";

  }



  // =====================================================
  // DISPONIBILITÉ
  // =====================================================

  if (

    normalized.includes('disponibilité') ||

    normalized.includes('quand') ||

    normalized.includes('horaire')

  ) {

    return "Nous sommes disponibles 7 jours/7 !  Envoyez-moi votre demande de rendez-vous et notre équipe vous répondra dans les 24h sur WhatsApp.";

  }



  // =====================================================
  // PROMOTIONS
  // =====================================================

  if (

    normalized.includes('promo') ||

    normalized.includes('promotion') ||

    normalized.includes('réduc')

  ) {

    return " Actuellement en promotion : Boucles naturelles à 28 000 FCFA (normalement 32 000) et Coupe enfant à 18 000 FCFA ! Ne manquez pas cette offre !";

  }



  // =====================================================
  // CADEAUX
  // =====================================================

  if (

    normalized.includes('cadeau') ||

    normalized.includes('offrir') ||

    normalized.includes('gift')

  ) {

    return "Offrir une belle coiffure c'est offrir une confiance !  Je vous recommande la natte bohème ou le chignon élégant. Idéal pour un cadeau spécial !";

  }



  // =====================================================
  // LOCALISATION ET CONTACT
  // =====================================================

  if (

    normalized.includes('localisation') ||

    normalized.includes('adresse') ||

    normalized.includes('whatsapp') ||

    normalized.includes('contact')

  ) {

    return " Vous pouvez nous trouver dans les quartiers de la ville. Envoyez-moi vos coordonnées et nous viendrons à votre rencontre ! Contactez-nous via WhatsApp pour plus d'infos.";

  }



  // =====================================================
  // CONSEILS COIFFURE
  // =====================================================

  if (

    normalized.includes('conseil') ||

    normalized.includes('coiffure') ||

    normalized.includes('modèle') ||

    normalized.includes('style')

  ) {

    return "Pour bien conseiller, j'aurais besoin de savoir :  Quel est votre type de cheveux ? Quelle occasion ? Quel budget ? Dites-moi et je vous ferai mes meilleurs recommandations !";

  }



  // =====================================================
  // RÉPONSE PAR DÉFAUT
  // =====================================================
  //
  // Cette réponse apparaît si aucun mot
  // n'a été détecté.
  //
  // =====================================================

  return 'Je suis là pour vous aider !  Vous pouvez me demander : un conseil coiffure, les prix, comment réserver, nos promotions, ou toute autre question. Que voulez-vous savoir ?';

}



/* =======================================================
   COMMENT PERSONNALISER LE CHATBOT
======================================================= */

/*

---------------------------------------------------------
1. AJOUTER UNE NOUVELLE QUESTION
---------------------------------------------------------

Exemple :

if (normalized.includes('tresse')) {

  return 'Nous faisons plusieurs styles de tresses ✨';

}

Ajoutez ce bloc AVANT la réponse par défaut.


---------------------------------------------------------
2. CHANGER LES PRIX
---------------------------------------------------------

Cherchez :

45 000 FCFA

Puis remplacez par votre prix.


---------------------------------------------------------
3. CHANGER LE NOM DU SALON
---------------------------------------------------------

Cherchez :

Tercinet

Puis remplacez par votre nom.


---------------------------------------------------------
4. AJOUTER UN NOUVEAU SERVICE
---------------------------------------------------------

Exemple :

if (normalized.includes('maquillage')) {

  return 'Nous faisons aussi du maquillage professionnel 💄';

}


---------------------------------------------------------
5. COMMENT FONCTIONNE includes()
---------------------------------------------------------

includes('bonjour')

signifie :

"Est-ce que le texte contient le mot bonjour ?"


---------------------------------------------------------
6. IMPORTANT
---------------------------------------------------------

L'ordre des conditions est important.

JavaScript lit de haut en bas.

Donc :

Placez les questions importantes en haut.

*/