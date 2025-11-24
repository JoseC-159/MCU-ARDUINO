import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    container: {
        position: 'absolute',
        top: 0,
        right: 16,
        backgroundColor: 'white',
        borderRadius: 12,
        width: 280,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
        borderWidth: 2,
        borderColor: '#000',
    },
    userSection: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#2c3e50',
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    userAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#3498db',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    avatarText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 16,
        fontWeight: '600',
        color: 'white',
    },
    userEmail: {
        fontSize: 14,
        color: '#7f8c8d',
        marginTop: 2,
    },
    menuContent: {
        paddingVertical: 8,
    },
    section: {
        marginBottom: 8,
        borderBottomWidth: 1,
        borderColor: '#e8e8e8',
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#95a5a6',
        paddingHorizontal: 16,
        paddingVertical: 8,
        textTransform: 'uppercase',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    lastMenuItem: {
        marginBottom: 0,
    },
    menuItemIcon: {
        fontSize: 18,
        marginRight: 12,
        width: 24,
    },
    menuItemText: {
        fontSize: 16,
        color: '#2c3e50',
        flex: 1,
    },
    destructiveText: {
        color: '#e74c3c',
    },
    footer: {
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        alignItems: 'center',
        backgroundColor: '#dfe0e1',
        borderBottomLeftRadius: 8,
        borderBottomRightRadius: 8,
    },
    versionText: {
        fontSize: 12,
        color: '#bdc3c7',
    },
});