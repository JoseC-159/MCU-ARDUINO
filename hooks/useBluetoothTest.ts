import { useState, useCallback, useEffect } from 'react';

export interface BluetoothDevice {
    id: string;
    name: string;
    localName?: string;
    isConnected?: boolean;
}

// Simulador de dispositivos BLE (SOLO PARA PRUEBAS)
const SIMULATED_DEVICES: BluetoothDevice[] = [
    {
        id: 'arduino-esp32-001',
        name: 'Arduino-ESP32-Car',
        localName: 'ESP32_CAR_CONTROL',
    },
    {
        id: 'arduino-nano-002',
        name: 'Arduino-Nano-Car',
        localName: 'NANO_CAR_CTRL',
    },
    {
        id: 'hm10-device-003',
        name: 'HM-10-CarModule',
        localName: 'CAR_BLE_MODULE',
    },
];

export const useBluetooth = () => {
    const [devices, setDevices] = useState<BluetoothDevice[]>([]);
    const [connectedDevice, setConnectedDevice] = useState<BluetoothDevice | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [bluetoothEnabled, setBluetoothEnabled] = useState(false);

    const isConnected = connectedDevice !== null;

    // Simular estado de Bluetooth
    useEffect(() => {
        // En un dispositivo real, este módulo verificaría el estado real del Bluetooth
        setBluetoothEnabled(true);
    }, []);

    const checkBluetoothPermissions = async (): Promise<boolean> => {
        // Simular permisos concedidos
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
                    setDevices(prev => [...prev, device]);
                    devicesFound++;
                } else {
                    clearInterval(interval);
                    setIsScanning(false);
                    resolve();
                }
            }, 1000);
        });
    }, []);

    const stopScan = useCallback(async () => {
        setIsScanning(false);
    }, []);

    const connectToDevice = useCallback(async (deviceId: string) => {
        try {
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

            return connectedDeviceInfo;
        } catch (error) {
            console.error('Error conectando al dispositivo:', error);
            throw new Error(`No se pudo conectar al dispositivo: ${error}`);
        }
    }, []);

    const disconnectDevice = useCallback(async () => {
        // Simular desconexión
        await new Promise(resolve => setTimeout(resolve, 500));
        setConnectedDevice(null);
        console.log('📴 Dispositivo desconectado');
    }, []);

    const sendCommand = useCallback(async (command: string) => {
        if (!connectedDevice) {
            throw new Error('No hay dispositivo conectado');
        }

        try {
            console.log(`📤 Enviando comando a ${connectedDevice.name}: ${command}`);

            // Simular envío de comando con retardo de red
            await new Promise(resolve => setTimeout(resolve, 300));

            // Simular respuesta del Arduino
            const responses: { [key: string]: string } = {
                'RADIO_ON': 'Radio encendida correctamente',
                'RADIO_OFF': 'Radio apagada correctamente',
                'LIGHTS_ON': 'Luces encendidas correctamente',
                'LIGHTS_OFF': 'Luces apagadas correctamente',
                'AC_ON': 'Aire acondicionado encendido',
                'AC_OFF': 'Aire acondicionado apagado',
                'ENGINE_START': 'Motor iniciado',
                'ENGINE_STOP': 'Motor detenido',
            };

            const response = responses[command] || `Comando ${command} ejecutado`;

            console.log(`✅ ${response}`);

            return {
                status: 'success',
                command,
                message: response,
                timestamp: new Date().toISOString()
            };
        } catch (error) {
            console.error('Error enviando comando:', error);
            throw new Error(`No se pudo enviar el comando: ${error}`);
        }
    }, [connectedDevice]);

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
    };
};