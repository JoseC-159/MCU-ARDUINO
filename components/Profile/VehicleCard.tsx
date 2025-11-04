import React from 'react';
import { View, Text, Image, TouchableOpacity} from 'react-native';
import { styles } from './vehicleCardStyles';

interface Vehicle {
    id: string;
    name: string;
    model: string;
    year: string;
    arduinoModule?: string;
    isDefault: boolean;
}

interface VehicleCardProps {
    vehicle: Vehicle;
    onAssociateModule: () => void;
    onRemove: () => void;
    onSetDefault: () => void;
    availableModules: string[];
}

const VehicleCard: React.FC<VehicleCardProps> = ({
                                                     vehicle,
                                                     onAssociateModule,
                                                     onRemove,
                                                     onSetDefault,
                                                     availableModules
                                                 }) => {
    return (
        <View style={styles.vehicleCard}>
            <View style={styles.vehicleHeader}>
                <Image
                    source={require('@/assets/icons/auto-icon.png')} // Necesitarás crear este icono
                    style={styles.vehicleIcon}
                />
                <View style={styles.vehicleInfo}>
                    <Text style={styles.vehicleName}>{vehicle.name}</Text>
                    <Text style={styles.vehicleModel}>{vehicle.model} • {vehicle.year}</Text>
                    <View style={styles.moduleInfo}>
                        <Text style={styles.moduleLabel}>Módulo Arduino:</Text>
                        <Text style={[
                            styles.moduleValue,
                            !vehicle.arduinoModule && styles.moduleNotAssociated
                        ]}>
                            {vehicle.arduinoModule || 'No asociado'}
                        </Text>
                    </View>
                </View>
                {vehicle.isDefault && (
                    <View style={styles.defaultBadge}>
                        <Text style={styles.defaultBadgeText}>Principal</Text>
                    </View>
                )}
            </View>

            <View style={styles.vehicleActions}>
                {!vehicle.arduinoModule && availableModules.length > 0 && (
                    <TouchableOpacity
                        style={styles.associateButton}
                        onPress={onAssociateModule}
                    >
                        <Text style={styles.associateButtonText}>Asociar Módulo</Text>
                    </TouchableOpacity>
                )}

                {!vehicle.isDefault && (
                    <>
                        <TouchableOpacity
                            style={styles.setDefaultButton}
                            onPress={onSetDefault}
                        >
                            <Text style={styles.setDefaultButtonText}>Establecer como Principal</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.removeButton}
                            onPress={onRemove}
                        >
                            <Text style={styles.removeButtonText}>Eliminar</Text>
                        </TouchableOpacity>
                    </>
                )}
            </View>
        </View>
    );
};

export default VehicleCard;