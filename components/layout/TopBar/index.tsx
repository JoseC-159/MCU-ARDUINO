    import React from 'react';
    import { View, Text, TouchableOpacity, Image } from 'react-native';
    import { styles } from './styles';
    import NotificationBadge from '../notifications/NotificationBadge';

    interface TopBarProps {
        userName: string;
        unreadNotificationsCount: number;
        onNotificationsPress: () => void;
        onMenuPress: () => void;
    }

    const TopBar: React.FC<TopBarProps> = ({
                                               userName,
                                               unreadNotificationsCount,
                                               onNotificationsPress,
                                               onMenuPress
                                           }) => {

        return (
            <View style={styles.container}>
                <View style={styles.leftSection}>
                    <Image
                        source={require('@/assets/ExampleImages/mcu-icon.png')}
                        style={styles.iconLogo}
                    />
                </View>

                <View style={styles.rightSection}>
                    <Text style={styles.userName}>
                        {userName}
                    </Text>

                    <TouchableOpacity
                        onPress={onNotificationsPress}
                        style={styles.iconButton}
                    >
                        <Image
                            source={require('@/assets/icons/notifications.png')}
                            style={styles.icon}
                        />
                        <NotificationBadge
                            count={unreadNotificationsCount}
                            onPress={onNotificationsPress}
                        />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={onMenuPress}
                        style={styles.iconButton}
                    >
                        <Image
                            source={require('@/assets/icons/menu.png')}
                            style={styles.icon}
                        />
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    export default TopBar;