import { StyleSheet, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    container: {
        backgroundColor: '#ffffff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: SCREEN_HEIGHT * 0.8,
        minHeight: SCREEN_HEIGHT * 0.4,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ecf0f1',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2c3e50',
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    actionText: {
        color: '#3498db',
        fontSize: 14,
        fontWeight: '500',
    },
    closeText: {
        color: '#e74c3c',
        fontSize: 14,
        fontWeight: '500',
    },
    content: {
        flex: 1,
        paddingHorizontal: 10,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#7f8c8d',
        marginTop: 15,
        marginBottom: 10,
        marginLeft: 10,
        paddingBottom: 5,
        borderBottomWidth: 1,
        borderBottomColor: '#ecf0f1',
    },
    notificationItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        padding: 15,
        marginVertical: 5,
        marginHorizontal: 10,
        backgroundColor: '#f8f9fa',
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#bdc3c7',
    },
    unreadNotification: {
        backgroundColor: '#edf2f7',
        borderLeftColor: '#3498db',
    },
    notificationContent: {
        flex: 1,
        marginRight: 10,
    },
    notificationTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 5,
    },
    notificationMessage: {
        fontSize: 14,
        color: '#5a6c7d',
        lineHeight: 18,
        marginBottom: 8,
    },
    notificationTime: {
        fontSize: 12,
        color: '#95a5a6',
        fontStyle: 'italic',
    },
    unreadDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#3498db',
        marginTop: 5,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
    },
    emptyText: {
        fontSize: 16,
        color: '#bdc3c7',
        textAlign: 'center',
        fontStyle: 'italic',
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: '#ecf0f1',
        padding: 15,
        alignItems: 'center',
    },
    clearText: {
        color: '#e74c3c',
        fontSize: 14,
        fontWeight: '500',
    },
});

// Estilos específicos para diferentes tipos de notificaciones
export const notificationTypeStyles = {
    maintenance: {
        borderLeftColor: '#e74c3c',
        backgroundColor: '#fdedec',
    },
    warning: {
        borderLeftColor: '#f39c12',
        backgroundColor: '#fef5e7',
    },
    system: {
        borderLeftColor: '#3498db',
        backgroundColor: '#ebf5fb',
    },
    critical: {
        borderLeftColor: '#e74c3c',
        backgroundColor: '#f39c12',
    }
};

// Variantes para el modal según el tipo de dispositivo
export const modalStyles = {
    ios: {
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: -2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    android: {
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
};