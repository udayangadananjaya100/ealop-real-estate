'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    Building2, Plus, Search, Edit, Trash2, Eye, Home, Mail,
    BarChart3, Settings, LogOut, ChevronLeft, ChevronRight, Loader2
} from 'lucide-react';
import { isLoggedIn, getStoredUser, logout, getProperties, deleteProperty } from '@/lib/api';
import { formatPrice } from '@/data/properties';
import styles from './page.module.css';

export default function AdminPropertiesPage() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [properties, setProperties] = useState([]);
    const [totalCount, setTotalCount] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [deleting, setDeleting] = useState(null);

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
            await fetchProperties();
        };

        checkAuth();
    }, [router]);

    const fetchProperties = async () => {
        setLoading(true);
        try {
            const data = await getProperties({ limit: 50 });
            setProperties(data.properties || []);
            setTotalCount(data.count || 0);
        } catch (err) {
            console.error('Failed to fetch properties:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this property?')) return;

        setDeleting(id);
        try {
            await deleteProperty(id);
            setProperties(properties.filter(p => p.id !== id));
            setTotalCount(prev => prev - 1);
        } catch (err) {
            console.error('Failed to delete property:', err);
            alert('Failed to delete property. Please try again.');
        } finally {
            setDeleting(null);
        }
    };

    const handleLogout = () => {
        logout();
        router.push('/admin');
    };

    const filteredProperties = properties.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.type.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) {
        return (
            <div className={styles.loadingPage}>
                <Loader2 size={48} className={styles.spinner} />
                <p>Loading properties...</p>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <Building2 size={28} />
                    <span>Ealop Admin</span>
                </div>

                <nav className={styles.nav}>
                    <Link href="/admin/dashboard" className={styles.navItem}>
                        <Home size={18} />
                        Dashboard
                    </Link>
                    <Link href="/admin/properties" className={`${styles.navItem} ${styles.active}`}>
                        <Building2 size={18} />
                        Properties
                    </Link>
                    <Link href="/admin/inquiries" className={styles.navItem}>
                        <Mail size={18} />
                        Inquiries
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
                        <h1 className={styles.pageTitle}>Properties</h1>
                        <p className={styles.pageSubtitle}>{totalCount} properties in database</p>
                    </div>
                    <Link href="/admin/properties/new" className={styles.addBtn}>
                        <Plus size={18} />
                        Add Property
                    </Link>
                </header>

                {/* Search */}
                <div className={styles.toolbar}>
                    <div className={styles.searchBox}>
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search properties..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Properties Table */}
                <div className={styles.card}>
                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Property</th>
                                    <th>Type</th>
                                    <th>Location</th>
                                    <th>Price</th>
                                    <th>ROI</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredProperties.map(property => (
                                    <tr key={property.id}>
                                        <td>
                                            <div className={styles.propertyCell}>
                                                <strong>{property.title}</strong>
                                                <span>ID: {property.id}</span>
                                            </div>
                                        </td>
                                        <td><span className={styles.typeBadge}>{property.type}</span></td>
                                        <td>{property.district}</td>
                                        <td>{formatPrice(property.price)}</td>
                                        <td>{property.roi?.yearlyReturn || 0}%</td>
                                        <td>
                                            <span className={`${styles.status} ${styles[property.status || 'available']}`}>
                                                {property.status || 'available'}
                                            </span>
                                        </td>
                                        <td>
                                            <div className={styles.actions}>
                                                <Link href={`/properties/${property.id}`} className={styles.actionBtn} title="View">
                                                    <Eye size={14} />
                                                </Link>
                                                <Link href={`/admin/properties/${property.id}`} className={styles.actionBtn} title="Edit">
                                                    <Edit size={14} />
                                                </Link>
                                                <button
                                                    className={`${styles.actionBtn} ${styles.deleteBtn}`}
                                                    onClick={() => handleDelete(property.id)}
                                                    disabled={deleting === property.id}
                                                    title="Delete"
                                                >
                                                    {deleting === property.id ? (
                                                        <Loader2 size={14} className={styles.spinner} />
                                                    ) : (
                                                        <Trash2 size={14} />
                                                    )}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {filteredProperties.length === 0 && (
                            <div className={styles.emptyState}>
                                <Building2 size={48} />
                                <h3>No Properties Found</h3>
                                <p>Try adjusting your search or add a new property.</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
