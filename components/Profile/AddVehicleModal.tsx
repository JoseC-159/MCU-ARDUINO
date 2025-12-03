import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Modal,
    ScrollView
} from 'react-native';
import { styles } from './modalStyles';
import { useAlert } from '@/contexts/AlertContext';

interface CreateVehicleData {
    name: string;
    model: string;
    year: string;
}

interface AddVehicleModalProps {
    visible: boolean;
    onClose: () => void;
    onAddVehicle: (vehicle: CreateVehicleData) => void;
}

const AddVehicleModal: React.FC<AddVehicleModalProps> = ({
                                                             visible,
                                                             onClose,
                                                             onAddVehicle
                                                         }) => {
    const { showAlert } = useAlert();
    const [formData, setFormData] = useState<CreateVehicleData>({
        name: '',
        model: '',
        year: ''
    });

    // Enviar datos del vehículo a registrar
    const handleSubmit = () => {
        if (!formData.name.trim() || !formData.model.trim() || !formData.year.trim()) {
            showAlert('Error', 'Por favor completa todos los campos');
            return;
        }

        if (!/^\d{4}$/.test(formData.year)) {
            showAlert('Error', 'Por favor ingresa un año válido (4 dígitos)');
            return;
        }

        onAddVehicle(formData);
        setFormData({ name: '', model: '', year: '' });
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
                    <Text style={styles.modalTitle}>Agregar Vehículo</Text>

                    <ScrollView style={styles.form}>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Nombre del vehículo</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Ej: Auto Personal, Auto de Trabajo"
                                value={formData.name}
                                onChangeText={(text) => setFormData(prev => ({ ...prev, name: text }))}
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Modelo</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Ej: Toyota Corolla, Honda Civic"
                                value={formData.model}
                                onChangeText={(text) => setFormData(prev => ({ ...prev, model: text }))}
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Año</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Ej: 2022"
                                value={formData.year}
                                onChangeText={(text) => setFormData(prev => ({ ...prev, year: text }))}
                                keyboardType="numeric"
                                maxLength={4}
                            />
                        </View>
                    </ScrollView>

                    <View style={styles.modalActions}>
                        <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                            <Text style={styles.cancelButtonText}>Cancelar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                            <Text style={styles.submitButtonText}>Agregar Vehículo</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default AddVehicleModal;