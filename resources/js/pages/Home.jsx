import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Award, Truck, Shield } from 'lucide-react';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import { categories, products, testimonials } from '../data/mockData';

import Hero from '../components/Hero';

const Home = () => {
    const featuredProducts = products.filter(p => p.featured).slice(0, 8);
    const newArrivals = products.filter(p => p.newArrival).slice(0, 8);
    const onSaleProducts = products.filter(p => p.onSale).slice(0, 4);

    return (
        <div>
            <Hero />

            {/* Features */}
            <section className="py-3xl" style={{
                background: 'var(--color-bg-tertiary)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div className="container">
                    <div className="grid grid-cols-4">
                        {[
                            { icon: Truck, title: 'Free Shipping', desc: 'On orders over $100' },
                            { icon: Shield, title: 'Secure Payment', desc: '100% protected' },
                            { icon: Award, title: 'Premium Quality', desc: 'Guaranteed excellence' },
                            { icon: TrendingUp, title: 'Best Prices', desc: 'Competitive rates' }
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                                className="premium-card"
                                style={{
                                    textAlign: 'center',
                                    padding: 'var(--spacing-xl)',
                                    background: 'var(--color-bg-primary)',
                                    border: '1px solid var(--color-border)'
                                }}
                            >
                                <motion.div
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    style={{
                                        width: '64px',
                                        height: '64px',
                                        margin: '0 auto var(--spacing-md)',
                                        background: 'var(--gradient-primary)',
                                        borderRadius: 'var(--radius-lg)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        boxShadow: 'var(--shadow-glow)'
                                    }}>
                                    <feature.icon size={28} color="white" />
                                </motion.div>
                                <h3 style={{
                                    fontSize: 'var(--font-size-base)',
                                    fontWeight: 800,
                                    marginBottom: 'var(--spacing-xs)',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em'
                                }}>
                                    {feature.title}
                                </h3>
                                <p style={{
                                    color: 'var(--color-text-secondary)',
                                    fontSize: 'var(--font-size-sm)'
                                }}>
                                    {feature.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="py-3xl">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}
                    >
                        <h2 style={{
                            fontSize: 'var(--font-size-4xl)',
                            fontWeight: 900,
                            marginBottom: 'var(--spacing-md)'
                        }}>
                            Shop by Category
                        </h2>
                        <p style={{
                            fontSize: 'var(--font-size-lg)',
                            color: 'var(--color-text-secondary)',
                            maxWidth: '600px',
                            margin: '0 auto'
                        }}>
                            Find the perfect gear for your sport
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-3">
                        {categories.map((category, index) => (
                            <CategoryCard key={category.id} category={category} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-3xl" style={{ background: 'var(--color-bg-secondary)' }}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 'var(--spacing-2xl)'
                        }}
                    >
                        <div>
                            <h2 style={{
                                fontSize: 'var(--font-size-4xl)',
                                fontWeight: 900,
                                marginBottom: 'var(--spacing-sm)'
                            }}>
                                Featured Products
                            </h2>
                            <p style={{
                                fontSize: 'var(--font-size-lg)',
                                color: 'var(--color-text-secondary)'
                            }}>
                                Our top picks for you
                            </p>
                        </div>
                        <Link to="/products">
                            <Button variant="outline" icon={<ArrowRight size={18} />} iconPosition="right">
                                View All
                            </Button>
                        </Link>
                    </motion.div>

                    <div className="grid grid-cols-4">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* New Arrivals */}
            <section className="py-3xl">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 'var(--spacing-2xl)'
                        }}
                    >
                        <div>
                            <h2 style={{
                                fontSize: 'var(--font-size-4xl)',
                                fontWeight: 900,
                                marginBottom: 'var(--spacing-sm)'
                            }}>
                                New Arrivals
                            </h2>
                            <p style={{
                                fontSize: 'var(--font-size-lg)',
                                color: 'var(--color-text-secondary)'
                            }}>
                                Check out the latest additions
                            </p>
                        </div>
                        <Link to="/products?filter=new">
                            <Button variant="outline" icon={<ArrowRight size={18} />} iconPosition="right">
                                View All
                            </Button>
                        </Link>
                    </motion.div>

                    <div className="grid grid-cols-4">
                        {newArrivals.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="py-3xl">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98, y: 50 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="premium-card"
                        style={{
                            background: 'var(--gradient-hero)',
                            padding: 'var(--spacing-3xl)',
                            textAlign: 'center',
                            position: 'relative',
                            overflow: 'hidden',
                            border: 'none',
                            boxShadow: '0 40px 100px -20px rgba(0,0,0,0.4)'
                        }}
                    >
                        {/* Decorative Blur */}
                        <div style={{
                            position: 'absolute',
                            top: '-50%',
                            right: '-10%',
                            width: '400px',
                            height: '400px',
                            background: 'var(--color-accent-primary)',
                            filter: 'blur(150px)',
                            opacity: 0.15,
                            borderRadius: 'full'
                        }} />

                        <h2 style={{
                            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                            fontWeight: 900,
                            marginBottom: 'var(--spacing-md)',
                            color: 'white',
                            lineHeight: 1.1
                        }}>
                            Get 20% Off <br />
                            <span style={{ color: 'var(--color-accent-primary)' }}>Your First Order</span>
                        </h2>
                        <p style={{
                            fontSize: 'var(--font-size-lg)',
                            marginBottom: 'var(--spacing-xl)',
                            color: 'rgba(255, 255, 255, 0.7)',
                            maxWidth: '600px',
                            margin: '0 auto var(--spacing-xl)'
                        }}>
                            Sign up for our newsletter and receive exclusive deals and updates.
                        </p>
                        <form style={{
                            display: 'flex',
                            gap: 'var(--spacing-md)',
                            maxWidth: '600px',
                            margin: '0 auto',
                            justifyContent: 'center',
                            flexWrap: 'wrap',
                            position: 'relative',
                            zIndex: 1
                        }}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="input"
                                style={{
                                    flex: 1,
                                    minWidth: '280px',
                                    background: 'rgba(255, 255, 255, 0.05)',
                                    color: 'white',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    height: '60px',
                                    fontSize: 'var(--font-size-base)',
                                    paddingLeft: 'var(--spacing-lg)'
                                }}
                            />
                            <Button variant="primary" size="large" type="submit" style={{ height: '60px', padding: '0 var(--spacing-2xl)' }}>
                                Subscribe Now
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </section>

            <style>{`
        @media (max-width: 768px) {
          .hero-image {
            display: none !important;
          }
          
          section .grid-cols-2,
          section .grid-cols-3,
          section .grid-cols-4 {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 1024px) {
          section .grid-cols-4 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          section .grid-cols-3 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
        </div>
    );
};

export default Home;
