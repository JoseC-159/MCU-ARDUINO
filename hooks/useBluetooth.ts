import { useState, useCallback } from 'react';

export const useBluetooth = () => {
    const [connectedDevice, setConnectedDevice] = useState<any>(null);

    const sendCommand = useCallback(async (command: string) => {
        // Aquí implementarías la lógica real de envío de comandos
        console.log(`Enviando comando: ${command}`);

        // Simulamos un retardo de red
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({ status: 'success', command });
            }, 500);
        });
    }, []);

    return {
        connectedDevice,
        sendCommand,
    };
};

export const connectedDevice = () => {
    return connectedDevice;
}