// Fonctions CRUD

import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "./config";

const COLLECTION = "books";

// Nettoyer les données et remplacer undefined par null
const sanitize= (data) => {
  return Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      value === undefined || value === "" ? null: value,
    ])
  );
};

// Ajouter un livre
export const addBook = async (bookData) => {
  try {
    const clean = sanitize(bookData);
    const docRef = await addDoc(collection(db, COLLECTION), {
      ...clean,
      createdAt: serverTimestamp(),
    });
    return { id: docRef.id, ...clean };
  } catch (error) {
    console.error("Erreur lors de l'ajout :", error);
    throw error;
  }
};

// Récupérer tous les livres
export const getBooks = async () => {
  try {
    const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Erreur lors de la récupération :", error);
    throw error;
  }
};

// Récupérer un seul livre par ID
export const getBookById = async (id) => {
  try {
    const docRef = doc(db, COLLECTION, id);
    const snapshot = await getDoc(docRef);
    if (snapshot.exists()) {
      return { id: snapshot.id, ...snapshot.data() };
    }
    return null;
  } catch (error) {
    console.error("Erreur lors de la récupération :", error);
    throw error;
  }
};

// Modifier un livre
export const updateBook = async (id, updatedData) => {
  try {
    const clean = sanitize(updatedData);
    const docRef = doc(db, COLLECTION, id);
    await updateDoc(docRef, {
      ...clean,
      updatedAt: serverTimestamp(),
    });
    return { id, ...clean };
  } catch (error) {
    console.error("Erreur lors de la modification :", error);
    throw error;
  }
};

// Supprimer un livre
export const deleteBook = async (id) => {
  try {
    await deleteDoc(doc(db, COLLECTION, id));
    return id;
  } catch (error) {
    console.error("Erreur lors de la suppression :", error);
    throw error;
  }
};