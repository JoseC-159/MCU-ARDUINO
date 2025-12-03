    import React, { useState } from 'react';
    import { View, Text, TouchableOpacity, Image } from 'react-native';
    import { styles } from './styles';
    import NotificationBadge from '../notifications/NotificationBadge';
    import MenuBar from '../MenuBar';

    interface TopBarProps {
        userName: string;
        userEmail?: string;
        unreadNotificationsCount: number;
        onNotificationsPress: () => void;
        onProfilePress: () => void;
        onAboutPress: () => void;
        onHelpPress: () => void;
        onLogoutPress: () => void;
    }

    const TopBar: React.FC<TopBarProps> = ({
                                               userName,
                                               userEmail,
                                               unreadNotificationsCount,
                                               onNotificationsPress,
                                               onProfilePress,
                                               onAboutPress,
                                               onHelpPress,
                                               onLogoutPress,
                                           }) => {
        const [menuVisible, setMenuVisible] = useState(false);

        // Abrir modal de menu
        const handleMenuPress = () => {
            setMenuVisible(true);
        };

        // Cerrar modal de menu
        const handleMenuClose = () => {
            setMenuVisible(false);
        };

        return (
            <>
                <View style={styles.container}>
                    <View style={styles.leftSection}>
                        <Image
                            source={require('@/assets/icons/mcu-icon-text.png')}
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
                            onPress={handleMenuPress}
                            style={styles.iconButton}
                        >
                            <Image
                                source={require('@/assets/icons/menu.png')}
                                style={styles.icon}
                            />
                        </TouchableOpacity>
                    </View>

                    {/* MenuBar Component */}
                    <MenuBar
                        visible={menuVisible}
                        onClose={handleMenuClose}
                        userName={userName}
                        userEmail={userEmail}
                        onProfilePress={onProfilePress}
                        onAboutPress={onAboutPress}
                        onHelpPress={onHelpPress}
                        onLogoutPress={onLogoutPress}
                    />

                </View>
            </>
        );
    };

    export default TopBar;