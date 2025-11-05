// functions/src/bigquery.ts
import { onCall } from "firebase-functions/v2/https";
import { BigQuery } from '@google-cloud/bigquery';

const bigquery = new BigQuery();

// Obtener datos de mantenimiento periódico
export const getMaintenanceData = onCall({
    cors: true,
    timeoutSeconds: 120,
    memory: "256MiB",
}, async (request) => {
    // Verificar autenticación
    if (!request.auth) {
        throw new Error("Usuario no autenticado");
    }

    try {
        const query = `
      SELECT 
        id, sistema, componente, km_10, km_20, km_30, km_40, km_50, km_60, km_70, km_80, observaciones
      FROM \`recordatorio-manual.DUOC_DT_MANUALES_GENERAL..mantenimientos_periodicos\`
      ORDER BY sistema, componente
    `;

        const [job] = await bigquery.createQueryJob({
            query: query,
            location: "US",
        });

        const [rows] = await job.getQueryResults();
        return { success: true, data: rows };
    } catch (error) {
        console.error("Error en BigQuery:", error);
        throw new Error("Error al obtener datos de mantenimiento");
    }
});

// Obtener intervalos de mantenimiento
export const getIntervalData = onCall({
    cors: true,
    timeoutSeconds: 120,
    memory: "256MiB",
}, async (request) => {
    if (!request.auth) {
        throw new Error("Usuario no autenticado");
    }

    try {
        const query = `
      SELECT id, km_intervalo, meses_intervalo
      FROM \`recordatorio-manual.DUOC_DT_MANUALES_GENERAL..intervalos_mantenimiento\`
      ORDER BY km_intervalo
    `;

        const [job] = await bigquery.createQueryJob({
            query: query,
            location: "US",
        });

        const [rows] = await job.getQueryResults();
        return { success: true, data: rows };
    } catch (error) {
        console.error("Error en BigQuery:", error);
        throw new Error("Error al obtener intervalos");
    }
});

// Obtener símbolos de mantenimiento
export const getSymbolData = onCall({
    cors: true,
    timeoutSeconds: 120,
    memory: "256MiB",
}, async (request) => {
    if (!request.auth) {
        throw new Error("Usuario no autenticado");
    }

    try {
        const query = `
            SELECT id, simbolo, descripcion
            FROM \`recordatorio-manual.DUOC_DT_MANUALES_GENERAL.simbolos_mantenimiento\`
        `;

        const [job] = await bigquery.createQueryJob({
            query: query,
            location: 'US',
        });

        const [rows] = await job.getQueryResults();
        return {success: true, data: rows};
    } catch (error) {
        console.error('Error en BigQuery:', error);
        throw new Error('Error al obtener símbolos');
    }
});

// Obtener condiciones severas
    export const getConditionData = onCall({
        cors: true,
        timeoutSeconds: 120,
        memory: "256MiB",
    }, async (request) => {
        if (!request.auth) {
            throw new Error("Usuario no autenticado");
        }
    try {
        const query = `
            SELECT id, condiciones, componente, modo_mantenimiento, intervalo_km, intervalo_meses
            FROM \`recordatorio-manual.DUOC_DT_MANUALES_GENERAL.condiciones_severas\`
        `;

        const [job] = await bigquery.createQueryJob({
            query: query,
            location: 'US',
        });

        const [rows] = await job.getQueryResults();
        return {success: true, data: rows};
    } catch (error) {
        console.error('Error en BigQuery:', error);
        throw new Error('Error al obtener condiciones severas');
    }
});