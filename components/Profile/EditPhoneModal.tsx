import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './modalStyles';

interface EditPhoneModalProps {
  visible: boolean;
  onClose: () => void;
  currentPhone: string;
  onUpdatePhone: (phone: string) => Promise<void>;
}

const EditPhoneModal: React.FC<EditPhoneModalProps> = ({
  visible,
  onClose,
  currentPhone,
  onUpdatePhone
}) => {
  const [phone, setPhone] = useState(currentPhone);
  const [loading, setLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
      if (visible) {
        setPhone(currentPhone);
        setLoading(false);
        setIsFocused(false);
      }
  }, [visible, currentPhone]);


  const handleSave = async () => {
    if (!phone.trim()) {
      Alert.alert('Error', 'Por favor ingresa un número de teléfono');
      return;
    }

    // Validación básica de teléfono
    const phoneRegex = /^\+?[\d\s-()]{10,}$/;
        if (!phoneRegex.test(phone)) {
          Alert.alert('Error', 'Por favor ingresa un número de teléfono válido');
          return;
        }

        setLoading(true);
        try {
          await onUpdatePhone(phone);
          Alert.alert(
            '✅ Teléfono Actualizado',
            'Tu número de teléfono ha sido actualizado correctamente',
            [{ text: 'Aceptar', onPress: onClose }]
          );
        } catch (error: any) {
          Alert.alert('❌ Error', `No se pudo actualizar el teléfono: ${error.message}`);
        } finally {
          setLoading(false);
        }
    };

  const formatPhone = (text: string) => {
    // Eliminar todo excepto números y el signo +
    const cleaned = text.replace(/[^\d+]/g, '');

    // Formatear automáticamente según la longitud
    if (cleaned.startsWith('+')) {
      if (cleaned.length <= 3) return cleaned;
      if (cleaned.length <= 6) return `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
      if (cleaned.length <= 9) return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
      return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 9)} ${cleaned.slice(9, 13)}`;
    } else {
      if (cleaned.length <= 4) return cleaned;
      if (cleaned.length <= 7) return `${cleaned.slice(0, 4)} ${cleaned.slice(4)}`;
      return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7, 11)}`;
    }
  };

  const handlePhoneChange = (text: string) => {
    const formatted = formatPhone(text);
    setPhone(formatted);
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={onClose}
      statusBarTranslucent={true}
    >
      <KeyboardAvoidingView
        style={styles.modalOverlay}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
      <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                  {/* Header del Modal */}
                  <View style={styles.modalHeader}>
                    <View style={styles.headerIcon}>
                      <Ionicons name="call-outline" size={24} color="#3498db" />
                    </View>
                    <View style={styles.headerText}>
                      <Text style={styles.modalTitle}>Editar Número de Teléfono</Text>
                      <Text style={styles.modalSubtitle}>
                        Actualiza tu información de contacto
                      </Text>
                    </View>
                    <TouchableOpacity
                      style={styles.closeButton}
                      onPress={onClose}
                      disabled={loading}
                    >
                      <Ionicons name="close" size={24} color="#7f8c8d" />
                    </TouchableOpacity>
                  </View>

                  <ScrollView style={styles.modalBody}>
                    {/* Campo de Teléfono */}
                    <View style={styles.inputContainer}>
                      <Text style={styles.inputLabel}>Número de Teléfono</Text>
                      <View style={[
                        styles.inputWrapper,
                        isFocused && styles.inputWrapperFocused
                      ]}>
                        <Ionicons
                          name="call"
                          size={20}
                          color={isFocused ? "#3498db" : "#95a5a6"}
                          style={styles.inputIcon}
                        />
                        <TextInput
                          style={styles.textInput}
                          value={phone}
                          onChangeText={handlePhoneChange}
                          placeholder="+1 234 567 8900"
                          keyboardType="phone-pad"
                          autoCapitalize="none"
                          autoCorrect={false}
                          onFocus={() => setIsFocused(true)}
                          onBlur={() => setIsFocused(false)}
                          editable={!loading}
                          maxLength={20}
                        />
                        {phone.length > 0 && (
                          <TouchableOpacity
                            onPress={() => setPhone('')}
                            style={styles.clearButton}
                          >
                            <Ionicons name="close-circle" size={18} color="#95a5a6" />
                          </TouchableOpacity>
                        )}
                      </View>
                      <Text style={styles.characterCount}>
                        {phone.length}/20 caracteres
                      </Text>
                    </View>

                    {/* Información de ayuda */}
                    <View style={styles.helpSection}>
                      <View style={styles.helpHeader}>
                        <Ionicons name="information-circle-outline" size={18} color="#3498db" />
                        <Text style={styles.helpTitle}>Formato Recomendado</Text>
                      </View>
                      <View style={styles.helpExamples}>
                        <Text style={styles.helpExample}>📱 Internacional: +1 234 567 8900</Text>
                        <Text style={styles.helpExample}>📱 Local: 1234 567 8900</Text>
                        <Text style={styles.helpExample}>📱 Móvil: 312 345 6789</Text>
                      </View>
                    </View>

                    {/* Estado de validación */}
                    {phone.length > 0 && (
                      <View style={styles.validationSection}>
                        <View style={styles.validationItem}>
                          <Ionicons
                            name={phone.length >= 10 ? "checkmark-circle" : "ellipse-outline"}
                            size={16}
                            color={phone.length >= 10 ? "#27ae60" : "#bdc3c7"}
                          />
                          <Text style={[
                            styles.validationText,
                            phone.length >= 10 && styles.validationTextValid
                          ]}>
                            Mínimo 10 caracteres
                          </Text>
                        </View>
                        <View style={styles.validationItem}>
                          <Ionicons
                            name={/^\+?[\d\s-()]{10,}$/.test(phone) ? "checkmark-circle" : "ellipse-outline"}
                            size={16}
                            color={/^\+?[\d\s-()]{10,}$/.test(phone) ? "#27ae60" : "#bdc3c7"}
                          />
                          <Text style={[
                            styles.validationText,
                            /^\+?[\d\s-()]{10,}$/.test(phone) && styles.validationTextValid
                          ]}>
                            Formato válido
                          </Text>
                        </View>
                      </View>
                    )}
                  </ScrollView>

                  {/* Footer del Modal */}
                  <View style={styles.modalFooter}>
                    <TouchableOpacity
                      style={[styles.button, styles.cancelButton]}
                      onPress={onClose}
                      disabled={loading}
                    >
                      <Text style={styles.cancelButtonText}>Cancelar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.button,
                        styles.saveButton,
                        (!phone.trim() || phone.length < 10) && styles.saveButtonDisabled
                      ]}
                      onPress={handleSave}
                      disabled={loading || !phone.trim() || phone.length < 10}
                    >
                      {loading ? (
                        <ActivityIndicator color="#fff" size="small" />
                      ) : (
                        <>
                          <Ionicons name="checkmark" size={18} color="#fff" />
                          <Text style={styles.saveButtonText}>Guardar Cambios</Text>
                        </>
                      )}
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </KeyboardAvoidingView>
          </Modal>
        );
      };

      export default EditPhoneModal;