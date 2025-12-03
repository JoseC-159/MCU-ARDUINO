import React from 'react';
import {View, Text, TouchableOpacity, Modal, Alert, ScrollView} from 'react-native';
import { styles } from './styles';
import { useConnectionManager } from '@/hooks/useConnectionManager';
import { useBluetoothContext } from '@/contexts/BluetoothContext'

interface DeviceManagementModalProps {
    visible: boolean;
    onClose: () => void;
    onOpenAdvancedConfig?: () => void;
}

const DeviceManagementModal: React.FC<DeviceManagementModalProps> = ({
                                                                         visible,
                                                                         onClose,
                                                                         onOpenAdvancedConfig,
                                                                     }) => {
    const {
        connectedDevice,
        connectionType,
        disconnect,
    } = useConnectionManager();

    const { setShowConfigModal, setSelectedDeviceForConfig } = useBluetoothContext();

    // Desconectar dispositivo arduino
    const handleDisconnectPress = () => {
        Alert.alert(
            'Desconectar Dispositivo',
            '¿Estás seguro de que quieres desconectar el dispositivo?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Desconectar',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await disconnect();
                            onClose();
                            Alert.alert('📴 Desconectado', 'Dispositivo desconectado correctamente.');
                        } catch (error: any) {
                            Alert.alert('Error', error.message);
                        }
                    },
                },
            ]
        );
    };

    // Renombrar dispositivo arduino
    const handleRenameDevice = () => {
        // queda implementar lógica para renombrar dispositivo
        Alert.alert('Renombrar', 'Funcionalidad en desarrollo');
    };

    // Revisar Información de dispositivo
    const handleDeviceInfo = () => {
        Alert.alert(
            'Información del Dispositivo',
            `Nombre: ${connectedDevice?.name}\nID: ${connectedDevice?.id}\nEstado: Conectado`
        );
    };

    // Gestionar configuración avanzada
    const handleAdvancedConfig = () => {

        onClose();

        // Usar el callback
        if (onOpenAdvancedConfig) {
            onOpenAdvancedConfig();
        } else {
            setSelectedDeviceForConfig(connectedDevice?.id || null);
            setTimeout(() => {
                setShowConfigModal(true);
            }, 300);
        }
    };

    // Modal de opciones desplegables de opcioens
    const managementOptions = [
        {
            icon: 'ℹ️',
            title: 'Información',
            subtitle: 'Ver detalles del dispositivo',
            onPress: handleDeviceInfo,
        },
        {
            icon: '✏️',
            title: 'Renombrar',
            subtitle: 'Cambiar nombre del dispositivo',
            onPress: handleRenameDevice,
        },
        ...(connectionType === 'bluetooth' ? [{
            icon: '⚙️',
            title: 'Configuración Avanzada',
            subtitle: 'Ajustar UUIDs de conexión Bluetooth',
            onPress: handleAdvancedConfig,
        }] : []),
    ];

    // Si no hay dispositivo conectado, no mostrar modal
    if (!connectedDevice) {
        return null;
    }

    return (
        <Modal
            visible={visible}
            animationType="fade"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.modalContainer}>
                    <View style={styles.configModalHeader}>
                        <Text style={styles.modalTitle}>Gestionar Dispositivo</Text>
                        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                            <Text style={styles.closeButtonText}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.deviceInfoSection}>
                        <View style={styles.statusIndicator}>
                            <View style={styles.connectedDot} />
                            <Text style={styles.connectionText}>Conectado</Text>
                        </View>
                        <Text style={styles.deviceNameLarge}>{connectedDevice.name}</Text>
                        <Text style={styles.connectionType}>
                            Via {connectionType === 'bluetooth' ? 'Bluetooth' : 'WiFi'}
                        </Text>
                    </View>

                    <ScrollView style={styles.managementOptions}>
                        {managementOptions.map((option, index) => (
                            <TouchableOpacity
                                key={index}
                                style={styles.managementOption}
                                onPress={option.onPress}
                            >
                                <Text style={styles.managementOptionIcon}>{option.icon}</Text>
                                <View style={styles.managementOptionText}>
                                    <Text style={styles.managementOptionTitle}>{option.title}</Text>
                                    <Text style={styles.managementOptionSubtitle}>{option.subtitle}</Text>
                                </View>
                            </TouchableOpacity>
                        ))}

                        <View style={styles.separator}/>
                        <TouchableOpacity
                            style={styles.managementOption}
                            onPress={handleDisconnectPress}
                        >
                            <View style={styles.managementOptionText}>
                                <Text style={[styles.managementOptionTitle, styles.disconnectButtonText]}>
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
    );
};

export default DeviceManagementModal;