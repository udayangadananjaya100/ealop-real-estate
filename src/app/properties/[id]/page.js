'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
    MapPin, Maximize2, Building, Calendar, Layers, ArrowLeft,
    TrendingUp, DollarSign, Percent, Clock, Check, Phone, Mail,
    Share2, Heart, Truck, Shield, FileText
} from 'lucide-react';
import { properties, formatPrice, formatArea } from '@/data/properties';
import styles from './page.module.css';

export default function PropertyDetailPage() {
    const params = useParams();
    const property = properties.find(p => p.id === parseInt(params.id));

    const [activeTab, setActiveTab] = useState('overview');
    const [investmentAmount, setInvestmentAmount] = useState(property?.price || 0);
    const [expectedRent, setExpectedRent] = useState(property?.roi?.expectedRent || 0);

    if (!property) {
        return (
            <div className={styles.notFound}>
                <h1>Property Not Found</h1>
                <Link href="/properties" className={styles.backLink}>
                    <ArrowLeft size={18} />
                    Back to Properties
                </Link>
            </div>
        );
    }

    // Calculate ROI
    const yearlyRent = expectedRent * 12;
    const roi = ((yearlyRent / investmentAmount) * 100).toFixed(2);
    const paybackYears = (investmentAmount / yearlyRent).toFixed(1);

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'investment', label: 'Investment Analysis' },
        { id: 'location', label: 'Location' },
    ];

    return (
        <div className={styles.page}>
            {/* Breadcrumb */}
            <div className={styles.breadcrumb}>
                <div className={styles.container}>
                    <Link href="/properties" className={styles.backLink}>
                        <ArrowLeft size={18} />
                        Back to Properties
                    </Link>
                </div>
            </div>

            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.container}>
                    <div className={styles.heroGrid}>
                        {/* Main Image */}
                        <div className={styles.mainImage}>
                            <div
                                className={styles.imagePlaceholder}
                                style={{
                                    backgroundImage: property.images && property.images[0]
                                        ? `url(${property.images[0]})`
                                        : `linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}
                            >
                                {(!property.images || property.images.length === 0) && (
                                    <>
                                        <Building size={64} />
                                        <span>{property.type}</span>
                                    </>
                                )}
                            </div>
                            <div className={styles.imageBadges}>
                                <span className={styles.typeBadge}>{property.type}</span>
                                <span className={`${styles.statusBadge} ${styles[property.priceType]}`}>
                                    For {property.priceType === 'sale' ? 'Sale' : 'Lease'}
                                </span>
                            </div>
                        </div>

                        {/* Side Images */}
                        <div className={styles.sideImages}>
                            <div className={styles.sideImage}>
                                <div
                                    className={styles.imagePlaceholder}
                                    style={{
                                        backgroundImage: property.images && property.images[1]
                                            ? `url(${property.images[1]})`
                                            : `linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center'
                                    }}
                                >
                                    {(!property.images || property.images.length < 2) && (
                                        <Layers size={32} />
                                    )}
                                </div>
                            </div>
                            <div className={styles.sideImage}>
                                <div
                                    className={styles.imagePlaceholder}
                                    style={{
                                        backgroundImage: property.images && property.images[2]
                                            ? `url(${property.images[2]})`
                                            : `linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center'
                                    }}
                                >
                                    {(!property.images || property.images.length < 3) && (
                                        <MapPin size={32} />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className={styles.content}>
                <div className={styles.container}>
                    <div className={styles.contentGrid}>
                        {/* Main Content */}
                        <div className={styles.mainContent}>
                            {/* Header */}
                            <div className={styles.header}>
                                <div className={styles.headerTop}>
                                    <h1 className={styles.title}>{property.title}</h1>
                                    <div className={styles.actions}>
                                        <button className={styles.actionBtn}>
                                            <Heart size={18} />
                                        </button>
                                        <button className={styles.actionBtn}>
                                            <Share2 size={18} />
                                        </button>
                                    </div>
                                </div>
                                <div className={styles.location}>
                                    <MapPin size={16} />
                                    <span>{property.location}</span>
                                </div>
                                <div className={styles.price}>
                                    <span className={styles.priceValue}>{formatPrice(property.price)}</span>
                                    {property.priceType === 'lease' && <span className={styles.priceUnit}>/year</span>}
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className={styles.quickStats}>
                                <div className={styles.stat}>
                                    <Maximize2 size={18} />
                                    <div>
                                        <span className={styles.statValue}>{formatArea(property.area)}</span>
                                        <span className={styles.statLabel}>Building Area</span>
                                    </div>
                                </div>
                                {property.landArea && (
                                    <div className={styles.stat}>
                                        <Layers size={18} />
                                        <div>
                                            <span className={styles.statValue}>{property.landArea} Perches</span>
                                            <span className={styles.statLabel}>Land Area</span>
                                        </div>
                                    </div>
                                )}
                                <div className={styles.stat}>
                                    <Building size={18} />
                                    <div>
                                        <span className={styles.statValue}>{property.floors} Floors</span>
                                        <span className={styles.statLabel}>Building</span>
                                    </div>
                                </div>
                                <div className={styles.stat}>
                                    <Calendar size={18} />
                                    <div>
                                        <span className={styles.statValue}>{property.yearBuilt}</span>
                                        <span className={styles.statLabel}>Year Built</span>
                                    </div>
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className={styles.tabs}>
                                {tabs.map(tab => (
                                    <button
                                        key={tab.id}
                                        className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
                                        onClick={() => setActiveTab(tab.id)}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            {/* Tab Content */}
                            <div className={styles.tabContent}>
                                {activeTab === 'overview' && (
                                    <div className={styles.overview}>
                                        <div className={styles.section}>
                                            <h3 className={styles.sectionTitle}>Description</h3>
                                            <p className={styles.description}>{property.description}</p>
                                        </div>

                                        <div className={styles.section}>
                                            <h3 className={styles.sectionTitle}>Features & Amenities</h3>
                                            <div className={styles.features}>
                                                {property.features.map((feature, index) => (
                                                    <div key={index} className={styles.feature}>
                                                        <Check size={16} />
                                                        <span>{feature}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className={styles.section}>
                                            <h3 className={styles.sectionTitle}>Logistics & Access</h3>
                                            <div className={styles.logistics}>
                                                <div className={styles.logisticItem}>
                                                    <Truck size={18} />
                                                    <div>
                                                        <span className={styles.logisticLabel}>Road Width</span>
                                                        <span className={styles.logisticValue}>{property.logistics.roadWidth} ft</span>
                                                    </div>
                                                </div>
                                                <div className={styles.logisticItem}>
                                                    <Truck size={18} />
                                                    <div>
                                                        <span className={styles.logisticLabel}>Container Access</span>
                                                        <span className={styles.logisticValue}>
                                                            {property.logistics.containerAccess ? 'Yes' : 'No'}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className={styles.logisticItem}>
                                                    <Shield size={18} />
                                                    <div>
                                                        <span className={styles.logisticLabel}>Zoning</span>
                                                        <span className={styles.logisticValue}>{property.zoning}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {activeTab === 'investment' && (
                                    <div className={styles.investment}>
                                        <div className={styles.section}>
                                            <h3 className={styles.sectionTitle}>ROI Calculator</h3>
                                            <div className={styles.calculator}>
                                                <div className={styles.calcInput}>
                                                    <label>Investment Amount (LKR)</label>
                                                    <input
                                                        type="number"
                                                        value={investmentAmount}
                                                        onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                                                    />
                                                </div>
                                                <div className={styles.calcInput}>
                                                    <label>Expected Monthly Rent (LKR)</label>
                                                    <input
                                                        type="number"
                                                        value={expectedRent}
                                                        onChange={(e) => setExpectedRent(Number(e.target.value))}
                                                    />
                                                </div>
                                            </div>

                                            <div className={styles.calcResults}>
                                                <div className={styles.calcResult}>
                                                    <Percent size={24} />
                                                    <div>
                                                        <span className={styles.calcResultValue}>{roi}%</span>
                                                        <span className={styles.calcResultLabel}>Annual ROI</span>
                                                    </div>
                                                </div>
                                                <div className={styles.calcResult}>
                                                    <DollarSign size={24} />
                                                    <div>
                                                        <span className={styles.calcResultValue}>{formatPrice(yearlyRent)}</span>
                                                        <span className={styles.calcResultLabel}>Yearly Income</span>
                                                    </div>
                                                </div>
                                                <div className={styles.calcResult}>
                                                    <Clock size={24} />
                                                    <div>
                                                        <span className={styles.calcResultValue}>{paybackYears} Years</span>
                                                        <span className={styles.calcResultLabel}>Payback Period</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {property.roi && (
                                            <div className={styles.section}>
                                                <h3 className={styles.sectionTitle}>Investment Metrics</h3>
                                                <div className={styles.metrics}>
                                                    <div className={styles.metric}>
                                                        <TrendingUp size={18} />
                                                        <span className={styles.metricLabel}>Expected ROI</span>
                                                        <span className={styles.metricValue}>{property.roi.yearlyReturn}%</span>
                                                    </div>
                                                    <div className={styles.metric}>
                                                        <Building size={18} />
                                                        <span className={styles.metricLabel}>Occupancy Rate</span>
                                                        <span className={styles.metricValue}>{property.roi.occupancyRate}%</span>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {activeTab === 'location' && (
                                    <div className={styles.locationTab}>
                                        <div className={styles.section}>
                                            <h3 className={styles.sectionTitle}>Location Details</h3>
                                            <p>
                                                <strong>Address:</strong> {property.location}
                                            </p>
                                            <p>
                                                <strong>District:</strong> {property.district}
                                            </p>
                                            <p>
                                                <strong>Coordinates:</strong> {property.coordinates[0]}, {property.coordinates[1]}
                                            </p>
                                        </div>
                                        <div className={styles.mapPlaceholder}>
                                            <MapPin size={48} />
                                            <span>Interactive Map Coming Soon</span>
                                            <Link href="/map" className={styles.mapLink}>
                                                View on Map Page
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Sidebar */}
                        <aside className={styles.sidebar}>
                            {/* Contact Card */}
                            <div className={styles.contactCard}>
                                <h3 className={styles.contactTitle}>Interested in this property?</h3>
                                <p className={styles.contactText}>
                                    Contact our team for more information or to schedule a viewing.
                                </p>
                                <div className={styles.contactButtons}>
                                    <a href="tel:+94112345678" className={styles.contactBtn}>
                                        <Phone size={18} />
                                        <span>Call Now</span>
                                    </a>
                                    <a href="mailto:info@ealop.lk" className={styles.contactBtnSecondary}>
                                        <Mail size={18} />
                                        <span>Email Us</span>
                                    </a>
                                </div>
                            </div>

                            {/* Documents Card */}
                            <div className={styles.documentsCard}>
                                <h3 className={styles.documentsTitle}>
                                    <FileText size={18} />
                                    Available Documents
                                </h3>
                                <ul className={styles.documentsList}>
                                    <li>Property Brochure (PDF)</li>
                                    <li>Floor Plans</li>
                                    <li>Title Deed (Verified Buyers)</li>
                                    <li>Survey Plan</li>
                                </ul>
                                <button className={styles.requestDocsBtn}>
                                    Request Documents
                                </button>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>
        </div>
    );
}
