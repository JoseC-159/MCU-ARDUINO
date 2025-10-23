// components/Connection/WifiConnection.tsx
import React, { useState } from 'react';
import {View, Text, TextInput, TouchableOpacity, Modal, Alert, ActivityIndicator, StyleSheet} from 'react-native';
import { useWifi } from '@/hooks/useWifi';

interface WifiConnectionProps {
    visible: boolean;
    onClose: () => void;
    onConnected: () => void;
}

const WifiConnection: React.FC<WifiConnectionProps> = ({
                                                           visible,
                                                           onClose,
                                                           onConnected,
                                                       }) => {
    const [ipAddress, setIpAddress] = useState('192.168.1.100');
    const [port, setPort] = useState('80');
    const { connectToDevice, isConnecting, connectedDevice } = useWifi();

    const handleConnect = async () => {
        if (!ipAddress.trim()) {
            Alert.alert('Error', 'Por favor ingresa una dirección IP válida');
            return;
        }

        try {
            await connectToDevice(ipAddress, parseInt(port, 10));
            onConnected();
            onClose();
            Alert.alert('✅ Conectado', 'Dispositivo Arduino conectado via WiFi exitosamente.');
        } catch (error: any) {
            Alert.alert('Error', `No se pudo conectar via WiFi: ${error.message}`);
        }
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            presentationStyle="pageSheet"
        >
            <View style={styles.modalContainer}>
                <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Conectar via WiFi</Text>
                    <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                        <Text style={styles.closeButtonText}>✕</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.wifiForm}>
                    <Text style={styles.inputLabel}>Dirección IP del Arduino</Text>
                    <TextInput
                        style={styles.textInput}
                        value={ipAddress}
                        onChangeText={setIpAddress}
                        placeholder="192.168.1.100"
                        keyboardType="numbers-and-punctuation"
                        autoCapitalize="none"
                        autoCorrect={false}
                    />

                    <Text style={styles.inputLabel}>Puerto</Text>
                    <TextInput
                        style={styles.textInput}
                        value={port}
                        onChangeText={setPort}
                        placeholder="80"
                        keyboardType="number-pad"
                    />

                    <Text style={styles.helpText}>
                        Asegúrate de que:
                        {'\n'}• El Arduino esté conectado a la misma red WiFi
                        {'\n'}• Conozcas la dirección IP asignada al Arduino
                        {'\n'}• El servidor web del Arduino esté ejecutándose
                    </Text>

                    <TouchableOpacity
                        style={[styles.connectButton, isConnecting && styles.connectingButton]}
                        onPress={handleConnect}
                        disabled={isConnecting}
                    >
                        {isConnecting ? (
                            <ActivityIndicator color="#fff" />
                        ) : (
                            <Text style={styles.connectButtonText}>Conectar via WiFi</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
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
    wifiForm: {
        flexDirection: 'row',
    },
    inputLabel: {
        flex: 1,
    },
    textInput: {
        flex: 1,
    },
    connectButton: {
        flex: 1,
    },
    connectingButton: {
        flex: 1,
    },
    connectingButtonText: {
        fontSize: 16,
    },
    helpText: {
        fontSize: 16,
    },
    connectButtonText: {
        fontSize: 16,
    }
});

export default WifiConnection;