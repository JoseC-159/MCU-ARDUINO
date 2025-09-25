// components/layout/notifications/NotificationBadge/index.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';

interface NotificationBadgeProps {
    count: number;
    onPress: () => void;
}

const NotificationBadge: React.FC<NotificationBadgeProps> = ({ count, onPress }) => {
    if (count === 0) return null;

    return (
        <TouchableOpacity onPress={onPress} style={styles.container}>
            <View style={styles.badge}>
                <Text style={styles.badgeText}>
                    {count > 99 ? '99+' : count}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

export default NotificationBadge;
