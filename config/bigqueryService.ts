import { MaintenanceCondition, MaintenanceSymbol, PeriodicMaintenance, MaintenanceInterval } from './maintenance';

const BIGQUERY_API_URL = 'https://your-bigquery-api.com/api'; // Reemplazar con tu endpoint

class BigQueryService {
    private async fetchFromBigQuery<T>(endpoint: string): Promise<T> {
        try {
            const response = await fetch(`${BIGQUERY_API_URL}${endpoint}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${await this.getAuthToken()}`,
                },
            });

            if (!response.ok) {
                throw new Error(`BigQuery API error: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('Error fetching from BigQuery:', error);
            throw error;
        }
    }

    private async getAuthToken(): Promise<string> {
        // Implementar lógica de autenticación con BigQuery
        // Esto puede ser mediante Firebase Auth, API key, o servicio de autenticación
        return 'your-auth-token';
    }

    async getMaintenanceConditions(): Promise<MaintenanceCondition[]> {
        return this.fetchFromBigQuery<MaintenanceCondition[]>('/conditions');
    }

    async getMaintenanceSymbols(): Promise<MaintenanceSymbol[]> {
        return this.fetchFromBigQuery<MaintenanceSymbol[]>('/symbols');
    }

    async getPeriodicMaintenance(): Promise<PeriodicMaintenance[]> {
        return this.fetchFromBigQuery<PeriodicMaintenance[]>('/periodic');
    }

    async getMaintenanceIntervals(): Promise<MaintenanceInterval[]> {
        return this.fetchFromBigQuery<MaintenanceInterval[]>('/intervals');
    }

    // Método para obtener todos los datos necesarios
    async getAllMaintenanceData() {
        const [conditions, symbols, periodic, intervals] = await Promise.all([
            this.getMaintenanceConditions(),
            this.getMaintenanceSymbols(),
            this.getPeriodicMaintenance(),
            this.getMaintenanceIntervals(),
        ]);

        return {
            conditions,
            symbols,
            periodic,
            intervals,
        };
    }
}

export default new BigQueryService();