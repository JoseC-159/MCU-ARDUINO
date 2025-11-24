// components/Connection/ConnectionStatus.tsx
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';

interface ConnectionStatusProps {
    isConnected: boolean;
    connectionType: 'bluetooth' | 'wifi' | null;
    deviceName?: string;
    onConnectPress: () => void;
    onManagePress?: () => void;
}

const ConnectionStatus: React.FC<ConnectionStatusProps> = ({
                                                               isConnected,
                                                               connectionType,
                                                               deviceName,
                                                               onConnectPress,
                                                               onManagePress,
                                                           }) => {
    if (isConnected) {
        return (
            <View style={styles.connectedContainer}>
                <View style={styles.connectionInfo}>
                    <View style={styles.statusIndicator}>
                        <View style={styles.connectedDot} />
                        <Text style={styles.connectionText}>Conectado via {connectionType}</Text>
                    </View>
                    <Text style={styles.deviceName} numberOfLines={1}>
                        {deviceName || 'Dispositivo Arduino'}
                    </Text>
                </View>
                <TouchableOpacity style={styles.manageButton} onPress={onManagePress}>
                    <Text style={styles.manageButtonText}>⋯</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <TouchableOpacity style={styles.connectButton} onPress={onConnectPress}>
            <Text style={styles.connectButtonText}>Conectar Dispositivo</Text>
            <View style={styles.arrowContainer}>
                <Text style={styles.arrowText}>›</Text>
            </View>
        </TouchableOpacity>
    );
};

export default ConnectionStatus;