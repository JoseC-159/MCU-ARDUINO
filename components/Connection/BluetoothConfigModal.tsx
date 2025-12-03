import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Modal,
    ScrollView,
    Alert,
    Switch,
    StyleSheet
} from 'react-native';
import { useBluetoothContext } from '@/contexts/BluetoothContext';

interface BluetoothConfigModalProps {
    visible: boolean;
    onClose: () => void;
    onTestConnection?: (deviceId: string) => void;
    selectedDeviceId?: string;
}

const BluetoothConfigModal: React.FC<BluetoothConfigModalProps> = ({
                                                                       visible,
                                                                       onClose,
                                                                       onTestConnection,
                                                                       selectedDeviceId
                                                                   }) => {
    const { bluetoothConfig, updateBluetoothConfig, testConnection } = useBluetoothContext();
    const [formData, setFormData] = useState(bluetoothConfig);
    const [isTesting, setIsTesting] = useState(false);

    // Configuración especial de bluetooth
    useEffect(() => {
        if (visible) {
            setFormData(bluetoothConfig);
        }
    }, [visible, bluetoothConfig]);

    // Guardar configuración del UUID del dispositivo arduino
    const handleSave = () => {
        updateBluetoothConfig(formData);
        onClose();
        Alert.alert('✅ Configuración guardada', 'Los nuevos UUIDs se aplicarán en la próxima conexión.');
    };

    // Reestablecer configuración de arduino
    const handleReset = () => {
        setFormData(defaultConfig);
        Alert.alert('🔄 Configuración restablecida', 'Se han cargado los valores por defecto.');
    };

    // Probar conexión (para modo debug)
    const handleTestConnection = async () => {
        if (!selectedDeviceId) {
            Alert.alert('❌ Error', 'Selecciona un dispositivo primero para probar la conexión.');
            return;
        }

        setIsTesting(true);
        try {
            const success = await testConnection(selectedDeviceId, formData);
            if (success) {
                Alert.alert('✅ Conexión exitosa', 'Los UUIDs configurados funcionan correctamente.');
            } else {
                Alert.alert('❌ Conexión fallida', 'Revisa los UUIDs y asegúrate de que coincidan con tu dispositivo.');
            }
        } catch (error) {
            Alert.alert('❌ Error', 'No se pudo probar la conexión. Verifica los UUIDs.');
        } finally {
            setIsTesting(false);
        }
    };

    // Configuraciones predeterminadas genéricas
    const defaultConfig = {
        serviceUUID: '0000ffe0-0000-1000-8000-00805f9b34fb',
        txCharacteristicUUID: '0000ffe1-0000-1000-8000-00805f9b34fb',
        rxCharacteristicUUID: '0000ffe1-0000-1000-8000-00805f9b34fb',
        useCustomUUIDs: false
    };

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Configuración Avanzada Bluetooth</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Text style={styles.closeButtonText}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.scrollContent}>
                        {/* Switch para habilitar UUIDs personalizados */}
                        <View style={styles.switchContainer}>
                            <View style={styles.switchTextContainer}>
                                <Text style={styles.switchTitle}>Usar UUIDs personalizados</Text>
                                <Text style={styles.switchSubtitle}>
                                    Activa esta opción si tu Arduino usa UUIDs diferentes a los estándar
                                </Text>
                            </View>
                            <Switch
                                value={formData.useCustomUUIDs}
                                onValueChange={(value) => setFormData(prev => ({ ...prev, useCustomUUIDs: value }))}
                                trackColor={{ false: '#f0f0f0', true: '#007AFF' }}
                                thumbColor={formData.useCustomUUIDs ? '#fff' : '#f4f3f4'}
                            />
                        </View>

                        {formData.useCustomUUIDs && (
                            <View style={styles.configSection}>
                                <Text style={styles.sectionTitle}>UUIDs Personalizados</Text>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>Service UUID</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={formData.serviceUUID}
                                        onChangeText={(text) => setFormData(prev => ({ ...prev, serviceUUID: text }))}
                                        placeholder="0000ffe0-0000-1000-8000-00805f9b34fb"
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                    />
                                    <Text style={styles.helpText}>
                                        Identifica el servicio principal de tu dispositivo BLE
                                    </Text>
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>TX Characteristic UUID</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={formData.txCharacteristicUUID}
                                        onChangeText={(text) => setFormData(prev => ({ ...prev, txCharacteristicUUID: text }))}
                                        placeholder="0000ffe1-0000-1000-8000-00805f9b34fb"
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                    />
                                    <Text style={styles.helpText}>
                                        Para enviar comandos al Arduino
                                    </Text>
                                </View>

                                <View style={styles.inputGroup}>
                                    <Text style={styles.label}>RX Characteristic UUID</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={formData.rxCharacteristicUUID}
                                        onChangeText={(text) => setFormData(prev => ({ ...prev, rxCharacteristicUUID: text }))}
                                        placeholder="0000ffe1-0000-1000-8000-00805f9b34fb"
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                    />
                                    <Text style={styles.helpText}>
                                        Para recibir datos del Arduino (a menudo es el mismo que TX)
                                    </Text>
                                </View>

                                {selectedDeviceId && (
                                    <TouchableOpacity
                                        style={[styles.testButton, isTesting && styles.testButtonDisabled]}
                                        onPress={handleTestConnection}
                                        disabled={isTesting}
                                    >
                                        <Text style={styles.testButtonText}>
                                            {isTesting ? 'Probando...' : 'Probar Conexión'}
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        )}

                        {/* Información de ayuda */}
                        <View style={styles.helpSection}>
                            <Text style={styles.helpTitle}>¿Dónde encontrar estos UUIDs?</Text>
                            <Text style={styles.helpItem}>• Consulta la documentación de tu módulo BLE</Text>
                            <Text style={styles.helpItem}>• Revisa el código de programación del Arduino</Text>
                            <Text style={styles.helpItem}>• Contacta al soporte técnico</Text>
                            <Text style={styles.helpItem}>• Usa una app de escaneo BLE como &#39;nRF Connect&#39;</Text>
                        </View>
                    </ScrollView>

                    <View style={styles.modalActions}>
                        <TouchableOpacity style={styles.secondaryButton} onPress={handleReset}>
                            <Text style={styles.secondaryButtonText}>Restablecer</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                            <Text style={styles.cancelButtonText}>Cancelar</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.primaryButton} onPress={handleSave}>
                            <Text style={styles.primaryButtonText}>Guardar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#fff',
        borderRadius: 12,
        width: '100%',
        maxHeight: '80%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#000',
        flex: 1,
    },
    closeButton: {
        padding: 5,
    },
    closeButtonText: {
        fontSize: 18,
        color: '#666',
    },
    scrollContent: {
        padding: 20,
    },
    switchContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    switchTextContainer: {
        flex: 1,
        marginRight: 15,
    },
    switchTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#000',
        marginBottom: 4,
    },
    switchSubtitle: {
        fontSize: 14,
        color: '#666',
        lineHeight: 18,
    },
    configSection: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#000',
        marginBottom: 15,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        fontSize: 14,
        backgroundColor: '#fafafa',
    },
    helpText: {
        fontSize: 12,
        color: '#666',
        marginTop: 4,
        fontStyle: 'italic',
    },
    testButton: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    testButtonDisabled: {
        backgroundColor: '#ccc',
    },
    testButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
    helpSection: {
        backgroundColor: '#f8f9fa',
        padding: 15,
        borderRadius: 8,
        marginTop: 10,
    },
    helpTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 10,
    },
    helpItem: {
        fontSize: 12,
        color: '#666',
        marginBottom: 4,
        lineHeight: 16,
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
        gap: 10,
    },
    primaryButton: {
        flex: 1,
        backgroundColor: '#007AFF',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    primaryButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
    secondaryButton: {
        flex: 1,
        backgroundColor: '#6c757d',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    secondaryButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
    cancelButton: {
        flex: 1,
        backgroundColor: '#f8f9fa',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#dee2e6',
    },
    cancelButtonText: {
        color: '#6c757d',
        fontWeight: '600',
        fontSize: 16,
    },
});

export default BluetoothConfigModal;