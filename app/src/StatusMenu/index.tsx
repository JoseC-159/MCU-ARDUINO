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
    const {
        maintenanceItems,
        vehicleData,
        loading,
        error,
        refreshData,
        updateCurrentKm,
        initializeVehicleData
    } = useMaintenanceData();

    const { addNotification } = useNotificationContext();
    const { connectedDevice } = useBluetoothContext();
    const [refreshing, setRefreshing] = useState(false);

    // Inicializar datos del vehículo (solo funciona la primera vez)
    useEffect(() => {
        const initializeIfNeeded = async () => {
            if (!vehicleData) {
                await initializeVehicleData(0, new Date());
            }
        };
        initializeIfNeeded();
    }, [vehicleData, initializeVehicleData]);


    // Generar notificaciones
    useEffect(() => {
        maintenanceItems.forEach(item => {
            if (item.status === 'critical') {
                addNotification({
                    title: '🚨 Mantenimiento Crítico',
                    message: `${item.componente} requiere mantenimiento inmediato`,
                    type: 'critical',
                    maintenanceItemId: item.id,
                });
            } else if (item.status === 'warning') {
                addNotification({
                    title: '⚠️ Mantenimiento Próximo',
                    message: `${item.componente} requerirá mantenimiento pronto`,
                    type: 'warning',
                    maintenanceItemId: item.id,
                });
            }
        });
    }, [maintenanceItems, addNotification]);

    // Refrescar los datos de la pestaña
    const onRefresh = async () => {
        setRefreshing(true);
        await refreshData();
        setRefreshing(false);
    };

    // Mostrar datos de cada mantenimiento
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

    // Actualizar datos de kilometraje empleado (WIP).
    const handleUpdateKm = async () => {
        Alert.prompt(
            'Actualizar Kilometraje',
            'Ingresa el kilometraje actual del vehículo:',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Actualizar',
                    onPress: async (km: any) => {
                        if (km) {
                            const newKm = parseInt(km);
                            if (!isNaN(newKm)) {
                                await updateCurrentKm(newKm);
                                await refreshData();
                            }
                        }
                    }
                }
            ],
            'plain-text',
            vehicleData?.currentKm?.toString() || '0'
        );
    };

    if (loading && !refreshing) {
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
                            ? `Conectado - ${vehicleData?.currentKm.toLocaleString('es-ES') || '0'} km`
                            : 'Dispositivo no conectado'}
                    </Text>
                    <Text style={styles.updateText}>
                        Última actualización: {vehicleData?.lastUpdate.toLocaleTimeString('es-ES') || 'N/A'}
                    </Text>
                    {error && (
                        <Text style={styles.errorText}>{error}</Text>
                    )}
                </View>

                {/* Modal de conteo de estados */}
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

                {/* Modal de datos de km y meses */}
                <View style={styles.statsContainer}>
                    {vehicleData && (
                        <View style={styles.vehicleInfo}>
                            <Text style={styles.vehicleText}>
                                Kilometraje: {vehicleData.currentKm} km
                            </Text>
                            <Text style={styles.vehicleText}>
                                En uso desde: {vehicleData.initialDate.toLocaleDateString()}
                            </Text>
                        </View>
                    )}
                </View>

                {error && (
                    <View style={styles.errorContainer}>
                        <Text style={styles.errorText}>{error}</Text>
                    </View>
                )}

                <ScrollView
                    style={styles.scrollView}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }
                >
                    <View style={styles.maintenanceList}>
                        <Text style={styles.sectionTitle}>Estado de Componentes</Text>

                        {maintenanceItems.map((item) => (
                            <View key={item.id} style={styles.maintenanceItem}>
                                <Text style={styles.componenteTitle}>{item.componente}</Text>
                                <Text style={styles.sistemaText}>Sistema: {item.sistema}</Text>

                                <View style={styles.progressContainer}>
                                    <MaintenanceProgressBar
                                        progressKm={item.progressKm}
                                        label={`Kilometraje: ${item.currentKm} / ${item.nextMaintenanceKm} km`}
                                        status={item.status}
                                        key={`${item.id}-km`}
                                        title={item.componente}
                                        sistema={item.sistema}
                                        currentKm={item.currentKm}
                                        currentMonths={item.currentMonths}
                                        nextMaintenanceKm={item.nextMaintenanceKm}
                                        nextMaintenanceDate={item.nextMaintenanceDate}
                                        progressMonths={item.progressMonths}
                                        recommendedAction={item.recommendedAction}
                                        observaciones={item.observaciones}
                                        onPress={() => handleMaintenancePress(item)}                                  />
                                </View>

                                <View style={[styles.statusIndicator, styles[item.status]]}>
                                    <Text style={styles.statusText}>
                                        {item.status === 'ok' ? '✅ OK' :
                                            item.status === 'warning' ? '⚠️ ADVERTENCIA' : '🚨 CRÍTICO'}
                                    </Text>
                                </View>

                                {item.observaciones && (
                                    <Text style={styles.observaciones}>
                                        Observaciones: {item.observaciones}
                                    </Text>
                                )}

                                <Text style={styles.nextMaintenance}>
                                    Próximo mantenimiento: {item.nextMaintenanceDate.toLocaleDateString()}
                                </Text>
                            </View>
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
            </ScrollView>
        </SafeAreaView>
    );
};

export default StatusMenu;