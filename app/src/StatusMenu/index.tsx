import React, { useState, useEffect } from 'react';
import {
    View,
    ScrollView,
    Text,
    Alert,
    ActivityIndicator,
    RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './styles';
import { useNotificationContext } from '@/contexts/NotificationContext';
import MaintenanceProgressBar from '@/components/arduino/MaintenanceProgressBar';
import { useBluetoothContext } from '@/contexts/BluetoothContext';
import { useMaintenanceData } from '@/hooks/useMaintenanceData';

const StatusMenu: React.FC = () => {
    const [vehicleData, setVehicleData] = useState({
        totalKm: 12570,
        lastUpdate: new Date(),
        purchaseDate: new Date('2023-01-01'),
    });

    const { addNotification } = useNotificationContext();
    const { connectedDevice } = useBluetoothContext();

    const { maintenanceItems, loading, error, refreshData } = useMaintenanceData(
        vehicleData.totalKm,
        vehicleData.purchaseDate
    );

    // Simular recepción de datos del Arduino
    useEffect(() => {
        if (connectedDevice) {
            const interval = setInterval(() => {
                setVehicleData(prev => ({
                    ...prev,
                    totalKm: prev.totalKm + 1,
                    lastUpdate: new Date(),
                }));
            }, 10000);

            return () => clearInterval(interval);
        }
    }, [connectedDevice]);

    // Generar notificaciones - CORREGIDO
    useEffect(() => {
        maintenanceItems.forEach(item => {
            if (item.status === 'critical') {
                addNotification({
                    title: '🚨 Mantenimiento Crítico',
                    message: `${item.componente} requiere mantenimiento inmediato`,
                    type: 'critical', // AHORA 'critical' es válido
                    maintenanceItemId: item.id,
                });
            } else if (item.status === 'warning') {
                addNotification({
                    title: '⚠️ Mantenimiento Próximo',
                    message: `${item.componente} requerirá mantenimiento pronto`,
                    type: 'warning', // 'warning' ya era válido
                    maintenanceItemId: item.id,
                });
            }
        });
    }, [maintenanceItems, addNotification]);

    const handleMaintenancePress = (item: any) => {
        Alert.alert(
            `Detalles de ${item.componente}`,
            `Sistema: ${item.sistema}\n\n` +
            `Acción recomendada: ${item.recommendedAction}\n\n` +
            `Próximo mantenimiento:\n` +
            `• Kilometraje: ${item.nextMaintenanceKm.toLocaleString('es-ES')} km\n` +
            `• Fecha: ${item.nextMaintenanceDate.toLocaleDateString('es-ES')}\n\n` +
            `Observaciones: ${item.observaciones || 'Ninguna'}`,
            [{ text: 'Entendido', style: 'default' }]
        );
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#3498db" />
                    <Text style={styles.loadingText}>Cargando datos de mantenimiento...</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                contentContainerStyle={styles.content}
                refreshControl={
                    <RefreshControl
                        refreshing={loading}
                        onRefresh={refreshData}
                        colors={['#3498db']}
                    />
                }
            >
                <View style={styles.header}>
                    <Text style={styles.title}>Estado del Vehículo</Text>
                    <Text style={styles.subtitle}>
                        {connectedDevice
                            ? `Conectado - ${vehicleData.totalKm.toLocaleString('es-ES')} km`
                            : 'Dispositivo no conectado'}
                    </Text>
                    <Text style={styles.updateText}>
                        Última actualización: {vehicleData.lastUpdate.toLocaleTimeString('es-ES')}
                    </Text>
                    {error && (
                        <Text style={styles.errorText}>{error}</Text>
                    )}
                </View>

                <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>
                            {maintenanceItems.filter(item => item.status === 'critical').length}
                        </Text>
                        <Text style={styles.statLabel}>Críticos</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>
                            {maintenanceItems.filter(item => item.status === 'warning').length}
                        </Text>
                        <Text style={styles.statLabel}>Advertencias</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>
                            {maintenanceItems.filter(item => item.status === 'ok').length}
                        </Text>
                        <Text style={styles.statLabel}>En Orden</Text>
                    </View>
                </View>

                <View style={styles.maintenanceList}>
                    <Text style={styles.sectionTitle}>Estado de Componentes</Text>

                    {maintenanceItems.map(item => (
                        <MaintenanceProgressBar
                            key={item.id}
                            title={item.componente}
                            sistema={item.sistema}
                            currentKm={item.currentKm}
                            currentMonths={item.currentMonths}
                            nextMaintenanceKm={item.nextMaintenanceKm}
                            nextMaintenanceDate={item.nextMaintenanceDate}
                            progressKm={item.progressKm}
                            progressMonths={item.progressMonths}
                            status={item.status}
                            recommendedAction={item.recommendedAction}
                            observaciones={item.observaciones}
                            onPress={() => handleMaintenancePress(item)}
                        />
                    ))}
                </View>

                <View style={styles.helpSection}>
                    <Text style={styles.helpTitle}>Información de Mantenimiento</Text>
                    <Text style={styles.helpText}>
                        Los intervalos de mantenimiento están basados en las tablas oficiales
                        de fabricante y consideran tanto el kilometraje como el tiempo transcurrido.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

export default StatusMenu;