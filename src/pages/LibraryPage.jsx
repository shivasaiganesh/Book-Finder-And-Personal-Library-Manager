import React, { useEffect, useState } from 'react';
import { getLibraryBooks, deleteBook, updateBook } from '../services/api';
import EditBookModal from '../components/EditBookModal';
import LibraryBookCard from '../components/LibraryBookCard';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';

const LibraryPage = () => {
    const [books, setBooks] = useState([]);
    const [filter, setFilter] = useState('All'); // All, Unread, Reading, Completed, Favorites
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [editingBook, setEditingBook] = useState(null);
    const [bookToDelete, setBookToDelete] = useState(null);

    useEffect(() => {
        fetchBooks();
    }, []);

    const fetchBooks = async () => {
        try {
            const data = await getLibraryBooks();
            setBooks(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const confirmDelete = async () => {
        if (bookToDelete) {
            await deleteBook(bookToDelete.id);
            setBooks(books.filter(b => b.id !== bookToDelete.id));
            setBookToDelete(null);
        }
    };

    const toggleFavorite = async (book) => {
        const updated = { isFavorite: !book.isFavorite };
        await updateBook(book.id, updated);
        setBooks(books.map(b => b.id === book.id ? { ...b, ...updated } : b));
    };

    const handleStatusChange = async (book, status) => {
        await updateBook(book.id, { readingStatus: status });
        setBooks(books.map(b => b.id === book.id ? { ...b, readingStatus: status } : b));
    };

    const handleModalSave = async (updatedBook) => {
        await updateBook(updatedBook.id, {
            notes: updatedBook.notes,
            readingStatus: updatedBook.readingStatus
        });
        setBooks(books.map(b => b.id === updatedBook.id ? { ...b, notes: updatedBook.notes, readingStatus: updatedBook.readingStatus } : b));
        setEditingBook(null);
    };

    // Filtering
    const filteredBooks = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase()) ||
            (book.authors && book.authors.join(', ').toLowerCase().includes(search.toLowerCase()));

        if (!matchesSearch) return false;

        if (filter === 'All') return true;
        if (filter === 'Favorites') return book.isFavorite;
        return book.readingStatus === filter;
    });

    if (loading) return <div className="container">Loading library...</div>;

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 'bold' }}>My Collection</h2>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <input
                        type="text"
                        placeholder="Search library..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        style={{ width: '200px' }}
                    />
                    <select
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                        style={{ width: '150px' }}
                    >
                        <option value="All">All Books</option>
                        <option value="Favorites">Favorites</option>
                        <option value="Unread">Unread</option>
                        <option value="Reading">Reading</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>
            </div>

            {filteredBooks.length === 0 ? (
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '4rem' }}>
                    <p>No books found in this category.</p>
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                    {filteredBooks.map((book) => (
                        <LibraryBookCard
                            key={book.id}
                            book={book}
                            onToggleFavorite={toggleFavorite}
                            onStatusChange={handleStatusChange}
                            onEdit={setEditingBook}
                            onDelete={(id) => setBookToDelete(books.find(b => b.id === id))}
                        />
                    ))}
                </div>
            )}

            <EditBookModal
                isOpen={!!editingBook}
                onClose={() => setEditingBook(null)}
                key={editingBook?.id || 'modal'}
                book={editingBook}
                onSave={handleModalSave}
            />

            <DeleteConfirmationModal
                isOpen={!!bookToDelete}
                onClose={() => setBookToDelete(null)}
                onConfirm={confirmDelete}
                bookTitle={bookToDelete?.title}
            />
        </div>
    );
};

export default LibraryPage;
