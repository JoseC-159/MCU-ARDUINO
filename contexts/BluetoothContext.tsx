import React, { createContext, useContext, ReactNode } from 'react';
import { useBluetooth } from '@/hooks/useBluetoothTest';

const BluetoothContext = createContext<ReturnType<typeof useBluetooth> | undefined>(undefined);

export const BluetoothProvider: React.FC<{children: ReactNode}> = ({ children }) => {
    const bluetoothState = useBluetooth();

    return (
        <BluetoothContext.Provider value={bluetoothState}>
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