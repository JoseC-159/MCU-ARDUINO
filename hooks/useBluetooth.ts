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

import { useState, useCallback, useEffect, useRef } from 'react';
import { Platform, PermissionsAndroid } from 'react-native';
import { BluetoothConfig } from "@/contexts/BluetoothContext";

let BleManager: any = null;
let isBleLibraryAvailable = false;

try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const bleModule = require('react-native-ble-plx');
    BleManager = bleModule.BleManager;
    isBleLibraryAvailable = true;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
} catch (error) {
    console.warn('react-native-ble-plx no disponible');
}

export interface BluetoothDevice {
    id: string;
    name: string;
    isConnected?: boolean;
    localName?: string;
    rssi?: number;
    manufacturerData?: string;
    type?: 'ble' | 'simulated';
}

export const useBluetooth = (bluetoothConfig?: BluetoothConfig) => {
    const [devices, setDevices] = useState<BluetoothDevice[]>([]);
    const [connectedDevice, setConnectedDevice] = useState<BluetoothDevice | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [bluetoothEnabled, setBluetoothEnabled] = useState(false);
    const [bleManager, setBleManager] = useState<any>(null);

    const effectiveConfig = bluetoothConfig || {
        serviceUUID: '6e400001-b5a3-f393-e0a9-e50e24dcca9e',
        txCharacteristicUUID: '6e400002-b5a3-f393-e0a9-e50e24dcca9e',
        rxCharacteristicUUID: '6e400003-b5a3-f393-e0a9-e50e24dcca9e',
        useCustomUUIDs: false
    };

    const isBleAvailable = useRef(isBleLibraryAvailable);
    const discoveredDeviceIds = useRef<Set<string>>(new Set());

    const isConnected = connectedDevice !== null;

    // Gestión de conexión BLE
    useEffect(() => {
        if (isBleAvailable.current && BleManager) {
            try {
                const manager = new BleManager();
                setBleManager(manager);

                const stateSubscription = manager.onStateChange((state: string) => {
                    setBluetoothEnabled(state === 'PoweredOn');
                    if (state === 'PoweredOn') discoveredDeviceIds.current.clear();
                }, true);

                return () => {
                    stateSubscription.remove();
                    manager.destroy();
                };
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (error) {
                isBleAvailable.current = false;
                setBluetoothEnabled(true);
            }
        } else {
            setBluetoothEnabled(true);
        }
    }, []);

    // Solicitar permisos para activar bluetooth
    const requestPermissions = async (): Promise<boolean> => {
        if (!isBleAvailable.current) return true;

        if (Platform.OS === 'android') {
            try {
                const apiLevel = Platform.Version;
                const permissions = apiLevel >= 31 ? [
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                    PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
                    PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
                ] : [
                    PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                ];

                const results = await PermissionsAndroid.requestMultiple(permissions);
                return Object.values(results).every(
                    result => result === PermissionsAndroid.RESULTS.GRANTED
                );
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (error) {
                return false;
            }
        }
        return true;
    };

    // Escanear dispositivos bluetooth
    const scanDevices = useCallback(async () => {
        const hasPermissions = await requestPermissions();
        if (!hasPermissions) throw new Error('Permisos de Bluetooth denegados');

        // Para debugging: Dispositivos de simulación
        if (!isBleAvailable.current || !bleManager) {
            return simulateBluetoothScan();
        }

        if (!bluetoothEnabled) throw new Error('Bluetooth no está activado');

        setIsScanning(true);
        setDevices([]);
        discoveredDeviceIds.current.clear();

        try {
            await scanBLEDevices();
            setTimeout(() => stopScan(), 15000);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            simulateBluetoothScan();
        }
    }, [bluetoothEnabled, bleManager]);

    // Escanear dispositivos BLE
    const scanBLEDevices = useCallback(async () => {
        if (!bleManager) return;

        bleManager.startDeviceScan(null, { allowDuplicates: false }, (error: any, device: any) => {
            if (error) return;

            if (device?.id && !discoveredDeviceIds.current.has(device.id)) {
                discoveredDeviceIds.current.add(device.id);

                let deviceName = device.name || device.localName;
                if (!deviceName) {
                    deviceName = device.manufacturerData
                        ? `BLE_${device.manufacturerData.substring(0, 8)}`
                        : `Dispositivo_${device.id.substring(0, 8)}`;
                }

                const deviceInfo: BluetoothDevice = {
                    id: device.id,
                    name: `[BLE] ${deviceName}`,
                    localName: device.localName,
                    rssi: device.rssi,
                    manufacturerData: device.manufacturerData,
                    type: 'ble'
                };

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
        });

        setTimeout(() => bleManager?.stopDeviceScan(), 10000);
    }, [bleManager]);

    // Para debugging: escanear dispositivos simulados
    const simulateBluetoothScan = async () => {
        setIsScanning(true);
        setDevices([]);

        const simulatedDevices = [
            { id: 'sim-esp32-001', name: '[BLE] ESP32: Arduino-ESP32-Car', type: 'simulated' as const },
        ];

        for (const device of simulatedDevices) {
            await new Promise(resolve => setTimeout(resolve, 800));
            setDevices(prev => [...prev, device]);
        }

        setTimeout(() => setIsScanning(false), 2000);
    };

    // Detener Escaneo
    const stopScan = useCallback(() => {
        bleManager?.stopDeviceScan();
        setIsScanning(false);
    }, [bleManager]);

    // Conectar a un dispositivo
    const connectToDevice = useCallback(async (deviceId: string) => {
        const device = devices.find(d => d.id === deviceId);
        const deviceType = device?.type;

        try {
            if (deviceType === 'ble') {
                if (!isBleAvailable.current || !bleManager) return simulateConnection(deviceId);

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
                return deviceInfo;
            } else {
                return simulateConnection(deviceId);
            }
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            return simulateConnection(deviceId);
        }
    }, [bleManager, devices]);

    // Para debugging: Simular conexión
    const simulateConnection = async (deviceId: string): Promise<BluetoothDevice> => {
        await new Promise(resolve => setTimeout(resolve, 1500));

        const device = devices.find(d => d.id === deviceId) || {
            id: deviceId,
            name: 'Arduino Simulado',
            type: 'simulated' as const
        };

        const connectedDeviceInfo: BluetoothDevice = { ...device, isConnected: true };
        setConnectedDevice(connectedDeviceInfo);
        return connectedDeviceInfo;
    };

    // Desconectar dispositivo conectado desde BLE
    const disconnectDevice = useCallback(async () => {
        if (connectedDevice && connectedDevice.type === 'ble' && bleManager && isBleAvailable.current) {
            try {
                await bleManager.cancelDeviceConnection(connectedDevice.id);
            } catch (error) {
                console.error('Error en desconexión BLE:', error);
            }
        }
        setConnectedDevice(null);
    }, [connectedDevice, bleManager]);

    // Enviar comandos al arduino
    const sendCommand = useCallback(async (command: string, data?: any) => {
        if (!connectedDevice) throw new Error('No hay dispositivo conectado');

        try {
            const doorCommands = { 'LOCK': 'LOCK', 'UNLOCK': 'UNLOCK' };
            const doorResponses = {
                'LOCK': '🔒 Puertas bloqueadas correctamente',
                'UNLOCK': '🔓 Puertas desbloqueadas correctamente'
            };

            const doorCommand = doorCommands[command as keyof typeof doorCommands];
            if (doorCommand) {
                if (connectedDevice.type === 'ble' && bleManager && isBleAvailable.current) {
                    await sendBLECommand(doorCommand, effectiveConfig, data);
                } else {
                    await new Promise(resolve => setTimeout(resolve, 500));
                }

                return {
                    status: 'success',
                    command: doorCommand,
                    message: doorResponses[command as keyof typeof doorResponses],
                    timestamp: new Date().toISOString(),
                    data: data || null
                };
            }

            // Para otros comandos, solo simulación (WIP)
            await new Promise(resolve => setTimeout(resolve, 300));

            return {
                status: 'success',
                command,
                message: `Comando ${command} simulado`,
                timestamp: new Date().toISOString(),
                data: data || null
            };
        } catch (error) {
            throw new Error(`No se pudo enviar el comando: ${error}`);
        }
    }, [connectedDevice, bleManager, effectiveConfig]);

    // Enviar comando desde BLE
    const sendBLECommand = async (command: string, config: BluetoothConfig, data?: any) => {
        if (!connectedDevice || !bleManager) throw new Error('BLE no disponible');

        try {
            const device = await bleManager.connectToDevice(connectedDevice.id);
            await device.discoverAllServicesAndCharacteristics();
            const services = await device.services();

            let targetService = services.find((s: any) =>
                s.uuid.toLowerCase() === config.serviceUUID.toLowerCase()
            ) || services.find((s: any) =>
                s.uuid.toLowerCase() === '6e400001-b5a3-f393-e0a9-e50e24dcca9e'
            );

            if (!targetService) throw new Error('No se encontró un servicio BLE compatible');

            const characteristics = await targetService.characteristics();
            let targetCharacteristic = characteristics.find((c: any) =>
                c.uuid.toLowerCase() === config.txCharacteristicUUID.toLowerCase()
            ) || characteristics.find((c: any) =>
                c.uuid.toLowerCase() === '6e400002-b5a3-f393-e0a9-e50e24dcca9e'
            ) || characteristics.find((c: any) =>
                c.isWritableWithResponse || c.wisWritableWithoutResponse
            );

            if (!targetCharacteristic) throw new Error('No se encontró una característica para enviar comandos');

            await sendCommandToCharacteristic(targetCharacteristic, command, data);
        } catch (error) {
            throw error;
        }
    };

    // Enviar comando con formato especial
    const sendCommandToCharacteristic = async (characteristic: any, command: string, data?: any) => {
        try {
            const message = command + '\n';
            const bytes = Array.from(message).map(char => char.charCodeAt(0));
            const byteArray = new Uint8Array(bytes);

            let base64Data;
            if (typeof btoa !== 'undefined') {
                const binaryString = String.fromCharCode(...byteArray);
                base64Data = btoa(binaryString);
            } else {
                base64Data = Buffer.from(byteArray).toString('base64');
            }

            await characteristic.writeWithResponse(base64Data);
        } catch (error) {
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
    };
};