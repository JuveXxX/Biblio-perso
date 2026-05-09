// Page 404
 
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-64 text-gray-400">
      <span className="text-6xl mb-4">🔍</span>
      <h2 className="text-2xl font-bold text-gray-700">Page introuvable</h2>
      <p className="text-sm mt-2">Cette page n'existe pas.</p>
      <button
        onClick={() => navigate("/")}
        className="mt-4 text-indigo-600 hover:underline text-sm"
      >
        Retour à la bibliothèque
      </button>
    </div>
  );
};

export default NotFound;