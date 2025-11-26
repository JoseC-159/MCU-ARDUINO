import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    button: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#ecf0f1',
        borderRadius: 12,
        padding: 20,
        margin: 10,
        width: 120,
        height: 120,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    activeButton: {
        backgroundColor: '#2c3e50',
    },
    icon: {
        width: 40,
        height: 40,
        marginBottom: 8,
        tintColor: '#2c3e50',
    },
    activeIcon: {
        tintColor: '#ffffff',
    },
    text: {
        textAlign: 'center',
        color: '#2c3e50',
        fontWeight: '600',
    },
    activeText: {
        color: '#ffffff',
    },
    disabledTitle: {
        color: '#6c757d',
    },
    disabledIcon: {
        opacity: 0.4,
    },
    disabledButton: {
        backgroundColor: '#f8f9fa',
        borderColor: '#dee2e6',
        opacity: 0.6,
    },
});