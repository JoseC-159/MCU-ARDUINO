import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    ScrollView,
    Alert
} from 'react-native';
import { styles } from './modalStyles';

interface Vehicle {
    id: string;
    name: string;
    model: string;
    year: string;
    arduinoModule?: string;
    isDefault: boolean;
}

interface AssociateModuleModalProps {
    visible: boolean;
    onClose: () => void;
    vehicles: Vehicle[];
    availableModules: string[];
    onAssociateModule: (vehicleId: string, moduleId: string) => void;
    selectedVehicle?: Vehicle | null;
}

const AssociateModuleModal: React.FC<AssociateModuleModalProps> = ({
                                                                       visible,
                                                                       onClose,
                                                                       vehicles,
                                                                       availableModules,
                                                                       onAssociateModule,
                                                                       selectedVehicle
                                                                   }) => {
    const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(
        selectedVehicle?.id || null
    );
    const [selectedModule, setSelectedModule] = useState<string | null>(
        availableModules[0] || null
    );

    const handleAssociate = () => {
        if (!selectedVehicleId || !selectedModule) {
            Alert.alert('Error', 'Por favor selecciona un vehículo y un módulo');
            return;
        }

        onAssociateModule(selectedVehicleId, selectedModule);
        setSelectedVehicleId(null);
        setSelectedModule(availableModules[0] || null);
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>Asociar Módulo Arduino</Text>

                    <ScrollView style={styles.form}>
                        {availableModules.length === 0 ? (
                            <View style={styles.noModules}>
                                <Text style={styles.noModulesText}>
                                    No hay módulos disponibles para asociar.
                                    Conecta un dispositivo Arduino primero.
                                </Text>
                            </View>
                        ) : (
                            <>
                                <View style={styles.section}>
                                    <Text style={styles.sectionTitle}>Módulos Disponibles</Text>
                                    {availableModules.map(moduleId => (
                                        <TouchableOpacity
                                            key={moduleId}
                                            style={[
                                                styles.moduleOption,
                                                selectedModule === moduleId && styles.moduleOptionSelected
                                            ]}
                                            onPress={() => setSelectedModule(moduleId)}
                                        >
                                            <Text style={styles.moduleOptionText}>{moduleId}</Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>

                                <View style={styles.section}>
                                    <Text style={styles.sectionTitle}>Seleccionar Vehículo</Text>
                                    {vehicles.length === 0 ? (
                                        <Text style={styles.noVehiclesText}>
                                            No hay vehículos sin módulo asociado
                                        </Text>
                                    ) : (
                                        vehicles.map(vehicle => (
                                            <TouchableOpacity
                                                key={vehicle.id}
                                                style={[
                                                    styles.vehicleOption,
                                                    selectedVehicleId === vehicle.id && styles.vehicleOptionSelected
                                                ]}
                                                onPress={() => setSelectedVehicleId(vehicle.id)}
                                            >
                                                <Text style={styles.vehicleName}>{vehicle.name}</Text>
                                                <Text style={styles.vehicleDetails}>
                                                    {vehicle.model} • {vehicle.year}
                                                </Text>
                                            </TouchableOpacity>
                                        ))
                                    )}
                                </View>
                            </>
                        )}
                    </ScrollView>

                    <View style={styles.modalActions}>
                        <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                            <Text style={styles.cancelButtonText}>Cancelar</Text>
                        </TouchableOpacity>
                        {availableModules.length > 0 && vehicles.length > 0 && (
                            <TouchableOpacity style={styles.submitButton} onPress={handleAssociate}>
                                <Text style={styles.submitButtonText}>Asociar Módulo</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default AssociateModuleModal;