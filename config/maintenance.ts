export interface MaintenanceCondition {
    id: string;
    condiciones: string;
    componente: string;
    modo_mantenimiento: string;
    intervalo_km: number;
    intervalo_meses: number;
}

export interface MaintenanceSymbol {
    id: string;
    simbolo: string;
    descripcion: string;
}

export interface PeriodicMaintenance {
    id: string;
    sistema: string;
    componente: string;
    km_10: string;
    km_20: string;
    km_30: string;
    km_40: string;
    km_50: string;
    km_60: string;
    km_70: string;
    km_80: string;
    observaciones: string;
}

export interface MaintenanceInterval {
    id: string;
    km_intervalo: number;
    meses_intervalo: number;
}

export interface VehicleMaintenanceItem {
    id: string;
    title: string;
    sistema: string;
    componente: string;
    currentKm: number;
    currentMonths: number;
    maxKm: number;
    maxMonths: number;
    modo_mantenimiento: string;
    simbolo_descripcion: string;
    observaciones: string;
    progressKm: number;
    progressMonths: number;
    overallProgress: number;
    lastMaintenanceDate?: Date;
    isOverdue: boolean;
}