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
    const { connectToDevice, isConnecting } = useWifi();

    // Conectar a través de wifi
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
    modalContainer: {
        flex: 1,
        backgroundColor: '#dfe0e1',
        padding: 20,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
        paddingTop: 10,
        backgroundColor: '#dfe0e1',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2c3e50',
    },
    closeButton: {
        padding: 8,
    },
    closeButtonText: {
        fontSize: 20,
        color: '#2c3e50',
        fontWeight: 'bold',
    },
    wifiForm: {
        flex: 1,
    },
    inputLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 8,
        marginTop: 16,
    },
    textInput: {
        borderWidth: 1,
        borderColor: '#2c3e50',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        backgroundColor: '#f8f9fa',
    },
    helpText: {
        fontSize: 14,
        color: '#7f8c8d',
        marginTop: 24,
        marginBottom: 24,
        lineHeight: 20,
    },
    connectButton: {
        backgroundColor: '#2c3e50',
        borderRadius: 8,
        padding: 16,
        alignItems: 'center',
        marginTop: 20,
    },
    connectingButton: {
        opacity: 0.7,
    },
    connectButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default WifiConnection;