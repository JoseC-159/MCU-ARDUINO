import React, { useState, useEffect } from 'react';
import {
    View,
    ScrollView,
    Text,
    Image,
    TouchableOpacity,
    Alert,
    ActivityIndicator
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthContext } from '@/contexts/AuthContext';
import { useConnectionManager } from '@/hooks/useConnectionManager';
import { styles } from './styles';
import VehicleCard from '@/components/Profile/VehicleCard';
import AddVehicleModal from '@/components/Profile/AddVehicleModal';
import AssociateModuleModal from '@/components/Profile/AssociateModuleModal';

interface Vehicle {
    id: string;
    name: string;
    model: string;
    year: string;
    arduinoModule?: string;
    isDefault: boolean;
}

interface CreateVehicleData {
    name: string;
    model: string;
    year: string;
}

interface Vehicle extends CreateVehicleData {
    id: string;
    arduinoModule?: string;
    isDefault: boolean;
}

const Profile: React.FC = () => {
    const { userData, isAuthenticated } = useAuthContext();
    const { connectedDevice, connectionType } = useConnectionManager();

    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAddVehicleModalVisible, setAddVehicleModalVisible] = useState(false);
    const [isAssociateModalVisible, setAssociateModalVisible] = useState(false);
    const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
    const [availableModules, setAvailableModules] = useState<string[]>([]);

    // Cargar vehículos del usuario (simulación)
    useEffect(() => {
        const loadUserVehicles = async () => {
            setLoading(true);
            try {
                // En una app real, esto vendría de tu base de datos
                const userVehicles: Vehicle[] = [
                    {
                        id: '1',
                        name: 'Auto Personal',
                        model: 'Toyota Corolla',
                        year: '2022',
                        arduinoModule: 'ARDUINO-001',
                        isDefault: true
                    },
                    {
                        id: '2',
                        name: 'Auto de Trabajo',
                        model: 'Honda Civic',
                        year: '2020',
                        arduinoModule: '',
                        isDefault: false
                    }
                ];
                setVehicles(userVehicles);
            } catch (error) {
                console.error('Error loading vehicles:', error);
                Alert.alert('Error', 'No se pudieron cargar los vehículos');
            } finally {
                setLoading(false);
            }
        };

        if (isAuthenticated) {
            loadUserVehicles();
        }
    }, [isAuthenticated]);

    // Detectar módulos disponibles cuando se conecta un dispositivo
    useEffect(() => {
        if (connectedDevice && connectionType) {
            const moduleId = `${connectionType.toUpperCase()}-${connectedDevice.id.slice(-4)}`;

            // Verificar si el módulo ya está asociado a algún vehículo
            const isModuleAssociated = vehicles.some(vehicle =>
                vehicle.arduinoModule === moduleId
            );

            if (!isModuleAssociated) {
                setAvailableModules(prev => [...prev, moduleId]);
                // Mostrar sugerencia para asociar el módulo
                Alert.alert(
                    'Módulo Detectado',
                    `Se ha detectado un nuevo módulo (${moduleId}). ¿Deseas asociarlo a un vehículo?`,
                    [
                        { text: 'Ahora no', style: 'cancel' },
                        {
                            text: 'Asociar',
                            onPress: () => setAssociateModalVisible(true)
                        }
                    ]
                );
            }
        }
    }, [connectedDevice, connectionType, vehicles]);

    const handleAddVehicle = (vehicleData: CreateVehicleData) => {
        const newVehicle: Vehicle = {
            ...vehicleData,
            id: Date.now().toString(),
            arduinoModule: '',
            isDefault: vehicles.length === 0 // El primer vehículo será el predeterminado
        };
        setVehicles(prev => [...prev, newVehicle]);
        setAddVehicleModalVisible(false);
        Alert.alert('Éxito', 'Vehículo agregado correctamente');
    };

    const handleAssociateModule = (vehicleId: string, moduleId: string) => {
        setVehicles(prev =>
            prev.map(vehicle =>
                vehicle.id === vehicleId
                    ? { ...vehicle, arduinoModule: moduleId }
                    : vehicle
            )
        );
        setAssociateModalVisible(false);
        setAvailableModules(prev => prev.filter(id => id !== moduleId));
        Alert.alert('Éxito', 'Módulo asociado correctamente al vehículo');
    };

    const handleRemoveVehicle = (vehicleId: string) => {
        Alert.alert(
            'Eliminar Vehículo',
            '¿Estás seguro de que quieres eliminar este vehículo?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: () => {
                        setVehicles(prev => prev.filter(vehicle => vehicle.id !== vehicleId));
                        Alert.alert('Éxito', 'Vehículo eliminado correctamente');
                    }
                }
            ]
        );
    };

    const handleSetDefault = (vehicleId: string) => {
        setVehicles(prev =>
            prev.map(vehicle => ({
                ...vehicle,
                isDefault: vehicle.id === vehicleId
            }))
        );
    };

    if (!isAuthenticated) {
        return (
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.container}>
                    <View style={styles.notAuthenticated}>
                        <Text style={styles.notAuthenticatedText}>
                            Inicia sesión para ver tu perfil
                        </Text>
                    </View>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <ScrollView contentContainerStyle={styles.content}>
                    {/* Sección de Información del Usuario */}
                    <View style={styles.userSection}>
                        <View style={styles.userHeader}>
                            <Image
                                source={require('@/assets/icons/user-icon.png')}
                                style={styles.userIcon}
                                defaultSource={require('@/assets/icons/user-icon.png')}
                            />
                            <View style={styles.userInfo}>
                                <Text style={styles.userName}>{userData?.name || 'Invitado'}</Text>
                                <Text style={styles.userEmail}>{userData?.email}</Text>
                            </View>
                        </View>

                        <View style={styles.infoSection}>
                            <Text style={styles.sectionTitle}>Información Personal</Text>

                            <View style={styles.infoItem}>
                                <Text style={styles.infoLabel}>Nombre completo:</Text>
                                <Text style={styles.infoValue}>{userData?.name}</Text>
                            </View>

                            <View style={styles.infoItem}>
                                <Text style={styles.infoLabel}>Correo electrónico:</Text>
                                <Text style={styles.infoValue}>{userData?.email}</Text>
                            </View>

                            <View style={styles.infoItem}>
                                <Text style={styles.infoLabel}>Teléfono:</Text>
                                <Text style={styles.infoValue}>+1 234 567 8900</Text>
                            </View>

                            <View style={styles.infoItem}>
                                <Text style={styles.infoLabel}>Miembro desde:</Text>
                                <Text style={styles.infoValue}>
                                    {userData?.createdAt ? new Date(userData.createdAt).toLocaleDateString() : 'N/A'}
                                </Text>
                            </View>
                        </View>
                    </View>

                    {/* Sección de Vehículos Registrados */}
                    <View style={styles.vehiclesSection}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Mis Vehículos</Text>
                            <TouchableOpacity
                                style={styles.addButton}
                                onPress={() => setAddVehicleModalVisible(true)}
                            >
                                <Text style={styles.addButtonText}>+ Agregar Vehículo</Text>
                            </TouchableOpacity>
                        </View>

                        {loading ? (
                            <View style={styles.loadingContainer}>
                                <ActivityIndicator size="large" color="#3498db" />
                                <Text style={styles.loadingText}>Cargando vehículos...</Text>
                            </View>
                        ) : vehicles.length === 0 ? (
                            <View style={styles.noVehicles}>
                                <Text style={styles.noVehiclesText}>No tienes vehículos registrados</Text>
                                <TouchableOpacity
                                    style={styles.addFirstVehicleButton}
                                    onPress={() => setAddVehicleModalVisible(true)}
                                >
                                    <Text style={styles.addFirstVehicleText}>Registrar mi primer vehículo</Text>
                                </TouchableOpacity>
                            </View>
                        ) : (
                            <View style={styles.vehiclesList}>
                                {vehicles.map(vehicle => (
                                    <VehicleCard
                                        key={vehicle.id}
                                        vehicle={vehicle}
                                        onAssociateModule={() => {
                                            setSelectedVehicle(vehicle);
                                            setAssociateModalVisible(true);
                                        }}
                                        onRemove={() => handleRemoveVehicle(vehicle.id)}
                                        onSetDefault={() => handleSetDefault(vehicle.id)}
                                        availableModules={availableModules}
                                    />
                                ))}
                            </View>
                        )}
                    </View>

                    {/* Información de Conexión */}
                    <View style={styles.connectionSection}>
                        <Text style={styles.sectionTitle}>Estado de Conexión</Text>
                        <View style={styles.connectionInfo}>
                            <Text style={styles.connectionText}>
                                {connectedDevice
                                    ? `Conectado via ${connectionType} a: ${connectedDevice.name}`
                                    : 'No hay dispositivos conectados'
                                }
                            </Text>
                        </View>
                    </View>
                </ScrollView>

                {/* Modales */}
                <AddVehicleModal
                    visible={isAddVehicleModalVisible}
                    onClose={() => setAddVehicleModalVisible(false)}
                    onAddVehicle={handleAddVehicle}
                />

                <AssociateModuleModal
                    visible={isAssociateModalVisible}
                    onClose={() => setAssociateModalVisible(false)}
                    vehicles={vehicles.filter(vehicle => !vehicle.arduinoModule)}
                    availableModules={availableModules}
                    onAssociateModule={handleAssociateModule}
                    selectedVehicle={selectedVehicle}
                />
            </View>
        </SafeAreaView>
    );
};

export default Profile;