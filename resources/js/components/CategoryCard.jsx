import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CategoryCard = ({ category, index = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
            <Link to={`/products?category=${category.slug}`}>
                <div
                    className="premium-card"
                    style={{
                        position: 'relative',
                        height: '350px',
                        cursor: 'pointer',
                        border: 'none'
                    }}>
                    {/* Background Image */}
                    <motion.div
                        whileHover={{ scale: 1.15 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            backgroundImage: `url(${category.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundColor: 'var(--color-bg-tertiary)'
                        }}
                    />

                    {/* Gradient Overlay */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.85) 100%)',
                    }} />

                    {/* Content */}
                    <div style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: 'var(--spacing-lg)',
                        zIndex: 1
                    }}>
                        <h3 style={{
                            fontSize: 'var(--font-size-2xl)',
                            fontWeight: 700,
                            marginBottom: 'var(--spacing-xs)',
                            color: 'white'
                        }}>
                            {category.name}
                        </h3>

                        <p style={{
                            fontSize: 'var(--font-size-sm)',
                            color: 'rgba(255, 255, 255, 0.8)',
                            marginBottom: 'var(--spacing-sm)'
                        }}>
                            {category.description}
                        </p>

                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                        }}>
                            <span style={{
                                fontSize: 'var(--font-size-sm)',
                                color: 'rgba(255, 255, 255, 0.9)',
                                fontWeight: 500
                            }}>
                                {category.productCount} Products
                            </span>

                            <motion.div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--spacing-xs)',
                                    color: 'var(--color-accent-primary)',
                                    fontWeight: 600,
                                    fontSize: 'var(--font-size-sm)'
                                }}
                                whileHover={{ x: 5 }}
                            >
                                Shop Now
                                <ArrowRight size={18} />
                            </motion.div>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default CategoryCard;
