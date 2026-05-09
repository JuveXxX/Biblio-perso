// Fonctions utilitaires

// Formate une date Firestore en texte lisible
export const formatDate = (timestamp) => {
  if (!timestamp) return "—";
  const date = timestamp.toDate?.() ?? new Date(timestamp);
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

// Transforme un statut en label lisible
export const formatStatus = (status) => {
  const map = {
    "a-lire": "À lire",
    "en-cours": "En cours",
    "lu": "Lu",
  };
  return map[status] || status;
};

// Génère des étoiles selon la note
export const formatRating = (rating) => {
  if (!rating) return "—";
  return "⭐".repeat(Number(rating));
};