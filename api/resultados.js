/**
 * Función serverless de Vercel: GET /api/resultados
 *
 * Reemplaza al proceso persistente (server/index.mjs) en el modelo serverless:
 * - Lee el historial acumulado commiteado en data/resultados-real.json
 *   (incluido en el bundle vía includeFiles en vercel.json).
 * - Consulta la portada del operador para sumar los extractos del día.
 * - Devuelve todo en el formato que consume el frontend.
 *
 * La persistencia permanente del historial la resuelve un GitHub Action
 * (.github/workflows/actualizar-historial.yml) que corre el backfill y
 * commitea el JSON actualizado; ese commit dispara el redeploy de Vercel.
 */

import { cargarHistorial, fusionar, parsearExtractos, URL_FUENTE } from '../server/extractos.mjs'

const HEADERS = { 'User-Agent': 'Mozilla/5.0 (compatible; quiniela-catamarca-app/1.0)' }

function aFormatoAPI(historial) {
  const registros = []
  for (const [fecha, turnos] of Object.entries(historial.fechas)) {
    for (const [turno, dato] of Object.entries(turnos)) {
      registros.push({
        fecha,
        turno,
        hora: dato.hora,
        sorteo: dato.sorteo,
        numero: dato.numeros[0],
        posiciones: dato.numeros,
      })
    }
  }
  return {
    fuente: 'real',
    organizador: 'Ca.Pre.S.Ca (vía cat.lotemovil.com.ar)',
    actualizado: historial.actualizado,
    registros,
  }
}

export default async function handler(req, res) {
  const historial = await cargarHistorial()

  try {
    const respuesta = await fetch(URL_FUENTE, { headers: HEADERS })
    if (respuesta.ok) {
      fusionar(historial, parsearExtractos(await respuesta.text()))
      historial.actualizado = new Date().toISOString()
    }
  } catch {
    // Si la fuente falla, devolvemos el historial commiteado tal cual está.
  }

  // La función no escribe en disco (fs de solo lectura): el historial se
  // persiste mediante el GitHub Action que commitea el JSON actualizado.
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Cache-Control', 's-maxage=120, stale-while-revalidate=600')
  res.status(200).json(aFormatoAPI(historial))
}
