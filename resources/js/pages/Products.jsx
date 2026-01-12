import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, X, Grid, List, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import { products, categories, brands } from '../data/mockData';

const Products = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [filteredProducts, setFilteredProducts] = useState(products);
    const [viewMode, setViewMode] = useState('grid');
    const [showFilters, setShowFilters] = useState(true);

    // Filter states
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [priceRange, setPriceRange] = useState([0, 300]);
    const [sortBy, setSortBy] = useState('featured');
    const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

    useEffect(() => {
        let result = [...products];

        // Apply category filter
        if (selectedCategory) {
            result = result.filter(p => p.category === selectedCategory);
        }

        // Apply brand filter
        if (selectedBrands.length > 0) {
            result = result.filter(p => selectedBrands.includes(p.brand));
        }

        // Apply price filter
        result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

        // Apply search
        if (searchQuery) {
            result = result.filter(p =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.brand.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Apply sorting
        switch (sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                result = result.filter(p => p.newArrival);
                break;
            default:
                result = result.filter(p => p.featured).concat(result.filter(p => !p.featured));
        }

        setFilteredProducts(result);
    }, [selectedCategory, selectedBrands, priceRange, sortBy, searchQuery]);

    const handleBrandToggle = (brand) => {
        setSelectedBrands(prev =>
            prev.includes(brand)
                ? prev.filter(b => b !== brand)
                : [...prev, brand]
        );
    };

    const clearFilters = () => {
        setSelectedCategory('');
        setSelectedBrands([]);
        setPriceRange([0, 300]);
        setSearchQuery('');
        setSearchParams({});
    };

    const activeFiltersCount =
        (selectedCategory ? 1 : 0) +
        selectedBrands.length +
        (priceRange[0] !== 0 || priceRange[1] !== 300 ? 1 : 0);

    return (
        <div className="py-2xl">
            <div className="container">
                {/* Header */}
                <div style={{
                    marginBottom: 'var(--spacing-2xl)'
                }}>
                    <h1 style={{
                        fontSize: 'var(--font-size-4xl)',
                        fontWeight: 900,
                        marginBottom: 'var(--spacing-sm)'
                    }}>
                        {selectedCategory
                            ? categories.find(c => c.slug === selectedCategory)?.name || 'All Products'
                            : 'All Products'
                        }
                    </h1>
                    <p style={{
                        fontSize: 'var(--font-size-lg)',
                        color: 'var(--color-text-secondary)'
                    }}>
                        {filteredProducts.length} products found
                    </p>
                </div>

                {/* Toolbar */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 'var(--spacing-xl)',
                    flexWrap: 'wrap',
                    gap: 'var(--spacing-md)'
                }}>
                    <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
                        <Button
                            variant="secondary"
                            onClick={() => setShowFilters(!showFilters)}
                            icon={<Filter size={18} />}
                        >
                            Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                        </Button>

                        {activeFiltersCount > 0 && (
                            <Button variant="outline" size="small" onClick={clearFilters}>
                                Clear All
                            </Button>
                        )}
                    </div>

                    <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
                        {/* Sort Dropdown */}
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="input"
                            style={{
                                width: 'auto',
                                paddingRight: 'var(--spacing-xl)'
                            }}
                        >
                            <option value="featured">Featured</option>
                            <option value="newest">Newest</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Highest Rated</option>
                        </select>

                        {/* View Toggle */}
                        <div style={{
                            display: 'flex',
                            gap: 'var(--spacing-xs)',
                            background: 'var(--color-bg-elevated)',
                            padding: 'var(--spacing-xs)',
                            borderRadius: 'var(--radius-md)'
                        }}
                            className="view-toggle">
                            <button
                                onClick={() => setViewMode('grid')}
                                style={{
                                    padding: 'var(--spacing-sm)',
                                    background: viewMode === 'grid' ? 'var(--gradient-accent)' : 'transparent',
                                    border: 'none',
                                    borderRadius: 'var(--radius-sm)',
                                    cursor: 'pointer',
                                    color: 'white',
                                    display: 'flex',
                                    alignItems: 'center'
                                }}
                            >
                                <Grid size={18} />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                style={{
                                    padding: 'var(--spacing-sm)',
                                    background: viewMode === 'list' ? 'var(--gradient-accent)' : 'transparent',
                                    border: 'none',
                                    borderRadius: 'var(--radius-sm)',
                                    cursor: 'pointer',
                                    color: 'white',
                                    display: 'flex',
                                    alignItems: 'center'
                                }}
                            >
                                <List size={18} />
                            </button>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: 'var(--spacing-xl)' }}>
                    {/* Filters Sidebar */}
                    {showFilters && (
                        <motion.aside
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            style={{
                                width: '280px',
                                flexShrink: 0
                            }}
                            className="filters-sidebar"
                        >
                            <div className="glass-card" style={{ padding: 'var(--spacing-lg)' }}>
                                <h3 style={{
                                    fontSize: 'var(--font-size-lg)',
                                    fontWeight: 700,
                                    marginBottom: 'var(--spacing-lg)'
                                }}>
                                    Filters
                                </h3>

                                {/* Category Filter */}
                                <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                                    <h4 style={{
                                        fontSize: 'var(--font-size-base)',
                                        fontWeight: 600,
                                        marginBottom: 'var(--spacing-md)',
                                        color: 'var(--color-text-secondary)'
                                    }}>
                                        Category
                                    </h4>
                                    <div style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: 'var(--spacing-sm)'
                                    }}>
                                        <label style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--spacing-sm)',
                                            cursor: 'pointer'
                                        }}>
                                            <input
                                                type="radio"
                                                name="category"
                                                checked={selectedCategory === ''}
                                                onChange={() => setSelectedCategory('')}
                                            />
                                            <span>All Categories</span>
                                        </label>
                                        {categories.map(category => (
                                            <label
                                                key={category.id}
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 'var(--spacing-sm)',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                <input
                                                    type="radio"
                                                    name="category"
                                                    checked={selectedCategory === category.slug}
                                                    onChange={() => setSelectedCategory(category.slug)}
                                                />
                                                <span>{category.name}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Brand Filter */}
                                <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                                    <h4 style={{
                                        fontSize: 'var(--font-size-base)',
                                        fontWeight: 600,
                                        marginBottom: 'var(--spacing-md)',
                                        color: 'var(--color-text-secondary)'
                                    }}>
                                        Brand
                                    </h4>
                                    <div style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: 'var(--spacing-sm)',
                                        maxHeight: '200px',
                                        overflowY: 'auto'
                                    }}>
                                        {brands.map(brand => (
                                            <label
                                                key={brand}
                                                style={{
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 'var(--spacing-sm)',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={selectedBrands.includes(brand)}
                                                    onChange={() => handleBrandToggle(brand)}
                                                />
                                                <span>{brand}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Price Range */}
                                <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                                    <h4 style={{
                                        fontSize: 'var(--font-size-base)',
                                        fontWeight: 600,
                                        marginBottom: 'var(--spacing-md)',
                                        color: 'var(--color-text-secondary)'
                                    }}>
                                        Price Range
                                    </h4>
                                    <div style={{
                                        display: 'flex',
                                        gap: 'var(--spacing-sm)',
                                        alignItems: 'center',
                                        marginBottom: 'var(--spacing-md)'
                                    }}>
                                        <input
                                            type="number"
                                            value={priceRange[0]}
                                            onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                                            className="input"
                                            style={{ width: '100px' }}
                                            min="0"
                                            max="300"
                                        />
                                        <span>-</span>
                                        <input
                                            type="number"
                                            value={priceRange[1]}
                                            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                            className="input"
                                            style={{ width: '100px' }}
                                            min="0"
                                            max="300"
                                        />
                                    </div>
                                    <input
                                        type="range"
                                        min="0"
                                        max="300"
                                        value={priceRange[1]}
                                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                        style={{ width: '100%' }}
                                    />
                                </div>
                            </div>
                        </motion.aside>
                    )}

                    {/* Products Grid */}
                    <div style={{ flex: 1 }}>
                        {filteredProducts.length > 0 ? (
                            <div className={viewMode === 'grid' ? 'grid grid-cols-3' : ''} style={{
                                gap: 'var(--spacing-lg)'
                            }}>
                                {filteredProducts.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div style={{
                                textAlign: 'center',
                                padding: 'var(--spacing-3xl)',
                                background: 'var(--color-bg-secondary)',
                                borderRadius: 'var(--radius-xl)'
                            }}>
                                <h3 style={{
                                    fontSize: 'var(--font-size-2xl)',
                                    fontWeight: 700,
                                    marginBottom: 'var(--spacing-md)'
                                }}>
                                    No products found
                                </h3>
                                <p style={{
                                    color: 'var(--color-text-secondary)',
                                    marginBottom: 'var(--spacing-lg)'
                                }}>
                                    Try adjusting your filters or search query
                                </p>
                                <Button variant="primary" onClick={clearFilters}>
                                    Clear Filters
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 1024px) {
          .grid-cols-3 {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (max-width: 768px) {
          .filters-sidebar {
            display: none !important;
          }
          
          .view-toggle {
            display: none !important;
          }
          
          .grid-cols-3 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </div>
    );
};

export default Products;
