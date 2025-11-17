import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, onAuthStateChanged, signOut } from 'firebase/auth';
import { auth, db } from '@/config/firebase';
import { doc, getDoc, updateDoc, arrayUnion, arrayRemove  } from 'firebase/firestore';

interface UserData {
    uid: string;
    name: string;
    email: string;
    phone: string;
    createdAt: Date;
    vehicles: string[];
}

interface AuthContextType {
    user: User | null;
    userData: UserData | null;
    loading: boolean;
    isAuthenticated: boolean;
    logout: () => Promise<void>;
    refreshUserData: () => Promise<void>;
    updateUserPhone: (phone: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuthContext debe ser usado dentro de un AuthProvider');
    }
    return context;
};

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [userData, setUserData] = useState<UserData | null>(null);
    const [loading, setLoading] = useState(true);

    // Escuchar cambios en la autenticación
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            setUser(user);

            if (user) {
                // Cargar datos adicionales del usuario desde Firestore
                await loadUserData(user.uid);
            } else {
                setUserData(null);
            }

            setLoading(false);
        });

        return unsubscribe;
    }, []);

    const updateUserPhone = async (phone: string) => {
        if (!user) throw new Error('Usuario no autenticado');

        try {
          const userRef = doc(db, 'users', user.uid);
          await updateDoc(userRef, {
            phone: phone
          });
            // Actualizar datos locales
            await refreshUserData();
          } catch (error) {
            console.error('Error actualizando teléfono:', error);
            throw error;
          }
        };

    const loadUserData = async (userId: string) => {
        try {
            const userDoc = await getDoc(doc(db, 'users', userId));
            if (userDoc.exists()) {
                const data = userDoc.data();
                setUserData({
                    uid: userId,
                    name: data.name,
                    email: data.email,
                    phone: data.phone,
                    createdAt: data.createdAt?.toDate() || new Date(),
                    vehicles: data.vehicles || []
                });
            }
        } catch (error) {
            console.error('Error cargando datos del usuario:', error);
        }
    };

    const refreshUserData = async () => {
        if (user) {
            await loadUserData(user.uid);
        }
    };

    const logout = async () => {
        try {
            await signOut(auth);
            setUser(null);
            setUserData(null);
        } catch (error) {
            console.error('Error cerrando sesión:', error);
            throw error;
        }
    };

    const value: AuthContextType = {
        user,
        userData,
        loading,
        isAuthenticated: !!user,
        logout,
        refreshUserData,
        updateUserPhone
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};