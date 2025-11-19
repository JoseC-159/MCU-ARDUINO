import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Alert, Platform } from 'react-native';

interface AlertContextType {
    showAlert: (title: string, message: string, buttons?: any[]) => void;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const AlertProvider: React.FC<{children: ReactNode}> = ({ children }) => {
    const showAlert = (title: string, message: string, buttons: any[] = [{ text: 'OK' }]) => {
        if (Platform.OS === 'web') {
            // Usar confirm nativo del navegador
            const result = window.confirm(`${title}\n\n${message}`);

            if (result) {
                // Ejecutar el callback del primer botón de confirmación
                const confirmButton = buttons.find(btn => btn.style !== 'cancel');
                confirmButton?.onPress?.();
            } else {
                // Ejecutar callback del botón cancelar
                const cancelButton = buttons.find(btn => btn.style === 'cancel');
                cancelButton?.onPress?.();
            }
        } else {
            // Usar Alert nativo de React Native en móvil
            Alert.alert(title, message, buttons);
        }
    };

    return (
        <AlertContext.Provider value={{ showAlert }}>
            {children}
        </AlertContext.Provider>
    );
};

export const useAlert = () => {
    const context = useContext(AlertContext);
    if (context === undefined) {
        throw new Error('useAlert must be used within an AlertProvider');
    }
    return context;
};