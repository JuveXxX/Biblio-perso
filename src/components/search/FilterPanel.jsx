// Filtres(genre, statut, note, ...)

const STATUSES = [
  { value: "", label: "Tous les statuts" },
  { value: "a-lire", label: "À lire" },
  { value: "en-cours", label: "En cours" },
  { value: "lu", label: "Lu" },
];

const FilterPanel = ({
  selectedGenre,
  onGenreChange,
  selectedStatus,
  onStatusChange,
  availableGenres,
  onReset,
  hasActiveFilters,
}) => {
  return (
    <div className="flex flex-wrap gap-3 items-center">
      {/* Filtre par genre */}
      <select
        value={selectedGenre}
        onChange={(e) => onGenreChange(e.target.value)}
        className="border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white shadow-sm"
      >
        <option value="">Tous les genres</option>
        {availableGenres.map((genre) => (
          <option key={genre} value={genre}>{genre}</option>
        ))}
      </select>

      {/* Filtre par statut */}
      <select
        value={selectedStatus}
        onChange={(e) => onStatusChange(e.target.value)}
        className="border border-gray-300 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white shadow-sm"
      >
        {STATUSES.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>

      {/* Bouton reset — visible seulement si un filtre est actif */}
      {hasActiveFilters && (
        <button
          onClick={onReset}
          className="text-sm text-indigo-600 hover:underline"
        >
          Réinitialiser les filtres
        </button>
      )}
    </div>
  );
};

export default FilterPanel;