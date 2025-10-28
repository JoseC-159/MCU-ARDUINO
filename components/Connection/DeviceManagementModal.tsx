import React from 'react';
import { View, Text, TouchableOpacity, Modal, Alert } from 'react-native';
import { styles } from './styles';
import { useConnectionManager } from '@/hooks/useConnectionManager';

interface DeviceManagementModalProps {
    visible: boolean;
    onClose: () => void;
}

const DeviceManagementModal: React.FC<DeviceManagementModalProps> = ({
                                                                         visible,
                                                                         onClose,
                                                                     }) => {
    const {
        connectedDevice,
        connectionType,
        disconnect,
    } = useConnectionManager();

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

    // Si no hay dispositivo conectado, no mostrar el modal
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
                    <View style={styles.modalHeader}>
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

                    <TouchableOpacity
                        style={styles.disconnectButton}
                        onPress={handleDisconnectPress}
                    >
                        <Text style={styles.disconnectButtonText}>Desconectar Dispositivo (DeviceManagementModal)</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

export default DeviceManagementModal;