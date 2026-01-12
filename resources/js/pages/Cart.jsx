import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();

    const subtotal = getCartTotal();
    const shipping = subtotal > 100 ? 0 : 10;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;

    if (cartItems.length === 0) {
        return (
            <div className="container py-3xl" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <ShoppingBag size={80} style={{
                        color: 'var(--color-text-tertiary)',
                        margin: '0 auto var(--spacing-xl)'
                    }} />
                    <h1 style={{
                        fontSize: 'var(--font-size-4xl)',
                        fontWeight: 900,
                        marginBottom: 'var(--spacing-md)'
                    }}>
                        Your Cart is Empty
                    </h1>
                    <p style={{
                        fontSize: 'var(--font-size-lg)',
                        color: 'var(--color-text-secondary)',
                        marginBottom: 'var(--spacing-xl)'
                    }}>
                        Add some products to get started
                    </p>
                    <Link to="/products">
                        <Button variant="primary" size="large" icon={<ArrowRight size={20} />} iconPosition="right">
                            Continue Shopping
                        </Button>
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="py-2xl">
            <div className="container">
                <h1 style={{
                    fontSize: 'var(--font-size-4xl)',
                    fontWeight: 900,
                    marginBottom: 'var(--spacing-sm)'
                }}>
                    Shopping Cart
                </h1>
                <p style={{
                    fontSize: 'var(--font-size-lg)',
                    color: 'var(--color-text-secondary)',
                    marginBottom: 'var(--spacing-2xl)'
                }}>
                    {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
                </p>

                <div className="grid grid-cols-3" style={{ gap: 'var(--spacing-xl)', alignItems: 'flex-start' }}>
                    {/* Cart Items */}
                    <div style={{ gridColumn: 'span 2' }} className="cart-items-column">
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--spacing-md)'
                        }}>
                            {cartItems.map((item, index) => (
                                <motion.div
                                    key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="glass-card"
                                    style={{
                                        padding: 'var(--spacing-lg)',
                                        display: 'flex',
                                        gap: 'var(--spacing-lg)'
                                    }}
                                >
                                    {/* Product Image */}
                                    <Link to={`/product/${item.slug}`}>
                                        <div style={{
                                            width: '120px',
                                            height: '120px',
                                            borderRadius: 'var(--radius-md)',
                                            overflow: 'hidden',
                                            flexShrink: 0,
                                            background: 'var(--color-bg-tertiary)'
                                        }}>
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'cover'
                                                }}
                                            />
                                        </div>
                                    </Link>

                                    {/* Product Info */}
                                    <div style={{ flex: 1 }}>
                                        <Link to={`/product/${item.slug}`} style={{ textDecoration: 'none' }}>
                                            <h3 style={{
                                                fontSize: 'var(--font-size-lg)',
                                                fontWeight: 700,
                                                marginBottom: 'var(--spacing-xs)',
                                                color: 'var(--color-text-primary)'
                                            }}>
                                                {item.name}
                                            </h3>
                                        </Link>

                                        <p style={{
                                            fontSize: 'var(--font-size-sm)',
                                            color: 'var(--color-text-tertiary)',
                                            marginBottom: 'var(--spacing-sm)'
                                        }}>
                                            {item.brand}
                                        </p>

                                        <div style={{
                                            display: 'flex',
                                            gap: 'var(--spacing-md)',
                                            marginBottom: 'var(--spacing-md)'
                                        }}>
                                            <span style={{
                                                fontSize: 'var(--font-size-sm)',
                                                color: 'var(--color-text-secondary)'
                                            }}>
                                                Size: <strong>{item.selectedSize}</strong>
                                            </span>
                                            <span style={{
                                                fontSize: 'var(--font-size-sm)',
                                                color: 'var(--color-text-secondary)'
                                            }}>
                                                Color: <strong>{item.selectedColor}</strong>
                                            </span>
                                        </div>

                                        <div style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between'
                                        }}>
                                            {/* Quantity Controls */}
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 'var(--spacing-sm)',
                                                background: 'var(--color-bg-elevated)',
                                                padding: 'var(--spacing-xs)',
                                                borderRadius: 'var(--radius-md)'
                                            }}>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                                                    style={{
                                                        width: '32px',
                                                        height: '32px',
                                                        border: 'none',
                                                        background: 'transparent',
                                                        borderRadius: 'var(--radius-sm)',
                                                        cursor: 'pointer',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        color: 'var(--color-text-primary)',
                                                        transition: 'background var(--transition-fast)'
                                                    }}
                                                    onMouseEnter={(e) => e.target.style.background = 'var(--glass-bg-hover)'}
                                                    onMouseLeave={(e) => e.target.style.background = 'transparent'}
                                                >
                                                    <Minus size={16} />
                                                </button>

                                                <span style={{
                                                    minWidth: '40px',
                                                    textAlign: 'center',
                                                    fontWeight: 600
                                                }}>
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                                                    style={{
                                                        width: '32px',
                                                        height: '32px',
                                                        border: 'none',
                                                        background: 'transparent',
                                                        borderRadius: 'var(--radius-sm)',
                                                        cursor: 'pointer',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        color: 'var(--color-text-primary)',
                                                        transition: 'background var(--transition-fast)'
                                                    }}
                                                    onMouseEnter={(e) => e.target.style.background = 'var(--glass-bg-hover)'}
                                                    onMouseLeave={(e) => e.target.style.background = 'transparent'}
                                                >
                                                    <Plus size={16} />
                                                </button>
                                            </div>

                                            {/* Price & Remove */}
                                            <div style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 'var(--spacing-lg)'
                                            }}>
                                                <span style={{
                                                    fontSize: 'var(--font-size-xl)',
                                                    fontWeight: 700,
                                                    color: 'var(--color-accent-primary)'
                                                }}>
                                                    ${(item.price * item.quantity).toFixed(2)}
                                                </span>

                                                <button
                                                    onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                                                    style={{
                                                        background: 'none',
                                                        border: 'none',
                                                        cursor: 'pointer',
                                                        color: 'var(--color-accent-danger)',
                                                        padding: 'var(--spacing-sm)',
                                                        borderRadius: 'var(--radius-md)',
                                                        transition: 'background var(--transition-fast)'
                                                    }}
                                                    onMouseEnter={(e) => e.target.style.background = 'rgba(239, 68, 68, 0.1)'}
                                                    onMouseLeave={(e) => e.target.style.background = 'none'}
                                                >
                                                    <Trash2 size={20} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Continue Shopping */}
                        <Link to="/products" style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-xs)',
                            marginTop: 'var(--spacing-lg)',
                            color: 'var(--color-accent-primary)',
                            fontWeight: 600,
                            transition: 'gap var(--transition-fast)'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.gap = 'var(--spacing-sm)'}
                            onMouseLeave={(e) => e.currentTarget.style.gap = 'var(--spacing-xs)'}>
                            ← Continue Shopping
                        </Link>
                    </div>

                    {/* Order Summary */}
                    <div className="order-summary-column">
                        <div className="glass-card" style={{
                            padding: 'var(--spacing-xl)',
                            position: 'sticky',
                            top: '100px'
                        }}>
                            <h2 style={{
                                fontSize: 'var(--font-size-2xl)',
                                fontWeight: 700,
                                marginBottom: 'var(--spacing-lg)'
                            }}>
                                Order Summary
                            </h2>

                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 'var(--spacing-md)',
                                marginBottom: 'var(--spacing-lg)',
                                paddingBottom: 'var(--spacing-lg)',
                                borderBottom: '1px solid var(--color-border)'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Subtotal</span>
                                    <span style={{ fontWeight: 600 }}>${subtotal.toFixed(2)}</span>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Shipping</span>
                                    <span style={{ fontWeight: 600 }}>
                                        {shipping === 0 ? (
                                            <span style={{ color: 'var(--color-accent-success)' }}>FREE</span>
                                        ) : (
                                            `$${shipping.toFixed(2)}`
                                        )}
                                    </span>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Tax</span>
                                    <span style={{ fontWeight: 600 }}>${tax.toFixed(2)}</span>
                                </div>
                            </div>

                            {subtotal < 100 && (
                                <div style={{
                                    padding: 'var(--spacing-sm)',
                                    background: 'rgba(16, 185, 129, 0.1)',
                                    border: '1px solid var(--color-accent-success)',
                                    borderRadius: 'var(--radius-md)',
                                    marginBottom: 'var(--spacing-lg)',
                                    fontSize: 'var(--font-size-sm)',
                                    color: 'var(--color-accent-success)',
                                    textAlign: 'center'
                                }}>
                                    Add ${(100 - subtotal).toFixed(2)} more for FREE shipping!
                                </div>
                            )}

                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                marginBottom: 'var(--spacing-xl)',
                                fontSize: 'var(--font-size-xl)',
                                fontWeight: 700
                            }}>
                                <span>Total</span>
                                <span style={{ color: 'var(--color-accent-primary)' }}>
                                    ${total.toFixed(2)}
                                </span>
                            </div>

                            <Link to="/checkout">
                                <Button
                                    variant="primary"
                                    size="large"
                                    style={{ width: '100%', marginBottom: 'var(--spacing-md)' }}
                                    icon={<ArrowRight size={20} />}
                                    iconPosition="right"
                                >
                                    Proceed to Checkout
                                </Button>
                            </Link>

                            <p style={{
                                fontSize: 'var(--font-size-xs)',
                                color: 'var(--color-text-tertiary)',
                                textAlign: 'center'
                            }}>
                                Secure checkout powered by Stripe
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 1024px) {
          .grid-cols-3 {
            grid-template-columns: 1fr !important;
          }
          
          .cart-items-column {
            grid-column: span 1 !important;
          }
          
          .order-summary-column .glass-card {
            position: static !important;
          }
        }
      `}</style>
        </div>
    );
};

export default Cart;
