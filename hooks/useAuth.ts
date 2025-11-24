import { useState } from 'react';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    AuthErrorCodes,
    sendPasswordResetEmail,
    sendEmailVerification,
    updateProfile
} from 'firebase/auth';
import { auth, db } from '@/config/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { useAuthContext } from '@/contexts/AuthContext';

const getFirebaseAuthErrorMessage = (errorCode: string): string => {
    const errorMessages: { [key: string]: string } = {
        'auth/email-already-in-use': 'Este email ya está registrado',
        'auth/invalid-email': 'El formato del email es inválido',
        'auth/operation-not-allowed': 'Operación no permitida',
        'auth/weak-password': 'La contraseña es muy débil',
        'auth/user-disabled': 'Esta cuenta ha sido deshabilitada',
        'auth/user-not-found': 'No existe una cuenta con este email',
        'auth/wrong-password': 'Contraseña incorrecta',
        'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde',
    };

    return errorMessages[errorCode] || 'Ocurrió un error inesperado';
};



export const useAuth = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { refreshUserData } = useAuthContext();

    const login = async (email: string, password: string) => {
        setLoading(true);
        setError(null);

        try {
            console.log('🔐 Intentando login con:', email);

            // ✅ SOLO autenticación con Firebase Auth
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            console.log('✅ Login exitoso. User ID:', user.uid);

            // Refrescar datos del usuario en el contexto
            await refreshUserData();

            return user;

        } catch (error: any) {
            console.error('❌ Error en login:', error.code, error.message);

            let errorMessage = 'Error al iniciar sesión';

            switch (error.code) {
                case AuthErrorCodes.INVALID_EMAIL:
                    errorMessage = 'Email inválido';
                    break;
                case AuthErrorCodes.USER_DELETED:
                    errorMessage = 'Usuario no encontrado';
                    break;
                case AuthErrorCodes.INVALID_PASSWORD:
                    errorMessage = 'Contraseña incorrecta';
                    break;
                case AuthErrorCodes.INVALID_APP_CREDENTIAL:
                    errorMessage = 'Credenciales inválidas';
                    break;
                default:
                    errorMessage = error.message || 'Error desconocido';
            }

            setError(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const register = async (name: string, email: string, password: string): Promise<void> => {
        try {
            setLoading(true);
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);

            // Enviar verificación de email automáticamente
            if (userCredential.user) {
                await sendEmailVerification(userCredential.user);

                // También puedes guardar el nombre en Firestore si lo necesitas
                await updateProfile(userCredential.user, {
                    displayName: name
                });
            }
        } catch (error: any) {
            console.error('Registration failed:', error);
            throw new Error(getFirebaseAuthErrorMessage(error.code));
        } finally {
            setLoading(false);
        }
    };

    const resetPassword = async (email: string): Promise<void> => {
        try {
            setLoading(true);
            await sendPasswordResetEmail(auth, email);
            // Firebase will send automatically an email with a reset link
        } catch (error: any) {
            console.error('Error resetting password:', error);
            throw new Error(getFirebaseAuthErrorMessage(error.code));
        } finally {
            setLoading(false);
        }
    };

    // Función OPCIONAL para datos uusario
    const getUserData = async (userId: string) => {
        try {
            const userDoc = await getDoc(doc(db, 'users', userId));
            if (userDoc.exists()) {
                return userDoc.data();
            }
            return null;
        } catch (error) {
            console.error('Error obteniendo datos de usuario:', error);
            return null;
        }
    };

    // Función para envio de verificación
    const resendVerificationEmail = async (): Promise<void> => {
        if (auth.currentUser) {
            await sendEmailVerification(auth.currentUser);
        }
    };

    return { login, register, getUserData, loading, error, resetPassword };
};