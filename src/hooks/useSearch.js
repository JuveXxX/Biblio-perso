// Hook pour la recherche/filtre
import { useState, useMemo } from "react";

export const useSearch= (books) =>{
	const [searchQuery, setSearchQuery]= useState("");
	const [selectedGenre, setSelectedGenre]= useState("");
	const [selectedStatus, setSelectedStatus]= useState("");

	// Calcul des livres filtrés
	const filteredBooks= useMemo(() => {
	  return books.filter((books)=>{
	  	const query= searchQuery.toLowerCase();

	  	const matchesSearch= !query || book.title?.toLowerCase().includes(query) || book.author?.toLowerCase().includes(query);

	  	const matchesGenre= !selectedGenre || book.genre === selectedGenre;

	  	const matchesStatus= !selectedStatus || book.status === selectedStatus;

	  	return matchesSearch && matchesGenre && matchesStatus;

	  });
	}, [books, searchQuery, selectedGenre, selectedStatus]);


	// Liste des genres disponibles
	const availableGenres= useMemo(()=>{
		const genres= books.map((book)=> book.genre).filter(Boolean);
		return [...new Set(genres)].sort();
	}, [books]);

	const resetFilters= ()=>{
		setSearchQuery("");
		selectedGenre("");
		selectedStatus("");
	};


	return {
		searchQuery,
		setSearchQuery,
		selectedGenre,
		setSelectedGenre,
		selectedStatus,
		setSelectedStatus,
		filteredBooks,
		availableGenres,
		resetFilters,
	};
};