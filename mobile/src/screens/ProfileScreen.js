import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    TextInput,
    Alert,
    ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, fontSize, borderRadius } from '../theme/colors';
import { login } from '../services/api';

export default function ProfileScreen() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState(null);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please enter email and password');
            return;
        }

        setLoading(true);
        try {
            const data = await login(email, password);
            setUser(data.user);
            setIsLoggedIn(true);
            Alert.alert('Success', 'Logged in successfully!');
        } catch (error) {
            Alert.alert('Error', error.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setUser(null);
        setEmail('');
        setPassword('');
    };

    if (isLoggedIn && user) {
        return (
            <View style={styles.container}>
                <StatusBar barStyle="light-content" />

                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Profile</Text>
                </View>

                <ScrollView showsVerticalScrollIndicator={false}>
                    {/* User Card */}
                    <View style={styles.userCard}>
                        <LinearGradient
                            colors={colors.gradientPrimary}
                            style={styles.avatar}
                        >
                            <Text style={styles.avatarText}>
                                {user.name?.charAt(0).toUpperCase() || 'U'}
                            </Text>
                        </LinearGradient>
                        <Text style={styles.userName}>{user.name}</Text>
                        <Text style={styles.userEmail}>{user.email}</Text>
                        <View style={styles.roleBadge}>
                            <Text style={styles.roleText}>{user.role}</Text>
                        </View>
                    </View>

                    {/* Menu Items */}
                    <View style={styles.menuSection}>
                        <TouchableOpacity style={styles.menuItem}>
                            <Text style={styles.menuIcon}>❤️</Text>
                            <Text style={styles.menuText}>Saved Properties</Text>
                            <Text style={styles.menuArrow}>→</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.menuItem}>
                            <Text style={styles.menuIcon}>📧</Text>
                            <Text style={styles.menuText}>My Inquiries</Text>
                            <Text style={styles.menuArrow}>→</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.menuItem}>
                            <Text style={styles.menuIcon}>🔔</Text>
                            <Text style={styles.menuText}>Notifications</Text>
                            <Text style={styles.menuArrow}>→</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.menuItem}>
                            <Text style={styles.menuIcon}>⚙️</Text>
                            <Text style={styles.menuText}>Settings</Text>
                            <Text style={styles.menuArrow}>→</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.menuItem}>
                            <Text style={styles.menuIcon}>❓</Text>
                            <Text style={styles.menuText}>Help & Support</Text>
                            <Text style={styles.menuArrow}>→</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Logout Button */}
                    <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                        <Text style={styles.logoutText}>Log Out</Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <View style={styles.header}>
                <Text style={styles.headerTitle}>Profile</Text>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Login Card */}
                <View style={styles.loginCard}>
                    <Text style={styles.loginTitle}>Welcome Back</Text>
                    <Text style={styles.loginSubtitle}>
                        Sign in to save properties and track inquiries
                    </Text>

                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Email</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="your@email.com"
                            placeholderTextColor={colors.textMuted}
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Password</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="••••••••"
                            placeholderTextColor={colors.textMuted}
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />
                    </View>

                    <TouchableOpacity
                        style={styles.loginBtn}
                        onPress={handleLogin}
                        disabled={loading}
                    >
                        <LinearGradient
                            colors={colors.gradientPrimary}
                            style={styles.loginBtnGradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Text style={styles.loginBtnText}>
                                {loading ? 'Signing in...' : 'Sign In'}
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <View style={styles.demoCredentials}>
                        <Text style={styles.demoText}>Demo: test@ealop.lk / test123</Text>
                    </View>
                </View>

                {/* Features */}
                <View style={styles.features}>
                    <Text style={styles.featuresTitle}>Why Create an Account?</Text>
                    <View style={styles.featureItem}>
                        <Text style={styles.featureIcon}>❤️</Text>
                        <View>
                            <Text style={styles.featureTitle}>Save Properties</Text>
                            <Text style={styles.featureDescription}>
                                Bookmark your favorite listings
                            </Text>
                        </View>
                    </View>
                    <View style={styles.featureItem}>
                        <Text style={styles.featureIcon}>🔔</Text>
                        <View>
                            <Text style={styles.featureTitle}>Get Alerts</Text>
                            <Text style={styles.featureDescription}>
                                New listings matching your criteria
                            </Text>
                        </View>
                    </View>
                    <View style={styles.featureItem}>
                        <Text style={styles.featureIcon}>💬</Text>
                        <View>
                            <Text style={styles.featureTitle}>Track Inquiries</Text>
                            <Text style={styles.featureDescription}>
                                Monitor your property inquiries
                            </Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.bgPrimary,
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
    loginCard: {
        margin: spacing.lg,
        padding: spacing.lg,
        backgroundColor: colors.glassBg,
        borderRadius: borderRadius.xl,
        borderWidth: 1,
        borderColor: colors.glassBorder,
    },
    loginTitle: {
        fontSize: fontSize.xl,
        fontWeight: '700',
        color: colors.textPrimary,
        textAlign: 'center',
        marginBottom: spacing.xs,
    },
    loginSubtitle: {
        fontSize: fontSize.sm,
        color: colors.textSecondary,
        textAlign: 'center',
        marginBottom: spacing.lg,
    },
    inputGroup: {
        marginBottom: spacing.md,
    },
    inputLabel: {
        fontSize: fontSize.sm,
        fontWeight: '500',
        color: colors.textSecondary,
        marginBottom: spacing.xs,
    },
    input: {
        height: 48,
        backgroundColor: colors.bgTertiary,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.glassBorder,
        paddingHorizontal: spacing.md,
        color: colors.textPrimary,
        fontSize: fontSize.base,
    },
    loginBtn: {
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        marginTop: spacing.sm,
    },
    loginBtnGradient: {
        paddingVertical: spacing.md,
        alignItems: 'center',
    },
    loginBtnText: {
        color: colors.textPrimary,
        fontSize: fontSize.base,
        fontWeight: '600',
    },
    demoCredentials: {
        marginTop: spacing.md,
        alignItems: 'center',
    },
    demoText: {
        fontSize: fontSize.xs,
        color: colors.textMuted,
    },
    features: {
        margin: spacing.lg,
        marginTop: 0,
    },
    featuresTitle: {
        fontSize: fontSize.lg,
        fontWeight: '600',
        color: colors.textPrimary,
        marginBottom: spacing.md,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        marginBottom: spacing.md,
    },
    featureIcon: {
        fontSize: 28,
    },
    featureTitle: {
        fontSize: fontSize.base,
        fontWeight: '500',
        color: colors.textPrimary,
    },
    featureDescription: {
        fontSize: fontSize.sm,
        color: colors.textMuted,
    },
    userCard: {
        margin: spacing.lg,
        padding: spacing.xl,
        backgroundColor: colors.glassBg,
        borderRadius: borderRadius.xl,
        borderWidth: 1,
        borderColor: colors.glassBorder,
        alignItems: 'center',
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.md,
    },
    avatarText: {
        fontSize: 32,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    userName: {
        fontSize: fontSize.xl,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: 2,
    },
    userEmail: {
        fontSize: fontSize.sm,
        color: colors.textSecondary,
        marginBottom: spacing.sm,
    },
    roleBadge: {
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.md,
        paddingVertical: 4,
        borderRadius: borderRadius.full,
    },
    roleText: {
        color: colors.textPrimary,
        fontSize: fontSize.xs,
        fontWeight: '600',
        textTransform: 'capitalize',
    },
    menuSection: {
        margin: spacing.lg,
        marginTop: 0,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.md,
        backgroundColor: colors.glassBg,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.glassBorder,
        marginBottom: spacing.sm,
    },
    menuIcon: {
        fontSize: 20,
        marginRight: spacing.md,
    },
    menuText: {
        flex: 1,
        fontSize: fontSize.base,
        color: colors.textPrimary,
    },
    menuArrow: {
        fontSize: fontSize.base,
        color: colors.textMuted,
    },
    logoutBtn: {
        margin: spacing.lg,
        marginTop: 0,
        padding: spacing.md,
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: 'rgba(239, 68, 68, 0.3)',
        alignItems: 'center',
    },
    logoutText: {
        color: colors.error,
        fontSize: fontSize.base,
        fontWeight: '600',
    },
});
