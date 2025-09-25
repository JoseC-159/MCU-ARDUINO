import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface MaintenanceProgressBarProps {
    title: string;
    currentValue: number;
    maxValue: number;
    unit: string;
    recommendedInterval: number;
    warningThreshold?: number; // Porcentaje para mostrar advertencia (0-100)
}

const MaintenanceProgressBar: React.FC<MaintenanceProgressBarProps> = ({
                                                                           title,
                                                                           currentValue,
                                                                           maxValue,
                                                                           unit,
                                                                           recommendedInterval,
                                                                           warningThreshold = 80
                                                                       }) => {
    const percentage = Math.min((currentValue / maxValue) * 100, 100);
    const isWarning = percentage >= warningThreshold;
    const kmUntilMaintenance = Math.max(maxValue - currentValue, 0);

    // Calcular fecha estimada para mantenimiento (basado en uso promedio)
    const averageDailyKm = 50; // Puedes ajustar esto o hacerlo dinámico
    const daysUntilMaintenance = Math.ceil(kmUntilMaintenance / averageDailyKm);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{title}</Text>
                <Text style={[styles.status, isWarning && styles.warningStatus]}>
                    {isWarning ? 'Mantenimiento Próximo' : 'En Buen Estado'}
                </Text>
            </View>

            <View style={styles.progressContainer}>
                <View style={styles.progressBackground}>
                    <View
                        style={[
                            styles.progressFill,
                            { width: `${percentage}%` },
                            isWarning && styles.warningProgress
                        ]}
                    />
                </View>
                <Text style={styles.percentageText}>{Math.round(percentage)}%</Text>
            </View>

            <View style={styles.details}>
                <Text style={styles.detailText}>
                    {currentValue} {unit} de {maxValue} {unit}
                </Text>
                <Text style={styles.detailText}>
                    Restante: {kmUntilMaintenance} {unit}
                </Text>
            </View>

            <View style={styles.recommendation}>
                <Text style={styles.recommendationText}>
                    Mantenimiento recomendado cada {recommendedInterval} {unit}
                </Text>
                <Text style={styles.recommendationText}>
                    Estimado: ~{daysUntilMaintenance} días ({kmUntilMaintenance} {unit})
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 16,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
    },
    status: {
        fontSize: 14,
        fontWeight: '500',
        color: '#27ae60',
    },
    warningStatus: {
        color: '#e74c3c',
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    progressBackground: {
        flex: 1,
        height: 10,
        backgroundColor: '#ecf0f1',
        borderRadius: 5,
        marginRight: 10,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#3498db',
        borderRadius: 5,
    },
    warningProgress: {
        backgroundColor: '#e74c3c',
    },
    percentageText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#7f8c8d',
        minWidth: 40,
        textAlign: 'right',
    },
    details: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    detailText: {
        fontSize: 14,
        color: '#7f8c8d',
    },
    recommendation: {
        borderTopWidth: 1,
        borderTopColor: '#ecf0f1',
        paddingTop: 8,
    },
    recommendationText: {
        fontSize: 12,
        color: '#95a5a6',
        fontStyle: 'italic',
    },
});

export default MaintenanceProgressBar;