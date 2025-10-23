import { useEffect, useState } from "react";


export const useVehicleData = () => {
    const [vehicleData, setVehicleData] = useState({
        totalKm: 0,
        speed: 0,
        engineTemp: 0,
    });
//  Simulación de datos de prueba (Hay q eliminarlos después)
    useEffect(() => {

        setVehicleData({
            totalKm: 12345,
            speed: 80,
            engineTemp: 95,
        });
    }, []);

    return vehicleData;


//  Es necesario definir "connectedDevice" correctamente en "useBluetooth.ts" antes de descomentar este código.
/*
    useEffect(() => {
        if (connectedDevice) {
            // Suscribirse a las actualizaciones del característico de kilometraje
            const subscription = device.monitorCharacteristicForService(
                SERVICE_UUID,
                KILOMETER_CHARACTERISTIC_UUID,
                (error, characteristic) => {
                    if (error) {
                        console.error('Error receiving data:', error);
                        return;
                    }

                    if (characteristic?.value) {
                        const kilometers = parseFloat(characteristic.value);
                        setVehicleData(prev => ({
                            ...prev,
                            totalKm: kilometers
                        }));
                    }
                }
            );

            return () => subscription.remove();
        }
    }, [connectedDevice]);

    return vehicleData;
*/
};