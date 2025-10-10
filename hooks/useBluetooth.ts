import { useState, useCallback, useEffect } from 'react';
import { BleManager, Device, State } from 'react-native-ble-plx';
import { Platform, PermissionsAndroid } from 'react-native';

export interface BluetoothDevice {
    id: string;
    name: string;
    isConnected?: boolean;
}

const ARDUINO_SERVICE_UUID = '12345678-1234-1234-1234-123456789012';
const ARDUINO_CHARACTERISTIC_UUID = '12345678-1234-1234-1234-123456789013';

export const useBluetooth = () => {
    const [devices, setDevices] = useState<BluetoothDevice[]>([]);
    const [connectedDevice, setConnectedDevice] = useState<BluetoothDevice | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [bluetoothEnabled, setBluetoothEnabled] = useState(false);
    const [bleManager] = useState(new BleManager());

    const isConnected = connectedDevice !== null;

    useEffect(() => {
        const subscription = bleManager.onStateChange((state) => {
            setBluetoothEnabled(state === State.PoweredOn);
        }, true);

        return () => {
            subscription.remove();
            bleManager.destroy();
        };
    }, [bleManager]);

    const requestPermissions = async (): Promise<boolean> => {
        if (Platform.OS === 'android') {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                {
                    title: 'Permiso de Localización',
                    message: 'Esta app necesita acceso a la ubicación para Bluetooth',
                    buttonNeutral: 'Preguntar después',
                    buttonNegative: 'Cancelar',
                    buttonPositive: 'OK',
                }
            );
            return granted === PermissionsAndroid.RESULTS.GRANTED;
        }
        return true;
    };

    const scanDevices = useCallback(async () => {
        const hasPermissions = await requestPermissions();
        if (!hasPermissions) {
            throw new Error('Permisos de ubicación denegados');
        }

        if (!bluetoothEnabled) {
            throw new Error('Bluetooth no está activado');
        }

        setIsScanning(true);
        setDevices([]);

        bleManager.startDeviceScan(null, null, (error, device) => {
            if (error) {
                console.error('Error escaneando:', error);
                stopScan();
                return;
            }

            if (device?.name) {
                setDevices(prev => {
                    if (!prev.some(d => d.id === device.id)) {
                        return [...prev, {
                            id: device.id,
                            name: device.name || 'Dispositivo Desconocido',
                        }];
                    }
                    return prev;
                });
            }
        });

        setTimeout(() => stopScan(), 10000);
    }, [bluetoothEnabled]);

    const stopScan = useCallback(() => {
        bleManager.stopDeviceScan();
        setIsScanning(false);
    }, []);

    const connectToDevice = useCallback(async (deviceId: string) => {
        try {
            const device = await bleManager.connectToDevice(deviceId);
            await device.discoverAllServicesAndCharacteristics();

            const deviceInfo: BluetoothDevice = {
                id: device.id,
                name: device.name || 'Arduino',
                isConnected: true
            };

            setConnectedDevice(deviceInfo);
            return deviceInfo;
        } catch (error) {
            throw new Error(`Error conectando: ${error}`);
        }
    }, []);

    const disconnectDevice = useCallback(async () => {
        if (connectedDevice) {
            await bleManager.cancelDeviceConnection(connectedDevice.id);
            setConnectedDevice(null);
        }
    }, [connectedDevice]);

    const sendCommand = useCallback(async (command: string) => {
        if (!connectedDevice) {
            throw new Error('No hay dispositivo conectado');
        }

        // Implementación real con BLE
        // (Necesitaría los UUIDs reales del Arduino antes de procederr)

        return { status: 'success', command };
    }, [connectedDevice]);

    return {
        devices,
        connectedDevice,
        isScanning,
        bluetoothEnabled,
        scanDevices,
        stopScan,
        connectToDevice,
        disconnectDevice,
        sendCommand,
        isConnected,
    };
};