import React, { useState } from 'react';
import { Info, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const BookCard = ({ book, onSave, initialIsSaved = false }) => {
    const { title, authors, imageLinks, description, publishedDate, pageCount, categories } = book.volumeInfo;
    const [isSaved, setIsSaved] = useState(initialIsSaved);

    // Sync state if prop changes (optional but good for search result updates if re-rendered)
    React.useEffect(() => {
        setIsSaved(initialIsSaved);
    }, [initialIsSaved]);

    return (
        <div className="glass-panel" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', transition: 'transform 0.3s' }}>
            <Link to={`/book/${book.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <div style={{ position: 'relative', height: '300px', overflow: 'hidden', borderRadius: '12px', marginBottom: '1rem', background: '#0e1217', boxShadow: '0 8px 16px rgba(0,0,0,0.3)' }}>
                    {imageLinks?.thumbnail ? (
                        <img src={imageLinks.thumbnail} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666' }}>No Image</div>
                    )}
                    {categories && (
                        <span style={{ position: 'absolute', top: '0.5rem', right: '0.5rem', background: 'rgba(0,0,0,0.7)', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', backdropFilter: 'blur(4px)' }}>
                            {categories[0]}
                        </span>
                    )}
                </div>

                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.25rem', lineHeight: '1.3' }}>{title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem', fontStyle: 'italic' }}>
                    {authors?.join(', ') || 'Unknown Author'}
                </p>

                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '1rem' }}>
                    {publishedDate && <span>{publishedDate.split('-')[0]}</span>}
                    {pageCount && <span>{pageCount} pages</span>}
                </div>

                <div style={{ marginBottom: '1rem', flexGrow: 1 }}>
                    <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {description || 'No description available.'}
                    </p>
                </div>
            </Link>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: 'auto' }}>
                <Link to={`/book/${book.id}`} style={{ textDecoration: 'none' }}>
                    <button className="btn-secondary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <Info size={16} />
                        Details
                    </button>
                </Link>
                <button
                    className="btn-primary"
                    onClick={() => {
                        if (!isSaved) {
                            onSave(book);
                            setIsSaved(true);
                        }
                    }}
                    style={{
                        width: '100%',
                        fontSize: '0.9rem',
                        background: isSaved ? '#10b981' : 'var(--accent-color)',
                        cursor: isSaved ? 'default' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem'
                    }}
                    disabled={isSaved}
                >
                    {isSaved ? <Check size={16} /> : null}
                    {isSaved ? 'Saved' : 'Save'}
                </button>
            </div>
        </div>
    );
};

export default BookCard;
