import React, { useState, useEffect } from 'react';
import { View, ScrollView, Text, Alert } from 'react-native';
import { styles } from './styles';
import { useNotificationContext } from '@/contexts/NotificationContext';
import MaintenanceProgressBar from '@/components/arduino/MaintenanceProgressBar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ConnectionStatus from "@/components/Connection/connectionStatus";
import {useConnectionManager} from "@/hooks/useConnectionManager";
import ConnectionMethodModal from "@/components/Connection/ConnectionMethodModal";
import BluetoothConnection from "@/components/Connection/BluetoothConnection";
import WifiConnection from "@/components/Connection/WifiConnection";
import DeviceManagementModal from "@/components/Connection/DeviceManagementModal";



// Interfaces para los datos de mantenimiento
interface MaintenanceItem {
    id: string;
    title: string;
    currentValue: number;
    maxValue: number;
    unit: string;
    recommendedInterval: number;
    lastMaintenanceDate?: Date;
}

const StatusMenu: React.FC = () => {
    const insets = useSafeAreaInsets();
    const [showManagementModal, setShowManagementModal] = useState(false);
    const [vehicleData, setVehicleData] = useState({
        totalKm: 12570,
        lastUpdate: new Date(),
    });
    const {
        notifications,
        addNotification
    } = useNotificationContext();

    const {
        connectedDevice,
        isConnected,
        connectionType,
        selectedMethod,
        showMethodModal,
        openConnectionModal,
        closeConnectionModal,
        selectConnectionMethod,
        handleConnected,
    } = useConnectionManager();

    // Datos de mantenimiento (en una app real, estos vendrían de una API o base de datos)
    const [maintenanceItems, setMaintenanceItems] = useState<MaintenanceItem[]>([
        {
            id: '1',
            title: 'Cambio de Aceite',
            currentValue: 12570,
            maxValue: 15000,
            unit: 'km',
            recommendedInterval: 15000,
            lastMaintenanceDate: new Date('2023-11-01'),
        },
        {
            id: '2',
            title: 'Filtro de Aire',
            currentValue: 12570,
            maxValue: 20000,
            unit: 'km',
            recommendedInterval: 20000,
            lastMaintenanceDate: new Date('2023-08-15'),
        },
        {
            id: '3',
            title: 'Bujías',
            currentValue: 12570,
            maxValue: 30000,
            unit: 'km',
            recommendedInterval: 30000,
            lastMaintenanceDate: new Date('2023-05-20'),
        },
        {
            id: '4',
            title: 'Filtro de Combustible',
            currentValue: 12570,
            maxValue: 40000,
            unit: 'km',
            recommendedInterval: 40000,
            lastMaintenanceDate: new Date('2023-02-10'),
        },
        {
            id: '5',
            title: 'Líquido de Frenos',
            currentValue: 12570,
            maxValue: 60000,
            unit: 'km',
            recommendedInterval: 60000,
            lastMaintenanceDate: new Date('2022-12-05'),
        },
    ]);

    // Verificar mantenimientos y generar notificaciones
    useEffect(() => {
        maintenanceItems.forEach(item => {
            const percentage = (item.currentValue / item.maxValue) * 100;

            // Notificación al llegar al 100%
            if (percentage >= 100) {
                const existingNotification = notifications.find(
                    n => n.maintenanceItemId === item.id && n.type === 'maintenance'
                );

                if (!existingNotification) {
                    addNotification({
                        title: '⚠️ Mantenimiento Requerido',
                        message: `Es hora de realizar el mantenimiento de: ${item.title}`,
                        type: 'maintenance',
                        maintenanceItemId: item.id,
                    });
                }
            }

            // Notificación de advertencia al 90%
            else if (percentage >= 90 && percentage < 100) {
                const existingNotification = notifications.find(
                    n => n.maintenanceItemId === item.id && n.type === 'warning'
                );

                if (!existingNotification) {
                    addNotification({
                        title: '📢 Mantenimiento Próximo',
                        message: `${item.title} requerirá mantenimiento pronto`,
                        type: 'warning',
                        maintenanceItemId: item.id,
                    });
                }
            }
        });
    }, [maintenanceItems, notifications, addNotification]);

    // Simular recepción de datos del Arduino
    useEffect(() => {
        if (connectedDevice) {
            // En el caso real aquí debo implementar la suscripción a los datos del sensor
            const interval = setInterval(() => {
                // Simular actualización de kilometraje (1km cada 30 segundos para demostración)
                setVehicleData(prev => ({
                    totalKm: prev.totalKm + 3,
                    lastUpdate: new Date(),
                }));

                // Actualizar todos los items de mantenimiento
                setMaintenanceItems(prev => prev.map(item => ({
                    ...item,
                    currentValue: item.currentValue + 1
                })));
            }, 10000); // Actualizar cada 10 segundos

            return () => clearInterval(interval);
        }
    }, [connectedDevice]);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const handleResetMaintenance = (id: string) => {
        Alert.alert(
            'Reiniciar Mantenimiento',
            '¿Estás seguro de que quieres reiniciar el contador de mantenimiento?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Reiniciar',
                    style: 'destructive',
                    onPress: () => {
                        setMaintenanceItems(prev => prev.map(item =>
                            item.id === id
                                ? {
                                    ...item,
                                    currentValue: 0,
                                    lastMaintenanceDate: new Date()
                                }
                                : item
                        ));
                        Alert.alert('Éxito', 'Contador de mantenimiento reiniciado');
                    }
                },
            ]
        );
    };

    return (
        <View style={[styles.container,
            {
                paddingTop: insets.top,
                paddingBottom: insets.bottom,
                paddingLeft: insets.left,
                paddingRight: insets.right,
            }
        ]}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>Estado del Vehículo</Text>
                    <View style={styles.connectionSection}>
                        <ConnectionStatus
                            isConnected={isConnected}
                            connectionType={connectionType}
                            deviceName={connectedDevice?.name}
                            onConnectPress={openConnectionModal}
                            onManagePress={() => {setShowManagementModal(true)}}
                        />
                    </View>
                    <Text style={styles.subtitle}>
                        {connectedDevice
                            ? `Kilómetros registrados: ${vehicleData.totalKm} km`
                            : 'Dispositivo no conectado'}
                    </Text>
                    <Text style={styles.updateText}>
                        Última actualización: {vehicleData.lastUpdate.toLocaleTimeString()}
                    </Text>
                </View>

                <View style={styles.maintenanceList}>
                    <Text style={styles.sectionTitle}>Próximos Mantenimientos</Text>

                    {maintenanceItems.map(item => (
                        <MaintenanceProgressBar
                            key={item.id}
                            title={item.title}
                            currentValue={item.currentValue}
                            maxValue={item.maxValue}
                            unit={item.unit}
                            recommendedInterval={item.recommendedInterval}
                            warningThreshold={85}
                        />
                    ))}
                </View>

                <View style={styles.actions}>
                    <Text style={styles.helpText}>
                        Los intervalos de mantenimiento están basados en las recomendaciones
                        generales del fabricante. Consulta el manual específico de tu vehículo
                        para intervalos exactos.
                    </Text>
                </View>
            </ScrollView>

            {/* Modal de Selección de Método */}
            <ConnectionMethodModal
                visible={showMethodModal}
                onClose={closeConnectionModal}
                onSelectMethod={selectConnectionMethod}
            />

            {/* Modal de Conexión Bluetooth */}
            <BluetoothConnection
                visible={selectedMethod === 'bluetooth'}
                onClose={closeConnectionModal}
                onConnected={handleConnected}
            />

            {/* Modal de Conexión WiFi */}
            <WifiConnection
                visible={selectedMethod === 'wifi'}
                onClose={closeConnectionModal}
                onConnected={handleConnected}
            />
        </View>
    );
};

export default StatusMenu;