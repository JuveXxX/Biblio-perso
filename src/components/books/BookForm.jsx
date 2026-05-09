// Formulaire ajout/modification

import { useState } from "react";
import { useBooks } from "../../context/BooksContext";
import { uploadFile } from "../../firebase/storage";

const GENRES = ["Roman", "Science-fiction", "Biographie", "Histoire", "Développement personnel", "Policier", "Fantasy", "Erotique", "Autre"];
const STATUSES = [
  { value: "a-lire", label: "À lire" },
  { value: "en-cours", label: "En cours" },
  { value: "lu", label: "Lu" },
];

const defaultForm = {
  title: "",
  author: "",
  genre: "",
  status: "a-lire",
  rating: "",
  notes: "",
  coverUrl: "",
  pdfFile: "",
};

const BookForm = ({ existingBook = null, onClose }) => {
  const { addBook, updateBook } = useBooks();
  const [form, setForm] = useState(existingBook || defaultForm);
  const [coverFile, setCoverFile] = useState(null);
  const [pdfFile, setPdfFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState(existingBook?.coverUrl || null);
  const [submitting, setSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");

  const isEditing = !!existingBook;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handlePdfChange = (e) => {
      const file = e.target.files[0];
    if (!file) return;
    setPdfFile(file);
  };



  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.author) return;

    try {
      setSubmitting(true);
      let updatedForm = {
        title: form.title,
        author: form.author,
        genre: form.genre || null,
        status: form.status,
        rating: form.rating || null,
        notes: form.notes || null,
        coverUrl: form.coverUrl || null,
        pdfUrl: form.pdfUrl || null,

      };


      //upload couverture si nouvelle image choisie
      if (coverFile) {
        setUploadProgress("Upload de la couverture...");
        const coverUrl= await uploadFile(coverFile);
        updatedForm.coverUrl = coverUrl;
      }


      //upload PDF si nouveau fichier choisi
      if (pdfFile) {
        setUploadProgress("Upload du PDF...");
        const pdfUrl= await uploadFile(pdfFile);
        updatedForm.pdfUrl = pdfUrl;
      }

      setUploadProgress("");


      if (isEditing) {
        await updateBook(existingBook.id, updatedForm);
      } else {
        console.log("Données envoyées:", updatedForm);
        await addBook(updatedForm);
      }
      onClose();
    } catch (err) {
      console.error("Erreur soumission :", err);
      if (err.message.includes("fetch")) {
        alert("Connexion instable. Vérifie ta connexion internet et réessaie. ");
      }
    } finally {
      setSubmitting(false);
      setUploadProgress("");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-lg mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        {isEditing ? "✏️ Modifier le livre" : "➕ Ajouter un livre"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Couverture */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Couverture du livre
          </label>
          {coverPreview && (<img src={coverPreview} alt="Aperçu couverture" className="w-24 h-32 object-cover rounded-lg mb-2 shadow" />)}

          <input type="file" accept="image/*" onChange={handleCoverChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
          
        </div>


        {/* Titre */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Titre <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Ex : Le Petit Prince"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* Auteur */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Auteur <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="author"
            value={form.author}
            onChange={handleChange}
            placeholder="Ex : Antoine de Saint-Exupéry"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        {/* Genre + Statut (côte à côte) */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Genre</label>
            <select
              name="genre"
              value={form.genre}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="">-- Choisir --</option>
              {GENRES.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">Statut</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              {STATUSES.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Note */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Note (sur 5)</label>
          <select
            name="rating"
            value={form.rating}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="">-- Sans note --</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{"⭐".repeat(n)}</option>
            ))}
          </select>
        </div>

        {/* PDF */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Fichier PDF du livre
          </label>
          <input type="file" accept="application/pdf" onChange={handlePdfChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
          { existingBook?.pdfUrl && !pdfFile && (
            <p className="text-xs text-green-600 mt-1">✅ Un PDF est déjà associé à ce livre</p>
          )}
          {pdfFile && (
            <p className="text-xs text-indigo-600 mt-1">📄 {pdfFile.name}</p>
          )}
        </div>

        {/* Notes personnelles */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Notes personnelles</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows={3}
            placeholder="Tes impressions, citations favorites..."
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
          />
        </div>

        {/* Progression upload */}
        {uploadProgress && (
          <p className="text-sm text-indigo-500 animate-pulse">{uploadProgress}</p>
          )}

        {/* Boutons */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {submitting ? "Enregistrement..." : isEditing ? "Modifier" : "Ajouter"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookForm;

