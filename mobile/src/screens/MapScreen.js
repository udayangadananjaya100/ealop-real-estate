import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    ScrollView,
    ActivityIndicator,
} from 'react-native';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';
import { getProperties } from '../services/api';

// Mock map component since expo-maps requires additional setup
export default function MapScreen({ navigation }) {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedProperty, setSelectedProperty] = useState(null);

    useEffect(() => {
        loadProperties();
    }, []);

    const loadProperties = async () => {
        try {
            const data = await getProperties({ limit: 50 });
            setProperties(data.properties || []);
        } catch (error) {
            console.error('Error loading properties:', error);
        } finally {
            setLoading(false);
        }
    };

    const formatPrice = (price) => {
        if (price >= 1000000) {
            return `Rs. ${(price / 1000000).toFixed(0)}M`;
        }
        return `Rs. ${price.toLocaleString()}`;
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Map View</Text>
                <Text style={styles.headerSubtitle}>{properties.length} properties on map</Text>
            </View>

            {/* Map Placeholder */}
            <View style={styles.mapContainer}>
                <View style={styles.mapPlaceholder}>
                    <Text style={styles.mapIcon}>🗺️</Text>
                    <Text style={styles.mapTitle}>Interactive Map</Text>
                    <Text style={styles.mapText}>
                        Property locations across Sri Lanka
                    </Text>
                </View>
            </View>

            {/* Property List */}
            <View style={styles.listContainer}>
                <Text style={styles.listTitle}>Properties</Text>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.propertyList}
                >
                    {properties.slice(0, 10).map((property) => (
                        <TouchableOpacity
                            key={property.id}
                            style={[
                                styles.propertyCard,
                                selectedProperty?.id === property.id && styles.propertyCardActive
                            ]}
                            onPress={() => {
                                setSelectedProperty(property);
                                navigation.navigate('PropertiesTab', {
                                    screen: 'PropertyDetail',
                                    params: { propertyId: property.id }
                                });
                            }}
                        >
                            <View style={styles.propertyMarker}>
                                <Text style={styles.markerIcon}>📍</Text>
                            </View>
                            <View style={styles.propertyInfo}>
                                <Text style={styles.propertyTitle} numberOfLines={1}>
                                    {property.title}
                                </Text>
                                <Text style={styles.propertyLocation} numberOfLines={1}>
                                    {property.district}
                                </Text>
                                <Text style={styles.propertyPrice}>
                                    {formatPrice(property.price)}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* District Legend */}
            <View style={styles.legend}>
                <Text style={styles.legendTitle}>Districts</Text>
                <View style={styles.legendItems}>
                    {['Colombo', 'Gampaha', 'Kandy', 'Galle'].map((district) => (
                        <View key={district} style={styles.legendItem}>
                            <View style={styles.legendDot} />
                            <Text style={styles.legendText}>{district}</Text>
                        </View>
                    ))}
                </View>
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
    header: {
        paddingTop: 60,
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.md,
    },
    headerTitle: {
        fontSize: fontSize['2xl'],
        fontWeight: '700',
        color: colors.textPrimary,
    },
    headerSubtitle: {
        fontSize: fontSize.sm,
        color: colors.textSecondary,
        marginTop: 2,
    },
    mapContainer: {
        flex: 1,
        marginHorizontal: spacing.lg,
        marginBottom: spacing.md,
        borderRadius: borderRadius.xl,
        overflow: 'hidden',
    },
    mapPlaceholder: {
        flex: 1,
        backgroundColor: colors.glassBg,
        borderWidth: 1,
        borderColor: colors.glassBorder,
        alignItems: 'center',
        justifyContent: 'center',
    },
    mapIcon: {
        fontSize: 64,
        marginBottom: spacing.md,
    },
    mapTitle: {
        fontSize: fontSize.xl,
        fontWeight: '600',
        color: colors.textPrimary,
        marginBottom: spacing.xs,
    },
    mapText: {
        fontSize: fontSize.sm,
        color: colors.textSecondary,
    },
    listContainer: {
        paddingLeft: spacing.lg,
        marginBottom: spacing.md,
    },
    listTitle: {
        fontSize: fontSize.lg,
        fontWeight: '600',
        color: colors.textPrimary,
        marginBottom: spacing.md,
    },
    propertyList: {
        paddingRight: spacing.lg,
    },
    propertyCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.glassBg,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.glassBorder,
        padding: spacing.md,
        marginRight: spacing.md,
        width: 200,
    },
    propertyCardActive: {
        borderColor: colors.primary,
    },
    propertyMarker: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: spacing.sm,
    },
    markerIcon: {
        fontSize: 18,
    },
    propertyInfo: {
        flex: 1,
    },
    propertyTitle: {
        fontSize: fontSize.sm,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    propertyLocation: {
        fontSize: fontSize.xs,
        color: colors.textMuted,
        marginVertical: 2,
    },
    propertyPrice: {
        fontSize: fontSize.sm,
        fontWeight: '700',
        color: colors.primary,
    },
    legend: {
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.lg,
    },
    legendTitle: {
        fontSize: fontSize.sm,
        fontWeight: '600',
        color: colors.textSecondary,
        marginBottom: spacing.sm,
    },
    legendItems: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.md,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
    },
    legendDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.primary,
    },
    legendText: {
        fontSize: fontSize.xs,
        color: colors.textMuted,
    },
});
