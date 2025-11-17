import { StyleSheet } from 'react-native';
import {profileStyles} from "@/components/Profile/modalStyles";

export const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#dfe0e1',
    },
    container: {
        flex: 1,
    },
    content: {
        flexGrow: 1,
        padding: 16,
    },
    notAuthenticated: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    notAuthenticatedText: {
        fontSize: 18,
        color: '#7f8c8d',
        textAlign: 'center',
    },
    userSection: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    userHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    userIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#2c3e50',
        marginRight: 15,
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 4,
    },
    userEmail: {
        fontSize: 16,
        color: '#7f8c8d',
    },
    infoSection: {
        borderTopWidth: 1,
        borderTopColor: '#ecf0f1',
        paddingTop: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 15,
    },
    infoItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#f8f9fa',
    },
    infoLabel: {
        fontSize: 14,
        color: '#7f8c8d',
        fontWeight: '500',
    },
    infoValue: {
        fontSize: 14,
        color: '#2c3e50',
        fontWeight: '400',
    },
    vehiclesSection: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    addButton: {
        backgroundColor: '#2c3e50',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 8,
        marginBottom: 14,
    },
    addButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    loadingContainer: {
        alignItems: 'center',
        padding: 20,
    },
    loadingText: {
        marginTop: 10,
        color: '#7f8c8d',
    },
    noVehicles: {
        alignItems: 'center',
        padding: 30,
    },
    noVehiclesText: {
        fontSize: 16,
        color: '#7f8c8d',
        marginBottom: 15,
        textAlign: 'center',
    },
    addFirstVehicleButton: {
        backgroundColor: '#2c3e50',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
    },
    addFirstVehicleText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
    vehiclesList: {
        gap: 12,
    },
    connectionSection: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    connectionInfo: {
        padding: 12,
        backgroundColor: '#f8f9fa',
        borderRadius: 8,
    },
    connectionText: {
        fontSize: 14,
        color: '#2c3e50',
        textAlign: 'center',
    },
    phoneContainer: profileStyles.phoneContainer,
    editPhoneButton: profileStyles.editPhoneButton,
    editPhoneText: profileStyles.editPhoneText,
});

export default styles;