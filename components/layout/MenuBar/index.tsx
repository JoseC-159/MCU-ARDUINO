// components/layout/MenuBar/index.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Modal} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './styles'

interface MenuItem {
    id: string;
    title: string;
    icon?: string;
    section?: string;
    onPress: () => void;
    destructive?: boolean;
}

interface MenuBarProps {
    visible: boolean;
    onClose: () => void;
    userName: string;
    userEmail?: string;
    onProfilePress: () => void;
    onAboutPress: () => void;
    onHelpPress: () => void;
    onLogoutPress: () => void;
}

const MenuBar: React.FC<MenuBarProps> = ({
                                             visible,
                                             onClose,
                                             userName,
                                             userEmail,
                                             onProfilePress,
                                             onAboutPress,
                                             onHelpPress,
                                             onLogoutPress,
                                         }) => {
    const insets = useSafeAreaInsets();

    const menuSections: { title: string; items: MenuItem[] }[] = [
        {
            title: 'Gestionar Usuario',
            items: [
                {
                    id: 'profile',
                    title: 'Mi Perfil',
                    icon: '👤',
                    onPress: onProfilePress,
                },
            ],
        },
        {
            title: 'Información',
            items: [
                {
                    id: 'about',
                    title: 'Acerca de MCU',
                    icon: 'ℹ️',
                    onPress: onAboutPress,
                },
                {
                    id: 'help',
                    title: 'Ayuda y Soporte',
                    icon: '❓',
                    onPress: onHelpPress,
                },
            ],
        },
        {
            title: 'Sesión',
            items: [
                {
                    id: 'logout',
                    title: 'Cerrar Sesión',
                    icon: '🚪',
                    onPress: onLogoutPress,
                    destructive: true,
                },
            ],
        },
    ];

    if (!visible) return null;

    return (
        <Modal
            visible={visible}
            animationType="fade"
            transparent={true}
            onRequestClose={onClose}
        >
            <TouchableOpacity
                style={styles.overlay}
                activeOpacity={1}
                onPress={onClose}
            >
                <View style={[styles.container, { marginTop: insets.top + 60 }]}>
                    {/* Header del menú */}
                    <View style={styles.userSection}>
                        <View style={styles.userAvatar}>
                            <Text style={styles.avatarText}>
                                {userName?.charAt(0).toUpperCase() || 'U'}
                            </Text>
                        </View>
                        <View style={styles.userInfo}>
                            <Text style={styles.userName} numberOfLines={1}>
                                {userName || 'Usuario'}
                            </Text>
                            {userEmail && (
                                <Text style={styles.userEmail} numberOfLines={1}>
                                    {userEmail}
                                </Text>
                            )}
                        </View>
                    </View>

                    {/* Contenido del menú */}
                    <View style={styles.menuContent}>
                        {menuSections.map((section, sectionIndex) => (
                            <View key={section.title} style={styles.section}>
                                <Text style={styles.sectionTitle}>{section.title}</Text>
                                {section.items.map((item, itemIndex) => (
                                    <TouchableOpacity
                                        key={item.id}
                                        style={[
                                            styles.menuItem,
                                            itemIndex === section.items.length - 1 && styles.lastMenuItem,
                                        ]}
                                        onPress={() => {
                                            item.onPress();
                                            onClose();
                                        }}
                                    >
                                        <Text style={styles.menuItemIcon}>{item.icon}</Text>
                                        <Text style={[
                                            styles.menuItemText,
                                            item.destructive && styles.destructiveText
                                        ]}>
                                            {item.title}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        ))}
                    </View>

                    {/* Footer */}
                    <View style={styles.footer}>
                        <Text style={styles.versionText}>MCU v1.4.0</Text>
                    </View>
                </View>
            </TouchableOpacity>
        </Modal>
    );
};

export default MenuBar;