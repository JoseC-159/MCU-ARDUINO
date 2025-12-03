import React, { useState } from 'react';
import { View, ScrollView, Text} from 'react-native';
import { styles } from './styles';
import ControlButton from '@/components/arduino/Controlbutton';
import { useConnectionManager } from '@/hooks/useConnectionManager';
import ConnectionMethodModal from '@/components/Connection/ConnectionMethodModal';
import BluetoothConnection from '@/components/Connection/BluetoothConnection';
import WifiConnection from '@/components/Connection/WifiConnection';
import ConnectionStatus from '@/components/Connection/connectionStatus'
import DeviceManagementModal from '@/components/Connection/DeviceManagementModal';
import { useAlert } from '@/contexts/AlertContext';



const MainMenu: React.FC = () => {
    const [radioOn, setRadioOn] = useState(false);
    const [lightsOn, setLightsOn] = useState(false);
    const [acOn, setAcOn] = useState(false);
    const [doorsLocked, setDoorsLocked] = useState(false);
    const [isSendingCommand, setIsSendingCommand] = useState(false);
    const [showManagementModal, setShowManagementModal] = useState(false);
    const { showAlert } = useAlert();

    const {
        connectedDevice,
        sendCommand,
        isConnected,
        connectionType,
        selectedMethod,
        showMethodModal,
        openConnectionModal,
        closeConnectionModal,
        selectConnectionMethod,
        handleConnected,
    } = useConnectionManager();


    // Envío de los comandos al arduino
    const handleCommand = async (command: string, successMessage: string) => {
        if (!isConnected) {
            showAlert('Error', 'No hay dispositivo conectado');
            return;
        }

        if (isSendingCommand) return;
        setIsSendingCommand(true);

        try {
            const result = await sendCommand(command);

            // Actualizar estado local
            switch (command) {
                case 'RADIO_ON': setRadioOn(true); break;
                case 'RADIO_OFF': setRadioOn(false); break;
                case 'LIGHTS_ON': setLightsOn(true); break;
                case 'LIGHTS_OFF': setLightsOn(false); break;
                case 'AC_ON': setAcOn(true); break;
                case 'AC_OFF': setAcOn(false); break;
                case 'LOCK': setDoorsLocked(true); break;
                case 'UNLOCK': setDoorsLocked(false); break;
            }

            console.log('Respuesta del comando:', result);
        } catch (error: any) {
            showAlert('Error: ', error.message);
        } finally {
            setIsSendingCommand(false);
        }
    };

    // Función específica para control de puertas
    const handleDoorsControl = async () => {
        if (!isConnected) {
            showAlert('Error', 'No hay dispositivo conectado');
            return;
        }

        if (isSendingCommand) return;
        setIsSendingCommand(true);

        const command = doorsLocked ? 'UNLOCK' : 'LOCK';

        try {
            const result = await sendCommand(command);
            //Empieza como True (doorsLocked)
            setDoorsLocked(!doorsLocked);
            console.log('Respuesta del comando puertas:', result);
        } catch (error: any) {
            showAlert('Error', error.message);
        } finally {
            setIsSendingCommand(false);
        }
    };

    return (
        <View style={[styles.container
        ]}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>Control Principal</Text>
                    <Text style={styles.subtitle}>
                        {connectedDevice
                            ? `Conectado desde ${connectionType}.`
                            : 'Dispositivo desconectado'}
                    </Text>
                    <View style={styles.connectionSection}>
                        <ConnectionStatus
                            isConnected={isConnected}
                            connectionType={connectionType}
                            deviceName={connectedDevice?.name}
                            onConnectPress={openConnectionModal}
                            onManagePress={() => setShowManagementModal(true)}
                        />
                    </View>
                </View>

                <View style={styles.controlsGrid}>
                    <ControlButton
                        title={doorsLocked ? "Puertas ON" : "Puertas OFF"}
                        icon={require('../../../assets/icons/doors.png')}
                        onPress={handleDoorsControl}
                        isActive={doorsLocked}
                        disabled={isSendingCommand || !isConnected}
                    />

                    <ControlButton
                        title={radioOn ? "Radio ON" : "Radio OFF"}
                        icon={require('@/assets/icons/Radio.png')}
                        onPress={() => handleCommand(
                            radioOn ? 'RADIO_OFF' : 'RADIO_ON',
                            radioOn ? 'Radio apagada' : 'Radio encendida'
                        )}
                        isActive={radioOn}
                        disabled={isSendingCommand || !isConnected}
                    />

                    <ControlButton
                        title={lightsOn ? "Luces ON" : "Luces OFF"}
                        icon={require('@/assets/icons/lights.png')}
                        onPress={() => handleCommand(
                            lightsOn ? 'LIGHTS_OFF' : 'LIGHTS_ON',
                            lightsOn ? 'Luces apagadas' : 'Luces encendidas'
                        )}
                        isActive={lightsOn}
                        disabled={isSendingCommand || !isConnected}
                    />

                    <ControlButton
                        title={acOn ? "A/C ON" : "A/C OFF"}
                        icon={require('@/assets/icons/ac.png')}
                        onPress={() => handleCommand(
                            acOn ? 'AC_OFF' : 'AC_ON',
                            acOn ? 'A/C apagado' : 'A/C encendido'
                        )}
                        isActive={acOn}
                        disabled={isSendingCommand || !isConnected}
                    />

                    <ControlButton
                        title="Ventanas"
                        icon={require('../../../assets/icons/windows.png')}
                        onPress={() => showAlert('Ventanas', 'Funcionalidad en desarrollo')}
                        disabled={true}
                    />

                    <ControlButton
                        title="Motor"
                        icon={require('../../../assets/icons/engine.png')}
                        onPress={() => showAlert('Motor', 'Funcionalidad en desarrollo')}
                        disabled={true}
                    />
                </View>
            </ScrollView>

            {/* Modal de Selección del Método */}
            <ConnectionMethodModal
                visible={showMethodModal}
                onClose={closeConnectionModal}
                onSelectMethod={selectConnectionMethod}
            />

            {/* Modal de Conexión Bluetooth */}
            <BluetoothConnection
                visible={selectedMethod === 'bluetooth'}
                onClose={closeConnectionModal}
                onConnected={handleConnected}
            />

            {/* Modal de Conexión WiFi */}
            <WifiConnection
                visible={selectedMethod === 'wifi'}
                onClose={closeConnectionModal}
                onConnected={handleConnected}
            />

            {/* Modal de Gestión del Dispositivo */}
            <DeviceManagementModal
                visible={showManagementModal}
                onClose={() => setShowManagementModal(false)}
            />

        </View>

    );
};

export default MainMenu;