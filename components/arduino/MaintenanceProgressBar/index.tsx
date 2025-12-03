import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface MaintenanceProgressBarProps {
    title: string;
    sistema: string;
    label: string;
    currentKm: number;
    currentMonths: number;
    nextMaintenanceKm: number;
    nextMaintenanceDate: Date;
    progressKm: number;
    progressMonths: number;
    status: 'ok' | 'warning' | 'critical';
    recommendedAction: string;
    observaciones?: string;
    onPress?: () => void;
}

const MaintenanceProgressBar: React.FC<MaintenanceProgressBarProps> = ({
                                                                           title,
                                                                           sistema,
                                                                           currentKm,
                                                                           currentMonths,
                                                                           nextMaintenanceKm,
                                                                           nextMaintenanceDate,
                                                                           progressKm,
                                                                           progressMonths,
                                                                           status,
                                                                           recommendedAction,
                                                                           observaciones,
                                                                           onPress,
                                                                       }) => {
    // Obtención de color de estado por criticidad
    const getStatusColor = () => {
        switch (status) {
            case 'critical': return '#e74c3c';
            case 'warning': return '#f39c12';
            case 'ok': return '#27ae60';
            default: return '#3498db';
        }
    };

    // Obtención de texto de estado por criticidad.
    const getStatusText = () => {
        switch (status) {
            case 'critical': return 'Mantenimiento Requerido';
            case 'warning': return 'Mantenimiento Próximo';
            case 'ok': return 'En Buen Estado';
            default: return 'Estado Desconocido';
        }
    };

    // Establecer formato de km
    const formatKm = (km: number) => {
        return km.toLocaleString('es-ES') + ' km';
    };

    // Establecer formato de Fecha
    const formatDate = (date: Date) => {
        return date.toLocaleDateString('es-ES');
    };

    const kmRemaining = Math.max(nextMaintenanceKm - currentKm, 0);
    const daysRemaining = Math.max(Math.ceil((nextMaintenanceDate.getTime() - new Date().getTime()) / (24 * 60 * 60 * 1000)), 0);

    return (
        <TouchableOpacity
            style={[styles.container, { borderLeftColor: getStatusColor() }]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={styles.header}>
                <View style={styles.titleContainer}>
                    <Text style={styles.componente}>{title}</Text>
                    <Text style={styles.sistema}>{sistema}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
                    <Text style={styles.statusText}>{getStatusText()}</Text>
                </View>
            </View>

            <View style={styles.progressSection}>
                {/* Progreso por Kilometraje */}
                <View style={styles.progressItem}>
                    <Text style={styles.progressLabel}>Kilometraje</Text>
                    <View style={styles.progressRow}>
                        <View style={styles.progressBackground}>
                            <View
                                style={[
                                    styles.progressFill,
                                    { width: `${Math.min(progressKm, 100)}%`, backgroundColor: getStatusColor() }
                                ]}
                            />
                        </View>
                        <Text style={styles.progressPercentage}>{Math.round(progressKm)}%</Text>
                    </View>
                    <View style={styles.progressDetails}>
                        <Text style={styles.detailText}>Actual: {formatKm(currentKm)}</Text>
                        <Text style={styles.detailText}>Próximo: {formatKm(nextMaintenanceKm)}</Text>
                        <Text style={styles.detailText}>Restante: {formatKm(kmRemaining)}</Text>
                    </View>
                </View>

                {/* Progreso por Tiempo */}
                <View style={styles.progressItem}>
                    <Text style={styles.progressLabel}>Tiempo</Text>
                    <View style={styles.progressRow}>
                        <View style={styles.progressBackground}>
                            <View
                                style={[
                                    styles.progressFill,
                                    { width: `${Math.min(progressMonths, 100)}%`, backgroundColor: getStatusColor() }
                                ]}
                            />
                        </View>
                        <Text style={styles.progressPercentage}>{Math.round(progressMonths)}%</Text>
                    </View>
                    <View style={styles.progressDetails}>
                        <Text style={styles.detailText}>Meses actual: {currentMonths}</Text>
                        <Text style={styles.detailText}>Próximo: {formatDate(nextMaintenanceDate)}</Text>
                        <Text style={styles.detailText}>Días restantes: {daysRemaining}</Text>
                    </View>
                </View>
            </View>

            <View style={styles.recommendation}>
                <Text style={styles.actionLabel}>Acción recomendada:</Text>
                <Text style={styles.actionText}>{recommendedAction}</Text>
                {observaciones && (
                    <Text style={styles.observaciones}>Observaciones: {observaciones}</Text>
                )}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginVertical: 6,
        borderLeftWidth: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    titleContainer: {
        flex: 1,
    },
    componente: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 4,
    },
    sistema: {
        fontSize: 12,
        color: '#7f8c8d',
        fontStyle: 'italic',
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        marginLeft: 8,
    },
    statusText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '600',
    },
    progressSection: {
        gap: 12,
    },
    progressItem: {
        marginBottom: 8,
    },
    progressLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#7f8c8d',
        marginBottom: 6,
    },
    progressRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    progressBackground: {
        flex: 1,
        height: 8,
        backgroundColor: '#ecf0f1',
        borderRadius: 4,
        marginRight: 10,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 4,
    },
    progressPercentage: {
        fontSize: 12,
        fontWeight: '600',
        color: '#7f8c8d',
        minWidth: 35,
        textAlign: 'right',
    },
    progressDetails: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    detailText: {
        fontSize: 10,
        color: '#95a5a6',
    },
    recommendation: {
        borderTopWidth: 1,
        borderTopColor: '#ecf0f1',
        paddingTop: 12,
        marginTop: 8,
    },
    actionLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: '#7f8c8d',
        marginBottom: 4,
    },
    actionText: {
        fontSize: 14,
        color: '#2c3e50',
        fontWeight: '500',
    },
    observaciones: {
        fontSize: 11,
        color: '#95a5a6',
        fontStyle: 'italic',
        marginTop: 4,
    },
});

export default MaintenanceProgressBar;