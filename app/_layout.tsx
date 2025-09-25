import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { NotificationProvider } from '@/contexts/NotificationContext';
import AppNavigator from "@/navigation/AppNavigator";
import * as NavigationBar from 'expo-navigation-bar';
import { Platform } from 'react-native';
import { useEffect } from 'react';

export default function RootLayout() {
    useEffect(() => {
        if (Platform.OS === 'android') {
            NavigationBar.setBackgroundColorAsync('#2c3e50');
            NavigationBar.setButtonStyleAsync('light');
        }
    }, []);
    return (
        <SafeAreaProvider>
            <NotificationProvider>
            <StatusBar
                style="light" //
                backgroundColor="transparent"
                translucent={true}
            />
            <AppNavigator/>
            </NotificationProvider>
        </SafeAreaProvider>
    );
}