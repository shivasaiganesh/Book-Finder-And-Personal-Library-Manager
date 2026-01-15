import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Library, Search, BookOpen } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="glass-panel" style={{
            position: 'sticky',
            top: '1rem',
            zIndex: 100,
            margin: '0 2rem',
            padding: '1rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem'
        }}>
            <a href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <BookOpen className="text-purple-400" color="#8b5cf6" size={32} />
                <h1 style={{ fontSize: '1.5rem', fontWeight: '800', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    MyLibrary
                </h1>
            </a>

            <div style={{ display: 'flex', gap: '1rem' }}>
                <Link to="/" style={{ textDecoration: 'none' }}>
                    <button
                        className={isActive('/') ? 'btn-primary' : 'btn-secondary'}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                        <Search size={18} />
                        Find Books
                    </button>
                </Link>
                <Link to="/library" style={{ textDecoration: 'none' }}>
                    <button
                        className={isActive('/library') ? 'btn-primary' : 'btn-secondary'}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                        <Library size={18} />
                        My Collection
                    </button>
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
