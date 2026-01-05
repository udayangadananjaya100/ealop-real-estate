import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    FlatList,
    StatusBar,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';
import { getProperties, getPropertyStats } from '../services/api';
import PropertyCard from '../components/PropertyCard';

const { width } = Dimensions.get('window');

const propertyTypes = [
    { id: 1, name: 'Hotels', icon: '🏨', count: 15 },
    { id: 2, name: 'Warehouses', icon: '🏭', count: 23 },
    { id: 3, name: 'Offices', icon: '🏢', count: 18 },
    { id: 4, name: 'Factories', icon: '⚙️', count: 12 },
];

export default function HomeScreen({ navigation }) {
    const [featuredProperties, setFeaturedProperties] = useState([]);
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [propertiesData, statsData] = await Promise.all([
                getProperties({ limit: 5, featured: true }),
                getPropertyStats(),
            ]);
            setFeaturedProperties(propertiesData.properties || []);
            setStats(statsData.stats || {});
        } catch (error) {
            console.error('Error loading home data:', error);
        } finally {
            setLoading(false);
        }
    };

    const navigateToProperties = (type) => {
        navigation.navigate('PropertiesTab', {
            screen: 'PropertiesList',
            params: { filterType: type }
        });
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Hero Section */}
                <LinearGradient
                    colors={['rgba(99, 102, 241, 0.2)', 'transparent']}
                    style={styles.hero}
                >
                    <View style={styles.heroBadge}>
                        <Text style={styles.heroBadgeText}>🏢 #1 Commercial Platform</Text>
                    </View>
                    <Text style={styles.heroTitle}>Premium Commercial Properties</Text>
                    <Text style={styles.heroSubtitle}>
                        Discover top investment opportunities in Sri Lanka
                    </Text>
                    <TouchableOpacity
                        style={styles.heroBtn}
                        onPress={() => navigation.navigate('PropertiesTab')}
                    >
                        <LinearGradient
                            colors={colors.gradientPrimary}
                            style={styles.heroBtnGradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Text style={styles.heroBtnText}>Explore Properties</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </LinearGradient>

                {/* Property Types */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Property Types</Text>
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.typesContainer}
                    >
                        {propertyTypes.map((type) => (
                            <TouchableOpacity
                                key={type.id}
                                style={styles.typeCard}
                                onPress={() => navigateToProperties(type.name)}
                            >
                                <Text style={styles.typeIcon}>{type.icon}</Text>
                                <Text style={styles.typeName}>{type.name}</Text>
                                <Text style={styles.typeCount}>{type.count}+ listings</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Stats */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>{stats.total || '50+'}</Text>
                        <Text style={styles.statLabel}>Properties</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>{stats.averageROI || '6.5'}%</Text>
                        <Text style={styles.statLabel}>Avg. ROI</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.statValue}>100+</Text>
                        <Text style={styles.statLabel}>Clients</Text>
                    </View>
                </View>

                {/* Featured Properties */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Featured Properties</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('PropertiesTab')}>
                            <Text style={styles.viewAllText}>View All →</Text>
                        </TouchableOpacity>
                    </View>
                    {featuredProperties.map((property) => (
                        <PropertyCard
                            key={property.id}
                            property={property}
                            onPress={() => navigation.navigate('PropertiesTab', {
                                screen: 'PropertyDetail',
                                params: { propertyId: property.id }
                            })}
                        />
                    ))}
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgPrimary,
    },
    hero: {
        paddingTop: 60,
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.xxl,
    },
    heroBadge: {
        alignSelf: 'flex-start',
        backgroundColor: colors.glassBg,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.xs,
        borderRadius: borderRadius.full,
        borderWidth: 1,
        borderColor: colors.glassBorder,
        marginBottom: spacing.md,
    },
    heroBadgeText: {
        color: colors.primary,
        fontSize: fontSize.sm,
    },
    heroTitle: {
        fontSize: fontSize['3xl'],
        fontWeight: '800',
        color: colors.textPrimary,
        marginBottom: spacing.sm,
    },
    heroSubtitle: {
        fontSize: fontSize.lg,
        color: colors.textSecondary,
        marginBottom: spacing.lg,
    },
    heroBtn: {
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        alignSelf: 'flex-start',
    },
    heroBtnGradient: {
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.md,
    },
    heroBtnText: {
        color: colors.textPrimary,
        fontSize: fontSize.base,
        fontWeight: '600',
    },
    section: {
        paddingHorizontal: spacing.lg,
        marginBottom: spacing.xl,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    sectionTitle: {
        fontSize: fontSize.xl,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: spacing.md,
    },
    viewAllText: {
        color: colors.primary,
        fontSize: fontSize.sm,
        fontWeight: '500',
    },
    typesContainer: {
        paddingRight: spacing.lg,
    },
    typeCard: {
        width: 100,
        backgroundColor: colors.glassBg,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.glassBorder,
        padding: spacing.md,
        marginRight: spacing.md,
        alignItems: 'center',
    },
    typeIcon: {
        fontSize: 28,
        marginBottom: spacing.xs,
    },
    typeName: {
        color: colors.textPrimary,
        fontSize: fontSize.sm,
        fontWeight: '600',
        marginBottom: 2,
    },
    typeCount: {
        color: colors.textMuted,
        fontSize: fontSize.xs,
    },
    statsRow: {
        flexDirection: 'row',
        paddingHorizontal: spacing.lg,
        marginBottom: spacing.xl,
        gap: spacing.md,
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
        fontSize: fontSize['2xl'],
        fontWeight: '700',
        color: colors.primary,
        marginBottom: 2,
    },
    statLabel: {
        fontSize: fontSize.xs,
        color: colors.textMuted,
    },
});
