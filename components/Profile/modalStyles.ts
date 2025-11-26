import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        width: width * 0.9,
        maxWidth: 400,
        maxHeight: height * 0.8,
    },
    modalContent: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        width: width * 0.9,
        maxHeight: height * 0.8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    form: {
        maxHeight: height * 0.5,
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        backgroundColor: '#f8f9fa',
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 12,
    },
    moduleOption: {
        backgroundColor: '#f8f9fa',
        padding: 12,
        borderRadius: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#e9ecef',
    },
    moduleOptionSelected: {
        backgroundColor: '#3498db',
        borderColor: '#3498db',
    },
    moduleOptionText: {
        fontSize: 14,
        color: '#2c3e50',
        fontWeight: '500',
    },
    vehicleOption: {
        backgroundColor: '#f8f9fa',
        padding: 12,
        borderRadius: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#e9ecef',
    },
    vehicleOptionSelected: {
        backgroundColor: '#27ae60',
        borderColor: '#27ae60',
    },
    vehicleName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 4,
    },
    vehicleDetails: {
        fontSize: 12,
        color: '#7f8c8d',
    },
    noModules: {
        padding: 20,
        alignItems: 'center',
    },
    noModulesText: {
        textAlign: 'center',
        color: '#7f8c8d',
        fontSize: 14,
    },
    noVehiclesText: {
        textAlign: 'center',
        color: '#7f8c8d',
        fontSize: 14,
        fontStyle: 'italic',
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
        gap: 12,
    },
    submitButton: {
        flex: 1,
        backgroundColor: '#3498db',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    submitButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 16,
    },
    modalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#ecf0f1',
        backgroundColor: '#f8f9fa',
    },
    headerIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#e3f2fd',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    headerText: {
        flex: 1,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#2c3e50',
        marginBottom: 2,
    },
    modalSubtitle: {
        fontSize: 14,
        color: '#7f8c8d',
    },
    closeButton: {
        padding: 4,
    },

    // Cuerpo del modal
    modalBody: {
        maxHeight: 400,
        padding: 20,
    },

    // AssociateModuleModal
    moduleSubtext: {
        fontSize: 12,
        color: '#666',
        marginTop: 2,
    },
    defaultBadge: {
        fontSize: 10,
        color: '#007AFF',
        backgroundColor: '#E3F2FD',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 8,
        marginTop: 4,
        alignSelf: 'flex-start',
    },
    submitButtonDisabled: {
        backgroundColor: '#CCCCCC',
        opacity: 0.6,
    },

    // Campo de entrada
    inputContainer: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
        marginBottom: 8,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#ecf0f1',
        borderRadius: 12,
        backgroundColor: '#f8f9fa',
        paddingHorizontal: 16,
        height: 56,
    },
    inputWrapperFocused: {
        borderColor: '#3498db',
        backgroundColor: '#ffffff',
        shadowColor: '#3498db',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 2,
    },
    inputIcon: {
        marginRight: 12,
    },
    textInput: {
        flex: 1,
        fontSize: 16,
        color: '#2c3e50',
        paddingVertical: 8,
    },
    clearButton: {
        padding: 4,
    },
    characterCount: {
        fontSize: 12,
        color: '#95a5a6',
        textAlign: 'right',
        marginTop: 4,
    },

    // Sección de ayuda
    helpSection: {
        backgroundColor: '#e3f2fd',
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
    },
    helpHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    helpTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#3498db',
        marginLeft: 6,
    },
    helpExamples: {
        marginLeft: 24,
    },
    helpExample: {
        fontSize: 13,
        color: '#2c3e50',
        marginBottom: 4,
    },

    // Validación
    validationSection: {
    marginBottom: 10,
    },
    validationItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    validationText: {
        fontSize: 13,
        color: '#7f8c8d',
        marginLeft: 8,
    },
    validationTextValid: {
        color: '#27ae60',
        fontWeight: '500',
    },

  // Footer del modal
    modalFooter: {
        flexDirection: 'row',
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#ecf0f1',
        backgroundColor: '#f8f9fa',
        gap: 12,
    },
    button: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 12,
        gap: 8,
    },
    cancelButton: {
        backgroundColor: '#ecf0f1',
        borderWidth: 1,
        borderColor: '#bdc3c7',
    },
    cancelButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2c3e50',
    },
    saveButton: {
        backgroundColor: '#3498db',
        shadowColor: '#3498db',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    saveButtonDisabled: {
        backgroundColor: '#bdc3c7',
        shadowOpacity: 0,
        elevation: 0,
    },
    saveButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ffffff',
    },
});

// Estilos para el botón de editar numero en el perfil
export const profileStyles = StyleSheet.create({
    phoneContainer: {
        marginLeft: 5,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flex: 1,
        color: '#2c3e50',
    },
    editPhoneButton: {
        backgroundColor: '#2c3e50',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 12,
        marginLeft: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        shadowColor: '#3498db',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 2,
    },
    editPhoneText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default styles;