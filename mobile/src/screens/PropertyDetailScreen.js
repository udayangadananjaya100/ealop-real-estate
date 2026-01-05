import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    ActivityIndicator,
    Linking,
    Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';
import { getPropertyById } from '../services/api';

const formatPrice = (price) => {
    if (price >= 1000000000) {
        return `Rs. ${(price / 1000000000).toFixed(1)}B`;
    }
    if (price >= 1000000) {
        return `Rs. ${(price / 1000000).toFixed(0)}M`;
    }
    return `Rs. ${price.toLocaleString()}`;
};

export default function PropertyDetailScreen({ navigation, route }) {
    const { propertyId } = route.params;
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProperty();
    }, [propertyId]);

    const loadProperty = async () => {
        try {
            const data = await getPropertyById(propertyId);
            setProperty(data.property);
        } catch (error) {
            console.error('Error loading property:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleContact = () => {
        Linking.openURL('tel:+94112345678');
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    if (!property) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.errorText}>Property not found</Text>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.backLink}>← Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <ScrollView showsVerticalScrollIndicator={false}>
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

                    {/* Back Button */}
                    <TouchableOpacity
                        style={styles.backBtn}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.backBtnText}>←</Text>
                    </TouchableOpacity>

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
                    <Text style={styles.title}>{property.title}</Text>
                    <Text style={styles.location}>📍 {property.location}</Text>
                    <Text style={styles.price}>{formatPrice(property.price)}</Text>

                    {/* Quick Stats */}
                    <View style={styles.statsGrid}>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>{property.area?.toLocaleString()}</Text>
                            <Text style={styles.statLabel}>sqft</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>{property.roi?.yearlyReturn || 0}%</Text>
                            <Text style={styles.statLabel}>ROI</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>{property.roi?.rentalYield || 0}%</Text>
                            <Text style={styles.statLabel}>Yield</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>{property.roi?.paybackPeriod || 0}</Text>
                            <Text style={styles.statLabel}>Years</Text>
                        </View>
                    </View>

                    {/* Description */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Description</Text>
                        <Text style={styles.description}>{property.description}</Text>
                    </View>

                    {/* Features */}
                    {property.features && property.features.length > 0 && (
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Features</Text>
                            <View style={styles.featuresList}>
                                {property.features.map((feature, index) => (
                                    <View key={index} style={styles.featureItem}>
                                        <Text style={styles.featureIcon}>✓</Text>
                                        <Text style={styles.featureText}>{feature}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Investment Info */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Investment Analysis</Text>
                        <View style={styles.investmentCard}>
                            <View style={styles.investmentRow}>
                                <Text style={styles.investmentLabel}>Monthly Income</Text>
                                <Text style={styles.investmentValue}>
                                    {formatPrice(property.roi?.monthlyIncome || 0)}
                                </Text>
                            </View>
                            <View style={styles.investmentRow}>
                                <Text style={styles.investmentLabel}>Price per sqft</Text>
                                <Text style={styles.investmentValue}>
                                    Rs. {Math.round(property.price / property.area).toLocaleString()}
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Contact Button */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.contactBtn} onPress={handleContact}>
                    <LinearGradient
                        colors={colors.gradientPrimary}
                        style={styles.contactBtnGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    >
                        <Text style={styles.contactBtnText}>📞 Contact Agent</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgPrimary,
    },
    loadingContainer: {
        flex: 1,
        backgroundColor: colors.bgPrimary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    errorText: {
        color: colors.textSecondary,
        fontSize: fontSize.lg,
        marginBottom: spacing.md,
    },
    backLink: {
        color: colors.primary,
        fontSize: fontSize.base,
    },
    imageContainer: {
        height: 280,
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
        fontSize: 72,
        opacity: 0.8,
    },
    backBtn: {
        position: 'absolute',
        top: 50,
        left: spacing.lg,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    backBtnText: {
        color: colors.textPrimary,
        fontSize: 20,
        fontWeight: '600',
    },
    badges: {
        position: 'absolute',
        bottom: spacing.md,
        left: spacing.lg,
        flexDirection: 'row',
        gap: spacing.xs,
    },
    featuredBadge: {
        backgroundColor: colors.warning,
        paddingHorizontal: spacing.md,
        paddingVertical: 6,
        borderRadius: borderRadius.full,
    },
    typeBadge: {
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        paddingHorizontal: spacing.md,
        paddingVertical: 6,
        borderRadius: borderRadius.full,
    },
    badgeText: {
        color: colors.textPrimary,
        fontSize: fontSize.sm,
        fontWeight: '600',
    },
    content: {
        padding: spacing.lg,
    },
    title: {
        fontSize: fontSize['2xl'],
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: spacing.xs,
    },
    location: {
        fontSize: fontSize.base,
        color: colors.textSecondary,
        marginBottom: spacing.sm,
    },
    price: {
        fontSize: fontSize['3xl'],
        fontWeight: '800',
        color: colors.primary,
        marginBottom: spacing.lg,
    },
    statsGrid: {
        flexDirection: 'row',
        gap: spacing.sm,
        marginBottom: spacing.xl,
    },
    statCard: {
        flex: 1,
        backgroundColor: colors.glassBg,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.glassBorder,
        padding: spacing.md,
        alignItems: 'center',
    },
    statValue: {
        fontSize: fontSize.lg,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    statLabel: {
        fontSize: fontSize.xs,
        color: colors.textMuted,
        marginTop: 2,
    },
    section: {
        marginBottom: spacing.xl,
    },
    sectionTitle: {
        fontSize: fontSize.lg,
        fontWeight: '600',
        color: colors.textPrimary,
        marginBottom: spacing.md,
    },
    description: {
        fontSize: fontSize.base,
        color: colors.textSecondary,
        lineHeight: 24,
    },
    featuresList: {
        gap: spacing.sm,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    featureIcon: {
        color: colors.success,
        fontSize: fontSize.base,
    },
    featureText: {
        color: colors.textSecondary,
        fontSize: fontSize.base,
    },
    investmentCard: {
        backgroundColor: colors.glassBg,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.glassBorder,
        padding: spacing.md,
    },
    investmentRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: colors.glassBorder,
    },
    investmentLabel: {
        color: colors.textSecondary,
        fontSize: fontSize.base,
    },
    investmentValue: {
        color: colors.textPrimary,
        fontSize: fontSize.base,
        fontWeight: '600',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: spacing.lg,
        backgroundColor: colors.bgPrimary,
        borderTopWidth: 1,
        borderTopColor: colors.glassBorder,
    },
    contactBtn: {
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
    },
    contactBtnGradient: {
        paddingVertical: spacing.md,
        alignItems: 'center',
    },
    contactBtnText: {
        color: colors.textPrimary,
        fontSize: fontSize.lg,
        fontWeight: '600',
    },
});
