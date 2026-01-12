import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    ShoppingCart,
    User,
    Menu,
    X,
    Heart,
    ChevronDown
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { categories } from '../data/mockData';
import ThemeToggle from './ThemeToggle';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const { getCartCount, wishlist } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${searchQuery}`);
            setSearchQuery('');
        }
    };

    return (
        <header
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 'var(--z-sticky)',
                transition: 'all var(--transition-base)'
            }}
            className={isScrolled ? 'glass-header' : ''}
        >
            <div className="container">
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: 'var(--spacing-md) 0',
                    gap: 'var(--spacing-lg)'
                }}>
                    {/* Logo */}
                    <Link to="/" style={{ textDecoration: 'none' }}>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--spacing-xs)'
                            }}
                        >
                            <svg width="32" height="32" viewBox="0 0 512 512" style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}>
                                <defs>
                                    <linearGradient id="headerLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" style={{ stopColor: 'var(--color-accent-primary)', stopOpacity: 1 }} />
                                        <stop offset="100%" style={{ stopColor: 'var(--color-accent-secondary)', stopOpacity: 1 }} />
                                    </linearGradient>
                                </defs>
                                <path fill="url(#headerLogoGrad)" d="M256 32c12.5 0 24.1 6.7 30.3 17.6l192 336c6.5 11.4 6.2 25.4-.7 36.4s-19.1 18-32.2 18H66.7c-13.1 0-25.3-7-32.2-18s-7.2-25-.7-36.4l192-336c6.2-10.9 17.8-17.6 30.3-17.6zm0 115.7l-94.6 165.6h189.2L256 147.7z" />
                                <path fill="white" opacity="0.8" d="M280.5 192l-49 84h32v48l49-84h-32v-48z" />
                            </svg>
                            <span style={{
                                fontSize: 'var(--font-size-xl)',
                                fontWeight: 900,
                                background: 'var(--gradient-primary)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                                letterSpacing: '-0.04em'
                            }}>
                                SPORTSWEAR
                            </span>
                        </motion.div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav style={{
                        display: 'flex',
                        gap: 'var(--spacing-xl)',
                        alignItems: 'center'
                    }}
                        className="desktop-nav">
                        {['Home', 'Categories', 'All Products'].map((item) => {
                            const path = item === 'Home' ? '/' : item === 'All Products' ? '/products' : null;

                            if (item === 'Categories') {
                                return (
                                    <div key={item} style={{ position: 'relative' }} className="category-dropdown">
                                        <button style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--spacing-xs)',
                                            background: 'none',
                                            border: 'none',
                                            color: 'var(--color-text-primary)',
                                            fontWeight: 600,
                                            cursor: 'pointer',
                                            fontSize: 'var(--font-size-sm)',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.05em',
                                            padding: 'var(--spacing-xs) 0'
                                        }}
                                            className="nav-link">
                                            {item}
                                            <ChevronDown size={14} />
                                        </button>

                                        {/* Dropdown Menu */}
                                        <div className="dropdown-menu" style={{
                                            position: 'absolute',
                                            top: '100%',
                                            left: '50%',
                                            transform: 'translateX(-50%) translateY(-10px)',
                                            marginTop: 'var(--spacing-sm)',
                                            background: 'var(--glass-bg)',
                                            backdropFilter: 'blur(30px)',
                                            border: '1px solid var(--glass-border)',
                                            borderRadius: 'var(--radius-xl)',
                                            padding: 'var(--spacing-sm)',
                                            minWidth: '220px',
                                            opacity: 0,
                                            visibility: 'hidden',
                                            transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                                            boxShadow: 'var(--shadow-premium)'
                                        }}>
                                            {categories.map(category => (
                                                <Link
                                                    key={category.id}
                                                    to={`/products?category=${category.slug}`}
                                                    style={{
                                                        display: 'block',
                                                        padding: 'var(--spacing-sm) var(--spacing-md)',
                                                        color: 'var(--color-text-primary)',
                                                        fontWeight: 500,
                                                        borderRadius: 'var(--radius-lg)',
                                                        transition: 'all 0.2s ease',
                                                        fontSize: 'var(--font-size-sm)'
                                                    }}
                                                    onMouseEnter={(e) => {
                                                        e.target.style.background = 'var(--gradient-primary)';
                                                        e.target.style.color = 'white';
                                                    }}
                                                    onMouseLeave={(e) => {
                                                        e.target.style.background = 'transparent';
                                                        e.target.style.color = 'var(--color-text-primary)';
                                                    }}
                                                >
                                                    {category.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                );
                            }

                            return (
                                <Link key={item} to={path} style={{
                                    color: 'var(--color-text-primary)',
                                    fontWeight: 600,
                                    fontSize: 'var(--font-size-sm)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    position: 'relative',
                                    padding: 'var(--spacing-xs) 0'
                                }}
                                    className="nav-link-underline">
                                    {item}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} style={{
                        flex: 1,
                        maxWidth: '400px',
                        display: 'flex'
                    }}
                        className="search-bar">
                        <div style={{
                            position: 'relative',
                            width: '100%'
                        }}>
                            <Search
                                size={20}
                                style={{
                                    position: 'absolute',
                                    left: 'var(--spacing-md)',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: 'var(--color-text-tertiary)'
                                }}
                            />
                            <input
                                type="text"
                                placeholder="Search for products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="input"
                                style={{
                                    paddingLeft: 'calc(var(--spacing-md) * 2 + 20px)',
                                    width: '100%'
                                }}
                            />
                        </div>
                    </form>

                    {/* Action Icons */}
                    <div style={{
                        display: 'flex',
                        gap: 'var(--spacing-md)',
                        alignItems: 'center'
                    }}>
                        {/* Wishlist */}
                        <Link to="/wishlist">
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                style={{
                                    position: 'relative',
                                    cursor: 'pointer',
                                    color: 'var(--color-text-primary)'
                                }}
                            >
                                <Heart size={24} />
                                {wishlist.length > 0 && (
                                    <span style={{
                                        position: 'absolute',
                                        top: '-8px',
                                        right: '-8px',
                                        background: 'var(--color-accent-danger)',
                                        color: 'white',
                                        borderRadius: 'var(--radius-full)',
                                        width: '20px',
                                        height: '20px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: 'var(--font-size-xs)',
                                        fontWeight: 700
                                    }}>
                                        {wishlist.length}
                                    </span>
                                )}
                            </motion.div>
                        </Link>

                        {/* Cart */}
                        <Link to="/cart">
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                style={{
                                    position: 'relative',
                                    cursor: 'pointer',
                                    color: 'var(--color-text-primary)'
                                }}
                            >
                                <ShoppingCart size={24} />
                                {getCartCount() > 0 && (
                                    <span style={{
                                        position: 'absolute',
                                        top: '-8px',
                                        right: '-8px',
                                        background: 'var(--gradient-accent)',
                                        color: 'white',
                                        borderRadius: 'var(--radius-full)',
                                        width: '20px',
                                        height: '20px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontSize: 'var(--font-size-xs)',
                                        fontWeight: 700
                                    }}>
                                        {getCartCount()}
                                    </span>
                                )}
                            </motion.div>
                        </Link>

                        {/* Theme Toggle */}
                        <ThemeToggle />

                        {/* User Account */}
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            style={{
                                cursor: 'pointer',
                                color: 'var(--color-text-primary)'
                            }}
                            className="desktop-only"
                        >
                            <User size={24} />
                        </motion.div>

                        {/* Mobile Menu Toggle */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--color-text-primary)',
                                cursor: 'pointer',
                                padding: 0
                            }}
                            className="mobile-menu-toggle"
                        >
                            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{
                            background: 'var(--color-bg-secondary)',
                            borderTop: '1px solid var(--color-border)'
                        }}
                        className="mobile-menu"
                    >
                        <div className="container" style={{ padding: 'var(--spacing-lg) 0' }}>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 'var(--spacing-md)' }}>
                                <ThemeToggle />
                            </div>
                            <nav style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 'var(--spacing-md)'
                            }}>
                                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} style={{
                                    color: 'var(--color-text-primary)',
                                    padding: 'var(--spacing-sm)',
                                    fontWeight: 500
                                }}>
                                    Home
                                </Link>
                                <Link to="/products" onClick={() => setIsMobileMenuOpen(false)} style={{
                                    color: 'var(--color-text-primary)',
                                    padding: 'var(--spacing-sm)',
                                    fontWeight: 500
                                }}>
                                    All Products
                                </Link>
                                {categories.map(category => (
                                    <Link
                                        key={category.id}
                                        to={`/products?category=${category.slug}`}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        style={{
                                            color: 'var(--color-text-secondary)',
                                            padding: 'var(--spacing-sm) var(--spacing-lg)',
                                            fontSize: 'var(--font-size-sm)'
                                        }}
                                    >
                                        {category.name}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (max-width: 768px) {
          .desktop-nav,
          .search-bar,
          .desktop-only {
            display: none !important;
          }
        }

        @media (min-width: 769px) {
          .mobile-menu-toggle,
          .mobile-menu {
            display: none !important;
          }
          
          .category-dropdown:hover .dropdown-menu {
            opacity: 1 !important;
            visibility: visible !important;
            transform: translateX(-50%) translateY(0) !important;
          }

          .nav-link-underline::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 0;
            height: 2px;
            background: var(--gradient-primary);
            transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          }

          .nav-link-underline:hover::after {
            width: 100%;
          }
        }
      `}</style>
        </header>
    );
};

export default Header;
