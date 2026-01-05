import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';

const formatPrice = (price) => {
    if (price >= 1000000000) {
        return `Rs. ${(price / 1000000000).toFixed(1)}B`;
    }
    if (price >= 1000000) {
        return `Rs. ${(price / 1000000).toFixed(0)}M`;
    }
    return `Rs. ${price.toLocaleString()}`;
};

export default function PropertyCard({ property, onPress }) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
            {/* Image */}
            <View style={styles.imageContainer}>
                {property.images && property.images.length > 0 ? (
                    <Image
                        source={{ uri: property.images[0] }}
                        style={styles.propertyImage}
                        resizeMode="cover"
                    />
                ) : (
                    <LinearGradient
                        colors={colors.gradientPrimary}
                        style={styles.imagePlaceholder}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <Text style={styles.placeholderIcon}>🏢</Text>
                    </LinearGradient>
                )}

                {/* Badges */}
                <View style={styles.badges}>
                    {property.featured && (
                        <View style={styles.featuredBadge}>
                            <Text style={styles.badgeText}>★ Featured</Text>
                        </View>
                    )}
                    <View style={styles.typeBadge}>
                        <Text style={styles.badgeText}>{property.type}</Text>
                    </View>
                </View>
            </View>

            {/* Content */}
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>{property.title}</Text>
                <Text style={styles.location} numberOfLines={1}>📍 {property.location}</Text>

                <View style={styles.stats}>
                    <View style={styles.stat}>
                        <Text style={styles.statValue}>{property.area?.toLocaleString()}</Text>
                        <Text style={styles.statLabel}>sq.ft</Text>
                    </View>
                    <View style={styles.stat}>
                        <Text style={styles.statValue}>{property.roi?.yearlyReturn || 0}%</Text>
                        <Text style={styles.statLabel}>ROI</Text>
                    </View>
                </View>

                <View style={styles.footer}>
                    <Text style={styles.price}>{formatPrice(property.price)}</Text>
                    <View style={styles.viewBtn}>
                        <Text style={styles.viewBtnText}>View →</Text>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.glassBg,
        borderRadius: borderRadius.xl,
        borderWidth: 1,
        borderColor: colors.glassBorder,
        marginBottom: spacing.md,
        overflow: 'hidden',
    },
    imageContainer: {
        height: 160,
        position: 'relative',
    },
    propertyImage: {
        width: '100%',
        height: '100%',
    },
    imagePlaceholder: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    placeholderIcon: {
        fontSize: 48,
        opacity: 0.8,
    },
    badges: {
        position: 'absolute',
        top: spacing.sm,
        left: spacing.sm,
        flexDirection: 'row',
        gap: spacing.xs,
    },
    featuredBadge: {
        backgroundColor: colors.warning,
        paddingHorizontal: spacing.sm,
        paddingVertical: 4,
        borderRadius: borderRadius.full,
    },
    typeBadge: {
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        paddingHorizontal: spacing.sm,
        paddingVertical: 4,
        borderRadius: borderRadius.full,
    },
    badgeText: {
        color: colors.textPrimary,
        fontSize: fontSize.xs,
        fontWeight: '600',
    },
    content: {
        padding: spacing.md,
    },
    title: {
        fontSize: fontSize.lg,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: 4,
    },
    location: {
        fontSize: fontSize.sm,
        color: colors.textSecondary,
        marginBottom: spacing.sm,
    },
    stats: {
        flexDirection: 'row',
        gap: spacing.lg,
        marginBottom: spacing.md,
    },
    stat: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 4,
    },
    statValue: {
        fontSize: fontSize.base,
        fontWeight: '600',
        color: colors.primary,
    },
    statLabel: {
        fontSize: fontSize.xs,
        color: colors.textMuted,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    price: {
        fontSize: fontSize.xl,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    viewBtn: {
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: borderRadius.md,
    },
    viewBtnText: {
        color: colors.textPrimary,
        fontSize: fontSize.sm,
        fontWeight: '600',
    },
});
