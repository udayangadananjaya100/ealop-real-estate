'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    Building2, Users, Mail, TrendingUp, LogOut, Plus,
    Home, FileText, Settings, BarChart3, Eye, Edit, Trash2,
    ChevronRight, Loader2
} from 'lucide-react';
import { isLoggedIn, getStoredUser, logout, getPropertyStats, getInquiries, getProperties } from '@/lib/api';
import styles from './page.module.css';

export default function AdminDashboard() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);
    const [inquiries, setInquiries] = useState([]);
    const [recentProperties, setRecentProperties] = useState([]);

    useEffect(() => {
        const checkAuth = async () => {
            if (!isLoggedIn()) {
                router.push('/admin');
                return;
            }

            const storedUser = getStoredUser();
            if (storedUser?.role !== 'admin') {
                router.push('/admin');
                return;
            }

            setUser(storedUser);

            try {
                // Fetch dashboard data
                const [statsData, inquiriesData, propertiesData] = await Promise.all([
                    getPropertyStats(),
                    getInquiries({ limit: 5 }),
                    getProperties({ limit: 5 })
                ]);

                setStats(statsData.stats);
                setInquiries(inquiriesData.inquiries?.slice(0, 5) || []);
                setRecentProperties(propertiesData.properties?.slice(0, 5) || []);
            } catch (err) {
                console.error('Failed to fetch dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, [router]);

    const handleLogout = () => {
        logout();
        router.push('/admin');
    };

    if (loading) {
        return (
            <div className={styles.loadingPage}>
                <Loader2 size={48} className={styles.spinner} />
                <p>Loading dashboard...</p>
            </div>
        );
    }

    const statCards = [
        { icon: Building2, label: 'Total Properties', value: stats?.total || 0, color: '#6366f1' },
        { icon: Mail, label: 'New Inquiries', value: stats?.new || inquiries.filter(i => i.status === 'new').length, color: '#10b981' },
        { icon: TrendingUp, label: 'Avg. ROI', value: `${stats?.averageROI || 0}%`, color: '#f59e0b' },
        { icon: Users, label: 'Active Users', value: '1', color: '#8b5cf6' },
    ];

    return (
        <div className={styles.page}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <Building2 size={28} />
                    <span>Ealop Admin</span>
                </div>

                <nav className={styles.nav}>
                    <Link href="/admin/dashboard" className={`${styles.navItem} ${styles.active}`}>
                        <Home size={18} />
                        Dashboard
                    </Link>
                    <Link href="/admin/properties" className={styles.navItem}>
                        <Building2 size={18} />
                        Properties
                    </Link>
                    <Link href="/admin/inquiries" className={styles.navItem}>
                        <Mail size={18} />
                        Inquiries
                        {inquiries.filter(i => i.status === 'new').length > 0 && (
                            <span className={styles.badge}>{inquiries.filter(i => i.status === 'new').length}</span>
                        )}
                    </Link>
                    <Link href="/admin/analytics" className={styles.navItem}>
                        <BarChart3 size={18} />
                        Analytics
                    </Link>
                    <Link href="/admin/settings" className={styles.navItem}>
                        <Settings size={18} />
                        Settings
                    </Link>
                </nav>

                <div className={styles.sidebarFooter}>
                    <div className={styles.userInfo}>
                        <div className={styles.avatar}>{user?.name?.charAt(0) || 'A'}</div>
                        <div>
                            <p className={styles.userName}>{user?.name || 'Admin'}</p>
                            <p className={styles.userRole}>{user?.role || 'admin'}</p>
                        </div>
                    </div>
                    <button onClick={handleLogout} className={styles.logoutBtn}>
                        <LogOut size={18} />
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
                <header className={styles.header}>
                    <div>
                        <h1 className={styles.pageTitle}>Dashboard</h1>
                        <p className={styles.pageSubtitle}>Welcome back, {user?.name || 'Admin'}!</p>
                    </div>
                    <Link href="/admin/properties/new" className={styles.addBtn}>
                        <Plus size={18} />
                        Add Property
                    </Link>
                </header>

                {/* Stats Grid */}
                <div className={styles.statsGrid}>
                    {statCards.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div key={index} className={styles.statCard}>
                                <div className={styles.statIcon} style={{ background: `${stat.color}20`, color: stat.color }}>
                                    <Icon size={24} />
                                </div>
                                <div>
                                    <p className={styles.statValue}>{stat.value}</p>
                                    <p className={styles.statLabel}>{stat.label}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className={styles.contentGrid}>
                    {/* Recent Properties */}
                    <div className={styles.card}>
                        <div className={styles.cardHeader}>
                            <h2>Recent Properties</h2>
                            <Link href="/admin/properties" className={styles.viewAll}>
                                View All <ChevronRight size={16} />
                            </Link>
                        </div>
                        <div className={styles.tableWrapper}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th>Property</th>
                                        <th>Type</th>
                                        <th>Price</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentProperties.map(property => (
                                        <tr key={property.id}>
                                            <td>
                                                <div className={styles.propertyCell}>
                                                    <strong>{property.title}</strong>
                                                    <span>{property.location}</span>
                                                </div>
                                            </td>
                                            <td><span className={styles.typeBadge}>{property.type}</span></td>
                                            <td>Rs. {(property.price / 1000000).toFixed(0)}M</td>
                                            <td>
                                                <div className={styles.actions}>
                                                    <Link href={`/properties/${property.id}`} className={styles.actionBtn}>
                                                        <Eye size={14} />
                                                    </Link>
                                                    <Link href={`/admin/properties/${property.id}`} className={styles.actionBtn}>
                                                        <Edit size={14} />
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Recent Inquiries */}
                    <div className={styles.card}>
                        <div className={styles.cardHeader}>
                            <h2>Recent Inquiries</h2>
                            <Link href="/admin/inquiries" className={styles.viewAll}>
                                View All <ChevronRight size={16} />
                            </Link>
                        </div>
                        <div className={styles.inquiriesList}>
                            {inquiries.length > 0 ? (
                                inquiries.map(inquiry => (
                                    <div key={inquiry.id} className={styles.inquiryItem}>
                                        <div className={styles.inquiryInfo}>
                                            <strong>{inquiry.name}</strong>
                                            <span>{inquiry.subject || 'General Inquiry'}</span>
                                        </div>
                                        <span className={`${styles.status} ${styles[inquiry.status]}`}>
                                            {inquiry.status}
                                        </span>
                                    </div>
                                ))
                            ) : (
                                <p className={styles.emptyMessage}>No inquiries yet</p>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
