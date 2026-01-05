import Link from 'next/link';
import { Building2, Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { href: '/properties', label: 'Browse Properties' },
        { href: '/map', label: 'Map View' },
        { href: '/properties?type=Hotel', label: 'Hotels & Resorts' },
        { href: '/properties?type=Warehouse', label: 'Warehouses' },
        { href: '/properties?type=Office', label: 'Office Spaces' },
    ];

    const companyLinks = [
        { href: '/about', label: 'About Us' },
        { href: '/contact', label: 'Contact' },
        { href: '/careers', label: 'Careers' },
        { href: '/privacy', label: 'Privacy Policy' },
        { href: '/terms', label: 'Terms of Service' },
    ];

    const socialLinks = [
        { icon: Facebook, href: '#', label: 'Facebook' },
        { icon: Instagram, href: '#', label: 'Instagram' },
        { icon: Linkedin, href: '#', label: 'LinkedIn' },
        { icon: Twitter, href: '#', label: 'Twitter' },
    ];

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Brand Column */}
                    <div className={styles.brandColumn}>
                        <Link href="/" className={styles.logo}>
                            <div className={styles.logoIcon}>
                                <Building2 size={24} />
                            </div>
                            <div className={styles.logoText}>
                                <span className={styles.logoName}>EALOP</span>
                                <span className={styles.logoTagline}>Real Estate</span>
                            </div>
                        </Link>
                        <p className={styles.description}>
                            Sri Lanka&apos;s premier platform for commercial real estate investment.
                            Discover hotels, warehouses, offices, and industrial properties.
                        </p>
                        <div className={styles.socialLinks}>
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        className={styles.socialLink}
                                        aria-label={social.label}
                                    >
                                        <Icon size={18} />
                                    </a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className={styles.linksColumn}>
                        <h4 className={styles.columnTitle}>Properties</h4>
                        <nav className={styles.links}>
                            {quickLinks.map((link) => (
                                <Link key={link.href} href={link.href} className={styles.link}>
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Company Links */}
                    <div className={styles.linksColumn}>
                        <h4 className={styles.columnTitle}>Company</h4>
                        <nav className={styles.links}>
                            {companyLinks.map((link) => (
                                <Link key={link.href} href={link.href} className={styles.link}>
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Contact Info */}
                    <div className={styles.contactColumn}>
                        <h4 className={styles.columnTitle}>Contact Us</h4>
                        <div className={styles.contactInfo}>
                            <div className={styles.contactItem}>
                                <MapPin size={18} />
                                <span>456 Galle Road, Colombo 03<br />Sri Lanka</span>
                            </div>
                            <div className={styles.contactItem}>
                                <Phone size={18} />
                                <span>+94 11 234 5678</span>
                            </div>
                            <div className={styles.contactItem}>
                                <Mail size={18} />
                                <span>info@ealop.lk</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={styles.bottomBar}>
                    <p className={styles.copyright}>
                        © {currentYear} Ealop Real Estate. All rights reserved.
                    </p>
                    <p className={styles.tagline}>
                        Empowering commercial property investments in Sri Lanka
                    </p>
                </div>
            </div>
        </footer>
    );
}
