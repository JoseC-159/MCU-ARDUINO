/**
 * @copyright (c) 2024 JoseC-159
 * @license GNU General Public License v2.0
 *
 * Este código es parte del proyecto MCU-ARDUINO.
 * Para uso comercial, contactar al autor.
 *
 * Código fuente disponible bajo GPL v2:
 * https://github.com/JoseC-159/MCU-ARDUINO
 */


import React, {useEffect, useState} from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    FlatList,
    Alert,
    ActivityIndicator,
    StyleSheet
} from 'react-native';
import { useBluetoothContext } from '@/contexts/BluetoothContext';
import BluetoothConfigModal from './BluetoothConfigModal';
import DeviceManagementModal from "@/components/Connection/DeviceManagementModal";
import {useSafeAreaInsets} from "react-native-safe-area-context";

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
        scanDevices,
        stopScan,
        disconnectDevice,
        connectToDevice,
        showConfigModal,
        setShowConfigModal,
        setSelectedDeviceForConfig,
    } = useBluetoothContext();
    const [hasScanned, setHasScanned] = useState(false);
    const [showDeviceManagement, setShowDeviceManagement] = useState(false);
    const insets = useSafeAreaInsets();

    // Iniciar escaneo automáticmente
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

    // Abrir modal de configuración avanzada del arduino
    const handleOpenAdvancedConfig = () => {
        setSelectedDeviceForConfig(connectedDevice?.id || null);
        setShowConfigModal(true);
        setShowDeviceManagement(false);
    };

    // Escanear dispositivos bluetooth cercanos
    const handleScanDevices = async () => {
        try {
            setHasScanned(true);
            await scanDevices();
        } catch (error: any) {
            Alert.alert('Error', error.message);
            setHasScanned(false);
        }
    };

    // Conectar con un dispositivo bluetooth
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

    // Detener escaneo
    const handleStopScan = async () => {
        try {
            await stopScan();
        } catch (error) {
            console.log('Error stopping scan:', error);
        }
    };

    // Cerrar modal de conexión
    const handleClose = () => {
        stopScan();
        onClose();
    };

    // Modal de 'Conectado'
    const renderConnectedState = () => {
        return (
            <Modal
                visible={visible && !!connectedDevice}
                animationType="slide"
                presentationStyle="pageSheet"
                onRequestClose={handleClose}
            >
                <View style={styles.connectedContainer}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Dispositivo Conectado</Text>
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={handleClose}
                        >
                            <Text style={styles.closeButtonText}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Estado de conexión */}
                    <View style={styles.connectionStatus}>
                        <View style={styles.connectionInfo}>
                            <View style={styles.connectionIndicator}>
                                <View style={styles.connectedDot}/>
                                <Text style={styles.connectionStatusText}>Conectado</Text>
                            </View>
                            <Text style={styles.deviceName} numberOfLines={1}>
                                {connectedDevice?.name}
                            </Text>
                            <Text style={styles.deviceId}>
                                ID: {connectedDevice?.id}
                            </Text>
                        </View>

                        {/* BOTÓN PARA GESTIÓN*/}
                        <TouchableOpacity
                            style={styles.manageButton}
                            onPress={() => setShowDeviceManagement(true)}
                        >
                            <Text style={styles.manageButtonText}>⋯</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.connectedActions}>
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => {
                                Alert.alert('Acción', 'Funcionalidad en desarrollo');
                            }}
                        >
                            <Text style={styles.actionButtonText}>Probar Comando</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.actionButton, styles.disconnectButton]}
                            onPress={async () => {
                                try {
                                    await disconnectDevice();
                                    onClose();
                                    Alert.alert('Desconectado', 'Dispositivo desconectado correctamente.');
                                } catch (error: any) {
                                    Alert.alert('Error', error.message);
                                }
                            }}
                        >
                            <Text style={[styles.actionButtonText, styles.disconnectButtonText]}>
                                Desconectar
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        );
    };

    // Modal de búsqueda (buscando dispositivos)
    const renderSearchState = () => {
        return (
            <Modal
                visible={visible && !connectedDevice}
                animationType="slide"
                presentationStyle="pageSheet"
                onRequestClose={handleClose}
            >
                <View style={[
                    styles.container,
                    {
                        paddingTop: insets.top,
                        paddingBottom: insets.bottom,
                        paddingLeft: insets.left,
                        paddingRight: insets.right,
                    }
                ]}>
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
                </View>
            </Modal>
        );
    };

    return (
        <>
            {renderSearchState()}
            {renderConnectedState()}

            {/* Modal de Gestión del Dispositivo */}
            <DeviceManagementModal
                visible={showDeviceManagement}
                onClose={() => setShowDeviceManagement(false)}
                onOpenAdvancedConfig={handleOpenAdvancedConfig}
            />

            {/* Modal de Configuración Avanzada - ESTE ESTA EN EL NIVEL MÁS ALTO */}
            <BluetoothConfigModal
                visible={showConfigModal}
                onClose={() => setShowConfigModal(false)}
                selectedDeviceId={connectedDevice?.id || undefined}
            />
        </>
    );
};


const styles =  StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#2c3e50',
    },
    connectedContainer: {
        flex: 1,
        backgroundColor: '#fff',
    },
    connectedActions: {
        padding: 20,
        gap: 12,
    },
    actionButton: {
        backgroundColor: '#007AFF',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    actionButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
    disconnectButton: {
        backgroundColor: '#dc3545',
    },
    disconnectButtonText: {
        color: '#fff',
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
        backgroundColor: '#2c3e50',
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#dfe0e1',
    },
    closeButton: {
        padding: 4,
    },
    closeButtonText: {
        fontSize: 20,
        color: '#e8e8e8',
        fontWeight: '300',
    },
    scanningContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        backgroundColor: '#dfe0e1',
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
        borderBottomColor: '#2c3e50',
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
        color: '#116837',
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
        backgroundColor: '#2c3e50',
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
        backgroundColor: '#dfe0e1',
    },
    scanButton: {
        backgroundColor: '#2c3e50',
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