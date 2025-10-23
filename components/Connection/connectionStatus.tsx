// components/Connection/ConnectionStatus.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface ConnectionStatusProps {
    isConnected: boolean;
    connectionType: 'bluetooth' | 'wifi' | null;
    deviceName?: string;
    onConnectPress: () => void;
}

const ConnectionStatus: React.FC<ConnectionStatusProps> = ({
                                                               isConnected,
                                                               connectionType,
                                                               deviceName,
                                                               onConnectPress,
                                                           }) => {
    if (isConnected) {
        return (
            <View style={styles.connectionStatus}>
                <View style={styles.connectionInfo}>
                    <View style={styles.connectionIndicator}>
                        <View style={styles.connectedDot} />
                        <Text style={styles.connectionStatusText}>Conectado via {connectionType}</Text>
                    </View>
                    <Text style={styles.deviceName} numberOfLines={1}>
                        {deviceName}
                    </Text>
                </View>
            </View>
        );
    }

    return (
        <TouchableOpacity style={styles.connectButton} onPress={onConnectPress}>
            <Text style={styles.buttonText}>Conectar Dispositivo</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    connectionStatus: {
        flex: 1,
    },
    connectionInfo: {
        flexDirection: 'row',
    },
    connectionIndicator: {
        position: 'absolute',
    },
    connectionStatusText: {
        fontSize: 18,
    },
    connectionStatusIcon: {
        position: 'absolute',
    },
    connectedDot: {
        position: 'absolute',
    },
    deviceName: {
        fontSize: 16,
    },
    deviceNameText: {
        fontSize: 16,
    },
    connectButton: {
        position: 'absolute',
    },
    buttonText: {
        fontSize: 16,
    },

});

export default ConnectionStatus;