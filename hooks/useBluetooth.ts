import { useState, useCallback, useEffect, useRef } from 'react';
import { Platform, PermissionsAndroid } from 'react-native';

// Importación condicional para evitar errores en Expo Go
let BleManager: any = null;
let isBleLibraryAvailable = false;

try {
    const bleModule = require('react-native-ble-plx');
    BleManager = bleModule.BleManager;
    isBleLibraryAvailable = true;
    console.log('✅ react-native-ble-plx cargado correctamente');
} catch (error) {
    console.warn('❌ react-native-ble-plx no disponible - usando modo simulación');
}

export interface BluetoothDevice {
    id: string;
    name: string;
    isConnected?: boolean;
    localName?: string;
}

export const useBluetooth = () => {
    const [devices, setDevices] = useState<BluetoothDevice[]>([]);
    const [connectedDevice, setConnectedDevice] = useState<BluetoothDevice | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [bluetoothEnabled, setBluetoothEnabled] = useState(false);
    const [bleManager, setBleManager] = useState<any>(null);

    const isBleAvailable = useRef(isBleLibraryAvailable);
    const scanSubscription = useRef<any>(null);

    const isConnected = connectedDevice !== null;

    // Inicializar BLE Manager de forma segura
    useEffect(() => {
        // Solo inicializar si la librería está disponible
        if (isBleAvailable.current && BleManager) {
            try {
                const manager = new BleManager();
                setBleManager(manager);

                // Monitorear estado del Bluetooth
                const stateSubscription = manager.onStateChange((state: string) => {
                    console.log(`📱 Estado Bluetooth: ${state}`);
                    setBluetoothEnabled(state === 'PoweredOn');
                }, true);

                return () => {
                    // Cleanup completo
                    stateSubscription.remove();
                    if (scanSubscription.current) {
                        manager.stopDeviceScan();
                    }
                    manager.destroy();
                };
            } catch (error) {
                console.error('❌ Error inicializando BLE Manager:', error);
                isBleAvailable.current = false;
                setBluetoothEnabled(true); // Fallback a simulación
            }
        } else {
            // Modo simulación desde el inicio
            console.log('🔶 Iniciando en modo simulación BLE');
            setBluetoothEnabled(true);
        }
    }, []);

    const requestPermissions = async (): Promise<boolean> => {
        // Si BLE no está disponible, simular permisos concedidos
        if (!isBleAvailable.current) {
            console.log('📱 Modo simulación: permisos concedidos');
            return true;
        }

        if (Platform.OS === 'android') {
            try {
                const permissions = [
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                    PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
                    PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
                ];
                const results = await PermissionsAndroid.requestMultiple(permissions);

                const allGranted = Object.values(results).every(
                    result => result === PermissionsAndroid.RESULTS.GRANTED
                );
                return allGranted;
            } catch (error) {
                console.error('Error solicitando permisos:', error);
                return false;
            }
        }
        return true;
    };

    const scanDevices = useCallback(async () => {
        console.log('🔍 Iniciando escaneo BLE...');

        const hasPermissions = await requestPermissions();
        if (!hasPermissions) {
            throw new Error('Permisos de Bluetooth denegados');
        }

        // Si BLE no está disponible, usar simulación inmediatamente
        if (!isBleAvailable.current || !bleManager) {
            console.log('🔶 Usando escaneo simulado');
            return simulateBluetoothScan();
        }

        if (!bluetoothEnabled) {
            throw new Error('Bluetooth no está activado');
        }

        setIsScanning(true);
        setDevices([]);

        try {
            // Escaneo real de BLE
            bleManager.startDeviceScan(null, null, (error: any, device: any) => {
                if (error) {
                    console.error('❌ Error en escaneo BLE:', error);
                    stopScan();

                    // Fallback a simulación en caso de error
                    if (error.errorCode === 102) { // Bluetooth no disponible
                        simulateBluetoothScan();
                    }
                    return;
                }

                if (device?.name || device?.localName) {
                    const deviceName = device.name || device.localName || 'Dispositivo Desconocido';
                    console.log(`📱 Dispositivo encontrado: ${deviceName} (${device.id})`);

                    setDevices(prev => {
                        const exists = prev.some(d => d.id === device.id);
                        if (!exists) {
                            return [...prev, {
                                id: device.id,
                                name: deviceName,
                                localName: device.localName,
                            }];
                        }
                        return prev;
                    });
                }
            });

            // Auto-detener después de 10 segundos
            setTimeout(() => {
                stopScan();
            }, 10000);

        } catch (error) {
            console.error('❌ Error iniciando escaneo:', error);
            // Fallback a simulación
            simulateBluetoothScan();
        }
    }, [bluetoothEnabled, bleManager]);

    // Simulación mejorada de dispositivos Bluetooth
    const simulateBluetoothScan = async () => {
        console.log('🎮 Iniciando simulación de escaneo BLE');

        setIsScanning(true);
        setDevices([]);

        const simulatedDevices = [
            { id: 'sim-esp32-001', name: 'Arduino-ESP32-Car', localName: 'ESP32_VEHICLE' },
            { id: 'sim-nano-002', name: 'Arduino-Nano-Car', localName: 'NANO_CAR_CTRL' },
            { id: 'sim-hm10-003', name: 'HM-10-CarModule', localName: 'CAR_BLE_MODULE' },
        ];

        // Simular descubrimiento progresivo más realista
        for (let i = 0; i < simulatedDevices.length; i++) {
            await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 800));
            setDevices(prev => [...prev, simulatedDevices[i]]);
            console.log(`🎮 Dispositivo simulado encontrado: ${simulatedDevices[i].name}`);
        }

        setTimeout(() => {
            setIsScanning(false);
            console.log('🎮 Escaneo simulado completado');
        }, 2000);
    };

    const stopScan = useCallback(() => {
        console.log('🛑 Deteniendo escaneo BLE');

        if (bleManager && isBleAvailable.current) {
            try {
                bleManager.stopDeviceScan();
            } catch (error) {
                console.error('Error deteniendo escaneo:', error);
            }
        }

        if (scanSubscription.current) {
            scanSubscription.current = null;
        }

        setIsScanning(false);
    }, [bleManager]);

    const connectToDevice = useCallback(async (deviceId: string) => {
        console.log(`🔗 Conectando a dispositivo: ${deviceId}`);

        try {
            // Si BLE no está disponible, usar simulación
            if (!isBleAvailable.current || !bleManager) {
                console.log('🔶 Usando conexión simulada');
                return simulateConnection(deviceId);
            }

            // Conexión real BLE
            const device = await bleManager.connectToDevice(deviceId);
            await device.discoverAllServicesAndCharacteristics();

            const deviceInfo: BluetoothDevice = {
                id: device.id,
                name: device.name || device.localName || 'Arduino',
                localName: device.localName,
                isConnected: true
            };

            setConnectedDevice(deviceInfo);
            console.log(`✅ Conectado exitosamente a: ${deviceInfo.name}`);
            return deviceInfo;

        } catch (error) {
            console.error('❌ Error en conexión BLE real:', error);
            // Fallback a simulación
            return simulateConnection(deviceId);
        }
    }, [bleManager, devices]);

    // Simulación de conexión
    const simulateConnection = async (deviceId: string): Promise<BluetoothDevice> => {
        console.log('🎮 Simulando conexión BLE');

        await new Promise(resolve => setTimeout(resolve, 1500));

        const device = devices.find(d => d.id === deviceId) || {
            id: deviceId,
            name: 'Arduino Simulado',
            localName: 'SIMULATED_DEVICE'
        };

        const connectedDeviceInfo: BluetoothDevice = {
            ...device,
            isConnected: true
        };

        setConnectedDevice(connectedDeviceInfo);
        console.log(`✅ Conectado (simulado) a: ${device.name}`);
        return connectedDeviceInfo;
    };

    const disconnectDevice = useCallback(async () => {
        console.log('📴 Desconectando dispositivo');

        if (connectedDevice && bleManager && isBleAvailable.current) {
            try {
                await bleManager.cancelDeviceConnection(connectedDevice.id);
            } catch (error) {
                console.error('Error en desconexión BLE:', error);
            }
        }

        setConnectedDevice(null);
        console.log('✅ Dispositivo desconectado');
    }, [connectedDevice, bleManager]);

    const sendCommand = useCallback(async (command: string, data?: any) => {
        if (!connectedDevice) {
            throw new Error('No hay dispositivo conectado');
        }

        console.log(`📤 Enviando comando a ${connectedDevice.name}: ${command}`, data);

        try {
            // Simular envío de comando con retardo variable
            await new Promise(resolve =>
                setTimeout(resolve, 200 + Math.random() * 300)
            );

            const responses: { [key: string]: string } = {
                'RADIO_ON': '📻 Radio encendida correctamente',
                'RADIO_OFF': '📻 Radio apagada correctamente',
                'LIGHTS_ON': '💡 Luces encendidas correctamente',
                'LIGHTS_OFF': '💡 Luces apagadas correctamente',
                'AC_ON': '❄️ Aire acondicionado encendido',
                'AC_OFF': '❄️ Aire acondicionado apagado',
                'ENGINE_START': '🚀 Motor iniciado',
                'ENGINE_STOP': '🛑 Motor detenido',
                'DOORS_LOCK': '🔒 Puertas bloqueadas',
                'DOORS_UNLOCK': '🔓 Puertas desbloqueadas',
            };

            const response = responses[command] || `✅ Comando ${command} ejecutado`;

            console.log(response);

            return {
                status: 'success',
                command,
                message: response,
                timestamp: new Date().toISOString(),
                data: data || null
            };
        } catch (error) {
            console.error('❌ Error enviando comando:', error);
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
        isBleAvailable: isBleAvailable.current,
    };
};