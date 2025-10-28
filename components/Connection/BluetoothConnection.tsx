import React, {useEffect, useState} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    FlatList,
    Alert,
    ActivityIndicator,
    ScrollView,
    StyleSheet
} from 'react-native';
import { useBluetoothContext } from '@/contexts/BluetoothContext';

interface BluetoothConnectionProps {
    visible: boolean;
    onClose: () => void;
    onConnected: () => void;
}

const BluetoothConnection: React.FC<BluetoothConnectionProps> = ({
                                                                     visible,
                                                                     onClose,
                                                                     onConnected,
                                                                 }) => {
    const {
        devices,
        connectedDevice,
        isScanning,
        bluetoothEnabled,
        scanDevices,
        stopScan,
        connectToDevice,
        disconnectDevice,
    } = useBluetoothContext();

    const [showManagementModal, setShowManagementModal] = useState(false);
    const [hasScanned, setHasScanned] = useState(false);

    // Iniciar escaneo de forma automática al empezar
    useEffect(() => {
        if (visible && !connectedDevice && !hasScanned) {
            handleScanDevices();
        }
        return () => {
            if (visible) {
                handleStopScan();
                setHasScanned(false);
            }
        };
    }, [visible]);

    const handleScanDevices = async () => {
        try {
            setHasScanned(true);
            await scanDevices();
        } catch (error: any) {
            Alert.alert('Error', error.message);
            setHasScanned(false);
        }
    };

    const handleConnect = async (deviceId: string) => {
        try {
            await connectToDevice(deviceId);
            onConnected();
            onClose();
            Alert.alert('✅ Conectado', 'Dispositivo Arduino conectado exitosamente.');
        } catch (error: any) {
            Alert.alert('Error', error.message);
        }
    };

    const handleStopScan = async () => {
        try {
            await stopScan();
        } catch (error) {
            console.log('Error stopping scan:', error);
        }
    };

    const handleClose = () => {
        stopScan();
        onClose();
    };

    const handleDisconnect = async () => {
        try {
            await disconnectDevice();
            setShowManagementModal(false);
            Alert.alert('📴 Desconectado', 'Dispositivo desconectado.');
        } catch (error: any) {
            Alert.alert('Error', error.message);
        }
    };

    const handleRenameDevice = () => {
        // queda implementar lógica para renombrar dispositivo
        Alert.alert('Renombrar', 'Funcionalidad en desarrollo');
    };

    const handleDeviceInfo = () => {
        // Mostrar información del dispositivo
        Alert.alert(
            'Información del Dispositivo',
            `Nombre: ${connectedDevice?.name}\nID: ${connectedDevice?.id}\nEstado: Conectado`
        );
    };

    if (connectedDevice && visible) {
        return (
            <Modal
                visible={visible}
                animationType="slide"
                presentationStyle="pageSheet"
                onRequestClose={handleClose}
            >
                <View style={styles.container}>
                    {/* Estado de conexión */}
                    <View style={styles.connectionStatus}>
                        <View style={styles.connectionInfo}>
                            <View style={styles.connectionIndicator}>
                                <View style={styles.connectedDot}/>
                                <Text style={styles.connectionStatusText}>Conectado</Text>
                            </View>
                            <Text style={styles.deviceName} numberOfLines={1}>
                                {connectedDevice.name}
                            </Text>
                        </View>
                        <TouchableOpacity
                            style={styles.manageButton}
                            onPress={() => setShowManagementModal(true)}
                        >
                            <Text style={styles.manageButtonText}>⋯</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Modal de Gestión del Dispositivo */}
                <Modal
                    visible={showManagementModal}
                    animationType="fade"
                    transparent={true}
                    onRequestClose={() => {
                        setShowManagementModal(false);
                    }}
                >
                    <View style={styles.managementOverlay}>
                        <View style={styles.managementModal}>
                            <View style={styles.managementHeader}>
                                <Text style={styles.managementTitle}>Gestionar Dispositivo</Text>
                                <TouchableOpacity
                                    style={styles.managementCloseButton}
                                    onPress={() => setShowManagementModal(false)}
                                >
                                    <Text style={styles.managementCloseText}>✕</Text>
                                </TouchableOpacity>
                            </View>

                            <View style={styles.deviceSummary}>
                                <View style={styles.deviceStatus}>
                                    <View style={styles.connectedDotLarge}/>
                                    <Text style={styles.deviceStatusText}>Conectado</Text>
                                </View>
                                <Text style={styles.managementDeviceName}>{connectedDevice?.name}</Text>
                                <Text style={styles.managementDeviceId}>{connectedDevice?.id}</Text>
                            </View>

                            <ScrollView style={styles.managementOptions}>
                                <TouchableOpacity
                                    style={styles.managementOption}
                                    onPress={handleDeviceInfo}
                                >
                                    <Text style={styles.managementOptionIcon}>ℹ️</Text>
                                    <View style={styles.managementOptionText}>
                                        <Text style={styles.managementOptionTitle}>Información</Text>
                                        <Text style={styles.managementOptionSubtitle}>Ver detalles del
                                            dispositivo</Text>
                                    </View>
                                </TouchableOpacity>

                                <TouchableOpacity
                                    style={styles.managementOption}
                                    onPress={handleRenameDevice}
                                >
                                    <Text style={styles.managementOptionIcon}>✏️</Text>
                                    <View style={styles.managementOptionText}>
                                        <Text style={styles.managementOptionTitle}>Renombrar</Text>
                                        <Text style={styles.managementOptionSubtitle}>Cambiar nombre del
                                            dispositivo</Text>
                                    </View>
                                </TouchableOpacity>

                                <View style={styles.separator}/>

                                <TouchableOpacity
                                    style={[styles.managementOption, styles.disconnectOption]}
                                    onPress={() => {
                                        setShowManagementModal(false);
                                        setTimeout(() => {
                                            Alert.alert(
                                                'Desconectar Dispositivo',
                                                '¿Estás seguro de que quieres desconectar el dispositivo?',
                                                [
                                                    {text: 'Cancelar', style: 'cancel'},
                                                    {
                                                        text: 'Desconectar',
                                                        style: 'destructive',
                                                        onPress: handleDisconnect
                                                    },
                                                ]
                                            );
                                        }, 300);
                                    }}
                                >
                                    <Text style={[styles.managementOptionIcon, styles.disconnectIcon]}>📴</Text>
                                    <View style={styles.managementOptionText}>
                                        <Text style={[styles.managementOptionTitle, styles.disconnectTitle]}>
                                            Desconectar
                                        </Text>
                                        <Text style={[styles.managementOptionSubtitle, styles.disconnectSubtitle]}>
                                            Cerrar conexión con el dispositivo
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                            </ScrollView>
                        </View>
                    </View>
                </Modal>
            </Modal>
        );
    } else {
        // Modal principal de búsqueda de dispositivos
        return (
            <Modal
                visible={visible && !connectedDevice}
                animationType="slide"
                presentationStyle="pageSheet"
                onRequestClose={handleClose}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Seleccionar Dispositivo</Text>
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={handleClose}
                        >
                            <Text style={styles.closeButtonText}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Estado del escaneo */}
                    <View style={styles.scanningContainer}>
                        {isScanning ? (
                            <>
                                <ActivityIndicator size="small" color="#007AFF" />
                                <Text style={styles.scanningText}>Buscando dispositivos...</Text>
                            </>
                        ) : (
                            <Text style={styles.scanningText}>
                                {devices.length > 0 ? `${devices.length} dispositivos encontrados` : 'Listo para buscar'}
                            </Text>
                        )}
                    </View>

                    {/* Lista de dispositivos */}
                    <FlatList
                        data={devices}
                        keyExtractor={(item) => item.id}
                        renderItem={({item}) => (
                            <TouchableOpacity
                                style={styles.deviceItem}
                                onPress={() => handleConnect(item.id)}
                            >
                                <View style={styles.deviceIcon}>
                                    <Text style={styles.deviceIconText}>⎙</Text>
                                </View>
                                <View style={styles.deviceInfo}>
                                    <Text style={styles.deviceNameList}>{item.name}</Text>
                                    <Text style={styles.deviceId}>{item.id}</Text>
                                </View>
                                <Text style={styles.connectText}>Conectar</Text>
                            </TouchableOpacity>
                        )}
                        ListEmptyComponent={
                            !isScanning && hasScanned ? (
                                <View style={styles.emptyContainer}>
                                    <Text style={styles.emptyIcon}>⎗</Text>
                                    <Text style={styles.emptyTitle}>No se encontraron dispositivos</Text>
                                    <Text style={styles.emptyText}>
                                        Asegúrate de que tu Arduino esté encendido y en modo visible.
                                    </Text>
                                    <TouchableOpacity
                                        style={styles.retryButton}
                                        onPress={handleScanDevices}
                                    >
                                        <Text style={styles.retryButtonText}>Reintentar</Text>
                                    </TouchableOpacity>
                                </View>
                            ) : null
                        }
                    />

                    {/* Botón de acción */}
                    <View style={styles.footer}>
                        <TouchableOpacity
                            style={[styles.scanButton, isScanning && styles.scanningButton]}
                            onPress={handleScanDevices}
                            disabled={isScanning}
                        >
                            {isScanning ? (
                                <ActivityIndicator color="#fff"/>
                            ) : (
                                <Text style={styles.scanButtonText}>
                                    {devices.length > 0 ? 'Buscar Nuevamente' : 'Buscar Dispositivos'}
                                </Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        );
    }
};


const styles =  StyleSheet.create({
    container: {
        marginVertical: 8,
        marginHorizontal: -150,
    },
    // Estado de conexión
    connectionStatus: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#f8f9fa',
        padding: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#e9ecef',
    },
    connectionInfo: {
        flex: 1,
    },
    connectionIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    connectedDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#28a745',
        marginRight: 8,
    },
    connectionStatusText: {
        fontSize: 12,
        color: '#28a745',
        fontWeight: '600',
    },
    deviceName: {
        fontSize: 14,
        color: '#212529',
        fontWeight: '500',
    },
    manageButton: {
        padding: 8,
        borderRadius: 6,
        backgroundColor: 'transparent',
        marginRight: 8,
    },
    manageButtonText: {
        fontSize: 18,
        color: '#6c757d',
        fontWeight: 'bold',
    },

    // Botón de conexión
    connectButton: {
        backgroundColor: '#007AFF',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 3,
    },
    disabledButton: {
        backgroundColor: '#adb5bd',
        shadowColor: 'transparent',
    },
    buttonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },

    // Modal de lista de dispositivos
    modalContainer: {
        flex: 1,
        backgroundColor: '#fff',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e9ecef',
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#212529',
    },
    closeButton: {
        padding: 4,
    },
    closeButtonText: {
        fontSize: 20,
        color: '#6c757d',
        fontWeight: '300',
    },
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
        backgroundColor: '#e9ecef',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    deviceIconText: {
        fontSize: 18,
        color: '#6c757d',
    },
    deviceInfo: {
        flex: 1,
    },
    deviceNameList: {
        fontSize: 16,
        fontWeight: '500',
        color: '#212529',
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
        color: '#dee2e6',
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#6c757d',
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 14,
        color: '#adb5bd',
        textAlign: 'center',
        lineHeight: 20,
    },
    retryButton: {
        marginTop: 16,
        paddingHorizontal: 20,
        paddingVertical: 8,
        backgroundColor: '#007AFF',
        borderRadius: 6,
    },
    retryButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },

    // Modal de gestión
    managementOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    managementModal: {
        backgroundColor: '#fff',
        borderRadius: 12,
        width: '100%',
        maxWidth: 400,
        maxHeight: '80%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    managementHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#e9ecef',
    },
    managementTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#212529',
    },
    managementCloseButton: {
        padding: 4,
    },
    managementCloseText: {
        fontSize: 18,
        color: '#6c757d',
        fontWeight: '300',
    },
    deviceSummary: {
        padding: 20,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#e9ecef',
    },
    deviceStatus: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    connectedDotLarge: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#28a745',
        marginRight: 8,
    },
    deviceStatusText: {
        fontSize: 14,
        color: '#28a745',
        fontWeight: '600',
    },
    managementDeviceName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#212529',
        marginBottom: 4,
    },
    managementDeviceId: {
        fontSize: 12,
        color: '#6c757d',
    },
    managementOptions: {
        maxHeight: 300,
    },
    managementOption: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#f8f9fa',
    },
    managementOptionIcon: {
        fontSize: 20,
        marginRight: 12,
        width: 24,
        textAlign: 'center',
    },
    managementOptionText: {
        flex: 1,
    },
    managementOptionTitle: {
        fontSize: 16,
        color: '#212529',
        fontWeight: '500',
        marginBottom: 2,
    },
    managementOptionSubtitle: {
        fontSize: 12,
        color: '#6c757d',
    },
    separator: {
        height: 1,
        backgroundColor: '#e9ecef',
        marginVertical: 8,
    },
    disconnectOption: {
        borderBottomWidth: 0,
    },
    disconnectIcon: {
        color: '#dc3545',
    },
    disconnectTitle: {
        color: '#dc3545',
    },
    disconnectSubtitle: {
        color: '#dc3545',
    },
    //Modal botón de acción
    footer: {
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#e9ecef',
    },
    scanButton: {
        backgroundColor: '#007AFF',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    scanningButton: {
        backgroundColor: '#6c757d',
    },
    scanButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },

});

export default BluetoothConnection;