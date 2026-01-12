import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, ShoppingCart } from 'lucide-react';
import Button from './Button';
import { products } from '../data/mockData';

const Hero = () => {
    // Select a premium product to showcase
    const premiumProduct = products.find(p => p.id === 1) || products[0];

    return (
        <section
            style={{
                position: 'relative',
                height: '90vh',
                minHeight: '700px',
                display: 'flex',
                alignItems: 'center',
                overflow: 'hidden',
                backgroundColor: 'var(--color-bg-primary)'
            }}>
            {/* Background Image Container */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: 0,
                }}
            >
                <motion.img
                    src="/images/hero/hero-bg.png"
                    alt="Hero Background"
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center',
                    }}
                />
                {/* Overlay */}
                <div
                    className="hero-overlay"
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'var(--hero-gradient)',
                        opacity: 'var(--hero-overlay-opacity)'
                    }}
                />
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 1, width: '100%' }}>
                <div className="grid grid-cols-2" style={{ alignItems: 'center', gap: 'var(--spacing-3xl)' }}>
                    {/* Left: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            style={{
                                display: 'inline-block',
                                padding: 'var(--spacing-xs) var(--spacing-md)',
                                background: 'var(--glass-bg)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: 'var(--radius-full)',
                                marginBottom: 'var(--spacing-lg)',
                                border: '1px solid var(--glass-border)'
                            }}
                        >
                            <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600, color: 'var(--color-accent-primary)' }}>
                                🔥 New Collection 2026
                            </span>
                        </motion.div>

                        <h1 style={{
                            fontSize: 'clamp(3rem, 4.5vw, 4.5rem)',
                            fontWeight: 900,
                            marginBottom: 'var(--spacing-lg)',
                            lineHeight: 1.1,
                            color: 'var(--color-hero-text)'
                        }}>
                            Elevate Your
                            <br />
                            <span style={{
                                background: 'var(--gradient-primary)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text'
                            }}>
                                Performance
                            </span>
                        </h1>

                        <p style={{
                            fontSize: 'var(--font-size-lg)',
                            color: 'var(--color-text-secondary)',
                            marginBottom: 'var(--spacing-2xl)',
                            maxWidth: '500px',
                            lineHeight: 1.6
                        }}>
                            Discover premium sports wear designed for athletes who demand excellence. Quality meets style in every piece.
                        </p>

                        <div style={{ display: 'flex', gap: 'var(--spacing-md)', flexWrap: 'wrap' }}>
                            <Link to="/products">
                                <Button
                                    variant="primary"
                                    size="large"
                                    icon={<ArrowRight size={20} />}
                                    iconPosition="right"
                                >
                                    Shop Now
                                </Button>
                            </Link>
                            <Link to="/products?category=gym-training">
                                <Button
                                    variant="secondary"
                                    size="large"
                                    className="ghost-bg"
                                >
                                    Explore Categories
                                </Button>
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right: Premium Showcase Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 30 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="showcase-container"
                    >
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="glass-card"
                            style={{
                                padding: 'var(--spacing-xl)',
                                position: 'relative',
                                maxWidth: '450px',
                                marginLeft: 'auto',
                                boxShadow: 'var(--shadow-premium)',
                                border: '1px solid var(--glass-border)'
                            }}>
                            <div style={{ position: 'relative', zIndex: 2 }}>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'start',
                                    marginBottom: 'var(--spacing-lg)'
                                }}>
                                    <div>
                                        <span className="badge badge-primary" style={{ marginBottom: 'var(--spacing-xs)' }}>Premium</span>
                                        <h3 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800 }}>{premiumProduct.name}</h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px' }}>
                                            <Star size={14} fill="var(--color-accent-warning)" color="var(--color-accent-warning)" />
                                            <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>{premiumProduct.rating}</span>
                                            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>({premiumProduct.reviews} reviews)</span>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800, color: 'var(--color-accent-primary)' }}>
                                            ${premiumProduct.price.toFixed(2)}
                                        </div>
                                    </div>
                                </div>

                                <Link to={`/product/${premiumProduct.slug}`} style={{ display: 'block', overflow: 'hidden', borderRadius: 'var(--radius-lg)', marginBottom: 'var(--spacing-xl)' }}>
                                    <motion.img
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ duration: 0.5 }}
                                        src={premiumProduct.image}
                                        alt={premiumProduct.name}
                                        style={{ width: '100%', height: 'auto', display: 'block' }}
                                    />
                                </Link>

                                <Link to={`/product/${premiumProduct.slug}`}>
                                    <Button
                                        variant="primary"
                                        size="large"
                                        style={{ width: '100%' }}
                                        icon={<ShoppingCart size={20} />}
                                    >
                                        View Details
                                    </Button>
                                </Link>
                            </div>

                            {/* Decorative background element */}
                            <div style={{
                                position: 'absolute',
                                top: '-20px',
                                right: '-20px',
                                width: '100px',
                                height: '100px',
                                background: 'var(--gradient-primary)',
                                filter: 'blur(50px)',
                                borderRadius: '50%',
                                opacity: 0.3,
                                zIndex: 1
                            }} />
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            <style>{`
                @media (max-width: 991px) {
                    .grid-cols-2 {
                        grid-template-columns: 1fr !important;
                        gap: var(--spacing-2xl) !important;
                    }
                    .showcase-container {
                        display: none;
                    }
                    section {
                        height: auto !important;
                        padding: var(--spacing-3xl) 0;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;
