// functions/src/bigquery.ts
import { onCall } from 'firebase-functions/v2/https';
import { HttpsError } from 'firebase-functions/v2/https';
import { BigQuery } from '@google-cloud/bigquery';

const bigquery = new BigQuery({
  projectId: 'recordatorio-manual',
});

// Obtener datos de mantenimiento periódico
export const getMaintenanceData = onCall({
  cors: true,
  timeoutSeconds: 120,
  memory: '256MiB',
}, async (request) => {
  // Verificar autenticación
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Usuario no autenticado');
  }

  try {
    console.log('🔧 Configuración BigQuery:');
    console.log('- Proyecto configurado:', 'recordatorio-manual');
    console.log('- Service Account:', process.env.GCP_PROJECT ? `${process.env.GCP_PROJECT}-compute@developer.gserviceaccount.com` : 'No disponible');

    const query = `
      SELECT 
        id, sistema, componente, km_10, km_20, km_30, km_40, km_50, km_60, km_70, km_80, observaciones
      FROM \`recordatorio-manual.DUOC_DT_MANUALES_GENERAL.Mantenimientos_periodicos\`
      ORDER BY sistema, componente
    `;

    console.log('🔍 Ejecutando query:', query);

    const [job] = await bigquery.createQueryJob({
      query: query,
      location: 'US',
    });

    console.log('📤 Job creado:', job.id);

    const [rows] = await job.getQueryResults();
    console.log(`✅ BigQuery: ${rows.length} filas obtenidas`);
    return { success: true, data: rows };
  } catch (error) {
    console.error('Error en BigQuery:', error);
    throw new HttpsError('internal','Error al obtener datos de mantenimiento');
  }
});

// Obtener intervalos de mantenimiento
export const getIntervalData = onCall({
  cors: true,
  timeoutSeconds: 120,
  memory: '256MiB',
}, async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated','Usuario no autenticado');
  }

  try {
    const query = `
      SELECT id, km_intervalo, meses_intervalo
      FROM \`recordatorio-manual.DUOC_DT_MANUALES_GENERAL.Intervalos_Mantenimiento\`
      ORDER BY km_intervalo
    `;

    const [job] = await bigquery.createQueryJob({
      query: query,
      location: 'US',
    });

    const [rows] = await job.getQueryResults();
    return { success: true, data: rows };
  } catch (error) {
    console.error('Error en BigQuery:', error);
    throw new HttpsError('internal','Error al obtener intervalos');
  }
});

// Obtener símbolos de mantenimiento
export const getSymbolData = onCall({
  cors: true,
  timeoutSeconds: 120,
  memory: '256MiB',
}, async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated','Usuario no autenticado');
  }

  try {
    const query = `
            SELECT id, simbolo, descripcion
            FROM \`recordatorio-manual.DUOC_DT_MANUALES_GENERAL.Simbolos_mantenimiento\`
        `;

    const [job] = await bigquery.createQueryJob({
      query: query,
      location: 'US',
    });

    const [rows] = await job.getQueryResults();
    return { success: true, data: rows };
  } catch (error) {
    console.error('Error en BigQuery:', error);
    throw new HttpsError('internal', 'Error al obtener símbolos');
  }
});

// Obtener condiciones severas
export const getConditionData = onCall({
  cors: true,
  timeoutSeconds: 120,
  memory: '256MiB',
}, async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated','Usuario no autenticado');
  }
  try {
    const query = `
            SELECT id, condiciones, componente, modo_mantenimiento, intervalo_km, intervalo_meses
            FROM \`recordatorio-manual.DUOC_DT_MANUALES_GENERAL.Condiciones_Severas\`
        `;

    const [job] = await bigquery.createQueryJob({
      query: query,
      location: 'US',
    });

    const [rows] = await job.getQueryResults();
    return { success: true, data: rows };
  } catch (error) {
    console.error('Error en BigQuery:', error);
    throw new HttpsError('internal', 'Error al obtener condiciones severas');
  }
});