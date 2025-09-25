import React, { useState } from 'react';
import { View, ScrollView, Text, Alert } from 'react-native';
import { styles } from './styles';
import ControlButton from '@/components/arduino/Controlbutton';
import { useBluetooth } from '@/hooks/useBluetooth';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const MainMenu: React.FC = () => {
    const insets = useSafeAreaInsets();
    const [currentScreen] = useState('MainMenu');
    const [radioOn, setRadioOn] = useState(false);
    const [lightsOn, setLightsOn] = useState(false);
    const [acOn, setAcOn] = useState(false);

    const { connectedDevice, sendCommand } = useBluetooth();

    const handleRadioToggle = async () => {
        if (!connectedDevice) {
            Alert.alert('Error', 'No hay dispositivo conectado');
            return;
        }

        try {
            const command = radioOn ? 'RADIO_OFF' : 'RADIO_ON';
            await sendCommand(command);
            setRadioOn(!radioOn);
            Alert.alert('Éxito', `Radio ${radioOn ? 'apagada' : 'encendida'}`);
        } catch (error) {
            Alert.alert('Error', 'No se pudo controlar la radio:');
        }
    };

    const handleLightsToggle = async () => {
        if (!connectedDevice) {
            Alert.alert('Error', 'No hay dispositivo conectado');
            return;
        }

        try {
            const command = lightsOn ? 'LIGHTS_OFF' : 'LIGHTS_ON';
            await sendCommand(command);
            setLightsOn(!lightsOn);
        } catch (error) {
            Alert.alert('Error', 'No se pudo controlar las luces');
        }
    };

    const handleACToggle = async () => {
        if (!connectedDevice) {
            Alert.alert('Error', 'No hay dispositivo conectado');
            return;
        }

        try {
            const command = acOn ? 'AC_OFF' : 'AC_ON';
            await sendCommand(command);
            setAcOn(!acOn);
        } catch (error) {
            Alert.alert('Error', 'No se pudo controlar el A/C');
        }
    };

    return (
        <View style={[styles.container,
            {
                paddingTop: insets.top,      // Respeta notch/status bar
                paddingBottom: insets.bottom, // Respeta barra de navegación
                paddingLeft: insets.left,     // Respeta bordes redondeados
                paddingRight: insets.right,
            }
        ]}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.title}>Control Principal</Text>
                <Text style={styles.subtitle}>
                    {connectedDevice
                        ? `Conectado a: ${connectedDevice.name}`
                        : 'Dispositivo no conectado'}
                </Text>

                <View style={styles.controlsGrid}>
                    <ControlButton
                        title={radioOn ? "Radio ON" : "Radio OFF"}
                        icon={require('@/assets/icons/Radio.png')}
                        onPress={handleRadioToggle}
                        isActive={radioOn}
                    />

                    <ControlButton
                        title={lightsOn ? "Luces ON" : "Luces OFF"}
                        icon={require('@/assets/icons/lights.png')}
                        onPress={handleLightsToggle}
                        isActive={lightsOn}
                    />

                    <ControlButton
                        title={acOn ? "A/C ON" : "A/C OFF"}
                        icon={require('@/assets/icons/ac.png')}
                        onPress={handleACToggle}
                        isActive={acOn}
                    />

                    <ControlButton
                        title="Ventanas"
                        icon={require('../../../assets/icons/windows.png')}
                        onPress={() => Alert.alert('Ventanas', 'Funcionalidad en desarrollo')}
                    />

                    <ControlButton
                        title="Puertas"
                        icon={require('../../../assets/icons/doors.png')}
                        onPress={() => Alert.alert('Puertas', 'Funcionalidad en desarrollo')}
                    />

                    <ControlButton
                        title="Motor"
                        icon={require('../../../assets/icons/engine.png')}
                        onPress={() => Alert.alert('Motor', 'Funcionalidad en desarrollo')}
                    />
                </View>
            </ScrollView>
        </View>
    );
};

export default MainMenu;