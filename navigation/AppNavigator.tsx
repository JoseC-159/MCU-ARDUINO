import React, { useState, useEffect } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/config/firebase';
import { ActivityIndicator, View } from 'react-native';

import MainMenuScreen from '../app/MainMenuScreen';
import StatusMenuScreen from '../app/StatusMenuScreen';
import AboutScreen from '../app/AboutScreen';
import HelpScreen from '../app/HelpScreen';
import ProfileScreen from "@/app/ProfileScreen";
import Login from '@/app/src/Login/index';
import Register from '@/app/src/Register/index';
import Terms from '@/app/src/Terms/index';
import Privacy from '@/app/src/Privacy/index';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const useAuth = () => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Simular verificación de autenticación
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setUser(user);
            setIsLoading(false);
        });

        return unsubscribe;
    }, []);

    return {user, isLoading};
};

// Gestionar pestañas de TabNavigator
const TabNavigator = () => {
    return (
            <Tab.Navigator
                screenOptions={{
                    headerShown: false,
                    tabBarStyle: { display: 'none' },
                }}
            >
                <Tab.Screen name="MainMenu" component={MainMenuScreen} />
                <Tab.Screen name="StatusMenu" component={StatusMenuScreen} />
                <Tab.Screen name="About" component={AboutScreen} />
                <Tab.Screen name="Profile" component={ProfileScreen} />
                <Tab.Screen name="Help" component={HelpScreen} />
            </Tab.Navigator>
    );
};

// Gestionar pestañas de AuthNavigator
const AuthNavigator = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
            initialRouteName='Login'
        >
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Register" component={Register}/>
            <Stack.Screen name="Terms" component={Terms}/>
            <Stack.Screen name="Privacy" component={Privacy}/>
        </Stack.Navigator>
    );
};

// Pestaña de carga
const LoadingScreen = () => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#3498db" />
    </View>
);

const AppNavigator: React.FC = () => {
    const { user, isLoading } = useAuth();

    // Mostrar loading mientras verifica autenticación
    if (isLoading) {
        return <LoadingScreen />;
    }

    return user ? <TabNavigator /> : <AuthNavigator />;
};

export default AppNavigator;