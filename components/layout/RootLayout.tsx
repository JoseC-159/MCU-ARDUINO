import React, {useState} from 'react';
import {View, StyleSheet, Alert} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TopBar from './TopBar';
import BottomBar from './BottomBar';
import NotificationCenter from './notifications/NotificationCenter';
import { useNotificationContext } from '@/contexts/NotificationContext';
import { useNavigation } from 'expo-router';
import { useAuthContext } from '@/contexts/AuthContext';

interface RootLayoutProps {
    children: React.ReactNode;
    currentScreen: string;
}

const RootLayout: React.FC<RootLayoutProps> = ({
                                                    children,
                                                    currentScreen,
                                                }) => {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const [notificationCenterVisible, setNotificationCenterVisible] = useState(false);
    const { userData, logout }  = useAuthContext();

    const {
        unreadCount,
        notifications,
        markAsRead,
        markAllAsRead,
        clearAll
    } = useNotificationContext();

    // Abrir modal de notificaciones
    const handleNotificationsPress = () => {
        setNotificationCenterVisible(true);
    };

    // cerrar modal de notificaciones
    const handleNotificationClose = () => {
        setNotificationCenterVisible(false);
    };

    // Ingresar a perfil
    const handleProfilePress = () => {
        navigation.navigate('Profile' as never);
    };

    // Ingresar a acerca de
    const handleAboutPress = () => {
        navigation.navigate('About' as never);
    };

    // Ingresar a Ayuda
    const handleHelpPress = () => {
        navigation.navigate('Help' as never);
    };

    // Cerrar sesión
    const handleLogoutPress = async () => {
        try {
            await logout();
            navigation.navigate('Login' as never);
            Alert.alert('Sesión cerrada', 'Has cerrado sesión exitosamente');
        } catch (error) {
            Alert.alert('Error', 'No se pudo cerrar la sesión');
        }
    };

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
            {/* TopBar */}
            <TopBar
                userName={userData?.name || 'Invitado'}
                unreadNotificationsCount={unreadCount}
                onNotificationsPress={handleNotificationsPress}
                onProfilePress={handleProfilePress}
                onAboutPress={handleAboutPress}
                onHelpPress={handleHelpPress}
                onLogoutPress={handleLogoutPress}
            />

            {/* Contenido */}
            <View style={styles.contentContainer}>
                {children}
            </View>

            {/* BottomBar */}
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
        backgroundColor: '#2c3e50',
    },
    contentContainer: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
});

export default RootLayout;