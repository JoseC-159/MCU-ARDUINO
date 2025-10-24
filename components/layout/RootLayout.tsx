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
    const { userData, isAuthenticated, logout }  = useAuthContext();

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
        Alert.alert(
            'Menú de Usuario',
            `Bienvenido, ${userData?.name || 'Usuario'}`,
            [
                {
                    text: 'Cerrar Sesión',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await logout();
                            // Navegar al login después de cerrar sesión
                            navigation.navigate('Login' as never);
                            Alert.alert('Sesión cerrada', 'Has cerrado sesión exitosamente');
                        } catch (error) {
                            Alert.alert('Error', 'No se pudo cerrar la sesión');
                        }
                    }
                },
                {
                    text: 'Mi Perfil',
                    onPress: () => Alert.alert('Perfil', 'Funcionalidad en desarrollo')
                },
                {
                    text: 'Cancelar',
                    style: 'cancel'
                }
            ]
        );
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
            {/* TopBar Fija */}
            <TopBar
                userName={userData?.name || 'Invitado'}
                unreadNotificationsCount={unreadCount}
                onNotificationsPress={handleNotificationsPress}
                onMenuPress={handleMenuPress}
            />

            {/* Contenido */}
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
        backgroundColor: '#2c3e50',
    },
    contentContainer: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
});

export default RootLayout;