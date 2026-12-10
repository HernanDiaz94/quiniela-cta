/**
 * Relleno del historial: consulta la fuente oficial día por día y acumula
 * los extractos reales de la Quiniela de Catamarca en data/resultados-real.json.
 *
 * Uso:  node server/backfill.mjs [dias] [pausaMs]
 *   dias     cantidad de días hacia atrás (por defecto 366, un año)
 *   pausaMs  pausa entre consultas para no sobrecargar la fuente (por defecto 1200)
 */

import { obtenerHTMLFecha, parsearExtractos, cargarHistorial, guardarHistorial, fusionar } from './extractos.mjs'

const dias = Number(process.argv[2] || 366)
const pausaMs = Number(process.argv[3] || 1200)

const pausar = (ms) => new Promise((r) => setTimeout(r, ms))

async function main() {
  const historial = await cargarHistorial()
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)

  let vacios = 0
  for (let i = dias; i >= 0; i--) {
    const d = new Date(hoy)
    d.setDate(hoy.getDate() - i)
    const iso = d.toISOString().slice(0, 10)
    if (historial.fechas[iso] && Object.keys(historial.fechas[iso]).length === 5) {
      continue // ya está completa esta fecha
    }
    try {
      const html = await obtenerHTMLFecha(iso)
      const extractos = parsearExtractos(html)
      const cambios = fusionar(historial, extractos)
      if (extractos.length === 0) vacios++
      if (i % 30 === 0 || cambios > 0) {
        await guardarHistorial(historial)
        console.log(`[${iso}] ${extractos.length} extractos · ${cambios} nuevos · total fechas: ${Object.keys(historial.fechas).length}`)
      }
    } catch (err) {
      console.error(`[${iso}] ERROR: ${err.message}`)
    }
    await pausar(pausaMs)
  }

  await guardarHistorial(historial)
  const fechas = Object.keys(historial.fechas).length
  const registros = Object.values(historial.fechas).reduce((a, t) => a + Object.keys(t).length, 0)
  console.log(`\nListo: ${fechas} fechas, ${registros} sorteos acumulados (${vacios} fechas sin datos — domingos/feriados).`)
}

main()
