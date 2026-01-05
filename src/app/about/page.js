import {
    Building2, Target, Eye, Shield, Users, Award,
    TrendingUp, Clock, CheckCircle, ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
    title: 'About Us | Ealop Real Estate',
    description: 'Learn about Ealop Real Estate - Sri Lanka\'s premier commercial property platform. Our mission, vision, and the team behind the success.',
};

export default function AboutPage() {
    const values = [
        {
            icon: Shield,
            title: 'Trust & Transparency',
            description: 'Every listing verified, every document secured. Your investment decisions backed by accurate data.'
        },
        {
            icon: TrendingUp,
            title: 'Investment Intelligence',
            description: 'Beyond listings - we provide ROI analytics, market trends, and predictive insights.'
        },
        {
            icon: Users,
            title: 'Client-First Approach',
            description: 'Dedicated support for investors, personalized property recommendations, and seamless transactions.'
        },
        {
            icon: Clock,
            title: 'Speed & Efficiency',
            description: 'Smart search technology that saves time. Find the right property in minutes, not months.'
        },
    ];

    const stats = [
        { value: '10+', label: 'Years Experience' },
        { value: '500+', label: 'Properties Listed' },
        { value: 'Rs. 85B+', label: 'Transactions Completed' },
        { value: '98%', label: 'Client Satisfaction' },
    ];

    const team = [
        { name: 'Rajitha Fernando', role: 'CEO & Founder', initial: 'RF' },
        { name: 'Nimali Perera', role: 'Head of Sales', initial: 'NP' },
        { name: 'Kasun Silva', role: 'Technology Lead', initial: 'KS' },
        { name: 'Dilini Jayawardena', role: 'Investment Analyst', initial: 'DJ' },
    ];

    const milestones = [
        { year: '2014', event: 'Company founded in Colombo' },
        { year: '2016', event: 'Expanded to all major districts' },
        { year: '2019', event: 'Launched digital platform' },
        { year: '2021', event: 'Introduced AI-powered ROI analytics' },
        { year: '2024', event: 'Crossed Rs. 85B in transactions' },
    ];

    return (
        <div className={styles.page}>
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className={styles.heroBackground}>
                    <div className={styles.heroGradient}></div>
                </div>
                <div className={styles.container}>
                    <div className={styles.heroContent}>
                        <span className={styles.badge}>
                            <Building2 size={14} />
                            About Ealop Real Estate
                        </span>
                        <h1 className={styles.heroTitle}>
                            Transforming Commercial
                            <span className={styles.gradientText}> Real Estate</span> in Sri Lanka
                        </h1>
                        <p className={styles.heroSubtitle}>
                            We connect visionary investors with premium commercial properties.
                            From boutique hotels to industrial warehouses, we make every investment count.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className={styles.missionSection}>
                <div className={styles.container}>
                    <div className={styles.missionGrid}>
                        <div className={styles.missionCard}>
                            <div className={styles.missionIcon}>
                                <Target size={28} />
                            </div>
                            <h2 className={styles.missionTitle}>Our Mission</h2>
                            <p className={styles.missionText}>
                                To democratize commercial real estate investment in Sri Lanka by providing
                                transparent, data-driven insights and seamless access to premium properties
                                for investors of all scales.
                            </p>
                        </div>
                        <div className={styles.missionCard}>
                            <div className={styles.missionIcon}>
                                <Eye size={28} />
                            </div>
                            <h2 className={styles.missionTitle}>Our Vision</h2>
                            <p className={styles.missionText}>
                                To become South Asia&apos;s most trusted commercial property platform,
                                where technology meets real estate expertise to create wealth and
                                opportunities for our investors and partners.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className={styles.statsSection}>
                <div className={styles.container}>
                    <div className={styles.statsGrid}>
                        {stats.map((stat, index) => (
                            <div key={index} className={styles.statCard}>
                                <div className={styles.statValue}>{stat.value}</div>
                                <div className={styles.statLabel}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className={styles.valuesSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionLabel}>Our Core Values</span>
                        <h2 className={styles.sectionTitle}>What Sets Us Apart</h2>
                    </div>
                    <div className={styles.valuesGrid}>
                        {values.map((value, index) => {
                            const Icon = value.icon;
                            return (
                                <div key={index} className={styles.valueCard}>
                                    <div className={styles.valueIcon}>
                                        <Icon size={24} />
                                    </div>
                                    <h3 className={styles.valueTitle}>{value.title}</h3>
                                    <p className={styles.valueDescription}>{value.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className={styles.teamSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionLabel}>Meet The Team</span>
                        <h2 className={styles.sectionTitle}>Leadership & Expertise</h2>
                    </div>
                    <div className={styles.teamGrid}>
                        {team.map((member, index) => (
                            <div key={index} className={styles.teamCard}>
                                <div className={styles.teamAvatar}>
                                    {member.initial}
                                </div>
                                <h3 className={styles.teamName}>{member.name}</h3>
                                <p className={styles.teamRole}>{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className={styles.timelineSection}>
                <div className={styles.container}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionLabel}>Our Journey</span>
                        <h2 className={styles.sectionTitle}>Key Milestones</h2>
                    </div>
                    <div className={styles.timeline}>
                        {milestones.map((milestone, index) => (
                            <div key={index} className={styles.timelineItem}>
                                <div className={styles.timelineYear}>{milestone.year}</div>
                                <div className={styles.timelineDot}></div>
                                <div className={styles.timelineEvent}>{milestone.event}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.ctaSection}>
                <div className={styles.container}>
                    <div className={styles.ctaCard}>
                        <h2 className={styles.ctaTitle}>Ready to Invest?</h2>
                        <p className={styles.ctaText}>
                            Explore premium commercial properties or get in touch with our team.
                        </p>
                        <div className={styles.ctaButtons}>
                            <Link href="/properties" className={styles.ctaPrimary}>
                                Browse Properties
                                <ArrowRight size={18} />
                            </Link>
                            <Link href="/contact" className={styles.ctaSecondary}>
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
