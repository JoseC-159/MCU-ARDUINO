import { useState, useCallback, useEffect } from 'react';

export interface BluetoothDevice {
    id: string;
    name: string;
    localName?: string;
    isConnected?: boolean;
    type?: 'ble' | 'classic' | 'simulated'; // Agregar tipo para consistencia
}

// Simulador de dispositivos BLE (SOLO PARA PRUEBAS)
const SIMULATED_DEVICES: BluetoothDevice[] = [
    {
        id: 'arduino-esp32-001',
        name: 'Arduino-ESP32-Car',
        localName: 'ESP32_CAR_CONTROL',
        type: 'simulated'
    },
    {
        id: 'arduino-nano-002',
        name: 'Arduino-Nano-Car',
        localName: 'NANO_CAR_CTRL',
        type: 'simulated'
    },
    {
        id: 'hm10-device-003',
        name: 'HM-10-CarModule',
        localName: 'CAR_BLE_MODULE',
        type: 'simulated'
    },
];

// Simular configuración Bluetooth para testing
const SIMULATED_CONFIG = {
    serviceUUID: '0000ffe0-0000-1000-8000-00805f9b34fb',
    txCharacteristicUUID: '0000ffe1-0000-1000-8000-00805f9b34fb',
    rxCharacteristicUUID: '0000ffe1-0000-1000-8000-00805f9b34fb',
    useCustomUUIDs: false
};

export const useBluetooth = () => {
    const [devices, setDevices] = useState<BluetoothDevice[]>([]);
    const [connectedDevice, setConnectedDevice] = useState<BluetoothDevice | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [bluetoothEnabled, setBluetoothEnabled] = useState(false);

    // Estado específico para debugging
    const [lastCommand, setLastCommand] = useState<{command: string, data?: any} | null>(null);
    const [commandHistory, setCommandHistory] = useState<{command: string, data?: any, timestamp: Date}[]>([]);

    const isConnected = connectedDevice !== null;

    // Simular estado de Bluetooth
    useEffect(() => {
        console.log('🎮 useBluetoothTest - Inicializando simulador');
        setBluetoothEnabled(true);
    }, []);

    const checkBluetoothPermissions = async (): Promise<boolean> => {
        console.log('🎮 Simulando permisos de Bluetooth - CONCEDIDOS');
        return true;
    };

    const checkBluetoothEnabled = async (): Promise<boolean> => {
        return bluetoothEnabled;
    };

    const enableBluetooth = async (): Promise<boolean> => {
        setBluetoothEnabled(true);
        return true;
    };

    const scanDevices = useCallback(async () => {
        console.log('🎮 Iniciando escaneo simulado de dispositivos...');

        const hasPermissions = await checkBluetoothPermissions();
        if (!hasPermissions) {
            throw new Error('Se requieren permisos de Bluetooth');
        }

        let isEnabled = await checkBluetoothEnabled();
        if (!isEnabled) {
            isEnabled = await enableBluetooth();
            if (!isEnabled) {
                throw new Error('Bluetooth no está disponible o no está activado');
            }
        }

        setIsScanning(true);
        setDevices([]);

        // Simular escaneo de dispositivos con delay
        return new Promise<void>((resolve) => {
            let devicesFound = 0;

            const interval = setInterval(() => {
                if (devicesFound < SIMULATED_DEVICES.length) {
                    const device = SIMULATED_DEVICES[devicesFound];
                    console.log(`🎮 Dispositivo simulado encontrado: ${device.name} (${device.id})`);
                    setDevices(prev => [...prev, device]);
                    devicesFound++;
                } else {
                    clearInterval(interval);
                    setIsScanning(false);
                    console.log('🎮 Escaneo simulado completado');
                    resolve();
                }
            }, 1000);
        });
    }, []);

    const stopScan = useCallback(async () => {
        console.log('🎮 Deteniendo escaneo simulado');
        setIsScanning(false);
    }, []);

    const connectToDevice = useCallback(async (deviceId: string) => {
        try {
            console.log(`🎮 Intentando conectar a dispositivo: ${deviceId}`);

            // Simular proceso de conexión
            await new Promise(resolve => setTimeout(resolve, 2000));

            const device = SIMULATED_DEVICES.find(d => d.id === deviceId);
            if (!device) {
                throw new Error('Dispositivo no encontrado');
            }

            const connectedDeviceInfo: BluetoothDevice = {
                ...device,
                isConnected: true
            };

            setConnectedDevice(connectedDeviceInfo);
            console.log(`✅ Conectado exitosamente a: ${device.name}`);
            console.log('🔧 Configuración simulada:', SIMULATED_CONFIG);

            return connectedDeviceInfo;
        } catch (error) {
            console.error('Error conectando al dispositivo:', error);
            throw new Error(`No se pudo conectar al dispositivo: ${error}`);
        }
    }, []);

    const disconnectDevice = useCallback(async () => {
        console.log('🎮 Desconectando dispositivo simulado');
        await new Promise(resolve => setTimeout(resolve, 500));
        setConnectedDevice(null);
        console.log('📴 Dispositivo desconectado');
    }, []);

    const sendCommand = useCallback(async (command: string, data?: any) => {
        if (!connectedDevice) {
            throw new Error('No hay dispositivo conectado');
        }

        try {
            // Registrar comando para debugging
            const commandInfo = { command, data, timestamp: new Date() };
            setLastCommand(commandInfo);
            setCommandHistory(prev => [...prev, commandInfo].slice(-10)); // Mantener últimos 10 comandos

            console.log(`🎮📤 Enviando comando a ${connectedDevice.name}: ${command}`, data || '');
            console.log(`🔧 UUIDs simulados - Servicio: ${SIMULATED_CONFIG.serviceUUID}, Característica: ${SIMULATED_CONFIG.txCharacteristicUUID}`);

            // Simular envío de comando con retardo de red
            await new Promise(resolve => setTimeout(resolve, 300));

            // Simular respuesta del Arduino - INCLUYENDO COMANDOS DE PUERTAS
            const responses: { [key: string]: string } = {
                'RADIO_ON': '📻 Radio encendida correctamente',
                'RADIO_OFF': '📻 Radio apagada correctamente',
                'LIGHTS_ON': '💡 Luces encendidas correctamente',
                'LIGHTS_OFF': '💡 Luces apagadas correctamente',
                'AC_ON': '❄️ Aire acondicionado encendido',
                'AC_OFF': '❄️ Aire acondicionado apagado',
                'ENGINE_START': '🚀 Motor iniciado',
                'ENGINE_STOP': '🛑 Motor detenido',
                'LOCK': '🔒 Puertas bloqueadas correctamente',
                'UNLOCK': '🔓 Puertas desbloqueadas correctamente',
            };

            const response = responses[command] || `✅ Comando ${command} ejecutado`;

            // Simular formato de datos que se enviaría por BLE
            const simulatedBLEData = {
                command: command,
                timestamp: Date.now(),
                ...data
            };

            const jsonMessage = JSON.stringify(simulatedBLEData);
            console.log(`🎮🔢 JSON que se enviaría por BLE: ${jsonMessage}`);

            // Simular conversión a Base64 (como en el hook real)
            const base64Simulated = btoa(unescape(encodeURIComponent(jsonMessage)));
            console.log(`🎮🔢 Base64 simulado: ${base64Simulated}`);

            console.log(`🎮✅ ${response}`);

            return {
                status: 'success',
                command,
                message: response,
                timestamp: new Date().toISOString(),
                data: data || null,
                debug: {
                    jsonSent: jsonMessage,
                    base64Sent: base64Simulated,
                    configUsed: SIMULATED_CONFIG
                }
            };
        } catch (error) {
            console.error('🎮❌ Error enviando comando:', error);
            throw new Error(`No se pudo enviar el comando: ${error}`);
        }
    }, [connectedDevice]);

    // Funciones adicionales para debugging
    const getDebugInfo = useCallback(() => {
        return {
            connectedDevice,
            lastCommand,
            commandHistory,
            isConnected,
            config: SIMULATED_CONFIG
        };
    }, [connectedDevice, lastCommand, commandHistory, isConnected]);

    const clearCommandHistory = useCallback(() => {
        setCommandHistory([]);
        setLastCommand(null);
    }, []);

    return {
        devices,
        connectedDevice,
        isConnected,
        isScanning,
        bluetoothEnabled,
        scanDevices,
        stopScan,
        connectToDevice,
        disconnectDevice,
        sendCommand,
        enableBluetooth,
        // Funciones de debugging
        getDebugInfo,
        clearCommandHistory,
        lastCommand,
        commandHistory
    };
};