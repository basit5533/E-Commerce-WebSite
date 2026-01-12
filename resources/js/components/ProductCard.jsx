import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from './Button';

const ProductCard = ({ product }) => {
    const { addToCart, addToWishlist, isInWishlist } = useCart();
    const inWishlist = isInWishlist(product.id);

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();

        // Add with default size and color
        const defaultSize = product.sizes[0];
        const defaultColor = product.colors[0];
        addToCart(product, defaultSize, defaultColor, 1);

        // Optional: Show toast notification
        alert(`${product.name} added to cart!`);
    };

    const handleWishlistToggle = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToWishlist(product);
    };

    const discountPercentage = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
            <Link to={`/product/${product.slug}`} className="block">
                <div
                    className="premium-card overflow-hidden h-full flex flex-col"
                    style={{
                        position: 'relative',
                    }}
                >
                    {/* Image Container */}
                    <div style={{
                        position: 'relative',
                        paddingTop: '100%',
                        overflow: 'hidden',
                        backgroundColor: 'var(--color-bg-tertiary)'
                    }}>
                        <motion.img
                            src={product.image}
                            alt={product.name}
                            whileHover={{ scale: 1.15 }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                            }}
                        />

                        {/* Badges */}
                        <div style={{
                            position: 'absolute',
                            top: 'var(--spacing-sm)',
                            left: 'var(--spacing-sm)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--spacing-xs)'
                        }}>
                            {product.newArrival && (
                                <span className="badge badge-primary">New</span>
                            )}
                            {product.onSale && discountPercentage > 0 && (
                                <span className="badge badge-danger">-{discountPercentage}%</span>
                            )}
                        </div>

                        {/* Wishlist Button */}
                        <motion.button
                            onClick={handleWishlistToggle}
                            whileHover={{ scale: 1.1, backgroundColor: 'var(--color-bg-primary)' }}
                            whileTap={{ scale: 0.9 }}
                            style={{
                                position: 'absolute',
                                top: 'var(--spacing-sm)',
                                right: 'var(--spacing-sm)',
                                background: 'var(--glass-bg)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid var(--glass-border)',
                                borderRadius: 'var(--radius-full)',
                                width: '36px',
                                height: '36px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                                zIndex: 10
                            }}
                        >
                            <Heart
                                size={18}
                                fill={inWishlist ? 'var(--color-accent-danger)' : 'none'}
                                color={inWishlist ? 'var(--color-accent-danger)' : 'var(--color-text-primary)'}
                            />
                        </motion.button>
                    </div>

                    {/* Product Info */}
                    <div style={{ padding: 'var(--spacing-md)', flex: 1, display: 'flex', flexDirection: 'column' }}>
                        {/* Brand */}
                        <p style={{
                            fontSize: 'var(--font-size-xs)',
                            color: 'var(--color-text-tertiary)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            marginBottom: 'var(--spacing-xs)'
                        }}>
                            {product.brand}
                        </p>

                        {/* Product Name */}
                        <h3 style={{
                            fontSize: 'var(--font-size-base)',
                            fontWeight: 600,
                            marginBottom: 'var(--spacing-sm)',
                            color: 'var(--color-text-primary)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical'
                        }}>
                            {product.name}
                        </h3>

                        {/* Rating */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-xs)',
                            marginBottom: 'var(--spacing-sm)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                                <Star size={14} fill="var(--color-accent-warning)" color="var(--color-accent-warning)" />
                                <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>
                                    {product.rating}
                                </span>
                            </div>
                            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
                                ({product.reviews})
                            </span>
                        </div>

                        {/* Price */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-sm)',
                            marginBottom: 'var(--spacing-md)',
                            marginTop: 'auto'
                        }}>
                            <span style={{
                                fontSize: 'var(--font-size-xl)',
                                fontWeight: 700,
                                color: 'var(--color-accent-primary)'
                            }}>
                                ${product.price.toFixed(2)}
                            </span>
                            {product.originalPrice && (
                                <span style={{
                                    fontSize: 'var(--font-size-sm)',
                                    color: 'var(--color-text-tertiary)',
                                    textDecoration: 'line-through'
                                }}>
                                    ${product.originalPrice.toFixed(2)}
                                </span>
                            )}
                        </div>

                        {/* Add to Cart Button */}
                        <Button
                            variant="primary"
                            size="medium"
                            onClick={handleAddToCart}
                            disabled={!product.inStock}
                            icon={<ShoppingCart size={18} />}
                            style={{ width: '100%' }}
                        >
                            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                        </Button>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default ProductCard;
