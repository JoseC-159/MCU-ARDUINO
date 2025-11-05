import { useState, useEffect, useCallback } from 'react';
import { functions } from '@/config/firebase';
import { httpsCallable } from 'firebase/functions';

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
}

export const useMaintenanceData = (vehicleKm: number, vehiclePurchaseDate: Date) => {
    const [maintenanceItems, setMaintenanceItems] = useState<MaintenanceItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Datos de ejemplo como fallback
    const exampleData: MaintenanceItem[] = [
        {
            id: '1',
            sistema: 'Motor',
            componente: 'Aceite motor y filtro de aceite',
            currentKm: vehicleKm,
            currentMonths: Math.floor((new Date().getTime() - vehiclePurchaseDate.getTime()) / (30 * 24 * 60 * 60 * 1000)),
            nextMaintenanceKm: 15000,
            nextMaintenanceDate: new Date(vehiclePurchaseDate.getTime() + 90 * 24 * 60 * 60 * 1000),
            progressKm: Math.min((vehicleKm / 15000) * 100, 100),
            progressMonths: Math.min((Math.floor((new Date().getTime() - vehiclePurchaseDate.getTime()) / (30 * 24 * 60 * 60 * 1000)) / 3) * 100, 100),
            status: vehicleKm >= 15000 ? 'critical' : vehicleKm >= 13500 ? 'warning' : 'ok',
            recommendedAction: 'Reemplazar',
            observaciones: 'Condiciones ACDE'
        },
        {
            id: '2',
            sistema: 'Motor',
            componente: 'Filtro de aire',
            currentKm: vehicleKm,
            currentMonths: Math.floor((new Date().getTime() - vehiclePurchaseDate.getTime()) / (30 * 24 * 60 * 60 * 1000)),
            nextMaintenanceKm: 20000,
            nextMaintenanceDate: new Date(vehiclePurchaseDate.getTime() + 120 * 24 * 60 * 60 * 1000),
            progressKm: Math.min((vehicleKm / 20000) * 100, 100),
            progressMonths: Math.min((Math.floor((new Date().getTime() - vehiclePurchaseDate.getTime()) / (30 * 24 * 60 * 60 * 1000)) / 4) * 100, 100),
            status: vehicleKm >= 20000 ? 'critical' : vehicleKm >= 18000 ? 'warning' : 'ok',
            recommendedAction: 'Revisar y reemplazar',
            observaciones: 'Condiciones C'
        },
        // Agrega más componentes según sea necesario
    ];

    const refreshData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            // Intentar obtener datos reales de BigQuery
            try {
                const getMaintenanceDataFn = httpsCallable(functions, 'getMaintenanceData');
                const maintenanceRes = await getMaintenanceDataFn({});

                // Procesar datos reales aquí si están disponibles
                console.log('Datos de BigQuery:', maintenanceRes.data);

                // Por ahora usamos datos de ejemplo
                setMaintenanceItems(exampleData);

            } catch (bigQueryError) {
                console.warn('BigQuery no disponible, usando datos de ejemplo:', bigQueryError);
                setMaintenanceItems(exampleData);
                setError('Usando datos de ejemplo - BigQuery no disponible');
            }

        } catch (error) {
            console.error('Error cargando datos de mantenimiento:', error);
            setMaintenanceItems(exampleData);
            setError('Error al cargar datos. Usando datos de ejemplo.');
        } finally {
            setLoading(false);
        }
    }, [vehicleKm, vehiclePurchaseDate]);

    useEffect(() => {
        refreshData();
    }, [refreshData]);

    return {
        maintenanceItems,
        loading,
        error,
        refreshData,
    };
};