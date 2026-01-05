'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    Building2, Mail, Home, BarChart3, Settings, LogOut,
    Search, Eye, Trash2, CheckCircle, Clock, MessageCircle, Loader2
} from 'lucide-react';
import { isLoggedIn, getStoredUser, logout, getInquiries, updateInquiry } from '@/lib/api';
import styles from './page.module.css';

export default function AdminInquiriesPage() {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [inquiries, setInquiries] = useState([]);
    const [stats, setStats] = useState({});
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedInquiry, setSelectedInquiry] = useState(null);
    const [updating, setUpdating] = useState(null);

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
            await fetchInquiries();
        };

        checkAuth();
    }, [router]);

    const fetchInquiries = async () => {
        setLoading(true);
        try {
            const data = await getInquiries();
            setInquiries(data.inquiries || []);
            setStats(data.stats || {});
        } catch (err) {
            console.error('Failed to fetch inquiries:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id, newStatus) => {
        setUpdating(id);
        try {
            await updateInquiry(id, { status: newStatus });
            setInquiries(inquiries.map(i =>
                i.id === id ? { ...i, status: newStatus } : i
            ));
            if (selectedInquiry?.id === id) {
                setSelectedInquiry({ ...selectedInquiry, status: newStatus });
            }
        } catch (err) {
            console.error('Failed to update inquiry:', err);
        } finally {
            setUpdating(null);
        }
    };

    const handleLogout = () => {
        logout();
        router.push('/admin');
    };

    const filteredInquiries = inquiries.filter(i => {
        const matchesSearch =
            i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            i.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            i.subject?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || i.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className={styles.loadingPage}>
                <Loader2 size={48} className={styles.spinner} />
                <p>Loading inquiries...</p>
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
                    <Link href="/admin/properties" className={styles.navItem}>
                        <Building2 size={18} />
                        Properties
                    </Link>
                    <Link href="/admin/inquiries" className={`${styles.navItem} ${styles.active}`}>
                        <Mail size={18} />
                        Inquiries
                        {stats.new > 0 && <span className={styles.badge}>{stats.new}</span>}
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
                        <h1 className={styles.pageTitle}>Inquiries</h1>
                        <p className={styles.pageSubtitle}>{stats.total || 0} total inquiries</p>
                    </div>
                </header>

                {/* Stats */}
                <div className={styles.statsRow}>
                    <div className={styles.statItem} onClick={() => setStatusFilter('all')}>
                        <span className={styles.statCount}>{stats.total || 0}</span>
                        <span className={styles.statLabel}>All</span>
                    </div>
                    <div className={styles.statItem} onClick={() => setStatusFilter('new')}>
                        <span className={`${styles.statCount} ${styles.new}`}>{stats.new || 0}</span>
                        <span className={styles.statLabel}>New</span>
                    </div>
                    <div className={styles.statItem} onClick={() => setStatusFilter('read')}>
                        <span className={`${styles.statCount} ${styles.read}`}>{stats.read || 0}</span>
                        <span className={styles.statLabel}>Read</span>
                    </div>
                    <div className={styles.statItem} onClick={() => setStatusFilter('replied')}>
                        <span className={`${styles.statCount} ${styles.replied}`}>{stats.replied || 0}</span>
                        <span className={styles.statLabel}>Replied</span>
                    </div>
                </div>

                {/* Toolbar */}
                <div className={styles.toolbar}>
                    <div className={styles.searchBox}>
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search inquiries..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Content */}
                <div className={styles.contentGrid}>
                    {/* Inquiries List */}
                    <div className={styles.card}>
                        <div className={styles.inquiriesList}>
                            {filteredInquiries.map(inquiry => (
                                <div
                                    key={inquiry.id}
                                    className={`${styles.inquiryItem} ${selectedInquiry?.id === inquiry.id ? styles.selected : ''}`}
                                    onClick={() => setSelectedInquiry(inquiry)}
                                >
                                    <div className={styles.inquiryMain}>
                                        <div className={styles.inquiryHeader}>
                                            <strong>{inquiry.name}</strong>
                                            <span className={`${styles.status} ${styles[inquiry.status]}`}>
                                                {inquiry.status}
                                            </span>
                                        </div>
                                        <p className={styles.inquirySubject}>{inquiry.subject || 'General Inquiry'}</p>
                                        <p className={styles.inquiryMeta}>
                                            {inquiry.email} • {formatDate(inquiry.createdAt)}
                                        </p>
                                    </div>
                                </div>
                            ))}

                            {filteredInquiries.length === 0 && (
                                <div className={styles.emptyState}>
                                    <Mail size={48} />
                                    <h3>No Inquiries Found</h3>
                                    <p>No inquiries match your current filters.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Inquiry Detail */}
                    {selectedInquiry && (
                        <div className={styles.card}>
                            <div className={styles.detailHeader}>
                                <h2>{selectedInquiry.subject || 'General Inquiry'}</h2>
                                <div className={styles.statusButtons}>
                                    <button
                                        className={`${styles.statusBtn} ${selectedInquiry.status === 'new' ? styles.active : ''}`}
                                        onClick={() => handleStatusChange(selectedInquiry.id, 'new')}
                                        disabled={updating === selectedInquiry.id}
                                    >
                                        New
                                    </button>
                                    <button
                                        className={`${styles.statusBtn} ${selectedInquiry.status === 'read' ? styles.active : ''}`}
                                        onClick={() => handleStatusChange(selectedInquiry.id, 'read')}
                                        disabled={updating === selectedInquiry.id}
                                    >
                                        Read
                                    </button>
                                    <button
                                        className={`${styles.statusBtn} ${selectedInquiry.status === 'replied' ? styles.active : ''}`}
                                        onClick={() => handleStatusChange(selectedInquiry.id, 'replied')}
                                        disabled={updating === selectedInquiry.id}
                                    >
                                        Replied
                                    </button>
                                    <button
                                        className={`${styles.statusBtn} ${selectedInquiry.status === 'closed' ? styles.active : ''}`}
                                        onClick={() => handleStatusChange(selectedInquiry.id, 'closed')}
                                        disabled={updating === selectedInquiry.id}
                                    >
                                        Closed
                                    </button>
                                </div>
                            </div>

                            <div className={styles.detailContent}>
                                <div className={styles.infoRow}>
                                    <span className={styles.label}>From:</span>
                                    <span>{selectedInquiry.name}</span>
                                </div>
                                <div className={styles.infoRow}>
                                    <span className={styles.label}>Email:</span>
                                    <a href={`mailto:${selectedInquiry.email}`}>{selectedInquiry.email}</a>
                                </div>
                                {selectedInquiry.phone && (
                                    <div className={styles.infoRow}>
                                        <span className={styles.label}>Phone:</span>
                                        <a href={`tel:${selectedInquiry.phone}`}>{selectedInquiry.phone}</a>
                                    </div>
                                )}
                                {selectedInquiry.propertyType && (
                                    <div className={styles.infoRow}>
                                        <span className={styles.label}>Property Interest:</span>
                                        <span>{selectedInquiry.propertyType}</span>
                                    </div>
                                )}
                                <div className={styles.infoRow}>
                                    <span className={styles.label}>Received:</span>
                                    <span>{formatDate(selectedInquiry.createdAt)}</span>
                                </div>

                                <div className={styles.messageBox}>
                                    <span className={styles.label}>Message:</span>
                                    <p>{selectedInquiry.message}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
