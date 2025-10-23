import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        height: 60,
        backgroundColor: '#2c3e50',
        borderTopWidth: 1,
        borderTopColor: '#34495e',
        marginBottom: "auto",
    },
    button: {
        padding: 10,
        borderRadius: 8,
    },
    activeButton: {
        backgroundColor: '#34495e',
    },
    icon: {
        width: 28,
        height: 28,
        tintColor: '#7f8c8d',
    },
    activeIcon: {
        tintColor: '#3498db',
    },
});