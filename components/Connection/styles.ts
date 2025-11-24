import {StyleSheet} from "react-native";

export const styles = StyleSheet.create({
    // Estilos para connectionStatus:Conectado
    connectedContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#f8f9fa',
        borderWidth: 1,
        borderColor: '#e9ecef',
        borderRadius: 12,
        paddingHorizontal: 36,
        paddingVertical: 12,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    connectionInfo: {
        flex: 1,
        marginRight: 12,
    },
    connectedDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#28a745',
        marginRight: 8,
    },
    connectionText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#27ae60',
        flexShrink: 1,
    },
    deviceName: {
        fontSize: 16,
        fontWeight: '500',
        color: '#2c3e50',
        marginLeft: 16,
    },
    manageButton: {
        padding: 8,
        marginLeft: 12,
    },
    manageButtonText: {
        fontSize: 18,
        color: '#6c757d',
        fontWeight: 'bold',
    },

    // Estilos para connectionStatus: Desconectado
    connectButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#ffffff',
        borderWidth: 2,
        borderColor: '#2c3e50',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    connectButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginRight: 16,
        marginTop: -5,
    },
    arrowContainer: {
        backgroundColor: '#2c3e50',
        borderRadius: 12,
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    arrowText: {
        fontSize: 16,
        color: '#ffffff',
        fontWeight: 'bold',
        marginTop: -5,
        marginLeft: 1,
    },

    // Estilos para ConnectionMethodModal
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContainer: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        width: '100%',
        maxWidth: 400,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        backgroundColor: '#2c3e50',
    },
    configModalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        backgroundColor: '#f8f9fa',
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2c3e50',
        flex: 1,
    },
    closeButton: {
        padding: 4,
    },
    closeButtonText: {
        fontSize: 18,
        color: '#7f8c8d',
        fontWeight: 'bold',
    },
    methodsContainer: {
        marginBottom: 20,
    },
    methodButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#e9ecef',
    },
    methodIconContainer: {
        marginRight: 12,
    },
    methodIcon: {
        fontSize: 24,
    },
    methodTextContainer: {
        flex: 1,
    },
    methodTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 4,
    },
    methodDescription: {
        fontSize: 12,
        color: '#7f8c8d',
        lineHeight: 16,
    },
    cancelButton: {
        backgroundColor: '#e9ecef',
        borderRadius: 8,
        padding: 12,
        alignItems: 'center',
    },
    cancelButtonText: {
        color: '#6c757d',
        fontWeight: '600',
        fontSize: 16,
    },

    // Estilos para WiFiConnection
    wifiForm: {
        paddingVertical: 10,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 8,
        marginTop: 16,
    },
    textInput: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        backgroundColor: '#f8f9fa',
    },
    helpText: {
        fontSize: 12,
        color: '#6c757d',
        lineHeight: 16,
        marginTop: 16,
        marginBottom: 20,
    },
    connectButtonWifi: {
        backgroundColor: '#007AFF',
        borderRadius: 8,
        padding: 16,
        alignItems: 'center',
        marginTop: 10,
    },
    connectingButton: {
        backgroundColor: '#6c757d',
    },
    connectButtonTextWifi: {
        color: '#ffffff',
        fontWeight: '600',
        fontSize: 16,
    },

    // Estilos para BluetoothConnection
    scanningContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        backgroundColor: '#f8f9fa',
    },
    scanningText: {
        marginLeft: 8,
        color: '#6c757d',
        fontSize: 14,
    },
    deviceItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f1f3f4',
    },
    deviceIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#e3f2fd',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    deviceIconText: {
        fontSize: 18,
        color: '#1976d2',
    },
    deviceInfo: {
        flex: 1,
    },
    deviceNameList: {
        fontSize: 16,
        fontWeight: '500',
        color: '#2c3e50',
        marginBottom: 2,
    },
    deviceId: {
        fontSize: 12,
        color: '#6c757d',
    },
    connectText: {
        color: '#007AFF',
        fontWeight: '600',
        fontSize: 14,
    },
    emptyContainer: {
        alignItems: 'center',
        padding: 40,
    },
    emptyIcon: {
        fontSize: 48,
        color: '#6c757d',
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 14,
        color: '#6c757d',
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 20,
    },
    retryButton: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 8,
    },
    retryButtonText: {
        color: '#ffffff',
        fontWeight: '600',
        fontSize: 14,
    },

    deviceInfoSection: {
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        backgroundColor: '#f8f9fa'
    },
    statusIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
        flexWrap: 'wrap',
    },
    deviceNameLarge: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 6,
        textAlign: 'center',
        paddingHorizontal: 10,
    },
    connectionType: {
        fontSize: 14,
        color: '#6c757d',
        fontWeight: '500',
        textAlign: 'center',
    },
    disconnectButton: {
        backgroundColor: '#dc3545',
        borderRadius: 8,
        padding: 16,
        alignItems: 'center',
        marginTop: 20,
    },
    disconnectButtonText: {
        color: '#ffffff',
        fontWeight: '600',
        fontSize: 16,
    },
    disconnectSubtitle: {
        color: '#ff3b30',
        opacity: 0.8,
    },
    managementOptions: {
        maxHeight: 300,
    },
    managementOption: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderBottomColor: '#f8f9fa',
    },
    managementOptionIcon: {
        fontSize: 20,
        marginRight: 12,
        width: 24,
    },
    managementOptionText: {
        flex: 1,
    },
    managementOptionTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#000',
        marginBottom: 2,
    },
    managementOptionSubtitle: {
        fontSize: 14,
        color: '#666',
    },
    separator: {
        height: 1,
        backgroundColor: '#f0f0f0',
        marginVertical: 8,
    },
});

export default styles;