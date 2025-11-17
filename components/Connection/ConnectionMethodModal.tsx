import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';

interface ConnectionMethodModalProps {
    visible: boolean;
    onClose: () => void;
    onSelectMethod: (method: 'bluetooth' | 'wifi') => void;
}

const ConnectionMethodModal: React.FC<ConnectionMethodModalProps> = ({
                                                                         visible,
                                                                         onClose,
                                                                         onSelectMethod,
                                                                     }) => {
    return (
        <Modal
            visible={visible}
            animationType="fade"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <View style={styles.modalContainer}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Seleccionar Método de Conexión</Text>
                        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                            <Text style={styles.closeButtonText}>✕</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.methodsContainer}>
                        {/* Opción Bluetooth */}
                        <TouchableOpacity
                            style={styles.methodButton}
                            onPress={() => onSelectMethod('bluetooth')}
                        >
                            <View style={styles.methodIconContainer}>
                                <Text style={styles.methodIcon}>📱</Text>
                            </View>
                            <View style={styles.methodTextContainer}>
                                <Text style={styles.methodTitle}>Bluetooth</Text>
                                <Text style={styles.methodDescription}>
                                    Conexión directa con el dispositivo Arduino via Bluetooth LE
                                </Text>
                            </View>
                        </TouchableOpacity>

                        {/* Opción WiFi */}
                        <TouchableOpacity
                            style={styles.methodButton}
                            onPress={() => onSelectMethod('wifi')}
                        >
                            <View style={styles.methodIconContainer}>
                                <Text style={styles.methodIcon}>📶</Text>
                            </View>
                            <View style={styles.methodTextContainer}>
                                <Text style={styles.methodTitle}>Wi-Fi</Text>
                                <Text style={styles.methodDescription}>
                                    Conexión via red local. Requiere que el Arduino esté en la misma red
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
                        <Text style={styles.cancelButtonText}>Cancelar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContainer: {
        backgroundColor: 'white',
        borderRadius: 16,
        borderWidth: 3,
        borderColor: 'black',
        padding: 20,
        width: '100%',
        maxWidth: 400,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2c3e50',
        flex: 1,
    },
    closeButton: {
        padding: 4,
    },
    closeButtonText: {
        fontSize: 18,
        color: '#7f8c8d',
        fontWeight: 'bold',
    },
    methodsContainer: {
        marginBottom: 20,
    },
    methodButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f8f9fa',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#2c3e50',
    },
    methodIconContainer: {
        marginRight: 12,
    },
    methodIcon: {
        fontSize: 24,
    },
    methodTextContainer: {
        flex: 1,
    },
    methodTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 4,
    },
    methodDescription: {
        fontSize: 12,
        color: '#7f8c8d',
        lineHeight: 16,
    },
    cancelButton: {
        backgroundColor: '#e9ecef',
        borderRadius: 8,
        padding: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#2c3e50',
    },
    cancelButtonText: {
        color: '#2c3e50',
        fontWeight: '600',
        fontSize: 16,
    },
});

export default ConnectionMethodModal;