/**
 * Conexión del frontend con la API de resultados reales (server/index.mjs).
 * Si la API no está disponible, la app usa los datos de ejemplo.
 */

/**
 * @returns {Promise<{registros: Array, actualizado: string, cantidadFechas: number}|null>}
 *  null si la fuente real no está disponible.
 */
export async function fetchResultadosReales() {
  try {
    const res = await fetch('/api/resultados', { headers: { Accept: 'application/json' } })
    if (!res.ok) return null
    const datos = await res.json()
    if (!datos?.registros?.length) return null

    // Convertir al formato interno: [{fecha, hora (turno), numero (cabeza), posiciones}]
    const registros = datos.registros
      .map((r) => ({
        fecha: r.fecha,
        hora: r.turno,
        numero: r.numero,
        posiciones: r.posiciones,
        sorteo: r.sorteo,
      }))
      .sort((a, b) => (a.fecha === b.fecha ? a.hora.localeCompare(b.hora) : a.fecha.localeCompare(b.fecha)))

    return {
      registros,
      actualizado: datos.actualizado,
      organizador: datos.organizador,
      cantidadFechas: new Set(registros.map((r) => r.fecha)).size,
    }
  } catch {
    return null
  }
}
