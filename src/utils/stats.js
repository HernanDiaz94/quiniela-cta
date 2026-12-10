/**
 * Estadísticas sobre los registros de la quiniela.
 *
 * IMPORTANTE: en la quiniela cada bolilla tiene exactamente la misma
 * probabilidad en cada sorteo. Que un número salga mucho o lleve mucho
 * tiempo sin salir NO cambia su probabilidad futura. Estas métricas son
 * orientativas y describen el pasado, no predicen el futuro.
 */

/** Extrae las últimas `cifras` cifras de un número de 4 dígitos. */
function recortar(numero, cifras) {
  return numero.slice(-cifras)
}

/**
 * Calcula frecuencia y atraso para cada combinación de `cifras` cifras.
 * @param {Array} registros  sorteos [{fecha, hora, numero}]
 * @param {number} cifras    2, 3 o 4
 * @returns {Array<{valor: string, veces: number, ultimaFecha: string|null, atraso: number}>}
 */
export function estadisticas(registros, cifras) {
  const total = Math.pow(10, cifras)
  const info = new Map()
  for (let i = 0; i < total; i++) {
    const valor = cifras === 2 ? String(i).padStart(2, '0') : String(i).padStart(cifras, '0')
    info.set(valor, { valor, veces: 0, ultimaFecha: null, atraso: 0 })
  }

  // Los registros van de más viejo a más nuevo.
  let indice = 0
  for (const r of registros) {
    const valor = recortar(r.numero, cifras)
    const e = info.get(valor)
    if (e) {
      e.veces += 1
      e.ultimaFecha = r.fecha
      e.atraso = indice // se sobreescribe en cada aparición
    }
    indice += 1
  }

  // Atraso final: sorteos desde su última aparición.
  for (const e of info.values()) {
    e.atraso = e.ultimaFecha === null ? registros.length : registros.length - 1 - e.atraso
  }
  return [...info.values()]
}

/** Números más frecuentes (los que "más salen"). */
export function masFrecuentes(registros, cifras, cantidad = 10) {
  return estadisticas(registros, cifras)
    .filter((e) => e.veces > 0)
    .sort((a, b) => b.veces - a.veces || a.valor.localeCompare(b.valor))
    .slice(0, cantidad)
}

/** Números atrasados: los que más sorteos llevan sin salir. */
export function masAtrasados(registros, cifras, cantidad = 10) {
  return estadisticas(registros, cifras)
    .sort((a, b) => b.atraso - a.atraso || a.valor.localeCompare(b.valor))
    .slice(0, cantidad)
}

/** Frecuencia de una combinación concreta en el período. */
export function frecuenciaDe(registros, cifras, valor) {
  return registros.filter((r) => recortar(r.numero, cifras) === valor).length
}

/** Filtra registros entre dos fechas ISO (inclusive). */
export function filtrarEntreFechas(registros, desde, hasta) {
  return registros.filter((r) => (!desde || r.fecha >= desde) && (!hasta || r.fecha <= hasta))
}
