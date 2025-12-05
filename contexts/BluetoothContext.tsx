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

import React, { createContext, useContext, ReactNode, useState } from 'react';
import { useBluetooth } from '@/hooks/useBluetooth';

export interface BluetoothConfig {
    serviceUUID: string;
    txCharacteristicUUID: string;
    rxCharacteristicUUID: string;
    useCustomUUIDs: boolean;
}

interface BluetoothContextType {
    devices: any[];
    connectedDevice: any;
    isScanning: boolean;
    bluetoothEnabled: boolean;
    scanDevices: () => Promise<void>;
    stopScan: () => void;
    connectToDevice: (deviceId: string) => Promise<any>;
    disconnectDevice: () => Promise<void>;
    sendCommand: (command: string) => Promise<{ status: string; command: string }>;

    // Configuración avanzada
    bluetoothConfig: BluetoothConfig;
    updateBluetoothConfig: (config: Partial<BluetoothConfig>) => void;
    testConnection: (deviceId: string, config?: BluetoothConfig) => Promise<boolean>;

    // Estado para modales
    showConfigModal: boolean;
    setShowConfigModal: (show: boolean) => void;
    selectedDeviceForConfig: string | null;
    setSelectedDeviceForConfig: (deviceId: string | null) => void;
}

const defaultConfig: BluetoothConfig = {
    // SERVICIO NORDIC UART (común en ESP32 con Arduino IDE)
    serviceUUID: '6e400001-b5a3-f393-e0a9-e50e24dcca9e',
    // Característica TX (para enviar datos al ESP32)
    txCharacteristicUUID: '6e400002-b5a3-f393-e0a9-e50e24dcca9e',
    // Característica RX (para recibir datos del ESP32)
    rxCharacteristicUUID: '6e400003-b5a3-f393-e0a9-e50e24dcca9e',
    useCustomUUIDs: false
};


const BluetoothContext = createContext<BluetoothContextType | undefined>(undefined);

export const BluetoothProvider: React.FC<{children: ReactNode}> = ({ children }) => {
    const bluetoothState = useBluetooth();
    const [bluetoothConfig, setBluetoothConfig] = useState<BluetoothConfig>(defaultConfig);
    const [showConfigModal, setShowConfigModal] = useState(false);
    const [selectedDeviceForConfig, setSelectedDeviceForConfig] = useState<string | null>(null);
    const updateBluetoothConfig = (newConfig: Partial<BluetoothConfig>) => {
        setBluetoothConfig(prev => ({ ...prev, ...newConfig }));
    };
    const testConnection = async (deviceId: string, testConfig?: BluetoothConfig): Promise<boolean> => {
        console.log('🔧 Testing connection with:', {
            deviceId,
            config: testConfig || bluetoothConfig
        });

        // Simular prueba de conexión exitosa
        await new Promise(resolve => setTimeout(resolve, 2000));

        // En el caso real, aquí se probaría la conexión con los UUIDs ESPECÍFICOS
        // Por ahora, siempre retorna éxito para la simulación
        return true;
    };
    const value: BluetoothContextType = {
        ...bluetoothState,
        bluetoothConfig,
        updateBluetoothConfig,
        testConnection,
        showConfigModal,
        setShowConfigModal,
        selectedDeviceForConfig,
        setSelectedDeviceForConfig,
    };



    return (
        <BluetoothContext.Provider value={value}>
            {children}
        </BluetoothContext.Provider>
    );
};

export const useBluetoothContext = () => {
    const context = useContext(BluetoothContext);
    if (context === undefined) {
        throw new Error('useBluetoothContext must be used within a BluetoothProvider');
    }
    return context;
};
