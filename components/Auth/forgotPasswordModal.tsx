import React, { useState } from 'react';
import {
    Modal,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { useAuth } from '@/hooks/useAuth';
import { styles } from './styles';

interface ForgotPasswordModalProps {
    visible: boolean;
    onClose: () => void;
}

const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({
                                                                     visible,
                                                                     onClose,
                                                                 }) => {
    const [email, setEmail] = useState('');
    const [emailSent, setEmailSent] = useState(false);
    const { resetPassword, loading } = useAuth();

    // Restablecer contraseña
    const handleResetPassword = async () => {
        if (!email.trim()) {
            Alert.alert('Error', 'Por favor ingresa tu email');
            return;
        }

        try {
            await resetPassword(email);
            setEmailSent(true);
            Alert.alert(
                'Email enviado',
                'Revisa tu bandeja de entrada para restablecer tu contraseña'
            );
        } catch (error: any) {
            Alert.alert('Error', error.message);
        }
    };

    // Cerrar modal de envío de código al email.
    const handleClose = () => {
        setEmail('');
        setEmailSent(false);
        onClose();
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            presentationStyle="pageSheet"
            onRequestClose={handleClose}
        >
            <View style={styles.modalContainer}>
                <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Restablecer Contraseña</Text>
                    <TouchableOpacity onPress={handleClose}>
                        <Text style={styles.closeButton}>✕</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.modalContent}>
                    {!emailSent ? (
                        <>
                            <Text style={styles.instructions}>
                                Ingresa tu email y te enviaremos un enlace para restablecer tu contraseña.
                            </Text>

                            <TextInput
                                style={styles.input}
                                placeholder="email@dominio.com"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />

                            <TouchableOpacity
                                style={[styles.button, loading && styles.buttonDisabled]}
                                onPress={handleResetPassword}
                                disabled={loading}
                            >
                                {loading ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={styles.buttonText}>Enviar enlace de recuperación</Text>
                                )}
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.secondaryButton}
                                onPress={handleClose}
                            >
                                <Text style={styles.secondaryButtonText}>Cancelar</Text>
                            </TouchableOpacity>
                        </>
                    ) : (
                        <>
                            <Text style={styles.successTitle}>Email enviado!</Text>
                            <Text style={styles.successText}>
                                Hemos enviado un enlace de recuperación a:{'\n'}
                                <Text style={styles.emailText}>{email}</Text>
                                {'\n\n'}
                                Revisa tu bandeja de entrada y sigue las instrucciones.
                            </Text>
                            <Text style={styles.noteText}>
                                💡 ¿No ves el email? Revisa tu carpeta de spam.
                            </Text>

                            <TouchableOpacity
                                style={styles.button}
                                onPress={handleClose}
                            >
                                <Text style={styles.buttonText}>Entendido</Text>
                            </TouchableOpacity>
                        </>
                    )}
                </View>
            </View>
        </Modal>
    );
};

export default ForgotPasswordModal;