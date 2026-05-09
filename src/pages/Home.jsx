// Page d'accueil (liste des livres)

import { useState } from "react";
import { useBooks } from "../context/BooksContext";
import { useSearch } from "../hooks/useSearch";
import BookList from "../components/books/BookList";
import BookForm from "../components/books/BookForm";
import SearchBar from "../components/search/SearchBar";
import FilterPanel from "../components/search/FilterPanel";
import Modal from "../components/ui/Modal";

const Home = () => {
  const { books, loading, error } = useBooks();
  const {
    searchQuery,
    setSearchQuery,
    selectedGenre,
    setSelectedGenre,
    selectedStatus,
    setSelectedStatus,
    filteredBooks,
    availableGenres,
    resetFilters,
  } = useSearch(books);

  const [showAddForm, setShowAddForm] = useState(false);

  const hasActiveFilters = !!searchQuery || !!selectedGenre || !!selectedStatus;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400 text-lg">
        📖 Chargement de ta bibliothèque...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64 text-red-500 text-lg">
        ⚠️ {error}
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* En-tête */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">📚 Ma Bibliothèque</h1>
          <p className="text-gray-500 mt-1">
            {books.length} livre{books.length !== 1 ? "s" : ""} au total
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-indigo-700 transition shadow"
        >
          + Ajouter un livre
        </button>
      </div>

      {/* Barre de recherche */}
      <div className="mb-4">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      {/* Filtres */}
      <div className="mb-6">
        <FilterPanel
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          availableGenres={availableGenres}
          onReset={resetFilters}
          hasActiveFilters={hasActiveFilters}
        />
      </div>

      {/* Résultats */}
      {hasActiveFilters && (
        <p className="text-sm text-gray-400 mb-4">
          {filteredBooks.length} résultat{filteredBooks.length !== 1 ? "s" : ""} trouvé{filteredBooks.length !== 1 ? "s" : ""}
        </p>
      )}

      {/* Liste des livres */}
      <BookList books={filteredBooks} />

      {/* Modal ajout */}
      {showAddForm && (
        <Modal onClose={() => setShowAddForm(false)}>
          <BookForm onClose={() => setShowAddForm(false)} />
        </Modal>
      )}
    </div>
  );
};

export default Home;