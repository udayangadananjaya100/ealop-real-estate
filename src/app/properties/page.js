'use client';

import { useState, useEffect, useMemo } from 'react';
import {
    Search, SlidersHorizontal, Grid3X3, List,
    MapPin, X, ChevronDown, Loader2
} from 'lucide-react';
import PropertyCard from '@/components/PropertyCard';
import { getProperties } from '@/lib/api';
import { propertyTypes, districts, formatPrice } from '@/data/properties';
import styles from './page.module.css';

export default function PropertiesPage() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [totalCount, setTotalCount] = useState(0);

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedType, setSelectedType] = useState('all');
    const [selectedDistrict, setSelectedDistrict] = useState('all');
    const [priceRange, setPriceRange] = useState([0, 2000000000]);
    const [sortBy, setSortBy] = useState('featured');
    const [viewMode, setViewMode] = useState('grid');
    const [showFilters, setShowFilters] = useState(false);

    // Fetch properties from API
    useEffect(() => {
        const fetchProperties = async () => {
            setLoading(true);
            setError(null);

            try {
                const params = {
                    limit: 50, // Get all for client-side filtering
                };

                // Use API filtering when available
                if (selectedType !== 'all') {
                    params.type = selectedType;
                }
                if (selectedDistrict !== 'all') {
                    params.district = selectedDistrict;
                }
                if (searchQuery) {
                    params.search = searchQuery;
                }

                const data = await getProperties(params);
                setProperties(data.properties || []);
                setTotalCount(data.count || 0);
            } catch (err) {
                console.error('Failed to fetch properties:', err);
                setError('Failed to load properties. Please try again.');
                // Fallback to empty array
                setProperties([]);
            } finally {
                setLoading(false);
            }
        };

        fetchProperties();
    }, [selectedType, selectedDistrict, searchQuery]);

    // Client-side filtering and sorting for remaining filters
    const filteredProperties = useMemo(() => {
        let result = [...properties];

        // Price filter (client-side)
        result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

        // Sorting (client-side for more flexibility)
        switch (sortBy) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'area':
                result.sort((a, b) => b.area - a.area);
                break;
            case 'roi':
                result.sort((a, b) => (b.roi?.yearlyReturn || 0) - (a.roi?.yearlyReturn || 0));
                break;
            case 'featured':
            default:
                result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        }

        return result;
    }, [properties, priceRange, sortBy]);

    const clearFilters = () => {
        setSearchQuery('');
        setSelectedType('all');
        setSelectedDistrict('all');
        setPriceRange([0, 2000000000]);
        setSortBy('featured');
    };

    const hasActiveFilters = searchQuery || selectedType !== 'all' || selectedDistrict !== 'all';

    return (
        <div className={styles.page}>
            {/* Page Header */}
            <div className={styles.pageHeader}>
                <div className={styles.container}>
                    <h1 className={styles.pageTitle}>Commercial Properties</h1>
                    <p className={styles.pageSubtitle}>
                        Discover {totalCount}+ premium commercial properties across Sri Lanka
                    </p>
                </div>
            </div>

            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Filters Sidebar */}
                    <aside className={`${styles.sidebar} ${showFilters ? styles.sidebarOpen : ''}`}>
                        <div className={styles.sidebarHeader}>
                            <h3 className={styles.sidebarTitle}>
                                <SlidersHorizontal size={18} />
                                Filters
                            </h3>
                            {hasActiveFilters && (
                                <button className={styles.clearBtn} onClick={clearFilters}>
                                    Clear All
                                </button>
                            )}
                            <button
                                className={styles.closeSidebar}
                                onClick={() => setShowFilters(false)}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Search */}
                        <div className={styles.filterGroup}>
                            <label className={styles.filterLabel}>Search</label>
                            <div className={styles.searchInput}>
                                <Search size={16} />
                                <input
                                    type="text"
                                    placeholder="Search properties..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Property Type */}
                        <div className={styles.filterGroup}>
                            <label className={styles.filterLabel}>Property Type</label>
                            <div className={styles.selectWrapper}>
                                <select
                                    value={selectedType}
                                    onChange={(e) => setSelectedType(e.target.value)}
                                    className={styles.select}
                                >
                                    {propertyTypes.map(type => (
                                        <option key={type.value} value={type.value}>
                                            {type.label}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown size={16} className={styles.selectIcon} />
                            </div>
                        </div>

                        {/* District */}
                        <div className={styles.filterGroup}>
                            <label className={styles.filterLabel}>District</label>
                            <div className={styles.selectWrapper}>
                                <select
                                    value={selectedDistrict}
                                    onChange={(e) => setSelectedDistrict(e.target.value)}
                                    className={styles.select}
                                >
                                    {districts.map(district => (
                                        <option key={district.value} value={district.value}>
                                            {district.label}
                                        </option>
                                    ))}
                                </select>
                                <ChevronDown size={16} className={styles.selectIcon} />
                            </div>
                        </div>

                        {/* Price Range */}
                        <div className={styles.filterGroup}>
                            <label className={styles.filterLabel}>
                                Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
                            </label>
                            <input
                                type="range"
                                min="0"
                                max="2000000000"
                                step="50000000"
                                value={priceRange[1]}
                                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                                className={styles.rangeInput}
                            />
                        </div>

                        {/* Quick Filters */}
                        <div className={styles.filterGroup}>
                            <label className={styles.filterLabel}>Quick Filters</label>
                            <div className={styles.quickFilters}>
                                <button
                                    className={`${styles.quickFilter} ${selectedType === 'Hotel' ? styles.active : ''}`}
                                    onClick={() => setSelectedType(selectedType === 'Hotel' ? 'all' : 'Hotel')}
                                >
                                    Hotels
                                </button>
                                <button
                                    className={`${styles.quickFilter} ${selectedType === 'Warehouse' ? styles.active : ''}`}
                                    onClick={() => setSelectedType(selectedType === 'Warehouse' ? 'all' : 'Warehouse')}
                                >
                                    Warehouses
                                </button>
                                <button
                                    className={`${styles.quickFilter} ${selectedType === 'Office' ? styles.active : ''}`}
                                    onClick={() => setSelectedType(selectedType === 'Office' ? 'all' : 'Office')}
                                >
                                    Offices
                                </button>
                                <button
                                    className={`${styles.quickFilter} ${selectedType === 'Factory' ? styles.active : ''}`}
                                    onClick={() => setSelectedType(selectedType === 'Factory' ? 'all' : 'Factory')}
                                >
                                    Factories
                                </button>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className={styles.main}>
                        {/* Toolbar */}
                        <div className={styles.toolbar}>
                            <div className={styles.toolbarLeft}>
                                <button
                                    className={styles.filterToggle}
                                    onClick={() => setShowFilters(true)}
                                >
                                    <SlidersHorizontal size={18} />
                                    Filters
                                </button>
                                <span className={styles.resultsCount}>
                                    {loading ? 'Loading...' : `${filteredProperties.length} properties found`}
                                </span>
                            </div>

                            <div className={styles.toolbarRight}>
                                {/* Sort */}
                                <div className={styles.sortWrapper}>
                                    <select
                                        value={sortBy}
                                        onChange={(e) => setSortBy(e.target.value)}
                                        className={styles.sortSelect}
                                    >
                                        <option value="featured">Featured</option>
                                        <option value="price-low">Price: Low to High</option>
                                        <option value="price-high">Price: High to Low</option>
                                        <option value="area">Largest Area</option>
                                        <option value="roi">Highest ROI</option>
                                    </select>
                                </div>

                                {/* View Toggle */}
                                <div className={styles.viewToggle}>
                                    <button
                                        className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.active : ''}`}
                                        onClick={() => setViewMode('grid')}
                                        aria-label="Grid view"
                                    >
                                        <Grid3X3 size={18} />
                                    </button>
                                    <button
                                        className={`${styles.viewBtn} ${viewMode === 'list' ? styles.active : ''}`}
                                        onClick={() => setViewMode('list')}
                                        aria-label="List view"
                                    >
                                        <List size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Active Filters */}
                        {hasActiveFilters && (
                            <div className={styles.activeFilters}>
                                {searchQuery && (
                                    <span className={styles.activeFilter}>
                                        Search: {searchQuery}
                                        <button onClick={() => setSearchQuery('')}><X size={14} /></button>
                                    </span>
                                )}
                                {selectedType !== 'all' && (
                                    <span className={styles.activeFilter}>
                                        Type: {selectedType}
                                        <button onClick={() => setSelectedType('all')}><X size={14} /></button>
                                    </span>
                                )}
                                {selectedDistrict !== 'all' && (
                                    <span className={styles.activeFilter}>
                                        District: {selectedDistrict}
                                        <button onClick={() => setSelectedDistrict('all')}><X size={14} /></button>
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Loading State */}
                        {loading && (
                            <div className={styles.loadingState}>
                                <Loader2 size={48} className={styles.spinner} />
                                <p>Loading properties...</p>
                            </div>
                        )}

                        {/* Error State */}
                        {error && !loading && (
                            <div className={styles.errorState}>
                                <p>{error}</p>
                                <button onClick={() => window.location.reload()}>
                                    Try Again
                                </button>
                            </div>
                        )}

                        {/* Properties Grid */}
                        {!loading && !error && filteredProperties.length > 0 && (
                            <div className={`${styles.propertiesGrid} ${viewMode === 'list' ? styles.listView : ''}`}>
                                {filteredProperties.map(property => (
                                    <PropertyCard key={property.id} property={property} />
                                ))}
                            </div>
                        )}

                        {/* No Results */}
                        {!loading && !error && filteredProperties.length === 0 && (
                            <div className={styles.noResults}>
                                <MapPin size={48} />
                                <h3>No Properties Found</h3>
                                <p>Try adjusting your filters or search criteria</p>
                                <button className={styles.clearFiltersBtn} onClick={clearFilters}>
                                    Clear All Filters
                                </button>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
}
