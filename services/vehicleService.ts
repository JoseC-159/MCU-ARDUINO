import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where
} from 'firebase/firestore';
import { db } from '@/config/firebase';

export interface Vehicle {
  id: string;
  name: string;
  model: string;
  year: string;
  arduinoModule?: string;
  isDefault: boolean;
  ownerId: string;
  maintenance: string[];
}

export interface CreateVehicleData {
  name: string;
  model: string;
  year: string;
}

export const vehicleService = {
  // Obtener vehículos del usuario
  getUserVehicles: async (userId: string): Promise<Vehicle[]> => {
    try {
      const vehiclesRef = collection(db, 'vehicles');
      const q = query(vehiclesRef, where('ownerId', '==', userId));
      const querySnapshot = await getDocs(q);

      const vehicles: Vehicle[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        vehicles.push({
          id: doc.id,
          name: data.name,
          model: data.model,
          year: data.year,
          arduinoModule: data.arduinoModule || '',
          isDefault: data.isDefault || false,
          ownerId: data.ownerId,
          maintenance: data.maintenance || []
        });
      });

      return vehicles;
    } catch (error) {
      console.error('Error obteniendo vehículos:', error);
      throw error;
    }
  },

  // Crear nuevo vehículo
  createVehicle: async (vehicleData: CreateVehicleData, userId: string): Promise<Vehicle> => {
    try {
      // Verificar si es el primer vehículo
      const userVehicles = await vehicleService.getUserVehicles(userId);
      const isDefault = userVehicles.length === 0;

      const vehicleRef = await addDoc(collection(db, 'vehicles'), {
        ...vehicleData,
        arduinoModule: '',
        isDefault,
        ownerId: userId,
        maintenance: [],
        createdAt: new Date()
      });

      return {
        id: vehicleRef.id,
        ...vehicleData,
        arduinoModule: '',
        isDefault,
        ownerId: userId,
        maintenance: []
      };
    } catch (error) {
      console.error('Error creando vehículo:', error);
      throw error;
    }
  },

  // Actualizar vehículo
  updateVehicle: async (vehicleId: string, updates: Partial<Vehicle>): Promise<void> => {
    try {
      const vehicleRef = doc(db, 'vehicles', vehicleId);
      await updateDoc(vehicleRef, updates);
    } catch (error) {
      console.error('Error actualizando vehículo:', error);
      throw error;
    }
  },

  // Eliminar vehículo
  deleteVehicle: async (vehicleId: string): Promise<void> => {
    try {
      const vehicleRef = doc(db, 'vehicles', vehicleId);
      await deleteDoc(vehicleRef);
    } catch (error) {
      console.error('Error eliminando vehículo:', error);
      throw error;
    }
  },

  // Establecer vehículo por defecto
  setDefaultVehicle: async (vehicleId: string, userId: string): Promise<void> => {
    try {
      // Primero, quitar default de todos los vehículos del usuario
      const userVehicles = await vehicleService.getUserVehicles(userId);
      const updatePromises = userVehicles.map(vehicle =>
        vehicleService.updateVehicle(vehicle.id, { isDefault: false })
      );

      await Promise.all(updatePromises);

      // Luego, establecer el nuevo vehículo como default
      await vehicleService.updateVehicle(vehicleId, { isDefault: true });
    } catch (error) {
      console.error('Error estableciendo vehículo por defecto:', error);
      throw error;
    }
  }
};