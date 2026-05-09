// Etat global des livres

import { createContext, useContext, useEffect, useState} from "react";
import { getBooks, addBook, updateBook, deleteBook} from "../firebase/books";

// 1. Création du contexte
const BooksContext= createContext();

// 2. Le Provider - enveloppe toute l'appli
export const BooksProvider=({ children }) => {
	const [books, setBooks]= useState([]);
	const [loading, setLoading]= useState(true);
	const [error, setError]= useState(null);

	// Charger les livres au démarrage
	useEffect(()=>{
		fetchBooks();
	}, []);

	const fetchBooks= async ()=>{
		try{
			setLoading(true);
			const data= await getBooks();
			setBooks(data);
		}
		catch (err){
			setError("Impossible de charger les livres.");
		}
		finally{
			setLoading(false);
		}
	};

	// Ajouter
	const handleAddBook= async (bookData)=>{
		try{
			const newBook= await addBook(bookData);
			setBooks((prev)=>[newBook, ...prev]);
		}
		catch(err){
			setError("Erreur lors de l'ajout du livre.");
		}
	};

	// Modifier
	const handleUpdateBook= async (id, updatedData) =>{
		try{
			const updated= await updateBook(id, updatedData);
			setBooks((prev)=>
				prev.map((book)=>(book.id===id ? {...book, ...updated} : book))
			);
		}
		catch (err){
			setError("Erreur lors de la modification.");
		}
	};

	// Supprimer
	const handleDeleteBook= async (id) =>{
		try{
			await deleteBook(id);
			setBooks((prev) => prev.filter((book)=> book.id !== id));
		}
		catch (err) {
			setError("Erreur lors de la suppression.");
		}
	};

	return(
		<BooksContext.Provider 
			value={{
				books,
				loading,
				error,
				addBook: handleAddBook,
				updateBook: handleUpdateBook,
				deleteBook: handleDeleteBook,
				refreshBooks: fetchBooks,
			}}
		>
			{children}
		</BooksContext.Provider>
	);
};

// 3. Hook personnalisé pour consommer le contexte facilement
export const useBooks= ()=>{
	const context= useContext(BooksContext);

	if (!context) {
	  throw new Error("userBooks doit être utilisé dans un BooksProvider");
	}
	return context;
};