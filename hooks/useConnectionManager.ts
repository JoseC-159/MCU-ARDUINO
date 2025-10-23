import { useState, useEffect } from 'react';
import { useBluetoothContext } from '@/contexts/BluetoothContext';
import { useWifi } from '@/hooks/useWifi';

export type ConnectionType = 'bluetooth' | 'wifi' | null;

export const useConnectionManager = () => {
    const [selectedMethod, setSelectedMethod] = useState<ConnectionType>(null);
    const [showMethodModal, setShowMethodModal] = useState(false);

    const bluetooth = useBluetoothContext();
    const wifi = useWifi();

    useEffect(() => {
        return () => {
            // Limpiar estados al desmontar
            setSelectedMethod(null);
            setShowMethodModal(false);
            // Detener escaneo de Bluetooth si está activo
            if (bluetooth.isScanning) {
                bluetooth.stopScan();
            }
        };
    }, []);

    const openConnectionModal = () => {
        setShowMethodModal(true);
    };

    const closeConnectionModal = () => {
        setShowMethodModal(false);
        setSelectedMethod(null);
        if (bluetooth.isScanning) {
            bluetooth.stopScan();
        }
    };

    const selectConnectionMethod = (method: 'bluetooth' | 'wifi') => {
        setSelectedMethod(method);
        setShowMethodModal(false);
    };

    const handleConnected = () => {
        setSelectedMethod(null);
    };

    // Determinar dispositivo conectado y estado
    const connectedDevice = bluetooth.connectedDevice || wifi.connectedDevice;
    const isConnected = !!connectedDevice;
    const connectionType: ConnectionType = bluetooth.connectedDevice ? 'bluetooth' :
        wifi.connectedDevice ? 'wifi' : null;


    const sendCommand = async (command: string, data?: any) => {
        if (bluetooth.connectedDevice) {
            return await bluetooth.sendCommand(command);
        } else if (wifi.connectedDevice) {
            return await wifi.sendCommand(command, data);
        } else {
            throw new Error('No hay dispositivo conectado');
        }
    };

    const disconnect = async () => {
        if (bluetooth.connectedDevice) {
            await bluetooth.disconnectDevice();
        } else if (wifi.connectedDevice) {
            await wifi.disconnectDevice();
        }
    };

    return {
        // Estado
        connectedDevice,
        isConnected,
        connectionType,
        selectedMethod,
        showMethodModal,

        // Métodos
        openConnectionModal,
        closeConnectionModal,
        selectConnectionMethod,
        handleConnected,
        sendCommand,
        disconnect,

        // Contextos individuales (para pasar a componentes específicos)
        bluetooth,
        wifi,
    };
};