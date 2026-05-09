import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBookById } from "../firebase/books";
import { formatDate, formatRating, formatStatus } from "../utils/helpers";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";

// Worker PDF
pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [numPages, setNumPages] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const data = await getBookById(id);
        setBook(data);
      } catch (err) {
        console.error("Erreur :", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400 text-lg">
         Chargement...
      </div>
    );
  }

  if (!book) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-400">
        <p className="text-xl font-semibold">Livre introuvable</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 text-indigo-600 hover:underline text-sm"
        >
          Retour à la bibliothèque
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">

      {/* Bouton retour */}
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 text-indigo-600 hover:underline text-sm mb-6"
      >
        &#1F518; Retour à la bibliothèque
      </button>

      {/* Détails du livre */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-8">
        <div className="flex flex-col sm:flex-row">

          {/* Couverture */}
          <div className="sm:w-48 flex-shrink-0">
            {book.coverUrl ? (
              <img
                src={book.coverUrl}
                alt={`Couverture de ${book.title}`}
                className="w-full h-64 sm:h-full object-cover"
              />
            ) : (
              <div className="w-full h-64 sm:h-full bg-indigo-50 flex items-center justify-center text-6xl">
                
              </div>
            )}
          </div>

          {/* Infos */}
          <div className="p-6 flex flex-col gap-4 flex-1">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{book.title}</h1>
              <p className="text-gray-500 mt-1">{book.author}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-400 mb-1">Genre</p>
                <p className="text-sm font-semibold text-gray-700">{book.genre || "—"}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-400 mb-1">Statut</p>
                <p className="text-sm font-semibold text-gray-700">{formatStatus(book.status)}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-400 mb-1">Note</p>
                <p className="text-sm font-semibold text-gray-700">{formatRating(book.rating)}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-400 mb-1">Ajouté le</p>
                <p className="text-sm font-semibold text-gray-700">{formatDate(book.createdAt)}</p>
              </div>
            </div>

            {/* Notes personnelles */}
            {book.notes && (
              <div className="bg-indigo-50 rounded-xl p-4">
                <p className="text-xs text-indigo-400 mb-1">Notes personnelles</p>
                <p className="text-sm text-indigo-700 italic">"{book.notes}"</p>
              </div>
            )}

            {/* Télécharger PDF */}
            {book.pdfUrl && (
              <a
                href={book.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-xl transition w-fit"
              >
                &#11123; Télécharger le PDF
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Lecteur PDF */}
      {book.pdfUrl && (
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4"> Lire le livre</h2>

          {/* Navigation pages */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage <= 1}
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition disabled:opacity-40"
            >
              &#1F518; Précédent
            </button>
            <span className="text-sm text-gray-500">
              Page {currentPage} / {numPages || "—"}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, numPages))}
              disabled={currentPage >= numPages}
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition disabled:opacity-40"
            >
              Suivant &#1F51A;
            </button>
          </div>

          {/* PDF */}
          <div className="flex justify-center overflow-x-auto">
            <Document
              file={book.pdfUrl}
              onLoadSuccess={({ numPages }) => setNumPages(numPages)}
              onLoadError={(err) => console.error("Erreur PDF :", err)}
              loading={
                <div className="text-gray-400 py-8 text-center">
                  Chargement du PDF...
                </div>
              }
            >
              <Page
                pageNumber={currentPage}
                width={Math.min(window.innerWidth - 80, 800)}
                renderTextLayer={true}
                renderAnnotationLayer={true}
              />
            </Document>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookDetail;