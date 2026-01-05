import Link from 'next/link';
import { MapPin, Maximize2, Building, TrendingUp, ArrowRight } from 'lucide-react';
import { formatPrice, formatArea } from '@/data/properties';
import styles from './PropertyCard.module.css';

export default function PropertyCard({ property, featured = false }) {
    const {
        id,
        title,
        type,
        location,
        price,
        priceType,
        area,
        roi,
        images,
        status
    } = property;

    return (
        <Link href={`/properties/${id}`} className={`${styles.card} ${featured ? styles.featured : ''}`}>
            {/* Image */}
            <div className={styles.imageWrapper}>
                <div
                    className={styles.image}
                    style={{
                        backgroundImage: images && images[0]
                            ? `url(${images[0]})`
                            : `linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}
                >
                    {(!images || images.length === 0) && (
                        <Building size={48} className={styles.placeholderIcon} />
                    )}
                </div>

                {/* Badges */}
                <div className={styles.badges}>
                    <span className={`${styles.typeBadge}`}>
                        {type}
                    </span>
                    <span className={`${styles.statusBadge} ${styles[priceType]}`}>
                        For {priceType === 'sale' ? 'Sale' : 'Lease'}
                    </span>
                </div>

                {/* ROI Badge */}
                {roi?.yearlyReturn > 0 && (
                    <div className={styles.roiBadge}>
                        <TrendingUp size={14} />
                        <span>{roi.yearlyReturn}% ROI</span>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>

                <div className={styles.location}>
                    <MapPin size={14} />
                    <span>{location}</span>
                </div>

                <div className={styles.specs}>
                    <div className={styles.spec}>
                        <Maximize2 size={14} />
                        <span>{formatArea(area)}</span>
                    </div>
                </div>

                <div className={styles.footer}>
                    <div className={styles.price}>
                        <span className={styles.priceValue}>{formatPrice(price)}</span>
                        {priceType === 'lease' && <span className={styles.priceUnit}>/year</span>}
                    </div>

                    <div className={styles.viewMore}>
                        <span>View Details</span>
                        <ArrowRight size={16} />
                    </div>
                </div>
            </div>
        </Link>
    );
}
