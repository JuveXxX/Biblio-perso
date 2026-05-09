// Ecran "aucun livre trouvé"

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center py-20 text-gray-400">
    <span className="text-6xl mb-4">📚</span>
    <p className="text-xl font-semibold">Aucun livre trouvé</p>
    <p className="text-sm mt-1">Ajoute ton premier livre ou modifie ta recherche.</p>
  </div>
);

export default EmptyState;
