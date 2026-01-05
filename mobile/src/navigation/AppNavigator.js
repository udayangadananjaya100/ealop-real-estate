import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StyleSheet } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import PropertiesScreen from '../screens/PropertiesScreen';
import PropertyDetailScreen from '../screens/PropertyDetailScreen';
import MapScreen from '../screens/MapScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Custom Tab Bar Icon
const TabIcon = ({ name, focused }) => (
    <View style={[styles.tabIcon, focused && styles.tabIconActive]}>
        <Text style={[styles.tabIconText, focused && styles.tabIconTextActive]}>
            {name === 'HomeTab' && '🏠'}
            {name === 'PropertiesTab' && '🏢'}
            {name === 'MapTab' && '📍'}
            {name === 'ProfileTab' && '👤'}
        </Text>
    </View>
);

// Properties Stack Navigator
const PropertiesStack = () => (
    <Stack.Navigator
        screenOptions={{
            headerShown: false,
        }}
    >
        <Stack.Screen name="PropertiesList" component={PropertiesScreen} />
        <Stack.Screen name="PropertyDetail" component={PropertyDetailScreen} />
    </Stack.Navigator>
);

// Main Tab Navigator
const TabNavigator = () => (
    <Tab.Navigator
        screenOptions={({ route }) => ({
            headerShown: false,
            tabBarStyle: styles.tabBar,
            tabBarShowLabel: true,
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.textMuted,
            tabBarLabelStyle: styles.tabLabel,
            tabBarIcon: ({ focused }) => <TabIcon name={route.name} focused={focused} />,
        })}
    >
        <Tab.Screen
            name="HomeTab"
            component={HomeScreen}
            options={{ tabBarLabel: 'Home' }}
        />
        <Tab.Screen
            name="PropertiesTab"
            component={PropertiesStack}
            options={{ tabBarLabel: 'Properties' }}
        />
        <Tab.Screen
            name="MapTab"
            component={MapScreen}
            options={{ tabBarLabel: 'Map' }}
        />
        <Tab.Screen
            name="ProfileTab"
            component={ProfileScreen}
            options={{ tabBarLabel: 'Profile' }}
        />
    </Tab.Navigator>
);

// Main App Navigator
export default function AppNavigator() {
    return (
        <NavigationContainer>
            <TabNavigator />
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: colors.bgSecondary,
        borderTopColor: colors.glassBorder,
        borderTopWidth: 1,
        height: 70,
        paddingBottom: 8,
        paddingTop: 8,
    },
    tabLabel: {
        fontSize: 11,
        fontWeight: '500',
    },
    tabIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabIconActive: {
        backgroundColor: 'rgba(99, 102, 241, 0.15)',
    },
    tabIconText: {
        fontSize: 18,
    },
    tabIconTextActive: {
        fontSize: 20,
    },
});
