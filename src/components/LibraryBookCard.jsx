import React from 'react';
import { Trash2, Heart, Edit3, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const LibraryBookCard = ({ book, onToggleFavorite, onStatusChange, onEdit, onDelete }) => {

    return (
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%' }}>
            <Link to={`/book/${book.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <div style={{ display: 'flex', padding: '1.25rem', gap: '1.25rem' }}>
                    <div style={{ position: 'relative', width: '100px', height: '150px', flexShrink: 0, borderRadius: '8px', overflow: 'hidden', background: '#0e1217', boxShadow: '0 4px 8px rgba(0,0,0,0.3)' }}>
                        {book.thumbnail ? (
                            <img src={book.thumbnail} alt={book.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                            <div style={{ width: '100%', height: '100%', background: '#333' }}></div>
                        )}
                    </div>
                    <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '0.25rem', lineHeight: '1.3', color: 'var(--text-primary)' }}>{book.title}</h3>
                        </div>
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                onToggleFavorite(book);
                            }}
                            style={{
                                position: 'absolute',
                                top: '10px',
                                right: '10px',
                                background: 'rgba(0,0,0,0.5)',
                                padding: '6px',
                                borderRadius: '50%',
                                color: book.isFavorite ? '#ec4899' : 'rgba(255,255,255,0.7)',
                                transition: 'all 0.2s',
                                border: 'none',
                                cursor: 'pointer',
                                zIndex: 10
                            }}
                            title="Toggle Favorite"
                        >
                            <Heart size={18} fill={book.isFavorite ? 'currentColor' : 'none'} />
                        </button>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem', fontStyle: 'italic' }}>
                            {book.authors?.join(', ')}
                        </p>

                        {book.description && (
                            <div style={{ fontSize: '0.85rem', color: '#cbd5e1', marginTop: '0.5rem', marginBottom: '0.5rem' }}>
                                <p style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', margin: 0 }}>
                                    {book.description}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </Link>

            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Reading Status</label>
                    <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '4px', borderRadius: '14px', width: 'fit-content' }}>
                        {['Unread', 'Reading', 'Completed'].map(status => (
                            <button
                                key={status}
                                onClick={() => onStatusChange(book, status)}
                                style={{
                                    fontSize: '0.75rem',
                                    padding: '6px 12px',
                                    borderRadius: '10px',
                                    background: book.readingStatus === status ? 'var(--accent-color)' : 'transparent',
                                    color: book.readingStatus === status ? '#fff' : 'var(--text-secondary)',
                                    fontWeight: book.readingStatus === status ? '600' : '400',
                                    border: 'none',
                                    boxShadow: book.readingStatus === status ? '0 2px 4px rgba(0,0,0,0.2)' : 'none'
                                }}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                {book.notes && (
                    <div style={{ marginBottom: '1rem', padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', borderLeft: '3px solid var(--accent-color)' }}>
                        <p style={{ fontSize: '0.85rem', color: '#cbd5e1', fontStyle: 'italic', margin: 0 }}>"{book.notes}"</p>
                    </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                    <button onClick={() => onEdit(book)} className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }} title="Edit Notes">
                        <Edit3 size={16} /> Edit Notes
                    </button>
                    <button
                        onClick={() => onDelete(book.id)}
                        className="btn-secondary"
                        style={{ padding: '0.5rem', color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' }}
                        title="Delete"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LibraryBookCard;
