import { useState, useEffect, useCallback } from 'react';
import { functions } from '@/config/firebase';
import { httpsCallable } from 'firebase/functions';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getMaintenanceData} from "@/functions/lib";

export interface MaintenanceItem {
    id: string;
    sistema: string;
    componente: string;
    currentKm: number;
    currentMonths: number;
    nextMaintenanceKm: number;
    nextMaintenanceDate: Date;
    progressKm: number;
    progressMonths: number;
    status: 'ok' | 'warning' | 'critical';
    recommendedAction: string;
    observaciones?: string;
    lastMaintenanceKm?: number;
    lastMaintenanceDate?: Date;
    maintenanceIntervalKm: number;
    maintenanceIntervalMonths: number;
}

const STORAGE_KEYS = {
    VEHICLE_DATA: '@vehicle_data',
    MAINTENANCE_HISTORY: '@maintenance_history'
};

interface VehicleData {
    initialKm: number;
    initialDate: Date;
    currentKm: number;
    lastUpdate: Date;
}

export const useMaintenanceData = () => {
    const [maintenanceItems, setMaintenanceItems] = useState<MaintenanceItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [vehicleData, setVehicleData] = useState<VehicleData | null>(null);

    //Cargar de vehiculos
    const loadVehicleData = useCallback(async (): Promise<VehicleData> => {
        try {
            const stored = await AsyncStorage.getItem(STORAGE_KEYS.VEHICLE_DATA);
            if (stored) {
                const data = JSON.parse(stored);
                return {
                    ...data,
                    initialDate: new Date(data.initialDate),
                    lastUpdate: new Date(data.lastUpdate)
                };
            }

            // Datos por defecto si no existen datos guardados
            const defaultData: VehicleData = {
                initialKm: 0,
                initialDate: new Date(),
                currentKm: 0,
                lastUpdate: new Date()
            };

            await AsyncStorage.setItem(STORAGE_KEYS.VEHICLE_DATA, JSON.stringify(defaultData));
            return defaultData;
        } catch (error) {
            console.error('Error cargando datos del vehículo:', error);
            throw error;
        }
    }, []);

    const saveVehicleData = useCallback(async (data: VehicleData) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEYS.VEHICLE_DATA, JSON.stringify(data));
            setVehicleData(data);
        } catch (error) {
            console.error('Error guardando datos del vehículo:', error);
        }
    }, []);

    // Actualizar kilometraje actual
    const updateCurrentKm = useCallback(async (newKm: number) => {
        const currentData = await loadVehicleData();
        const updatedData: VehicleData = {
            ...currentData,
            currentKm: newKm,
            lastUpdate: new Date()
        };
        await saveVehicleData(updatedData);
        return updatedData;
    }, [loadVehicleData, saveVehicleData]);

    // Calcular meses transcurridos desde la fecha inicial
    const calculateMonthsFromStart = useCallback((startDate: Date): number => {
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - startDate.getTime());
        const diffMonths = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 30.44)); // Diffmonths es promedio mensual

        return diffMonths;
    }, []);

    // Datos de ejemplo de fallback en caso dé
    const getExampleData = useCallback(async (): Promise<MaintenanceItem[]> => {
        const vehicleData = await loadVehicleData();
        const currentMonths = calculateMonthsFromStart(vehicleData.initialDate);

        return [
            {
                id: '1',
                sistema: 'Motor',
                componente: 'Aceite motor y filtro de aceite',
                currentKm: vehicleData.currentKm,
                currentMonths: currentMonths,
                nextMaintenanceKm: 5000,
                nextMaintenanceDate: new Date(vehicleData.initialDate.getTime() + 60 * 24 * 60 * 60 * 1000), // 2 meses
                progressKm: Math.min((vehicleData.currentKm / 5000) * 100, 100),
                progressMonths: Math.min((currentMonths / 2) * 100, 100),
                status: vehicleData.currentKm >= 5000 ? 'critical' : vehicleData.currentKm >= 4500 ? 'warning' : 'ok',
                recommendedAction: 'Reemplazar',
                observaciones: 'Condiciones ACDE',
                maintenanceIntervalKm: 5000,
                maintenanceIntervalMonths: 2
            },
            {
                id: '2',
                sistema: 'Motor',
                componente: 'Filtro de aire',
                currentKm: vehicleData.currentKm,
                currentMonths: currentMonths,
                nextMaintenanceKm: 10000,
                nextMaintenanceDate: new Date(vehicleData.initialDate.getTime() + 120 * 24 * 60 * 60 * 1000), // 4 meses
                progressKm: Math.min((vehicleData.currentKm / 10000) * 100, 100),
                progressMonths: Math.min((currentMonths / 4) * 100, 100),
                status: vehicleData.currentKm >= 10000 ? 'critical' : vehicleData.currentKm >= 9000 ? 'warning' : 'ok',
                recommendedAction: 'Revisar y reemplazar',
                observaciones: 'Condiciones C',
                maintenanceIntervalKm: 10000,
                maintenanceIntervalMonths: 4
            },
        ];
    }, [loadVehicleData, calculateMonthsFromStart]);

    // Procesar datos de BigQuery y convertirlos al formato de la app
    const processBigQueryData = useCallback(async (bigQueryData: any[]): Promise<MaintenanceItem[]> => {
        try {
            const vehicleData = await loadVehicleData();
            const currentMonths = calculateMonthsFromStart(vehicleData.initialDate);

            const processedItems = bigQueryData.map((item, index) => {

                // Validar campos requeridos
                if (!item.componente || !item.sistema) {
                    console.warn('❌ Item sin componente o sistema:', item);
                    return null;
                }

                // EXTRAER INTERVALOS DE MANTENIMIENTO DE LAS OBSERVACIONES
                let maintenanceIntervalKm = 10000; // Valor por defecto
                let maintenanceIntervalMonths = 12; // Valor por defecto

                if (item.observaciones && item.observaciones !== '-') {
                    // Buscar patrones como "Reemplazo cada 5000km o 2 meses"
                    const kmMatch = item.observaciones.match(/(\d+)\s*km/);
                    const monthsMatch = item.observaciones.match(/(\d+)\s*meses?/);

                    if (kmMatch) {
                        maintenanceIntervalKm = parseInt(kmMatch[1]);
                        console.log(`📏 Intervalo KM detectado: ${maintenanceIntervalKm}km`);
                    }
                    if (monthsMatch) {
                        maintenanceIntervalMonths = parseInt(monthsMatch[1]);
                        console.log(`📅 Intervalo meses detectado: ${maintenanceIntervalMonths} meses`);
                    }
                }

                // Calcular próximos mantenimientos
                const nextMaintenanceKm = maintenanceIntervalKm;
                const nextMaintenanceDate = new Date(vehicleData.initialDate);
                nextMaintenanceDate.setMonth(nextMaintenanceDate.getMonth() + maintenanceIntervalMonths);

                // Calcular progresos
                const progressKm = Math.min((vehicleData.currentKm / maintenanceIntervalKm) * 100, 100);
                const progressMonths = Math.min((currentMonths / maintenanceIntervalMonths) * 100, 100);

                // Determinar estado
                let status: 'ok' | 'warning' | 'critical' = 'ok';
                if (progressKm >= 100 || progressMonths >= 100) {
                    status = 'critical';
                } else if (progressKm >= 80 || progressMonths >= 80) {
                    status = 'warning';
                }

                const processedItem: MaintenanceItem = {
                    id: item.id?.toString() || `item-${index}`,
                    sistema: item.sistema,
                    componente: item.componente,
                    currentKm: vehicleData.currentKm,
                    currentMonths: currentMonths,
                    nextMaintenanceKm: nextMaintenanceKm,
                    nextMaintenanceDate: nextMaintenanceDate,
                    progressKm: progressKm,
                    progressMonths: progressMonths,
                    status: status,
                    recommendedAction: getRecommendedAction(item.observaciones, status),
                    observaciones: item.observaciones,
                    maintenanceIntervalKm: maintenanceIntervalKm,
                    maintenanceIntervalMonths: maintenanceIntervalMonths
                };

                return processedItem;
            }).filter(item => item !== null) as MaintenanceItem[];

            return processedItems;

        } catch (error) {
            console.error('❌ Error en processBigQueryData:', error);
            throw error;
        }
    }, [loadVehicleData, calculateMonthsFromStart]);

// Función auxiliar para determinar la acción recomendada
    const getRecommendedAction = (observaciones: string, status: string): string => {
        if (status === 'critical') return 'MANTENIMIENTO URGENTE REQUERIDO';
        if (status === 'warning') return 'Próximo a mantenimiento';

        if (observaciones && observaciones !== '-') {
            return observaciones;
        }

        return 'En buen estado - Seguir plan de mantenimiento';
    };

    const refreshData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            // Cargar datos del vehículo primero
            const currentVehicleData = await loadVehicleData();
            console.log('✅ Datos del vehicle data: ', currentVehicleData);
            setVehicleData(currentVehicleData);

            // Intentar obtener datos reales de BigQuery
            try {
                const getMaintenanceDataFn = httpsCallable(functions, 'getMaintenanceData');
                const maintenanceRes = await getMaintenanceDataFn({});

                // CORRECCIÓN: Acceder correctamente a los datos
                if (maintenanceRes.data && typeof maintenanceRes.data === 'object') {

                    // Hacer el cast correcto para TypeScript
                    const responseData = maintenanceRes.data as { success: boolean; data: any[] };

                    if (responseData.success === true && Array.isArray(responseData.data)) {
                        const rawData = responseData.data;

                        if (Array.isArray(rawData) && rawData.length > 0) {
                            console.log('✅ Datos válidos encontrados, procesando...');
                            const processedData = await processBigQueryData(rawData);
                            setMaintenanceItems(processedData);
                            console.log('✅ Datos de BigQuery procesados correctamente');
                        } else {
                            console.warn('❌ Array de datos vacío o inválido');
                            throw new Error('Array de datos vacío');
                        }
                    } else {
                        console.warn('❌ Respuesta de BigQuery indica error:', responseData);
                        throw new Error('BigQuery retornó success=false o data no es array');
                    }
                } else {
                    console.warn('❌ maintenanceRes.data no es un objeto válido');
                    throw new Error('Formato de respuesta inválido');
                }

            } catch (bigQueryError) {
                console.warn('❌ BigQuery no disponible, usando datos de ejemplo:', bigQueryError);
                const exampleData = await getExampleData();
                setMaintenanceItems(exampleData);
                setError('Usando datos de ejemplo - BigQuery no disponible');
            }

        } catch (error) {
            console.error('❌ Error cargando datos de mantenimiento:', error);
            const exampleData = await getExampleData();
            setMaintenanceItems(exampleData);
            setError('Error al cargar datos. Usando datos de ejemplo.');
        } finally {
            setLoading(false);
        }
    }, [loadVehicleData, processBigQueryData, getExampleData]);

    // Inicializar datos del vehículo si no existen
    const initializeVehicleData = useCallback(async (initialKm: number = 0, initialDate: Date = new Date()) => {
        const vehicleData: VehicleData = {
            initialKm,
            initialDate,
            currentKm: initialKm,
            lastUpdate: new Date()
        };
        await saveVehicleData(vehicleData);
        return vehicleData;
    }, [saveVehicleData]);

    useEffect(() => {
        refreshData();
    }, [refreshData]);

    return {
        maintenanceItems,
        vehicleData,
        loading,
        error,
        refreshData,
        updateCurrentKm,
        initializeVehicleData,
        calculateMonthsFromStart
    };
};