import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';

const Checkout = () => {
    const { cartItems, getCartTotal, clearCart } = useCart();
    const [step, setStep] = useState(1);
    const [orderPlaced, setOrderPlaced] = useState(false);

    const [formData, setFormData] = useState({
        // Shipping
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'United States',
        // Payment
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: ''
    });

    const subtotal = getCartTotal();
    const shipping = subtotal > 100 ? 0 : 10;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        setOrderPlaced(true);
        setTimeout(() => {
            clearCart();
        }, 2000);
    };

    if (orderPlaced) {
        return (
            <div className="container py-3xl" style={{ textAlign: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <CheckCircle size={100} style={{
                        color: 'var(--color-accent-success)',
                        margin: '0 auto var(--spacing-xl)'
                    }} />
                    <h1 style={{
                        fontSize: 'var(--font-size-4xl)',
                        fontWeight: 900,
                        marginBottom: 'var(--spacing-md)'
                    }}>
                        Order Placed Successfully!
                    </h1>
                    <p style={{
                        fontSize: 'var(--font-size-lg)',
                        color: 'var(--color-text-secondary)',
                        marginBottom: 'var(--spacing-md)'
                    }}>
                        Thank you for your purchase. Your order number is #ORD-{Math.floor(Math.random() * 100000)}
                    </p>
                    <p style={{
                        fontSize: 'var(--font-size-base)',
                        color: 'var(--color-text-secondary)',
                        marginBottom: 'var(--spacing-xl)'
                    }}>
                        We've sent a confirmation email to {formData.email}
                    </p>
                    <Button variant="primary" size="large" onClick={() => window.location.href = '/'}>
                        Continue Shopping
                    </Button>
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
                    marginBottom: 'var(--spacing-2xl)',
                    textAlign: 'center'
                }}>
                    Checkout
                </h1>

                {/* Progress Steps */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    marginBottom: 'var(--spacing-3xl)',
                    gap: 'var(--spacing-xl)'
                }}>
                    {['Shipping', 'Payment', 'Review'].map((label, index) => {
                        const stepNum = index + 1;
                        let status = 'inactive';
                        if (step === stepNum) status = 'active';
                        else if (step > stepNum) status = 'completed';

                        return (
                            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                                <div className={`step-dot ${status}`}>
                                    {step > stepNum ? '✓' : stepNum}
                                </div>
                                <span style={{
                                    fontWeight: status === 'active' ? 700 : 500,
                                    color: status === 'active' ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)'
                                }}>
                                    {label}
                                </span>
                                {index < 2 && (
                                    <div style={{ width: '40px', height: '2px', background: 'var(--color-border)', marginLeft: 'var(--spacing-sm)' }} />
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="grid grid-cols-3" style={{ gap: 'var(--spacing-xl)', alignItems: 'flex-start' }}>
                    {/* Form */}
                    <div style={{ gridColumn: 'span 2' }} className="checkout-form-column">
                        <form onSubmit={handlePlaceOrder}>
                            {/* Step 1: Shipping */}
                            {step === 1 && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="glass-card"
                                    style={{ padding: 'var(--spacing-xl)' }}
                                >
                                    <h2 style={{
                                        fontSize: 'var(--font-size-2xl)',
                                        fontWeight: 700,
                                        marginBottom: 'var(--spacing-lg)'
                                    }}>
                                        Shipping Information
                                    </h2>

                                    <div className="grid grid-cols-2" style={{ gap: 'var(--spacing-md)' }}>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>
                                                First Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleInputChange}
                                                className="input"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>
                                                Last Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleInputChange}
                                                className="input"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>
                                                Email *
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                className="input"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>
                                                Phone *
                                            </label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                className="input"
                                                required
                                            />
                                        </div>
                                        <div style={{ gridColumn: 'span 2' }}>
                                            <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>
                                                Address *
                                            </label>
                                            <input
                                                type="text"
                                                name="address"
                                                value={formData.address}
                                                onChange={handleInputChange}
                                                className="input"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>
                                                City *
                                            </label>
                                            <input
                                                type="text"
                                                name="city"
                                                value={formData.city}
                                                onChange={handleInputChange}
                                                className="input"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>
                                                State *
                                            </label>
                                            <input
                                                type="text"
                                                name="state"
                                                value={formData.state}
                                                onChange={handleInputChange}
                                                className="input"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>
                                                ZIP Code *
                                            </label>
                                            <input
                                                type="text"
                                                name="zipCode"
                                                value={formData.zipCode}
                                                onChange={handleInputChange}
                                                className="input"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>
                                                Country *
                                            </label>
                                            <input
                                                type="text"
                                                name="country"
                                                value={formData.country}
                                                onChange={handleInputChange}
                                                className="input"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <Button
                                        variant="primary"
                                        size="large"
                                        type="button"
                                        onClick={() => setStep(2)}
                                        style={{ marginTop: 'var(--spacing-xl)', width: '100%' }}
                                    >
                                        Continue to Payment
                                    </Button>
                                </motion.div>
                            )}

                            {/* Step 2: Payment */}
                            {step === 2 && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="glass-card"
                                    style={{ padding: 'var(--spacing-xl)' }}
                                >
                                    <h2 style={{
                                        fontSize: 'var(--font-size-2xl)',
                                        fontWeight: 700,
                                        marginBottom: 'var(--spacing-lg)'
                                    }}>
                                        Payment Information
                                    </h2>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>
                                                Card Number *
                                            </label>
                                            <input
                                                type="text"
                                                name="cardNumber"
                                                value={formData.cardNumber}
                                                onChange={handleInputChange}
                                                className="input"
                                                placeholder="1234 5678 9012 3456"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>
                                                Cardholder Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="cardName"
                                                value={formData.cardName}
                                                onChange={handleInputChange}
                                                className="input"
                                                required
                                            />
                                        </div>
                                        <div className="grid grid-cols-2" style={{ gap: 'var(--spacing-md)' }}>
                                            <div>
                                                <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>
                                                    Expiry Date *
                                                </label>
                                                <input
                                                    type="text"
                                                    name="expiryDate"
                                                    value={formData.expiryDate}
                                                    onChange={handleInputChange}
                                                    className="input"
                                                    placeholder="MM/YY"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontWeight: 600 }}>
                                                    CVV *
                                                </label>
                                                <input
                                                    type="text"
                                                    name="cvv"
                                                    value={formData.cvv}
                                                    onChange={handleInputChange}
                                                    className="input"
                                                    placeholder="123"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginTop: 'var(--spacing-xl)' }}>
                                        <Button variant="secondary" size="large" type="button" onClick={() => setStep(1)} style={{ flex: 1 }}>
                                            Back
                                        </Button>
                                        <Button variant="primary" size="large" type="button" onClick={() => setStep(3)} style={{ flex: 1 }}>
                                            Review Order
                                        </Button>
                                    </div>
                                </motion.div>
                            )}

                            {/* Step 3: Review */}
                            {step === 3 && (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="glass-card"
                                    style={{ padding: 'var(--spacing-xl)' }}
                                >
                                    <h2 style={{
                                        fontSize: 'var(--font-size-2xl)',
                                        fontWeight: 700,
                                        marginBottom: 'var(--spacing-lg)'
                                    }}>
                                        Review Your Order
                                    </h2>

                                    <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                                        <h3 style={{ fontWeight: 600, marginBottom: 'var(--spacing-sm)' }}>Shipping Address</h3>
                                        <p style={{ color: 'var(--color-text-secondary)' }}>
                                            {formData.firstName} {formData.lastName}<br />
                                            {formData.address}<br />
                                            {formData.city}, {formData.state} {formData.zipCode}<br />
                                            {formData.country}
                                        </p>
                                    </div>

                                    <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                                        <h3 style={{ fontWeight: 600, marginBottom: 'var(--spacing-sm)' }}>Order Items</h3>
                                        {cartItems.map(item => (
                                            <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                padding: 'var(--spacing-sm) 0',
                                                borderBottom: '1px solid var(--color-border)'
                                            }}>
                                                <span>{item.name} (x{item.quantity})</span>
                                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginTop: 'var(--spacing-xl)' }}>
                                        <Button variant="secondary" size="large" type="button" onClick={() => setStep(2)} style={{ flex: 1 }}>
                                            Back
                                        </Button>
                                        <Button variant="primary" size="large" type="submit" style={{ flex: 1 }}>
                                            Place Order
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="order-summary-column">
                        <div className="glass-card" style={{ padding: 'var(--spacing-xl)', position: 'sticky', top: '100px' }}>
                            <h3 style={{
                                fontSize: 'var(--font-size-xl)',
                                fontWeight: 700,
                                marginBottom: 'var(--spacing-lg)'
                            }}>
                                Order Summary
                            </h3>

                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 'var(--spacing-sm)',
                                marginBottom: 'var(--spacing-lg)',
                                paddingBottom: 'var(--spacing-lg)',
                                borderBottom: '1px solid var(--color-border)'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Subtotal</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Shipping</span>
                                    <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Tax</span>
                                    <span>${tax.toFixed(2)}</span>
                                </div>
                            </div>

                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                fontSize: 'var(--font-size-xl)',
                                fontWeight: 700
                            }}>
                                <span>Total</span>
                                <span style={{ color: 'var(--color-accent-primary)' }}>${total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 1024px) {
          .grid-cols-3 {
            grid-template-columns: 1fr !important;
          }
          
          .checkout-form-column {
            grid-column: span 1 !important;
          }
        }

        @media (max-width: 768px) {
          .grid-cols-2 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </div>
    );
};

export default Checkout;
