import {
    collection,
    doc,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    DocumentReference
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
        const userRef = doc(db, 'users', userId);
        const q = query(vehiclesRef, where('ownerId', '==', userId));
        const querySnapshot = await getDocs(q);
        const vehicles: Vehicle[] = [];

        querySnapshot.forEach((doc) => {
            try {
                const data = doc.data();
                let ownerIdValue = userId;

                if (data.ownerId && typeof data.ownerId === 'object' && data.ownerId.path ){
                    const pathParts = data.ownerId.path.split('/');
                    ownerIdValue = pathParts[pathParts.length - 1];
                } else if (typeof data.ownerId === 'string') {
                    ownerIdValue = data.ownerId;
                }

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
            } catch (parseError) {
                console.error('❌ Error parseando vehículo:', parseError, doc.data());
            }
        })

        if (vehicles.length === 0) {
            console.log('🔄 Intentando búsqueda con ownerId como string...');
            const qString = query(vehiclesRef, where('ownerId', '==', userId));
            const stringSnapshot = await getDocs(qString);

            stringSnapshot.forEach((doc) => {
                const data = doc.data();
                vehicles.push({
                    id: doc.id,
                    name: data.name || '',
                    model: data.model || '',
                    year: data.year || '',
                    arduinoModule: data.arduinoModule || '',
                    isDefault: data.isDefault || false,
                    ownerId: userId,
                    maintenance: data.maintenance || []
                });
            });
            console.log(`📊 Vehículos encontrados (string): ${stringSnapshot.size}`);
        }

        console.log('✅ Vehículos procesados:', vehicles.length);
        return vehicles;
    } catch (error) {
        console.error('❌ Error obteniendo vehículos:', error);
        throw error;
    }
  },

  // Crear nuevo vehículo
  createVehicle: async (vehicleData: CreateVehicleData, userId: string): Promise<Vehicle> => {
    try {
      // Verificar si es el primer vehículo
        const userVehicles = await vehicleService.getUserVehicles(userId);
        const isDefault = userVehicles.length === 0;
        const userRef = doc(db, 'users', userId);

        const vehicleDataToSave = {
            ...vehicleData,
            arduinoModule: '',
            isDefault,
            ownerId: userRef, // Guardar como referencia
            maintenance: [],
            createdAt: new Date()
        };

        const vehicleRef = await addDoc(collection(db, 'vehicles'), vehicleDataToSave);

        const newVehicle = {
            id: vehicleRef.id,
            ...vehicleData,
            arduinoModule: '',
            isDefault,
            ownerId: userId,
            maintenance: []
        };

      return newVehicle;
    } catch (error) {
      console.error('Error creando vehículo:', error);
      throw error;
    }
  },

  // Actualizar vehículo
    updateVehicle: async (vehicleId: string, updates: Partial<Vehicle>): Promise<void> => {
        try {
            console.log('✏️ Actualizando vehículo:', vehicleId, updates);

            const vehicleRef = doc(db, 'vehicles', vehicleId);

            // Si se actualiza ownerId, convertirlo a referencia
            const updatesToSave = { ...updates };
            if (updates.ownerId && typeof updates.ownerId === 'string') {
                updatesToSave.ownerId = doc(db, 'users', updates.ownerId);
            }

            await updateDoc(vehicleRef, updatesToSave);
            console.log('✅ Vehículo actualizado');
        } catch (error) {
            console.error('❌ Error actualizando vehículo:', error);
            throw error;
        }
    },

  // Eliminar vehículo
    deleteVehicle: async (vehicleId: string): Promise<void> => {
        try {
            console.log('Eliminando vehículo:', vehicleId);
            const vehicleRef = doc(db, 'vehicles', vehicleId);
            await deleteDoc(vehicleRef);
            console.log('Vehículo eliminado');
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