// Carte d'affichage d'un livre

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBooks } from "../../context/BooksContext";
import BookForm from "./BookForm";
import Modal from "../ui/Modal";

const STATUS_STYLES = {
  "a-lire": { label: "À lire", className: "bg-yellow-100 text-yellow-700" },
  "en-cours": { label: "En cours", className: "bg-blue-100 text-blue-700" },
  "lu": { label: "Lu", className: "bg-green-100 text-green-700" },
};

const BookCard = ({ book }) => {
  const { deleteBook } = useBooks();
  const navigate = useNavigate();
  const [showEditForm, setShowEditForm] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const status = STATUS_STYLES[book.status] || STATUS_STYLES["a-lire"];

  return (
    <>
      <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-5 flex flex-col gap-3">

        {/* Couverture */}
        {book.coverUrl ?(
          <img src={book.coverUrl} alt={`Couverture de ${book.title}`} className="w-full h-48 object-cover" />
        ) :(
          <div className="w-full h-48 bg-indigo-50 flex items-center justify-center text-5xl">📖</div>
        )}

        {/* Contenu */}
        <div className="p-5 flex flex-col gap-3 flex-1">

          {/* En-tête */}
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-bold text-gray-800 leading-tight">{book.title}</h3>
              <p className="text-sm text-gray-500">{book.author}</p>
            </div>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${status.className}`}>
              {status.label}
            </span>
          </div>

          {/* Genre + Note */}
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>{book.genre || "Genre non défini"}</span>
            <span>{book.rating ? "⭐".repeat(book.rating) : "—"}</span>
          </div>

          {/* Notes personnelles */}
          {book.notes && (
            <p className="text-sm text-gray-600 italic border-t pt-2 line-clamp-2">
              "{book.notes}"
            </p>
          )}

          {/* Lien PDF */}
          {book.pdfUrl && (
            <a 
              href={book.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-indigo-600 hover:underline flex items-center gap-1" >
              📄 Télécharger le PDF
            </a>
            )}

          {/* Actions */}
          <div className="flex gap-2 mt-auto pt-2 border-t">
            <button
              onClick={() => navigate(`/books/${book.id}`)}
              className="flex-1 text-sm py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              👁️ Détails
            </button>

            <button
              onClick={() => setShowEditForm(true)}
              className="flex-1 text-sm py-1.5 rounded-lg border border-indigo-300 text-indigo-600 hover:bg-indigo-50 transition"
            >
              ✏️ Modifier
            </button>

            <button
              onClick={() => setShowDeleteModal(true)}
              className="flex-1 text-sm py-1.5 rounded-lg border border-red-300 text-red-500 hover:bg-red-50 transition"
            >
              🗑️ Supprimer
            </button>
          </div>          
        </div>


      </div>

      {/* Modal modification */}
      {showEditForm && (
        <Modal onClose={() => setShowEditForm(false)}>
          <BookForm existingBook={book} onClose={() => setShowEditForm(false)} />
        </Modal>
      )}

      {/* Modal confirmation suppression */}
      {showDeleteModal && (
        <Modal onClose={() => setShowDeleteModal(false)}>
          <div className="p-6 text-center">
            <p className="text-lg font-semibold text-gray-800 mb-2">Supprimer ce livre ?</p>
            <p className="text-sm text-gray-500 mb-6">Cette action est irréversible.</p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-5 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
              >
                Annuler
              </button>
              <button
                onClick={() => { deleteBook(book.id); setShowDeleteModal(false); }}
                className="px-5 py-2 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition"
              >
                Supprimer
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default BookCard;