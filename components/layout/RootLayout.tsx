import React, {useState} from 'react';
import {View, StyleSheet, Alert} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TopBar from './TopBar';
import BottomBar from './BottomBar';
import NotificationCenter from './notifications/NotificationCenter';
import { useNotificationContext } from '@/contexts/NotificationContext';
import { useNavigation } from 'expo-router';

interface RootLayoutProps {
    children: React.ReactNode;
    currentScreen: string;
    userName: string;
}

const RootLayout: React.FC<RootLayoutProps> = ({
    children,
    currentScreen,
    userName,
}) => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const [notificationCenterVisible, setNotificationCenterVisible] = useState(false);

    const {
        unreadCount,
        notifications,
        markAsRead,
        markAllAsRead,
        clearAll
    } = useNotificationContext();

    const handleNotificationsPress = () => {
        setNotificationCenterVisible(true);
    };

    const handleNotificationClose = () => {
        setNotificationCenterVisible(false);
    };

    const handleMenuPress = () => {
        console.log('Menú');
        Alert.alert('Menú', 'Funcionalidad en desarrollo.');
    }

    return (
        <View style={[
            styles.container,
            {
                paddingTop: insets.top,
                paddingBottom: insets.bottom,
                paddingLeft: insets.left,
                paddingRight: insets.right,
            }
        ]}>
            {/* TopBar Fija */}
            <TopBar
                userName={userName}
                unreadNotificationsCount={unreadCount}
                onNotificationsPress={handleNotificationsPress}
                onMenuPress={handleMenuPress}
            />

            {/* Contenido que cambia con transición */}
            <View style={styles.contentContainer}>
                {children}
            </View>

            {/* BottomBar Fija */}
            <BottomBar
                currentScreen={currentScreen}
                onHomePress={() => navigation.navigate('MainMenu' as never)}
                onStatusPress={() => navigation.navigate('StatusMenu' as never)}
            />

            {/* Notification Center Global */}
            <NotificationCenter
                visible={notificationCenterVisible}
                notifications={notifications}
                onClose={handleNotificationClose}
                onMarkAsRead={markAsRead}
                onMarkAllAsRead={markAllAsRead}
                onClearAll={clearAll}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#2c3e50', // Color de fondo que coincida con tus barras
    },
    contentContainer: {
        flex: 1,
        backgroundColor: 'yellow', // Color de fondo del contenido
    },
});

export default RootLayout;