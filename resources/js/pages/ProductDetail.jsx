import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Heart, ShoppingCart, Truck, Shield, RotateCcw, ChevronLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import { products } from '../data/mockData';

const ProductDetail = () => {
    const { slug } = useParams();
    const product = products.find(p => p.slug === slug);
    const { addToCart, addToWishlist, isInWishlist } = useCart();

    const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
    const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);
    const [isAdded, setIsAdded] = useState(false);

    if (!product) {
        return (
            <div className="container py-3xl" style={{ textAlign: 'center' }}>
                <h1 style={{ fontSize: 'var(--font-size-4xl)', marginBottom: 'var(--spacing-md)' }}>
                    Product Not Found
                </h1>
                <Link to="/products">
                    <Button variant="primary">Back to Products</Button>
                </Link>
            </div>
        );
    }

    const relatedProducts = products
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 4);

    const handleAddToCart = () => {
        addToCart(product, selectedSize, selectedColor, quantity);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 3000);
    };

    const discountPercentage = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return (
        <div className="py-2xl">
            <div className="container">
                {/* Breadcrumb */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-sm)',
                    marginBottom: 'var(--spacing-xl)',
                    color: 'var(--color-text-secondary)',
                    fontSize: 'var(--font-size-sm)'
                }}>
                    <Link to="/" style={{ color: 'var(--color-text-secondary)' }}>Home</Link>
                    <span>/</span>
                    <Link to="/products" style={{ color: 'var(--color-text-secondary)' }}>Products</Link>
                    <span>/</span>
                    <span style={{ color: 'var(--color-text-primary)' }}>{product.name}</span>
                </div>

                <Link to="/products" className="nav-link" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-xs)',
                    marginBottom: 'var(--spacing-xl)',
                    fontWeight: 500
                }}>
                    <ChevronLeft size={20} />
                    Back to Products
                </Link>

                {/* Product Details */}
                <div className="grid grid-cols-2" style={{ gap: 'var(--spacing-3xl)', marginBottom: 'var(--spacing-3xl)' }}>
                    {/* Images */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{
                                position: 'relative',
                                paddingTop: '100%',
                                background: 'var(--color-bg-tertiary)',
                                borderRadius: 'var(--radius-xl)',
                                overflow: 'hidden',
                                marginBottom: 'var(--spacing-md)'
                            }}
                        >
                            <img
                                src={product.images[selectedImage] || product.image}
                                alt={product.name}
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover'
                                }}
                            />

                            {product.onSale && discountPercentage > 0 && (
                                <span className="badge badge-danger" style={{
                                    position: 'absolute',
                                    top: 'var(--spacing-md)',
                                    left: 'var(--spacing-md)'
                                }}>
                                    -{discountPercentage}% OFF
                                </span>
                            )}
                        </motion.div>

                        {/* Thumbnail Gallery */}
                        {product.images.length > 1 && (
                            <div style={{
                                display: 'flex',
                                gap: 'var(--spacing-sm)'
                            }}>
                                {product.images.map((img, index) => (
                                    <div
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        style={{
                                            width: '80px',
                                            height: '80px',
                                            borderRadius: 'var(--radius-md)',
                                            overflow: 'hidden',
                                            cursor: 'pointer',
                                            border: selectedImage === index
                                                ? '2px solid var(--color-accent-primary)'
                                                : '2px solid transparent',
                                            transition: 'all var(--transition-fast)'
                                        }}
                                    >
                                        <img
                                            src={img}
                                            alt={`${product.name} ${index + 1}`}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                objectFit: 'cover'
                                            }}
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div>
                        <span style={{
                            fontSize: 'var(--font-size-sm)',
                            color: 'var(--color-accent-primary)',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em'
                        }}>
                            {product.brand}
                        </span>

                        <h1 style={{
                            fontSize: 'var(--font-size-3xl)',
                            fontWeight: 900,
                            marginTop: 'var(--spacing-sm)',
                            marginBottom: 'var(--spacing-md)'
                        }}>
                            {product.name}
                        </h1>

                        {/* Rating */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-md)',
                            marginBottom: 'var(--spacing-lg)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}>
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={18}
                                        fill={i < Math.floor(product.rating) ? 'var(--color-accent-warning)' : 'none'}
                                        color="var(--color-accent-warning)"
                                    />
                                ))}
                                <span style={{ fontWeight: 600, marginLeft: 'var(--spacing-xs)' }}>
                                    {product.rating}
                                </span>
                            </div>
                            <span style={{ color: 'var(--color-text-secondary)' }}>
                                ({product.reviews} reviews)
                            </span>
                        </div>

                        {/* Price */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-md)',
                            marginBottom: 'var(--spacing-xl)'
                        }}>
                            <span style={{
                                fontSize: 'var(--font-size-4xl)',
                                fontWeight: 900,
                                color: 'var(--color-accent-primary)'
                            }}>
                                ${product.price.toFixed(2)}
                            </span>
                            {product.originalPrice && (
                                <span style={{
                                    fontSize: 'var(--font-size-xl)',
                                    color: 'var(--color-text-tertiary)',
                                    textDecoration: 'line-through'
                                }}>
                                    ${product.originalPrice.toFixed(2)}
                                </span>
                            )}
                        </div>

                        {/* Description */}
                        <p style={{
                            color: 'var(--color-text-secondary)',
                            lineHeight: 1.6,
                            marginBottom: 'var(--spacing-xl)'
                        }}>
                            {product.description}
                        </p>

                        {/* Size Selector */}
                        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                            <h3 style={{
                                fontSize: 'var(--font-size-base)',
                                fontWeight: 600,
                                marginBottom: 'var(--spacing-sm)'
                            }}>
                                Size
                            </h3>
                            <div style={{
                                display: 'flex',
                                gap: 'var(--spacing-sm)',
                                flexWrap: 'wrap'
                            }}>
                                {product.sizes.map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        style={{
                                            padding: 'var(--spacing-sm) var(--spacing-md)',
                                            border: selectedSize === size
                                                ? '2px solid var(--color-accent-primary)'
                                                : '1px solid var(--color-border)',
                                            background: selectedSize === size
                                                ? 'var(--glass-bg-hover)'
                                                : 'var(--color-bg-elevated)',
                                            borderRadius: 'var(--radius-md)',
                                            cursor: 'pointer',
                                            fontWeight: 600,
                                            color: selectedSize === size
                                                ? 'var(--color-accent-primary)'
                                                : 'var(--color-text-primary)',
                                            transition: 'all var(--transition-fast)'
                                        }}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Color Selector */}
                        <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                            <h3 style={{
                                fontSize: 'var(--font-size-base)',
                                fontWeight: 600,
                                marginBottom: 'var(--spacing-sm)'
                            }}>
                                Color
                            </h3>
                            <div style={{
                                display: 'flex',
                                gap: 'var(--spacing-sm)',
                                flexWrap: 'wrap'
                            }}>
                                {product.colors.map(color => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        style={{
                                            padding: 'var(--spacing-sm) var(--spacing-md)',
                                            border: selectedColor === color
                                                ? '2px solid var(--color-accent-primary)'
                                                : '1px solid var(--color-border)',
                                            background: selectedColor === color
                                                ? 'var(--glass-bg-hover)'
                                                : 'var(--color-bg-elevated)',
                                            borderRadius: 'var(--radius-md)',
                                            cursor: 'pointer',
                                            fontWeight: 600,
                                            color: selectedColor === color
                                                ? 'var(--color-accent-primary)'
                                                : 'var(--color-text-primary)',
                                            transition: 'all var(--transition-fast)'
                                        }}
                                    >
                                        {color}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                            <h3 style={{
                                fontSize: 'var(--font-size-base)',
                                fontWeight: 600,
                                marginBottom: 'var(--spacing-sm)'
                            }}>
                                Quantity
                            </h3>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--spacing-sm)'
                            }}>
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        border: '1px solid var(--color-border)',
                                        background: 'var(--color-bg-elevated)',
                                        borderRadius: 'var(--radius-md)',
                                        cursor: 'pointer',
                                        fontSize: 'var(--font-size-lg)',
                                        fontWeight: 700,
                                        color: 'var(--color-text-primary)'
                                    }}
                                >
                                    -
                                </button>
                                <span style={{
                                    width: '60px',
                                    textAlign: 'center',
                                    fontSize: 'var(--font-size-lg)',
                                    fontWeight: 700
                                }}>
                                    {quantity}
                                </span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        border: '1px solid var(--color-border)',
                                        background: 'var(--color-bg-elevated)',
                                        borderRadius: 'var(--radius-md)',
                                        cursor: 'pointer',
                                        fontSize: 'var(--font-size-lg)',
                                        fontWeight: 700,
                                        color: 'var(--color-text-primary)'
                                    }}
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--spacing-md)',
                            marginBottom: 'var(--spacing-xl)'
                        }}>
                            <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                                <Button
                                    variant="primary"
                                    size="large"
                                    onClick={handleAddToCart}
                                    disabled={!product.inStock}
                                    icon={<ShoppingCart size={20} />}
                                    style={{ flex: 1 }}
                                >
                                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                                </Button>
                                <Button
                                    variant="secondary"
                                    size="large"
                                    onClick={() => addToWishlist(product)}
                                    icon={<Heart
                                        size={20}
                                        fill={isInWishlist(product.id) ? 'var(--color-accent-danger)' : 'none'}
                                    />}
                                >
                                    Wishlist
                                </Button>
                            </div>

                            <AnimatePresence>
                                {isAdded && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0 }}
                                        style={{
                                            padding: 'var(--spacing-sm)',
                                            background: 'var(--color-accent-success)',
                                            color: 'white',
                                            borderRadius: 'var(--radius-md)',
                                            textAlign: 'center',
                                            fontWeight: 600,
                                            fontSize: 'var(--font-size-sm)'
                                        }}
                                    >
                                        ✓ Added to cart successfully!
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Features */}
                        <div className="glass-card" style={{ padding: 'var(--spacing-lg)' }}>
                            {[
                                { icon: Truck, text: 'Free shipping on orders over $100' },
                                { icon: RotateCcw, text: '30-day return policy' },
                                { icon: Shield, text: '100% authentic products' }
                            ].map((feature, index) => (
                                <div
                                    key={index}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--spacing-md)',
                                        padding: 'var(--spacing-sm) 0',
                                        borderBottom: index < 2 ? '1px solid var(--color-border)' : 'none'
                                    }}
                                >
                                    <feature.icon size={20} style={{ color: 'var(--color-accent-primary)' }} />
                                    <span style={{ fontSize: 'var(--font-size-sm)' }}>{feature.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <section className="py-2xl">
                        <h2 style={{
                            fontSize: 'var(--font-size-3xl)',
                            fontWeight: 900,
                            marginBottom: 'var(--spacing-xl)'
                        }}>
                            You May Also Like
                        </h2>
                        <div className="grid grid-cols-4">
                            {relatedProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </section>
                )}
            </div>

            <style>{`
        @media (max-width: 768px) {
          .grid-cols-2,
          .grid-cols-4 {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 1024px) {
          .grid-cols-4 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
        </div>
    );
};

export default ProductDetail;
