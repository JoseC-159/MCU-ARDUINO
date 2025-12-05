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

import {useCallback, useState} from 'react';

export interface WifiDevice {
    id: string;
    ip: string;
    name: string;
    isConnected: boolean;
}

export const useWifi = () => {
    const [connectedDevice, setConnectedDevice] = useState<WifiDevice | null>(null);
    const [isConnecting, setIsConnecting] = useState(false);

    // Conectar a dispositivo WiFi (Arduino con módulo WiFi)
    const connectToDevice = useCallback(async (ip: string, port: number = 80) => {
        setIsConnecting(true);

        try {
            // Verificar si el dispositivo está disponible
            const response = await fetch(`http://${ip}:${port}/status`, {
                method: 'GET'
            });

            if (response.ok) {
                const deviceId = `WIFI-${ip.replace(/\./g, '-')}-${port}`;

                const device: WifiDevice = {
                    id: deviceId,
                    ip,
                    name: `Arduino-${ip}`,
                    isConnected: true,
                };

                setConnectedDevice(device);
                setIsConnecting(false);
                return device;
            } else {
                throw new Error('Dispositivo no respondió correctamente');
            }
        } catch (error) {
            setIsConnecting(false);
            console.error('Error conectando via WiFi:', error);
            throw new Error(`No se pudo conectar al dispositivo: ${error}`);
        }
    }, []);

    // Desconectar dispositivo WiFi
    const disconnectDevice = useCallback(async () => {
        setConnectedDevice(null);
    }, []);

    // Enviar comando via HTTP
    const sendCommand = useCallback(async (command: string, data?: any) => {
        if (!connectedDevice) {
            throw new Error('No hay dispositivo conectado');
        }

        try {
            const response = await fetch(`http://${connectedDevice.ip}/command`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    command,
                    data,
                    timestamp: Date.now(),
                }),
            });

            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error enviando comando WiFi:', error);
            throw new Error(`No se pudo enviar el comando: ${error}`);
        }
    }, [connectedDevice]);

    return {
        connectedDevice,
        isConnecting,
        connectToDevice,
        disconnectDevice,
        sendCommand,
    };
};