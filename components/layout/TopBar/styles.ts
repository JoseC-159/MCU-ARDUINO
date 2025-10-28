import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: 60,
        backgroundColor: '#2c3e50',
        paddingHorizontal: 15,
    },
    leftSection: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: -5,
    },
    rightSection: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon: {
        width: 24,
        height: 24,
        tintColor: '#ecf0f1',
    },
    iconLogo: {
        width: 154,
        height: 24,
        tintColor: '#ecf0f1',
    },
    iconButton: {
        padding: 8,
        marginLeft: 10,
    },
    userName: {
        color: '#ecf0f1',
        fontSize: 16,
        fontWeight: '500',
    },
});