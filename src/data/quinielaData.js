/**
 * Generador de registros de la Quiniela de Catamarca (San Fernando del Valle).
 *
 * IMPORTANTE: este módulo genera datos de EJEMPLO deterministas que cubren el
 * último año. Para usar datos reales, reemplazá la fuente en `generarRegistros`
 * por una API oficial o un archivo JSON con los resultados publicados.
 * La estructura de cada registro es:
 * { fecha: 'YYYY-MM-DD', hora: 'PREMATURA'|'PRIMERA'|'MATUTINA'|'VESPERTINA'|'NOCTURNA', numero: '1234' }
 */

/**
 * Los 5 turnos diarios de la Quiniela de Catamarca (Ca.Pre.S.Ca),
 * de lunes a sábado. Los domingos no hay sorteo.
 * Fuente de horarios: extracto oficial (Primera 09:30, Matutina 11:30,
 * Vespertina 13:30, de la Tarde 19:00 y Nocturna 21:00).
 */
export const HORARIOS = [
  { id: 'PRIMERA', nombre: 'Primera', hora: '09:30' },
  { id: 'MATUTINA', nombre: 'Matutina', hora: '11:30' },
  { id: 'VESPERTINA', nombre: 'Vespertina', hora: '13:30' },
  { id: 'TARDE', nombre: 'de la Tarde', hora: '19:00' },
  { id: 'NOCTURNA', nombre: 'Nocturna', hora: '21:00' },
]

/** Mapa id -> nombre para mostrar (ej. en tablas históricas). */
export const NOMBRE_HORA = Object.fromEntries(HORARIOS.map((h) => [h.id, h.nombre]))

/** Mapa id -> hora de sorteo (ej. '09:30'). */
export const HORA_TURNO = Object.fromEntries(HORARIOS.map((h) => [h.id, h.hora]))

// Semilla fija para que los datos de ejemplo sean estables entre recargas.
function mulberry32(seed) {
  return function () {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function fechaISO(d) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${dia}`
}

/**
 * Genera los sorteos de los últimos `diasDias` días.
 * Los sorteos del día de hoy se marcan como pendientes hasta la hora de cierre,
 * simulando que aparecen a lo largo del día.
 */
export function generarRegistros(diasDias = 365) {
  const rand = mulberry32(20240615)
  const registros = []
  const hoy = new Date()
  hoy.setHours(0, 0, 0, 0)

  const ahora = new Date()
  for (let i = diasDias; i >= 0; i--) {
    const d = new Date(hoy)
    d.setDate(hoy.getDate() - i)
    const iso = fechaISO(d)
    const esHoy = i === 0
    // Los domingos no hay sorteo en Catamarca (Ca.Pre.S.Ca).
    if (d.getDay() === 0) continue
    HORARIOS.forEach(({ id, hora }) => {
      // Hoy: solo los turnos cuya hora de sorteo ya pasó tienen resultado
      // (con 15 minutos de margen para la publicación del extracto).
      if (esHoy) {
        const [hh, mm] = hora.split(':').map(Number)
        const horaSorteo = new Date(ahora)
        horaSorteo.setHours(hh, mm + 15, 0, 0)
        if (ahora < horaSorteo) return
      }
      const n = Math.floor(rand() * 10000)
      // Las 20 posiciones del sorteo (la primera es la cabeza).
      const posiciones = Array.from({ length: 20 }, () => String(Math.floor(rand() * 10000)).padStart(4, '0'))
      posiciones[0] = String(n).padStart(4, '0')
      registros.push({ fecha: iso, hora: id, numero: posiciones[0], posiciones })
    })
  }
  return registros
}

/** Devuelve los sorteos de la fecha actual (o del último día con resultados). */
export function resultadosDeHoy(registros) {
  if (registros.length === 0) return []
  const ultimaFecha = registros[registros.length - 1].fecha
  return registros.filter((r) => r.fecha === ultimaFecha)
}

/** Agrupa registros por fecha, del más nuevo al más viejo. */
export function agruparPorFecha(registros) {
  const mapa = new Map()
  for (const r of registros) {
    if (!mapa.has(r.fecha)) mapa.set(r.fecha, [])
    mapa.get(r.fecha).push(r)
  }
  return [...mapa.entries()]
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([fecha, sorteos]) => ({ fecha, sorteos }))
}
