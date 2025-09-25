import React from 'react';
import RootLayout from '@/components/layout/RootLayout';
import StatusMenuContent from './src/StatusMenu';

const StatusMenuScreen: React.FC =()  => {
    return (
        <RootLayout
            currentScreen="StatusMenu"
            userName="Usuario Ejemplo"
        >
            <StatusMenuContent />
        </RootLayout>
    );
};

export default StatusMenuScreen;