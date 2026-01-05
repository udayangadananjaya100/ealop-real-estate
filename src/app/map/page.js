'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
    Search, Filter, MapPin, Building, TrendingUp,
    Maximize2, X, ChevronRight, List
} from 'lucide-react';
import { properties, propertyTypes, formatPrice, formatArea } from '@/data/properties';
import styles from './page.module.css';

// Dynamically import the map component to avoid SSR issues
const MapComponent = dynamic(() => import('./MapComponent'), {
    ssr: false,
    loading: () => (
        <div className={styles.mapLoading}>
            <div className={styles.spinner}></div>
            <span>Loading Map...</span>
        </div>
    )
});

export default function MapPage() {
    const [selectedType, setSelectedType] = useState('all');
    const [selectedProperty, setSelectedProperty] = useState(null);
    const [showSidebar, setShowSidebar] = useState(true);

    const filteredProperties = useMemo(() => {
        if (selectedType === 'all') return properties;
        return properties.filter(p => p.type === selectedType);
    }, [selectedType]);

    return (
        <div className={styles.page}>
            {/* Header */}
            <div className={styles.header}>
                <div className={styles.headerContent}>
                    <h1 className={styles.title}>
                        <MapPin size={24} />
                        Map View
                    </h1>
                    <p className={styles.subtitle}>
                        Explore {filteredProperties.length} properties across Sri Lanka
                    </p>
                </div>

                <div className={styles.controls}>
                    {/* Type Filter */}
                    <div className={styles.filterGroup}>
                        {propertyTypes.map(type => (
                            <button
                                key={type.value}
                                className={`${styles.filterBtn} ${selectedType === type.value ? styles.active : ''}`}
                                onClick={() => setSelectedType(type.value)}
                            >
                                {type.label}
                            </button>
                        ))}
                    </div>

                    <button
                        className={styles.toggleSidebar}
                        onClick={() => setShowSidebar(!showSidebar)}
                    >
                        <List size={18} />
                        {showSidebar ? 'Hide List' : 'Show List'}
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className={styles.content}>
                {/* Map */}
                <div className={styles.mapContainer}>
                    <MapComponent
                        properties={filteredProperties}
                        selectedProperty={selectedProperty}
                        onPropertySelect={setSelectedProperty}
                    />
                </div>

                {/* Sidebar */}
                <aside className={`${styles.sidebar} ${showSidebar ? styles.open : ''}`}>
                    <div className={styles.sidebarHeader}>
                        <h2 className={styles.sidebarTitle}>Properties</h2>
                        <span className={styles.propertyCount}>{filteredProperties.length} found</span>
                    </div>

                    <div className={styles.propertyList}>
                        {filteredProperties.map(property => (
                            <div
                                key={property.id}
                                className={`${styles.propertyItem} ${selectedProperty?.id === property.id ? styles.selected : ''}`}
                                onClick={() => setSelectedProperty(property)}
                            >
                                <div className={styles.propertyImage}>
                                    <Building size={24} />
                                </div>
                                <div className={styles.propertyInfo}>
                                    <h3 className={styles.propertyTitle}>{property.title}</h3>
                                    <p className={styles.propertyLocation}>
                                        <MapPin size={12} />
                                        {property.location}
                                    </p>
                                    <div className={styles.propertyMeta}>
                                        <span className={styles.propertyPrice}>
                                            {formatPrice(property.price)}
                                        </span>
                                        <span className={styles.propertyArea}>
                                            {formatArea(property.area)}
                                        </span>
                                    </div>
                                </div>
                                <ChevronRight size={16} className={styles.propertyArrow} />
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Selected Property Card */}
                {selectedProperty && (
                    <div className={styles.selectedCard}>
                        <button
                            className={styles.closeCard}
                            onClick={() => setSelectedProperty(null)}
                        >
                            <X size={18} />
                        </button>

                        <div className={styles.cardImage}>
                            <Building size={32} />
                            <span className={styles.cardBadge}>{selectedProperty.type}</span>
                        </div>

                        <div className={styles.cardContent}>
                            <h3 className={styles.cardTitle}>{selectedProperty.title}</h3>
                            <p className={styles.cardLocation}>
                                <MapPin size={14} />
                                {selectedProperty.location}
                            </p>

                            <div className={styles.cardStats}>
                                <div className={styles.cardStat}>
                                    <Maximize2 size={14} />
                                    <span>{formatArea(selectedProperty.area)}</span>
                                </div>
                                {selectedProperty.roi?.yearlyReturn > 0 && (
                                    <div className={styles.cardStat}>
                                        <TrendingUp size={14} />
                                        <span>{selectedProperty.roi.yearlyReturn}% ROI</span>
                                    </div>
                                )}
                            </div>

                            <div className={styles.cardPrice}>
                                {formatPrice(selectedProperty.price)}
                                {selectedProperty.priceType === 'lease' && <span>/year</span>}
                            </div>

                            <Link
                                href={`/properties/${selectedProperty.id}`}
                                className={styles.cardLink}
                            >
                                View Details
                                <ChevronRight size={16} />
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
