'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Search, MapPin, ArrowRight, Building2, TrendingUp, Shield,
  Map, Sparkles, Users, DollarSign, Home, ChevronRight,
  Hotel, Warehouse, Building, Factory, Store
} from 'lucide-react';
import PropertyCard from '@/components/PropertyCard';
import { properties } from '@/data/properties';
import styles from './page.module.css';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [propertyType, setPropertyType] = useState('all');

  const featuredProperties = properties.filter(p => p.featured).slice(0, 4);

  const propertyTypes = [
    { value: 'Hotel', icon: Hotel, label: 'Hotels & Resorts', count: 2 },
    { value: 'Warehouse', icon: Warehouse, label: 'Warehouses', count: 2 },
    { value: 'Office', icon: Building, label: 'Office Spaces', count: 2 },
    { value: 'Factory', icon: Factory, label: 'Factories', count: 2 },
    { value: 'Retail', icon: Store, label: 'Retail & Malls', count: 2 },
  ];

  const features = [
    {
      icon: Search,
      title: 'Smart Search Engine',
      description: 'Dynamic filters that adapt to property types. Search by logistics, container access, and more.'
    },
    {
      icon: TrendingUp,
      title: 'Investment Intelligence',
      description: 'ROI calculations, predictive pricing, and total acquisition cost analysis.'
    },
    {
      icon: Map,
      title: 'GIS & Location Data',
      description: 'Digital zoning verification, competitor mapping, and location analytics.'
    },
    {
      icon: Shield,
      title: 'Compliance Vault',
      description: 'Secure document storage with dynamic watermarking and tiered access.'
    },
  ];

  const stats = [
    { value: '500+', label: 'Properties Listed', icon: Home },
    { value: 'Rs. 85B+', label: 'Total Value', icon: DollarSign },
    { value: '1,200+', label: 'Investors Served', icon: Users },
    { value: '98%', label: 'Satisfaction Rate', icon: Sparkles },
  ];

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}>
          <div className={styles.heroGradient}></div>
          <div className={styles.heroMesh}></div>
          <div className={styles.heroOrb1}></div>
          <div className={styles.heroOrb2}></div>
        </div>

        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <Sparkles size={14} />
            <span>Sri Lanka&apos;s #1 Commercial Property Platform</span>
          </div>

          <h1 className={styles.heroTitle}>
            Discover Premium
            <span className={styles.heroGradientText}> Commercial Properties</span>
          </h1>

          <p className={styles.heroSubtitle}>
            Hotels, warehouses, offices, factories, and retail spaces.
            Smart search, investment insights, and verified listings.
          </p>

          {/* Search Bar */}
          <div className={styles.searchContainer}>
            <div className={styles.searchBar}>
              <div className={styles.searchIcon}>
                <Search size={20} />
              </div>
              <input
                type="text"
                placeholder="Search by location, property type, or keyword..."
                className={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <select
                className={styles.searchSelect}
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="Hotel">Hotels</option>
                <option value="Warehouse">Warehouses</option>
                <option value="Office">Offices</option>
                <option value="Factory">Factories</option>
                <option value="Retail">Retail</option>
              </select>
              <Link href="/properties" className={styles.searchButton}>
                <Search size={18} />
                <span>Search</span>
              </Link>
            </div>

            <div className={styles.searchTags}>
              <span className={styles.searchTagLabel}>Popular:</span>
              <Link href="/properties?location=Colombo" className={styles.searchTag}>Colombo</Link>
              <Link href="/properties?type=Hotel" className={styles.searchTag}>Hotels</Link>
              <Link href="/properties?type=Warehouse" className={styles.searchTag}>Warehouses</Link>
              <Link href="/map" className={styles.searchTag}>Map View</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Property Types Section */}
      <section className={styles.typesSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Property Categories</span>
            <h2 className={styles.sectionTitle}>Explore By Type</h2>
          </div>

          <div className={styles.typesGrid}>
            {propertyTypes.map((type) => {
              const Icon = type.icon;
              return (
                <Link
                  key={type.value}
                  href={`/properties?type=${type.value}`}
                  className={styles.typeCard}
                >
                  <div className={styles.typeIcon}>
                    <Icon size={28} />
                  </div>
                  <h3 className={styles.typeLabel}>{type.label}</h3>
                  <span className={styles.typeCount}>{type.count}+ Properties</span>
                  <div className={styles.typeArrow}>
                    <ArrowRight size={16} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className={styles.featuredSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeaderRow}>
            <div>
              <span className={styles.sectionLabel}>Handpicked For You</span>
              <h2 className={styles.sectionTitle}>Featured Properties</h2>
            </div>
            <Link href="/properties" className={styles.viewAllLink}>
              View All Properties
              <ChevronRight size={18} />
            </Link>
          </div>

          <div className={styles.propertiesGrid}>
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} featured />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.featuresSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionLabel}>Why Choose Us</span>
            <h2 className={styles.sectionTitle}>Intelligent Property Platform</h2>
            <p className={styles.sectionDescription}>
              Advanced tools designed specifically for commercial real estate investors
            </p>
          </div>

          <div className={styles.featuresGrid}>
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className={styles.featureCard}>
                  <div className={styles.featureIcon}>
                    <Icon size={24} />
                  </div>
                  <h3 className={styles.featureTitle}>{feature.title}</h3>
                  <p className={styles.featureDescription}>{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className={styles.statCard}>
                  <div className={styles.statIcon}>
                    <Icon size={24} />
                  </div>
                  <div className={styles.statValue}>{stat.value}</div>
                  <div className={styles.statLabel}>{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaCard}>
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>Ready to List Your Property?</h2>
              <p className={styles.ctaDescription}>
                Join Sri Lanka&apos;s leading commercial property marketplace.
                Reach serious investors and maximize your property&apos;s value.
              </p>
              <div className={styles.ctaButtons}>
                <Link href="/contact" className={styles.ctaPrimary}>
                  <Building2 size={18} />
                  <span>List Your Property</span>
                </Link>
                <Link href="/about" className={styles.ctaSecondary}>
                  Learn More
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
            <div className={styles.ctaVisual}>
              <div className={styles.ctaOrb}></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
