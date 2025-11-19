import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NotificationProvider } from '@/contexts/NotificationContext';
import AppNavigator from "@/navigation/AppNavigator";
import * as NavigationBar from 'expo-navigation-bar';
import { Platform } from 'react-native';
import { useEffect } from 'react';
import {BluetoothProvider} from "@/contexts/BluetoothContext";
import {AuthProvider} from "@/contexts/AuthContext";
import { Stack } from 'expo-router';
import {AlertProvider} from "@/contexts/AlertContext";

export default function RootLayout() {
    useEffect(() => {
        if (Platform.OS === 'android') {
            NavigationBar.setBackgroundColorAsync('#2c3e50');
            NavigationBar.setButtonStyleAsync('light');
        }
    }, []);
    return (
        <SafeAreaProvider>
            <AuthProvider>
                <BluetoothProvider>
                    <NotificationProvider>
                        <AlertProvider>
                            <AppNavigator/>
                        </AlertProvider>
                    </NotificationProvider>
                </BluetoothProvider>
            </AuthProvider>
        </SafeAreaProvider>
    );
}