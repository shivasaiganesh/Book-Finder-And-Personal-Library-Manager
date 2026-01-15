import axios from 'axios';

const GOOGLE_BOOKS_API = 'https://www.googleapis.com/books/v1/volumes';
const LIBRARY_API = 'http://localhost:3001/books';

export const searchBooks = async (query, startIndex = 0) => {
  try {
    const response = await axios.get(`${GOOGLE_BOOKS_API}?q=${query}&maxResults=40&startIndex=${startIndex}&orderBy=newest`);
    return response.data.items || [];
  } catch (error) {
    console.error("Error searching books:", error);
    return [];
  }
};

export const getBookById = async (id) => {
  try {
    const response = await axios.get(`${GOOGLE_BOOKS_API}/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching book details:", error);
    return null;
  }
};

export const getLibraryBooks = async () => {
  const response = await axios.get(LIBRARY_API);
  return response.data;
};

export const addToLibrary = async (book) => {
  // Check if book already exists (optional, handled by UI logic typically but good to have)
  const response = await axios.post(LIBRARY_API, book);
  return response.data;
};

export const updateBook = async (id, updates) => {
  const response = await axios.patch(`${LIBRARY_API}/${id}`, updates);
  return response.data;
};

export const deleteBook = async (id) => {
  await axios.delete(`${LIBRARY_API}/${id}`);
  return id;
};
