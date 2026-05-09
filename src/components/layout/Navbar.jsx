// Barre de navigation principale

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">📚</span>
          <span className="text-xl font-bold text-indigo-600">BiblioPerso</span>
        </div>
        <span className="text-sm text-gray-400">Ta bibliothèque personnelle</span>
      </div>
    </nav>
  );
};

export default Navbar;