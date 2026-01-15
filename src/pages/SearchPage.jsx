import React, { useState, useEffect } from 'react';
import { searchBooks, addToLibrary, getLibraryBooks } from '../services/api';
import { Search } from 'lucide-react';
import BookCard from '../components/BookCard';

const SearchPage = () => {
    const [query, setQuery] = useState('');
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [hasSearched, setHasSearched] = useState(false);

    const [startIndex, setStartIndex] = useState(0);
    const [currentTopic, setCurrentTopic] = useState('');

    const [savedBookIds, setSavedBookIds] = useState(new Set());

    useEffect(() => {
        // Load initial suggested books
        const loadSuggestedBooks = async () => {
            setLoading(true);
            try {
                // Randomly pick a category to keep it fresh
                const topics = ['subject:fiction', 'subject:history', 'subject:science', 'subject:fantasy'];
                const randomTopic = topics[Math.floor(Math.random() * topics.length)];
                setCurrentTopic(randomTopic);
                setStartIndex(0);

                // Fetch books first
                const results = await searchBooks(randomTopic, 0); // Start at 0
                setBooks(results);

                // Try to sync with library
                try {
                    const libraryBooks = await getLibraryBooks();
                    setSavedBookIds(new Set(libraryBooks.map(b => b.id)));
                } catch (err) {
                    console.warn("Could not fetch library books for sync:", err);
                }
            } catch {
                setMessage('Failed to load content.');
            } finally {
                setLoading(false);
            }
        };
        loadSuggestedBooks();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setMessage('');
        setHasSearched(true);
        setStartIndex(0);
        setCurrentTopic(query); // We use query as the topic for pagination

        try {
            const results = await searchBooks(query, 0);
            setBooks(results);
            if (results.length === 0) setMessage('No books found.');
        } catch {
            setMessage('Failed to fetch books.');
        } finally {
            setLoading(false);
        }
    };

    const handleLoadMore = async () => {
        const nextIndex = startIndex + 40;
        setLoading(true);
        try {
            const moreBooks = await searchBooks(currentTopic, nextIndex);
            if (moreBooks.length === 0) {
                // Could handle "no more results" UI here
            } else {
                setBooks(prev => [...prev, ...moreBooks]);
                setStartIndex(nextIndex);
            }
        } catch {
            // silent fail or specific error
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (book) => {
        try {
            const bookData = {
                id: book.id,
                title: book.volumeInfo.title,
                authors: book.volumeInfo.authors || ['Unknown Author'],
                thumbnail: book.volumeInfo.imageLinks?.thumbnail || '',
                description: book.volumeInfo.description || '',
                link: book.volumeInfo.infoLink || book.volumeInfo.previewLink || '',
                readingStatus: 'Unread',
                notes: '',
                isFavorite: false
            };

            await addToLibrary(bookData);
            setSavedBookIds(prev => new Set(prev).add(book.id));
        } catch (error) {
            console.error(error);
            // Even if error (likely duplicate), we treat as saved
            setSavedBookIds(prev => new Set(prev).add(book.id));
        }
    };

    return (
        <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '4rem', paddingTop: '2rem' }}>
                <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', fontWeight: '800', background: 'linear-gradient(to bottom, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '-0.02em' }}>
                    Discover Your Next <br /> <span style={{ color: 'var(--accent-color)', WebkitTextFillColor: '#8b5cf6' }}>Great Read</span>
                </h2>
                <form onSubmit={handleSearch} style={{ maxWidth: '600px', margin: '0 auto', position: 'relative', boxShadow: '0 0 20px rgba(139, 92, 246, 0.15)', borderRadius: '12px' }}>
                    <input
                        type="text"
                        placeholder="Search by title, author, or keyword..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{ paddingLeft: '3.5rem', fontSize: '1.1rem', height: '3.5rem', background: 'rgba(30, 41, 59, 0.8)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)' }}
                    />
                    <Search style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--accent-color)' }} />
                    <button type="submit" className="btn-primary" style={{ position: 'absolute', right: '0.5rem', top: '0.5rem', bottom: '0.5rem', padding: '0 1.5rem' }}>
                        Search
                    </button>
                </form>
            </div>

            {loading && (
                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                    <div style={{ display: 'inline-block', width: '40px', height: '40px', border: '3px solid rgba(255,255,255,0.1)', borderTopColor: 'var(--accent-color)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                    <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
                </div>
            )}

            {message && <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2rem' }}>{message}</div>}

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    {hasSearched ? 'Search Results' : 'Suggested for You'}
                </h3>
                <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', flexGrow: 1 }}></div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                {books.map((book) => (
                    <BookCard
                        key={book.id}
                        book={book}
                        onSave={handleSave}
                        initialIsSaved={savedBookIds.has(book.id)}
                    />
                ))}
            </div>

            {books.length > 0 && !loading && (
                <div style={{ textAlign: 'center', marginTop: '3rem', marginBottom: '2rem' }}>
                    <button
                        onClick={handleLoadMore}
                        className="btn-secondary"
                        style={{ padding: '0.75rem 2rem', fontSize: '1.1rem' }}
                    >
                        Load More Books
                    </button>
                </div>
            )}
        </div>
    );
};

export default SearchPage;
