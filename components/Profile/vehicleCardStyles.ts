import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    vehicleCard: {
        backgroundColor: '#f8f9fa',
        borderRadius: 8,
        padding: 15,
        borderWidth: 1,
        borderColor: '#e9ecef',
    },
    vehicleHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    vehicleIcon: {
        width: 40,
        height: 40,
        marginRight: 12,
    },
    vehicleInfo: {
        flex: 1,
    },
    vehicleName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 2,
    },
    vehicleModel: {
        fontSize: 14,
        color: '#7f8c8d',
        marginBottom: 6,
    },
    moduleInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    moduleLabel: {
        fontSize: 12,
        color: '#7f8c8d',
        marginRight: 4,
    },
    moduleValue: {
        fontSize: 12,
        fontWeight: '600',
        color: '#27ae60',
    },
    moduleNotAssociated: {
        color: '#e74c3c',
        fontStyle: 'italic',
    },
    defaultBadge: {
        backgroundColor: '#3498db',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    defaultBadgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '600',
    },
    vehicleActions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    associateButton: {
        backgroundColor: '#27ae60',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    associateButtonText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
    setDefaultButton: {
        backgroundColor: '#f39c12',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    setDefaultButtonText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
    removeButton: {
        backgroundColor: '#e74c3c',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
    },
    removeButtonText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '600',
    },
});

export default styles;