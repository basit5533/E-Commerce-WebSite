import React from 'react';
import { Link } from 'react-router-dom';
import {
    Facebook,
    Twitter,
    Instagram,
    Youtube,
    Mail,
    MapPin,
    Phone
} from 'lucide-react';
import Button from './Button';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer style={{
            background: 'var(--color-bg-secondary)',
            borderTop: '1px solid var(--color-border)',
            marginTop: 'var(--spacing-3xl)'
        }}>
            <div className="container py-3xl">
                <div className="grid grid-cols-4" style={{
                    gap: 'var(--spacing-2xl)'
                }}>
                    {/* Company Info */}
                    <div>
                        <div style={{
                            fontSize: 'var(--font-size-2xl)',
                            fontWeight: 900,
                            background: 'var(--gradient-accent)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            marginBottom: 'var(--spacing-md)'
                        }}>
                            SPORTSWEAR
                        </div>
                        <p style={{
                            color: 'var(--color-text-tertiary)',
                            marginBottom: 'var(--spacing-lg)',
                            lineHeight: 1.6
                        }}>
                            Your ultimate destination for premium sports wear and athletic gear. Quality, performance, and style combined.
                        </p>

                        {/* Social Links */}
                        <div style={{
                            display: 'flex',
                            gap: 'var(--spacing-sm)'
                        }}>
                            {[
                                { icon: Facebook, href: '#' },
                                { icon: Twitter, href: '#' },
                                { icon: Instagram, href: '#' },
                                { icon: Youtube, href: '#' }
                            ].map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: 'var(--radius-md)',
                                        background: 'var(--color-bg-elevated)',
                                        border: '1px solid var(--color-border)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--color-text-secondary)',
                                        transition: 'all var(--transition-base)'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'var(--gradient-primary)';
                                        e.currentTarget.style.color = 'white';
                                        e.currentTarget.style.borderColor = 'transparent';
                                        e.currentTarget.style.transform = 'translateY(-3px)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'var(--color-bg-elevated)';
                                        e.currentTarget.style.color = 'var(--color-text-secondary)';
                                        e.currentTarget.style.borderColor = 'var(--color-border)';
                                        e.currentTarget.style.transform = 'translateY(0)';
                                    }}
                                >
                                    <social.icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{
                            fontSize: 'var(--font-size-lg)',
                            fontWeight: 700,
                            marginBottom: 'var(--spacing-lg)',
                            color: 'var(--color-text-primary)'
                        }}>
                            Quick Links
                        </h4>
                        <ul style={{
                            listStyle: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--spacing-sm)'
                        }}>
                            {[
                                { label: 'About Us', to: '/about' },
                                { label: 'Contact', to: '/contact' },
                                { label: 'FAQs', to: '/faq' },
                                { label: 'Shipping Info', to: '/shipping' },
                                { label: 'Returns', to: '/returns' },
                                { label: 'Size Guide', to: '/size-guide' }
                            ].map((link, index) => (
                                <li key={index}>
                                    <Link
                                        to={link.to}
                                        style={{
                                            color: 'var(--color-text-secondary)',
                                            transition: 'color var(--transition-fast)'
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = 'var(--color-accent-primary)'}
                                        onMouseLeave={(e) => e.target.style.color = 'var(--color-text-secondary)'}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 style={{
                            fontSize: 'var(--font-size-lg)',
                            fontWeight: 700,
                            marginBottom: 'var(--spacing-lg)',
                            color: 'var(--color-text-primary)'
                        }}>
                            Categories
                        </h4>
                        <ul style={{
                            listStyle: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--spacing-sm)'
                        }}>
                            {[
                                'Running',
                                'Gym & Training',
                                'Yoga',
                                'Swimming',
                                'Cycling',
                                'Basketball'
                            ].map((category, index) => (
                                <li key={index}>
                                    <Link
                                        to={`/products?category=${category.toLowerCase().replace(/\s+/g, '-')}`}
                                        style={{
                                            color: 'var(--color-text-secondary)',
                                            transition: 'color var(--transition-fast)'
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = 'var(--color-accent-primary)'}
                                        onMouseLeave={(e) => e.target.style.color = 'var(--color-text-secondary)'}
                                    >
                                        {category}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact & Newsletter */}
                    <div>
                        <h4 style={{
                            fontSize: 'var(--font-size-lg)',
                            fontWeight: 700,
                            marginBottom: 'var(--spacing-lg)',
                            color: 'var(--color-text-primary)'
                        }}>
                            Get In Touch
                        </h4>

                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--spacing-md)',
                            marginBottom: 'var(--spacing-lg)'
                        }}>
                            <div style={{ display: 'flex', gap: 'var(--spacing-sm)', alignItems: 'flex-start' }}>
                                <MapPin size={18} style={{ color: 'var(--color-accent-primary)', marginTop: '2px' }} />
                                <span style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                                    123 Sports Avenue, Athletic City, AC 12345
                                </span>
                            </div>

                            <div style={{ display: 'flex', gap: 'var(--spacing-sm)', alignItems: 'center' }}>
                                <Phone size={18} style={{ color: 'var(--color-accent-primary)' }} />
                                <span style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                                    +1 (555) 123-4567
                                </span>
                            </div>

                            <div style={{ display: 'flex', gap: 'var(--spacing-sm)', alignItems: 'center' }}>
                                <Mail size={18} style={{ color: 'var(--color-accent-primary)' }} />
                                <span style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                                    support@sportswear.com
                                </span>
                            </div>
                        </div>

                        {/* Newsletter */}
                        <div>
                            <p style={{
                                color: 'var(--color-text-secondary)',
                                fontSize: 'var(--font-size-sm)',
                                marginBottom: 'var(--spacing-sm)'
                            }}>
                                Subscribe to our newsletter for exclusive deals
                            </p>
                            <form style={{
                                display: 'flex',
                                gap: 'var(--spacing-sm)'
                            }}>
                                <input
                                    type="email"
                                    placeholder="Your email"
                                    className="input"
                                    style={{ flex: 1 }}
                                />
                                <Button variant="primary" type="submit">
                                    Subscribe
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{
                    marginTop: 'var(--spacing-2xl)',
                    paddingTop: 'var(--spacing-xl)',
                    borderTop: '1px solid var(--color-border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 'var(--spacing-md)'
                }}>
                    <p style={{
                        color: 'var(--color-text-tertiary)',
                        fontSize: 'var(--font-size-sm)'
                    }}>
                        © {currentYear} SPORTSWEAR. All rights reserved.
                    </p>

                    <div style={{
                        display: 'flex',
                        gap: 'var(--spacing-lg)'
                    }}>
                        <Link
                            to="/privacy"
                            style={{
                                color: 'var(--color-text-tertiary)',
                                fontSize: 'var(--font-size-sm)',
                                transition: 'color var(--transition-fast)'
                            }}
                            onMouseEnter={(e) => e.target.style.color = 'var(--color-accent-primary)'}
                            onMouseLeave={(e) => e.target.style.color = 'var(--color-text-tertiary)'}
                        >
                            Privacy Policy
                        </Link>
                        <Link
                            to="/terms"
                            style={{
                                color: 'var(--color-text-tertiary)',
                                fontSize: 'var(--font-size-sm)',
                                transition: 'color var(--transition-fast)'
                            }}
                            onMouseEnter={(e) => e.target.style.color = 'var(--color-accent-primary)'}
                            onMouseLeave={(e) => e.target.style.color = 'var(--color-text-tertiary)'}
                        >
                            Terms of Service
                        </Link>
                    </div>

                    {/* Payment Methods */}
                    <div style={{
                        display: 'flex',
                        gap: 'var(--spacing-sm)',
                        alignItems: 'center'
                    }}>
                        <span style={{
                            color: 'var(--color-text-tertiary)',
                            fontSize: 'var(--font-size-sm)'
                        }}>
                            We Accept:
                        </span>
                        {['VISA', 'MC', 'AMEX', 'PAYPAL'].map((method, index) => (
                            <div
                                key={index}
                                style={{
                                    padding: 'var(--spacing-xs) var(--spacing-sm)',
                                    background: 'var(--glass-bg)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: 'var(--radius-sm)',
                                    fontSize: 'var(--font-size-xs)',
                                    fontWeight: 700,
                                    color: 'var(--color-text-secondary)'
                                }}
                            >
                                {method}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 1024px) {
          footer .grid-cols-4 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (max-width: 640px) {
          footer .grid-cols-4 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </footer>
    );
};

export default Footer;
