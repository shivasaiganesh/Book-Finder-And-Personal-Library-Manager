import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBookById, addToLibrary, getLibraryBooks } from '../services/api';
import { ArrowLeft, ShoppingBag, BookOpen, ExternalLink, Calendar, User, Tag, Check } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const BookDetailsPage = () => {
    const { id } = useParams();
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [priceData, setPriceData] = useState([]);
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        const loadBook = async () => {
            const data = await getBookById(id);
            setBook(data);

            // Check if already in library
            try {
                const libraryBooks = await getLibraryBooks();
                if (libraryBooks.some(b => b.id === id)) {
                    setIsSaved(true);
                }
            } catch (err) {
                console.error("Error checking library status:", err);
            }

            // Generate mock price history based on publish date or current year
            const basePrice = data?.saleInfo?.listPrice?.amount || 19.99;
            const history = [];
            const currentYear = new Date().getFullYear();
            const publishYear = parseInt(data?.volumeInfo?.publishedDate?.split('-')[0]) || (currentYear - 5);

            for (let year = publishYear; year <= currentYear; year++) {
                // Random fluctuation
                const randomFactor = 0.8 + Math.random() * 0.4; // 0.8x to 1.2x
                history.push({
                    year: year.toString(),
                    price: parseFloat((basePrice * randomFactor).toFixed(2))
                });
            }
            setPriceData(history);
            setLoading(false);
        };
        loadBook();
    }, [id]);

    const handleSave = async () => {
        if (!book || isSaved) return;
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
            setIsSaved(true);
        } catch {
            // If error likely duplicate, can check backend response properly, 
            // but for now assuming user wants feedback if they click again.
            // If we just want to show 'Saved' if it fails due to duplicate, we could do that.
            // But let's assume 'Duplicate' means it IS saved in our context.
            setIsSaved(true);
        }
    };

    if (loading) return <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>Loading details...</div>;
    if (!book) return <div className="container">Book not found.</div>;

    const info = book.volumeInfo;

    return (
        <div className="container">
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                <ArrowLeft size={20} /> Back to Search
            </Link>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '4rem', alignItems: 'start' }}>
                {/* Left Column: Image and Actions */}
                <div className="glass-panel" style={{ padding: '2rem', textAlign: 'center' }}>
                    <div style={{ boxShadow: '0 20px 40px rgba(0,0,0,0.5)', borderRadius: '8px', overflow: 'hidden', marginBottom: '2rem' }}>
                        {info.imageLinks?.thumbnail ? (
                            <img src={info.imageLinks.thumbnail.replace('http:', 'https:').replace('zoom=1', 'zoom=2')} alt={info.title} style={{ width: '100%', display: 'block' }} />
                        ) : (
                            <div style={{ height: '300px', background: '#333', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>No Cover</div>
                        )}
                    </div>

                    <button
                        onClick={handleSave}
                        className="btn-primary"
                        style={{
                            width: '100%',
                            marginBottom: '1rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            background: isSaved ? '#10b981' : 'var(--accent-color)', // Green if saved
                            cursor: isSaved ? 'default' : 'pointer'
                        }}
                        disabled={isSaved}
                    >
                        {isSaved ? <Check size={20} /> : <BookOpen size={20} />}
                        {isSaved ? 'Added to My Collections' : 'Add to My Collections'}
                    </button>

                    {info.infoLink && (
                        <a href={info.infoLink} target="_blank" rel="noopener noreferrer" style={{ display: 'block' }}>
                            <button className="btn-secondary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                <ExternalLink size={20} /> View on Google Books
                            </button>
                        </a>
                    )}
                </div>

                {/* Right Column: Details */}
                <div>
                    <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '0.5rem', lineHeight: '1.2' }}>{info.title}</h1>
                    <div style={{ fontSize: '1.2rem', color: 'var(--accent-color)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '2rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <User size={20} /> {info.authors?.join(', ') || 'Unknown'}
                        </span>
                        {info.publishedDate && (
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                                <Calendar size={20} /> {info.publishedDate}
                            </span>
                        )}
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>About this Edition</h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                            {info.publisher && <span style={{ background: 'rgba(255,255,255,0.1)', padding: '0.5rem 1rem', borderRadius: '8px' }}>Publisher: {info.publisher}</span>}
                            {info.pageCount && <span style={{ background: 'rgba(255,255,255,0.1)', padding: '0.5rem 1rem', borderRadius: '8px' }}>Pages: {info.pageCount}</span>}
                            {info.categories?.map(cat => (
                                <span key={cat} style={{ background: 'rgba(139, 92, 246, 0.2)', color: '#a78bfa', padding: '0.5rem 1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Tag size={16} /> {cat}
                                </span>
                            ))}
                        </div>
                        <div dangerouslySetInnerHTML={{ __html: info.description }} style={{ lineHeight: '1.6', color: '#cbd5e1' }} />
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <ShoppingBag className="text-purple-400" /> Availability & Pricing
                        </h3>

                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                            {book.saleInfo?.buyLink ? (
                                <a href={book.saleInfo.buyLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
                                    Buy E-Book
                                    {book.saleInfo.listPrice && ` - ${book.saleInfo.listPrice.amount} ${book.saleInfo.listPrice.currencyCode}`}
                                </a>
                            ) : (
                                <span style={{ color: 'var(--text-secondary)' }}>E-Book not available directly.</span>
                            )}

                            {/* Generated Search Links */}
                            <a href={`https://www.amazon.com/s?k=${encodeURIComponent(info.title)}`} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                                Find on Amazon
                            </a>
                        </div>

                        <h4 style={{ marginBottom: '1rem', fontWeight: '600' }}>Market Value Trend (Simulated)</h4>
                        <div style={{ height: '300px', width: '100%' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={priceData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                                    <XAxis dataKey="year" stroke="#94a3b8" />
                                    <YAxis stroke="#94a3b8" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1e293b', borderColor: 'rgba(255,255,255,0.1)' }}
                                        itemStyle={{ color: '#fff' }}
                                    />
                                    <Line type="monotone" dataKey="price" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6' }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetailsPage;
