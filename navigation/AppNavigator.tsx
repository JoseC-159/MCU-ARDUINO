import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MainMenuScreen from '../app/MainMenuScreen';
import StatusMenuScreen from '../app/StatusMenuScreen';

const Tab = createBottomTabNavigator();

const AppNavigator: React.FC = () => {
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

export default AppNavigator;