// Grille/liste de tous les livres

import BookCard from "./BookCard";
import EmptyState from "../ui/EmptyState";

const BookList = ({ books }) => {
  if (books.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
};

export default BookList;