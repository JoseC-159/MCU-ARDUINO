import React, { useState, useEffect } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import MainMenuScreen from '../app/MainMenuScreen';
import StatusMenuScreen from '../app/StatusMenuScreen';
import Login from '@/app/src/Login';
import Register from '@/app/src/Register';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simular verificación de autenticación
        const checkAuth = async () => {
            await new Promise(resolve => setTimeout(resolve, 1000));
            // Falta meter login
            setIsAuthenticated(false);
            setIsLoading(false);
        };

        checkAuth();

    }, []);

    const loginSuccess = () => {
        setIsAuthenticated(true);
    }

    const registerSuccess = () => {
        // Queda pendiente hacer la lógica de gestión de registro
        console.log("Registro Exitoso.")
    }

    return { isAuthenticated, isLoading, loginSuccess, registerSuccess };
};

const TabNavigator = () => {
    return (
            <Tab.Navigator
                screenOptions={{
                    headerShown: false,
                    tabBarStyle: { display: 'none' },
                }}
            >
                <Tab.Screen name="MainMenu" component={MainMenuScreen} />
                <Tab.Screen name="StatusMenu" component={StatusMenuScreen} />
            </Tab.Navigator>
    );
};

const AuthNavigator = ({onLoginSuccess, onRegisterSuccess}: {onLoginSuccess: () => void; onRegisterSuccess: () => void}) => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen name="Login">
                {(props) => <Login {...props} onLoginSuccess={onLoginSuccess} />}
            </Stack.Screen>
            <Stack.Screen name="Register">
                {(props) => <Register {...props} onRegisterSuccess={onRegisterSuccess}/>}
            </Stack.Screen>
        </Stack.Navigator>
    );
};

const AppNavigator: React.FC = () => {
    const { isAuthenticated, isLoading, loginSuccess, registerSuccess } = useAuth();

    // Mostrar loading mientras verifica autenticación
    if (isLoading) {
        return null; // Aqui meter un componete de login cuando se haga
    }

    return isAuthenticated ?
        (<TabNavigator />) :
        (<AuthNavigator
            onLoginSuccess={loginSuccess}
            onRegisterSuccess={registerSuccess}
        />
        );
};

export default AppNavigator;