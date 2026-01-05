'use client';

import { useState } from 'react';
import {
    Mail, Phone, MapPin, Clock, Send, Building2,
    Facebook, Instagram, Linkedin, Twitter, CheckCircle, Loader2, AlertCircle
} from 'lucide-react';
import { submitContactForm } from '@/lib/api';
import styles from './page.module.css';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        propertyType: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            await submitContactForm(formData);
            setIsSubmitted(true);
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                propertyType: '',
                message: '',
            });
            // Reset success message after 10 seconds
            setTimeout(() => setIsSubmitted(false), 10000);
        } catch (err) {
            console.error('Contact form error:', err);
            setError(err.message || 'Failed to send message. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const contactInfo = [
        {
            icon: MapPin,
            title: 'Visit Our Office',
            lines: ['456 Galle Road, Level 12', 'World Trade Center', 'Colombo 03, Sri Lanka'],
        },
        {
            icon: Phone,
            title: 'Call Us',
            lines: ['+94 11 234 5678', '+94 77 123 4567', 'Toll Free: 1-800-EALOP'],
        },
        {
            icon: Mail,
            title: 'Email Us',
            lines: ['info@ealop.lk', 'sales@ealop.lk', 'support@ealop.lk'],
        },
        {
            icon: Clock,
            title: 'Working Hours',
            lines: ['Monday - Friday: 9AM - 6PM', 'Saturday: 9AM - 2PM', 'Sunday: Closed'],
        },
    ];

    const socialLinks = [
        { icon: Facebook, href: '#', label: 'Facebook' },
        { icon: Instagram, href: '#', label: 'Instagram' },
        { icon: Linkedin, href: '#', label: 'LinkedIn' },
        { icon: Twitter, href: '#', label: 'Twitter' },
    ];

    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className={styles.heroBackground}>
                    <div className={styles.heroGradient}></div>
                </div>
                <div className={styles.container}>
                    <div className={styles.heroContent}>
                        <span className={styles.badge}>
                            <Mail size={14} />
                            Get In Touch
                        </span>
                        <h1 className={styles.heroTitle}>
                            Let&apos;s Talk About Your
                            <span className={styles.gradientText}> Investment</span>
                        </h1>
                        <p className={styles.heroSubtitle}>
                            Have questions about a property? Looking to list your commercial space?
                            Our team is here to help you every step of the way.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className={styles.infoSection}>
                <div className={styles.container}>
                    <div className={styles.infoGrid}>
                        {contactInfo.map((info, index) => {
                            const Icon = info.icon;
                            return (
                                <div key={index} className={styles.infoCard}>
                                    <div className={styles.infoIcon}>
                                        <Icon size={24} />
                                    </div>
                                    <h3 className={styles.infoTitle}>{info.title}</h3>
                                    <div className={styles.infoLines}>
                                        {info.lines.map((line, i) => (
                                            <p key={i}>{line}</p>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map */}
            <section className={styles.formSection}>
                <div className={styles.container}>
                    <div className={styles.formGrid}>
                        {/* Form */}
                        <div className={styles.formCard}>
                            <h2 className={styles.formTitle}>Send Us a Message</h2>
                            <p className={styles.formSubtitle}>
                                Fill out the form below and we&apos;ll get back to you within 24 hours.
                            </p>

                            {isSubmitted ? (
                                <div className={styles.successMessage}>
                                    <CheckCircle size={48} />
                                    <h3>Message Sent!</h3>
                                    <p>Thank you for contacting us. We&apos;ll respond shortly.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className={styles.form}>
                                    <div className={styles.formRow}>
                                        <div className={styles.formGroup}>
                                            <label htmlFor="name">Full Name *</label>
                                            <input
                                                type="text"
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="John Doe"
                                                required
                                            />
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label htmlFor="email">Email Address *</label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                placeholder="john@example.com"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className={styles.formRow}>
                                        <div className={styles.formGroup}>
                                            <label htmlFor="phone">Phone Number</label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="+94 77 123 4567"
                                            />
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label htmlFor="propertyType">Property Interest</label>
                                            <select
                                                id="propertyType"
                                                name="propertyType"
                                                value={formData.propertyType}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select type...</option>
                                                <option value="hotel">Hotels & Resorts</option>
                                                <option value="warehouse">Warehouses</option>
                                                <option value="office">Office Spaces</option>
                                                <option value="factory">Factories</option>
                                                <option value="retail">Retail & Malls</option>
                                                <option value="other">Other</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label htmlFor="subject">Subject *</label>
                                        <input
                                            type="text"
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            placeholder="How can we help you?"
                                            required
                                        />
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label htmlFor="message">Message *</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Tell us more about your requirements..."
                                            rows={5}
                                            required
                                        ></textarea>
                                    </div>

                                    {error && (
                                        <div className={styles.errorMessage}>
                                            <AlertCircle size={18} />
                                            {error}
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        className={styles.submitBtn}
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 size={18} className={styles.spinnerIcon} />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                <Send size={18} />
                                                Send Message
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* Map & Social */}
                        <div className={styles.mapSide}>
                            <div className={styles.mapCard}>
                                <div className={styles.mapPlaceholder}>
                                    <Building2 size={48} />
                                    <h3>Our Office Location</h3>
                                    <p>World Trade Center, Colombo 03</p>
                                </div>
                            </div>

                            <div className={styles.socialCard}>
                                <h3 className={styles.socialTitle}>Follow Us</h3>
                                <p className={styles.socialText}>
                                    Stay updated with the latest properties and market insights.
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
                                                <Icon size={20} />
                                            </a>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            {/* FAQ Preview */}
            < section className={styles.faqSection} >
                <div className={styles.container}>
                    <div className={styles.faqCard}>
                        <h2 className={styles.faqTitle}>Frequently Asked Questions</h2>
                        <div className={styles.faqGrid}>
                            <div className={styles.faqItem}>
                                <h4>How do I list my property?</h4>
                                <p>Contact our sales team or fill out the form above. We&apos;ll guide you through the listing process.</p>
                            </div>
                            <div className={styles.faqItem}>
                                <h4>What are your fees?</h4>
                                <p>Our commission structure is competitive and varies based on property type and transaction size.</p>
                            </div>
                            <div className={styles.faqItem}>
                                <h4>How long does it take to sell?</h4>
                                <p>Commercial properties typically take 3-6 months, depending on market conditions and pricing.</p>
                            </div>
                            <div className={styles.faqItem}>
                                <h4>Do you offer property valuation?</h4>
                                <p>Yes, we provide professional valuation services for all commercial property types.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section >
        </div >
    );
}
