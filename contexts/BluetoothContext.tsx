import React, { createContext, useContext, ReactNode, useState } from 'react';
import { useBluetooth } from '@/hooks/useBluetoothTest';

export interface BluetoothConfig {
    serviceUUID: string;
    txCharacteristicUUID: string;
    rxCharacteristicUUID: string;
    useCustomUUIDs: boolean;
}

interface BluetoothContextType {
    // Estado del hook existente (useBluetoothTest)
    devices: any[];
    connectedDevice: any;
    isScanning: boolean;
    bluetoothEnabled: boolean;
    scanDevices: () => Promise<void>;
    stopScan: () => void;
    connectToDevice: (deviceId: string) => Promise<any>;
    disconnectDevice: () => Promise<void>;
    sendCommand: (command: string) => Promise<{ status: string; command: string }>;

    // NUEVO: Configuración avanzada
    bluetoothConfig: BluetoothConfig;
    updateBluetoothConfig: (config: Partial<BluetoothConfig>) => void;
    testConnection: (deviceId: string, config?: BluetoothConfig) => Promise<boolean>;

    // NUEVO: Estado para modales
    showConfigModal: boolean;
    setShowConfigModal: (show: boolean) => void;
    selectedDeviceForConfig: string | null;
    setSelectedDeviceForConfig: (deviceId: string | null) => void;
}

const defaultConfig: BluetoothConfig = {
    serviceUUID: '0000ffe0-0000-1000-8000-00805f9b34fb',
    txCharacteristicUUID: '0000ffe1-0000-1000-8000-00805f9b34fb',
    rxCharacteristicUUID: '0000ffe1-0000-1000-8000-00805f9b34fb',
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

        // En un caso real, aquí probarías la conexión con los UUIDs específicos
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