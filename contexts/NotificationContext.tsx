import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Notification {
    id: string;
    title: string;
    message: string;
    type: 'maintenance' | 'system' | 'warning' | 'critical';
    timestamp: Date;
    read: boolean;
    maintenanceItemId?: string;
}

interface NotificationContextType {
    notifications: Notification[];
    unreadCount: number;
    addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    clearAll: () => void;
    openNotificationCenter: () => void;
    closeNotificationCenter: () => void;
    notificationCenterVisible: boolean;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [notificationCenterVisible, setNotificationCenterVisible] = useState(false);

    const unreadCount = notifications.filter(n => !n.read).length;

    // Añadir notificación de estado
    const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
        const newNotification: Notification = {
            ...notification,
            id: Math.random().toString(36).substr(2, 9),
            timestamp: new Date(),
            read: false,
        };
        setNotifications(prev => [newNotification, ...prev]);
    };

    // Marcar notificación como leída
    const markAsRead = (id: string) => {
        setNotifications(prev =>
            prev.map(notification =>
                notification.id === id ? { ...notification, read: true } : notification
            )
        );
    };

    // Marcar todas las notificaciones como leídas
    const markAllAsRead = () => {
        setNotifications(prev => prev.map(notification => ({ ...notification, read: true })));
    };

    // Limpiar todaslas notificaciones
    const clearAll = () => {
        setNotifications([]);
    };

    // Abrir notificacion
    const openNotificationCenter = () => {
        setNotificationCenterVisible(true);
    };

    // Cerrar notificación abierta
    const closeNotificationCenter = () => {
        setNotificationCenterVisible(false);
    };

    return (
        <NotificationContext.Provider value={{
            notifications,
            unreadCount,
            addNotification,
            markAsRead,
            markAllAsRead,
            clearAll,
            openNotificationCenter,
            closeNotificationCenter,
            notificationCenterVisible,
        }}>
            {children}
        </NotificationContext.Provider>
    );
};

// Provider de notificaciones para wrappear
export const useNotificationContext = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotificationContext must be used within a NotificationProvider');
    }
    return context;
};