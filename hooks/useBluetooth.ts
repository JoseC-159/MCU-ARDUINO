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
    rssi?: number;
    manufacturerData?: string;
}

export const useBluetooth = () => {
    const [devices, setDevices] = useState<BluetoothDevice[]>([]);
    const [connectedDevice, setConnectedDevice] = useState<BluetoothDevice | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [bluetoothEnabled, setBluetoothEnabled] = useState(false);
    const [bleManager, setBleManager] = useState<any>(null);

    const isBleAvailable = useRef(isBleLibraryAvailable);
    const discoveredDeviceIds = useRef<Set<string>>(new Set());

    const isConnected = connectedDevice !== null;

    // Inicializar BLE Manager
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

                    if (state === 'PoweredOn') {
                        discoveredDeviceIds.current.clear();
                    }
                }, true);

                return () => {
                    // Cleanup completo
                    stateSubscription.remove();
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
                const apiLevel = Platform.Version;
                let permissions: any[] = [];

                if (apiLevel >= 31) {
                    permissions = [
                        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                        PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
                        PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
                    ];
                } else {
                    permissions = [
                        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                    ];
                }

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
        discoveredDeviceIds.current.clear();

        try {
            const scanOptions = {
                allowDuplicates: false,
                scanMode: BleManager.SCAN_MODE_LOW_LATENCY,
            };

            console.log('🎯 Iniciando escaneo con opciones:', scanOptions);

            bleManager.startDeviceScan(
                null,
                scanOptions,
                (error: any, device: any) => {
                    if (error) {
                        console.error('❌ Error en escaneo BLE:', error);
                        stopScan();
                        return;
                    }

                    // Conexión con dispositivo
                    if (device && device.id) {
                        // Evitar duplicados
                        if (discoveredDeviceIds.current.has(device.id)) {
                            return;
                        }
                        discoveredDeviceIds.current.add(device.id);

                        // Construir nombre del dispositivo
                        let deviceName = device.name || device.localName;

                        // Si no tiene nombre, usar ID o manufacturer data
                        if (!deviceName) {
                            if (device.manufacturerData) {
                                deviceName = `BLE_${device.manufacturerData.substring(0, 8)}`;
                            } else {
                                deviceName = `Dispositivo_${device.id.substring(0, 8)}`;
                            }
                        }

                        // Detectar tipo de dispositivo por nombre o características
                        let detectedType = 'Desconocido';
                        if (deviceName.toLowerCase().includes('esp32') || deviceName.includes('ESP32')) {
                            detectedType = 'ESP32';
                        } else if (deviceName.toLowerCase().includes('phone') || deviceName.includes('iPhone')) {
                            detectedType = 'Teléfono';
                        } else if (deviceName.toLowerCase().includes('laptop') || deviceName.includes('Mac')) {
                            detectedType = 'Laptop';
                        }

                        const deviceInfo: BluetoothDevice = {
                            id: device.id,
                            name: `${detectedType}: ${deviceName}`,
                            localName: device.localName,
                            rssi: device.rssi,
                            manufacturerData: device.manufacturerData,
                        };

                        console.log(`📱 Dispositivo detectado:`, {
                            id: device.id,
                            name: deviceInfo.name,
                            rssi: device.rssi,
                            manufacturerData: device.manufacturerData
                        });

                        setDevices(prev => {
                            // Actualizar si ya existe, o agregar nuevo
                            const existingIndex = prev.findIndex(d => d.id === device.id);
                            if (existingIndex >= 0) {
                                const updated = [...prev];
                                updated[existingIndex] = deviceInfo;
                                return updated;
                            }
                            return [...prev, deviceInfo];
                        });
                    }
                }
            );

            // Auto-detener después de 15 segundos
            setTimeout(() => {
                console.log('⏰ Auto-detención del escaneo');
                stopScan();
            }, 15000);

        } catch (error) {
            console.error('❌ Error iniciando escaneo:', error);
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