/**
 * Servidor intermedio (scraper + API) para la Quiniela de Catamarca.
 *
 * - Cada 5 minutos consulta la portada del operador (cat.lotemovil.com.ar,
 *   operador de Ca.Pre.S.Ca) y guarda los extractos nuevos del día.
 * - Acumula el historial en data/resultados-real.json (se puede rellenar el
 *   año completo con `node server/backfill.mjs`).
 * - Expone la API con CORS:  GET /api/resultados
 *
 * Uso:  npm run server   (o node server/index.mjs)
 * Puerto: 3001 (configurable con PORT)
 */

import { URL_FUENTE, parsearExtractos, cargarHistorial, guardarHistorial, fusionar } from './extractos.mjs'
import http from 'node:http'

const INTERVALO_REFRESCO_MS = 5 * 60 * 1000 // 5 minutos

/** Serializa el historial en el formato que consume el frontend. */
function aFormatoAPI(historial) {
  const registros = []
  for (const [fecha, turnos] of Object.entries(historial.fechas)) {
    for (const [turno, dato] of Object.entries(turnos)) {
      registros.push({
        fecha,
        turno,
        hora: dato.hora,
        sorteo: dato.sorteo,
        numero: dato.numeros[0], // la cabeza es el resultado principal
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

async function iniciar() {
  const historial = await cargarHistorial()
  let cache = null

  const refrescarYCachear = async () => {
    try {
      const { html } = await fetch(URL_FUENTE, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; quiniela-catamarca-app/1.0)' },
      }).then(async (res) => {
        if (!res.ok) throw new Error(`La fuente respondió ${res.status}`)
        return { html: await res.text() }
      })
      const cambios = fusionar(historial, parsearExtractos(html))
      cache = aFormatoAPI(historial)
      if (cambios > 0) await guardarHistorial(historial)
      console.log(`[fuente] OK — ${cache.registros.length} registros${cambios ? ` (+${cambios} nuevos)` : ''}`)
    } catch (err) {
      console.error(`[fuente] Error al consultar: ${err.message}`)
    }
  }

  await refrescarYCachear()
  setInterval(refrescarYCachear, INTERVALO_REFRESCO_MS)

  const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*')
    if (req.url.startsWith('/api/resultados')) {
      if (!cache) {
        res.writeHead(503, { 'Content-Type': 'application/json' })
        return res.end(JSON.stringify({ error: 'Fuente todavía no disponible' }))
      }
      res.writeHead(200, { 'Content-Type': 'application/json' })
      return res.end(JSON.stringify(cache))
    }
    res.writeHead(404)
    res.end()
  })

  const port = process.env.PORT || 3001
  server.listen(port, () => console.log(`API de resultados en http://localhost:${port}/api/resultados`))
}

iniciar()
