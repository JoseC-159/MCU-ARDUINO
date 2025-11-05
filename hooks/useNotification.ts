import { useState, useEffect, useCallback } from 'react';

export interface Notification {
    id: string;
    title: string;
    message: string;
    type: 'maintenance' | 'system' | 'warning' | 'critical';
    timestamp: Date;
    read: boolean;
    maintenanceItemId?: string;
}

interface UseNotificationsReturn {
    notifications: Notification[];
    unreadCount: number;
    addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    removeNotification: (id: string) => void;
    clearAll: () => void;
}

export const useNotifications = (): UseNotificationsReturn => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    // Contador de notificaciones no leídas
    const unreadCount = notifications.filter(n => !n.read).length;

    // Agregar notificación
    const addNotification = useCallback((notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
        const newNotification: Notification = {
            ...notification,
            id: Math.random().toString(36).substr(2, 9),
            timestamp: new Date(),
            read: false,
        };

        setNotifications(prev => [newNotification, ...prev]);
    }, []);

    // Marcar como leída
    const markAsRead = useCallback((id: string) => {
        setNotifications(prev =>
            prev.map(notification =>
                notification.id === id ? { ...notification, read: true } : notification
            )
        );
    }, []);

    // Marcar todas como leídas
    const markAllAsRead = useCallback(() => {
        setNotifications(prev => prev.map(notification => ({ ...notification, read: true })));
    }, []);

    // Eliminar notificación
    const removeNotification = useCallback((id: string) => {
        setNotifications(prev => prev.filter(notification => notification.id !== id));
    }, []);

    // Limpiar todas
    const clearAll = useCallback(() => {
        setNotifications([]);
    }, []);

    return {
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        removeNotification,
        clearAll,
    };
};