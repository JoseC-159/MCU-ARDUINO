import React from 'react';
import {View, Text, TouchableOpacity, ScrollView, Modal, Platform} from 'react-native';
import { Notification } from '@/hooks/useNotification';
import {modalStyles, notificationTypeStyles, styles} from './styles';

interface NotificationCenterProps {
    visible: boolean;
    notifications: Notification[];
    onClose: () => void;
    onMarkAsRead: (id: string) => void;
    onMarkAllAsRead: () => void;
    onClearAll: () => void;
}

const NotificationCenter: React.FC<NotificationCenterProps> = ({
                                                                   visible,
                                                                   notifications,
                                                                   onClose,
                                                                   onMarkAsRead,
                                                                   onMarkAllAsRead,
                                                                   onClearAll,
                                                               }) => {
    const unreadNotifications = notifications.filter(n => !n.read);
    const readNotifications = notifications.filter(n => n.read);

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={[
                    styles.container,
                    Platform.OS === 'ios' ? modalStyles.ios : modalStyles.android
                ]}>
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={styles.title}>Notificaciones</Text>
                        <View style={styles.headerActions}>
                            {unreadNotifications.length > 0 && (
                                <TouchableOpacity onPress={onMarkAllAsRead}>
                                    <Text style={styles.actionText}>Marcar todas como leídas</Text>
                                </TouchableOpacity>
                            )}
                            <TouchableOpacity onPress={onClose}>
                                <Text style={styles.closeText}>Cerrar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <ScrollView style={styles.content}>

                        {/* Notificaciones no leídas */}
                        {unreadNotifications.length > 0 && (
                            <View>
                                <Text style={styles.sectionTitle}>No leídas</Text>
                                {unreadNotifications.map(notification => (
                                    <NotificationItem
                                        key={notification.id}
                                        notification={notification}
                                        onPress={() => onMarkAsRead(notification.id)}
                                    />
                                ))}
                            </View>
                        )}

                        {/* Notificaciones leídas */}
                        {readNotifications.length > 0 && (
                            <View>
                                <Text style={styles.sectionTitle}>Leídas</Text>
                                {readNotifications.map(notification => (
                                    <NotificationItem
                                        key={notification.id}
                                        notification={notification}
                                        onPress={() => onMarkAsRead(notification.id)}
                                    />
                                ))}
                            </View>
                        )}

                        {notifications.length === 0 && (
                            <View style={styles.emptyState}>
                                <Text style={styles.emptyText}>No hay notificaciones</Text>
                            </View>
                        )}
                    </ScrollView>

                    {/* Footer */}
                    {notifications.length > 0 && (
                        <View style={styles.footer}>
                            <TouchableOpacity onPress={onClearAll}>
                                <Text style={styles.clearText}>Limpiar todas</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </View>
        </Modal>
    );
};

// Componente individual de notificación
const NotificationItem: React.FC<{
    notification: Notification;
    onPress: () => void;
}> = ({ notification, onPress }) => {
    const typeStyle = notificationTypeStyles[notification.type];

    return (
        <TouchableOpacity
            style={[
                styles.notificationItem,
                !notification.read && styles.unreadNotification,
                typeStyle
            ]}
            onPress={onPress}
        >
            <View style={styles.notificationContent}>
                <Text style={styles.notificationTitle}>{notification.title}</Text>
                <Text style={styles.notificationMessage}>{notification.message}</Text>
                <Text style={styles.notificationTime}>
                    {notification.timestamp.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                    })}
                </Text>
            </View>
            {!notification.read && <View style={styles.unreadDot} />}
        </TouchableOpacity>
    );
};

export default NotificationCenter;