import { useState } from 'react';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    AuthErrorCodes
} from 'firebase/auth';
import { auth, db } from '@/config/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { useAuthContext } from '@/contexts/AuthContext';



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

    const register = async (name: string, email: string, password: string) => {
        setLoading(true);
        setError(null);

        try {
            console.log('📝 Intentando registrar:', email);

            // 1. Crear usuario en Firebase Auth
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            console.log('Usuario creado en Auth. ID:', user.uid);

            // 2. Crear documento en Firestore
            await setDoc(doc(db, 'users', user.uid), {
                name,
                email,
                createdAt: new Date(),
                vehicles: []
            });

            console.log('Usuario guardado en Firestore');

            // 3. Refrescar datos del usuario en el contexto
            await refreshUserData();

            return user;

        } catch (error: any) {
            console.error('❌ Error en registro:', error.code, error.message);

            let errorMessage = 'Error al registrar usuario.';

            switch (error.code) {
                case AuthErrorCodes.EMAIL_EXISTS:
                    errorMessage = 'El email ya está en uso';
                    break;
                case AuthErrorCodes.WEAK_PASSWORD:
                    errorMessage = 'La contraseña es muy débil (mínimo 6 caracteres)';
                    break;
                case AuthErrorCodes.INVALID_EMAIL:
                    errorMessage = 'Email inválido';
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

    // ✅ Función OPCIONAL para obtener datos adicionales del usuario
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

    return { login, register, getUserData, loading, error };
};