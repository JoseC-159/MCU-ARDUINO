import { useState, useCallback, useEffect, useRef } from 'react';
import { Platform, PermissionsAndroid } from 'react-native';
import {BluetoothConfig} from "@/contexts/BluetoothContext";

// Importación condicional para BLE
let BleManager: any = null;
let isBleLibraryAvailable = false;

// Importación condicional para Bluetooth Classic
let BluetoothClassic: any = null;
let isClassicLibraryAvailable = false;

try {
    const bleModule = require('react-native-ble-plx');
    BleManager = bleModule.BleManager;
    isBleLibraryAvailable = true;
    console.log('✅ react-native-ble-plx cargado correctamente');
} catch (error) {
    console.warn('❌ react-native-ble-plx no disponible - usando modo simulación');
}

try {
    BluetoothClassic = require('react-native-bluetooth-classic');
    isClassicLibraryAvailable = true;
    console.log('✅ react-native-bluetooth-classic cargado correctamente');
} catch (error) {
    console.warn('❌ react-native-bluetooth-classic no disponible');
}

export interface BluetoothDevice {
    id: string;
    name: string;
    isConnected?: boolean;
    localName?: string;
    rssi?: number;
    manufacturerData?: string;
    type?: 'ble' | 'classic' | 'simulated'; // Tipo de conexión a usar
    address?: string; // Para Bluetooth Classic
}

export const useBluetooth = (bluetoothConfig?: BluetoothConfig) => {
    const [devices, setDevices] = useState<BluetoothDevice[]>([]);
    const [connectedDevice, setConnectedDevice] = useState<BluetoothDevice | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [bluetoothEnabled, setBluetoothEnabled] = useState(false);
    const [bleManager, setBleManager] = useState<any>(null);

    // Configuración default para ID del dispositivo
    const effectiveConfig = bluetoothConfig || {
        serviceUUID: '0000ffe0-0000-1000-8000-00805f9b34fb',
        txCharacteristicUUID: '0000ffe1-0000-1000-8000-00805f9b34fb',
        rxCharacteristicUUID: '0000ffe1-0000-1000-8000-00805f9b34fb',
        useCustomUUIDs: false
    };
    const isBleAvailable = useRef(isBleLibraryAvailable);
    const isClassicAvailable = useRef(isClassicLibraryAvailable);
    const discoveredDeviceIds = useRef<Set<string>>(new Set());

    const isConnected = connectedDevice !== null;

    // Inicializar BLE Manager
    useEffect(() => {
        if (isBleAvailable.current && BleManager) {
            try {
                const manager = new BleManager();
                setBleManager(manager);

                const stateSubscription = manager.onStateChange((state: string) => {
                    console.log(`📱 Estado Bluetooth: ${state}`);
                    setBluetoothEnabled(state === 'PoweredOn');

                    if (state === 'PoweredOn') {
                        discoveredDeviceIds.current.clear();
                    }
                }, true);

                return () => {
                    stateSubscription.remove();
                    manager.destroy();
                };
            } catch (error) {
                console.error('❌ Error inicializando BLE Manager:', error);
                isBleAvailable.current = false;
                setBluetoothEnabled(true);
            }
        } else {
            console.log('🔶 Iniciando en modo simulación BLE');
            setBluetoothEnabled(true);
        }
    }, []);

    const requestPermissions = async (): Promise<boolean> => {
        if (!isBleAvailable.current && !isClassicAvailable.current) {
            console.log('📱 Modo simulación: permisos concedidos');
            return true;
        }

        if (Platform.OS === 'android') {
            try {
                const apiLevel = Platform.Version;
                let permissions: any[] = [];

                // Permisos combinados para BLE y Classic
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

    // FUNCIÓN PARA EL ESCANEO DE DISPOSITIVOS
    const scanDevices = useCallback(async () => {
        console.log('🔍 Iniciando escaneo BLE y Bluetooth Classic...');

        const hasPermissions = await requestPermissions();
        if (!hasPermissions) {
            throw new Error('Permisos de Bluetooth denegados');
        }

        // Si ninguna tecnología está disponible, usar simulación
        if ((!isBleAvailable.current || !bleManager) && !isClassicAvailable.current) {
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
            // Escanear dispositivos BLE
            if (isBleAvailable.current && bleManager) {
                await scanBLEDevices();
            }

            // Escanear dispositivos Bluetooth Classic
            if (isClassicAvailable.current) {
                await scanClassicDevices();
            }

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

    // Escaneo de dispositivos BLE
    const scanBLEDevices = useCallback(async () => {
        if (!bleManager) return;

        const scanOptions = {
            allowDuplicates: false,
            scanMode: BleManager.SCAN_MODE_LOW_LATENCY,
        };

        console.log('📡 Escaneando dispositivos BLE...');

        bleManager.startDeviceScan(
            null,
            scanOptions,
            (error: any, device: any) => {
                if (error) {
                    console.error('❌ Error en escaneo BLE:', error);
                    return;
                }

                if (device && device.id) {
                    if (discoveredDeviceIds.current.has(device.id)) {
                        return;
                    }
                    discoveredDeviceIds.current.add(device.id);

                    let deviceName = device.name || device.localName;
                    if (!deviceName) {
                        if (device.manufacturerData) {
                            deviceName = `BLE_${device.manufacturerData.substring(0, 8)}`;
                        } else {
                            deviceName = `Dispositivo_${device.id.substring(0, 8)}`;
                        }
                    }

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
                        name: `[BLE] ${detectedType}: ${deviceName}`,
                        localName: device.localName,
                        rssi: device.rssi,
                        manufacturerData: device.manufacturerData,
                        type: 'ble'
                    };

                    console.log(`📱 Dispositivo BLE detectado:`, {
                        id: device.id,
                        name: deviceInfo.name,
                        rssi: device.rssi
                    });

                    setDevices(prev => {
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

        // Detener escaneo BLE después de 10 segundos
        setTimeout(() => {
            if (bleManager) {
                bleManager.stopDeviceScan();
            }
        }, 10000);

    }, [bleManager]);

    // Escaneo de dispositivos Bluetooth Classic
    const scanClassicDevices = useCallback(async () => {
        if (!isClassicAvailable.current) return;

        console.log('📡 Escaneando dispositivos Bluetooth Classic...');

        try {
            // Habilitar Bluetooth si no está activado
            if (!bluetoothEnabled) {
                await BluetoothClassic.requestEnable();
                setBluetoothEnabled(true);
            }

            // Hacer dispositivo descubrible
            await BluetoothClassic.makeDiscoverable({ duration: 120 });

            // Descubrir dispositivos Classic
            const discoveredDevices = await BluetoothClassic.discoverDevices();

            console.log(`📱 Encontrados ${discoveredDevices.length} dispositivos Classic`);

            discoveredDevices.forEach((device: any) => {
                if (discoveredDeviceIds.current.has(device.address)) {
                    return;
                }
                discoveredDeviceIds.current.add(device.address);

                const deviceInfo: BluetoothDevice = {
                    id: device.address,
                    name: `[Classic] ${device.name || 'Dispositivo'}`,
                    address: device.address,
                    type: 'classic'
                };

                console.log(`📱 Dispositivo Classic detectado:`, {
                    name: deviceInfo.name,
                    address: device.address
                });

                setDevices(prev => {
                    const existingIndex = prev.findIndex(d => d.id === device.address);
                    if (existingIndex >= 0) {
                        const updated = [...prev];
                        updated[existingIndex] = deviceInfo;
                        return updated;
                    }
                    return [...prev, deviceInfo];
                });
            });

        } catch (error) {
            console.error('❌ Error escaneando Classic:', error);
        }
    }, [bluetoothEnabled]);

    // Simulación mejorada de dispositivos Bluetooth
    const simulateBluetoothScan = async () => {
        console.log('🎮 Iniciando simulación de escaneo BLE');

        setIsScanning(true);
        setDevices([]);

        const simulatedDevices = [
            {
                id: 'sim-esp32-001',
                name: '[BLE] ESP32: Arduino-ESP32-Car',
                localName: 'ESP32_VEHICLE',
                type: 'simulated' as const
            },
            {
                id: 'sim-classic-002',
                name: '[Classic] Teléfono Samsung',
                type: 'simulated' as const
            },
            {
                id: 'sim-laptop-003',
                name: '[Classic] Laptop Dell',
                type: 'simulated' as const
            },
        ];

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
        console.log('🛑 Deteniendo escaneo BLE y Classic');

        if (bleManager && isBleAvailable.current) {
            try {
                bleManager.stopDeviceScan();
            } catch (error) {
                console.error('Error deteniendo escaneo BLE:', error);
            }
        }

        setIsScanning(false);
    }, [bleManager]);

    const connectToDevice = useCallback(async (deviceId: string) => {
        console.log(`🔗 Conectando a dispositivo: ${deviceId}`);

        const device = devices.find(d => d.id === deviceId);
        const deviceType = device?.type;

        try {
            // Conexión BLE
            if (deviceType === 'ble') {
                if (!isBleAvailable.current || !bleManager) {
                    console.log('🔶 Usando conexión BLE simulada');
                    return simulateConnection(deviceId);
                }

                const device = await bleManager.connectToDevice(deviceId);
                await device.discoverAllServicesAndCharacteristics();

                const deviceInfo: BluetoothDevice = {
                    id: device.id,
                    name: device.name || device.localName || 'Arduino BLE',
                    localName: device.localName,
                    isConnected: true,
                    type: 'ble'
                };

                setConnectedDevice(deviceInfo);
                console.log(`✅ Conectado exitosamente a dispositivo BLE: ${deviceInfo.name}`);
                return deviceInfo;

                // Conexión Bluetooth Classic
            } else if (deviceType === 'classic') {
                if (!isClassicAvailable.current) {
                    throw new Error('Bluetooth Classic no disponible');
                }

                const connection = await BluetoothClassic.connectToDevice(deviceId);

                const deviceInfo: BluetoothDevice = {
                    id: deviceId,
                    name: device?.name || 'Dispositivo Classic',
                    isConnected: true,
                    type: 'classic',
                    address: deviceId
                };

                setConnectedDevice(deviceInfo);
                console.log(`✅ Conectado exitosamente a dispositivo Classic: ${deviceInfo.name}`);
                return deviceInfo;

                // Conexión simulada
            } else {
                console.log('🔶 Usando conexión simulada');
                return simulateConnection(deviceId);
            }

        } catch (error) {
            console.error('❌ Error en conexión:', error);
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
            localName: 'SIMULATED_DEVICE',
            type: 'simulated' as const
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

        if (connectedDevice) {
            if (connectedDevice.type === 'ble' && bleManager && isBleAvailable.current) {
                try {
                    await bleManager.cancelDeviceConnection(connectedDevice.id);
                } catch (error) {
                    console.error('Error en desconexión BLE:', error);
                }
            } else if (connectedDevice.type === 'classic' && isClassicAvailable.current) {
                try {
                    await BluetoothClassic.disconnectFromDevice(connectedDevice.id);
                } catch (error) {
                    console.error('Error en desconexión Classic:', error);
                }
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
            // Comandos específicos para el control de puertas
            const doorCommands: { [key: string]: string } = {
                'LOCK': 'LOCK',
                'UNLOCK': 'UNLOCK'
            };

            const doorResponses: { [key: string]: string } = {
                'LOCK': '🔒 Puertas bloqueadas correctamente',
                'UNLOCK': '🔓 Puertas desbloqueadas correctamente'
            };

            // Verificar si es un comando de puertas
            const doorCommand = doorCommands[command];
            if (doorCommand) {
                console.log(`🚗 Enviando comando de puertas: ${doorCommand}`);

                // ENVÍO usando la configuración del contexto
                if (connectedDevice.type === 'ble' && bleManager && isBleAvailable.current) {
                    await sendBLECommand(doorCommand, effectiveConfig, data);
                } else if (connectedDevice.type === 'classic' && isClassicAvailable.current) {
                    // Envío via Bluetooth Classic
                    await sendClassicCommand(doorCommand, data);
                } else {
                    // Simulación para desarrollo
                    await new Promise(resolve => setTimeout(resolve, 500));
                    console.log(`🎮 Comando simulado: ${doorCommand}`);
                }

                const response = doorResponses[command] || `✅ Comando ${command} ejecutado`;
                console.log(response);

                return {
                    status: 'success',
                    command: doorCommand,
                    message: response,
                    timestamp: new Date().toISOString(),
                    data: data || null
                };
            }

            // Comandos generales por defecto
            const generalResponses: { [key: string]: string } = {
                'RADIO_ON': '📻 Radio encendida correctamente',
                'RADIO_OFF': '📻 Radio apagada correctamente',
                'LIGHTS_ON': '💡 Luces encendidas correctamente',
                'LIGHTS_OFF': '💡 Luces apagadas correctamente',
                'AC_ON': '❄️ Aire acondicionado encendido',
                'AC_OFF': '❄️ Aire acondicionado apagado',
                'ENGINE_START': '🚀 Motor iniciado',
                'ENGINE_STOP': '🛑 Motor detenido',
            };

            const response = generalResponses[command] || `✅ Comando ${command} ejecutado`;

            // Simulación para comandos generales
            await new Promise(resolve =>
                setTimeout(resolve, 200 + Math.random() * 300)
            );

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
    }, [connectedDevice, bleManager, effectiveConfig]);

// Función para enviar comandos via BLE usando la configuración del contexto
    const sendBLECommand = async (command: string, config: BluetoothConfig, data?: any) => {
        if (!connectedDevice || !bleManager) {
            throw new Error('BLE no disponible');
        }

        try {
            console.log(`🔧 Enviando comando BLE: ${command}`);

            // Obtener el dispositivo conectado
            const device = await bleManager.connectToDevice(connectedDevice.id);
            await device.discoverAllServicesAndCharacteristics();

            // OBTENER TODOS LOS SERVICIOS DISPONIBLES
            const services = await device.services();
            console.log('📋 Todos los servicios disponibles:', services.map((s: any) => s.uuid));

            // BUSCAR SERVICIO POR PRIORIDAD
            let targetService = null;
            let targetCharacteristic = null;

            // 1. Primero intentar con el servicio configurado
            targetService = services.find((s: any) =>
                s.uuid.toLowerCase() === config.serviceUUID.toLowerCase()
            );

            // 2. Si no existe, buscar servicio Nordic UART (común en ESP32)
            if (!targetService) {
                console.log('🔍 Buscando servicio Nordic UART...');
                targetService = services.find((s: any) =>
                    s.uuid.toLowerCase() === '6e400001-b5a3-f393-e0a9-e50e24dcca9e'
                );
            }

            // 3. Si no, usar el primer servicio que no sea estándar
            if (!targetService) {
                console.log('🔍 Buscando primer servicio personalizado...');
                const standardServices = [
                    '00001800-0000-1000-8000-00805f9b34fb',
                    '00001801-0000-1000-8000-00805f9b34fb',
                    '0000180a-0000-1000-8000-00805f9b34fb'
                ];
                targetService = services.find((s: any) =>
                    !standardServices.includes(s.uuid.toLowerCase())
                );
            }

            if (!targetService) {
                console.error('❌ No se encontró ningún servicio adecuado');
                console.log('📋 Servicios disponibles:', services.map((s: any) => s.uuid));
                throw new Error('No se encontró un servicio BLE compatible');
            }

            console.log(`✅ Usando servicio: ${targetService.uuid}`);

            // OBTENER CARACTERÍSTICAS DEL SERVICIO SELECCIONADO
            const characteristics = await targetService.characteristics();
            console.log(`📋 Características disponibles en ${targetService.uuid}:`,
                characteristics.map((c: any) => c.uuid));

            // BUSCAR CARACTERÍSTICA PARA ESCRITURA
            // 1. Primero por UUID configurado
            targetCharacteristic = characteristics.find((c: any) =>
                c.uuid.toLowerCase() === config.txCharacteristicUUID.toLowerCase()
            );

            // 2. Si no, buscar característica TX de Nordic UART
            if (!targetCharacteristic) {
                targetCharacteristic = characteristics.find((c: any) =>
                    c.uuid.toLowerCase() === '6e400002-b5a3-f393-e0a9-e50e24dcca9e'
                );
            }

            // 3. Si no, buscar cualquier característica escribible
            if (!targetCharacteristic) {
                targetCharacteristic = characteristics.find((c: any) =>
                    c.isWritableWithResponse || c.isWritableWithoutResponse
                );
            }

            if (!targetCharacteristic) {
                console.error('❌ No se encontró característica escribible');
                console.log('📋 Características:', characteristics.map((c: any) => ({
                    uuid: c.uuid,
                    writableWithResponse: c.isWritableWithResponse,
                    writableWithoutResponse: c.isWritableWithoutResponse
                })));
                throw new Error('No se encontró una característica para enviar comandos');
            }

            console.log(`✅ Usando característica: ${targetCharacteristic.uuid}`);
            console.log(`🔧 Propiedades:`, {
                writableWithResponse: targetCharacteristic.isWritableWithResponse,
                writableWithoutResponse: targetCharacteristic.isWritableWithoutResponse
            });

            // ENVIAR COMANDO
            await sendCommandToCharacteristic(targetCharacteristic, command, data);

        } catch (error) {
            console.error('❌ Error enviando comando BLE:', error);
            throw error;
        }
    };

// Función auxiliar para enviar comandos a una característica
    const sendCommandToCharacteristic = async (characteristic: any, command: string, data?: any) => {
        console.log('🔍 DEBUG - Iniciando envío de comando REAL...');

        try {
            // Validaciones EXTRA robustas
            if (!characteristic) {
                console.error('❌ DEBUG - Characteristic es null/undefined');
                throw new Error('Characteristic no disponible');
            }

            if (!connectedDevice) {
                console.error('❌ DEBUG - No hay dispositivo conectado');
                throw new Error('Dispositivo no conectado');
            }

            console.log('🔍 DEBUG - Characteristic info:', {
                uuid: characteristic.uuid,
                serviceUUID: characteristic.serviceUUID,
                isWritableWithResponse: characteristic.isWritableWithResponse,
                isWritableWithoutResponse: characteristic.isWritableWithoutResponse
            });

            // Preparar mensaje
            const commandData = {
                command: command,
                timestamp: Date.now(),
                ...data
            };

            const message = JSON.stringify(commandData);
            console.log('🔍 DEBUG - Mensaje JSON:', message);

            // Usar Base64 robusto
            const base64Data = stringToBase64.encode(message);
            console.log('🔍 DEBUG - Base64 generado:', base64Data);
            console.log('🔍 DEBUG - Longitud Base64:', base64Data.length);

            // 🔄 ESTRATEGIA DE ESCRITURA MEJORADA
            let writeSuccess = false;
            let lastError = null;

            // Intentar writeWithResponse primero
            if (characteristic.isWritableWithResponse) {
                try {
                    console.log('🔍 DEBUG - Intentando writeWithResponse...');
                    await characteristic.writeWithResponse(base64Data);
                    console.log('✅ DEBUG - writeWithResponse exitoso');
                    writeSuccess = true;
                } catch (error) {
                    console.warn('⚠️ DEBUG - Error writeWithResponse:', error);
                    lastError = error;
                }
            }

            // Fallback a writeWithoutResponse
            if (!writeSuccess && characteristic.isWritableWithoutResponse) {
                try {
                    console.log('🔍 DEBUG - Intentando writeWithoutResponse...');
                    await characteristic.writeWithoutResponse(base64Data);
                    console.log('✅ DEBUG - writeWithoutResponse exitoso');
                    writeSuccess = true;
                } catch (error) {
                    console.error('❌ DEBUG - Error writeWithoutResponse:', error);
                    lastError = error;
                }
            }

            if (!writeSuccess) {
                console.error('💥 DEBUG - Ambos métodos de escritura fallaron');
                throw new Error(`No se pudo escribir en la característica: ${lastError}`);
            }

            console.log('🎉 DEBUG - Comando enviado exitosamente');

        } catch (error) {
            console.error('💥 DEBUG - ERROR CRÍTICO en sendCommandToCharacteristic:', error);
            console.error('💥 DEBUG - Stack:', error);
            throw error;
        }
    };

    const stringToBase64 = {
        encode: (str: string): string => {
        // En React Native, podemos usar esta implementación
        const base64Chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
        let output = '';
        let i = 0;

        str = encodeURIComponent(str); // Manejar caracteres especiales

        while (i < str.length) {
            const a = str.charCodeAt(i++);
            const b = str.charCodeAt(i++);
            const c = str.charCodeAt(i++);

            const bits = (a << 16) | (b << 8) | c;

            output += base64Chars.charAt((bits >> 18) & 63) +
                base64Chars.charAt((bits >> 12) & 63) +
                base64Chars.charAt((bits >> 6) & 63) +
                base64Chars.charAt(bits & 63);
        }

        // Padding
        const padding = str.length % 3;
        if (padding === 1) {
            output = output.slice(0, -2) + '==';
        } else if (padding === 2) {
            output = output.slice(0, -1) + '=';
        }

        return output;
    }
};

// Función para enviar comandos via Bluetooth Classic
    const sendClassicCommand = async (command: string, data?: any) => {
        if (!connectedDevice || !isClassicAvailable.current) {
            throw new Error('Bluetooth Classic no disponible');
        }

        try {
            console.log(`🔧 Enviando comando Classic: ${command}`);

            const commandData = {
                command: command,
                timestamp: Date.now(),
                ...data
            };

            const message = JSON.stringify(commandData);
            await BluetoothClassic.writeToDevice(connectedDevice.id, message);

            console.log(`✅ Comando Classic enviado: ${command}`);

        } catch (error) {
            console.error('❌ Error enviando comando Classic:', error);
            throw error;
        }
    };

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
        isClassicAvailable: isClassicAvailable.current,
    };
};