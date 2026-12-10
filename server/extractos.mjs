/**
 * Módulo de extracción de extractos de la Quiniela de Catamarca.
 * Fuente: cat.lotemovil.com.ar (operador de Ca.Pre.S.Ca).
 *
 * Estructura de la fuente:
 * - Portada: extractos del día.
 * - /extractos/search?imputacion=0&fecha=DD/MM/YYYY: extractos de una fecha
 *   (requiere cookie de sesión que se obtiene visitando la portada).
 * - Cada turno se identifica por su hora de sorteo y su bloque de posiciones
 *   (id="quiniela-ext-N-2"). La FECHA/HORA están en el encabezado del modal,
 *   ANTES del id; el Nº de sorteo y las 20 posiciones, DESPUÉS.
 */

import { writeFile, readFile } from 'node:fs/promises'
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
export const ARCHIVO_HISTORIAL = join(__dirname, '..', 'data', 'resultados-real.json')
export const URL_FUENTE = 'https://cat.lotemovil.com.ar/'

// Hora de sorteo (HH:MM) -> id de turno usado por el frontend.
export const HORA_A_TURNO = {
  '09:30': 'PRIMERA',
  '11:30': 'MATUTINA',
  '13:30': 'VESPERTINA',
  '19:00': 'TARDE',
  '21:00': 'NOCTURNA',
}

const HEADERS = {
  'User-Agent': 'Mozilla/5.0 (compatible; quiniela-catamarca-app/1.0)',
}

/** GET con cookies: devuelve { html, setCookies }. */
async function get(url, cookie) {
  const res = await fetch(url, {
    headers: { ...HEADERS, ...(cookie ? { Cookie: cookie } : {}) },
  })
  if (!res.ok) throw new Error(`La fuente respondió ${res.status} para ${url}`)
  return { html: await res.text(), setCookies: res.headers.getSetCookie() }
}

/**
 * Obtiene TODAS las cookies de sesión visitando la portada (XSRF-TOKEN + sesión).
 * Devuelve el valor del header Cookie listo para reusar (ej: "XSRF-TOKEN=...; sesión=...").
 */
export async function obtenerCookie() {
  const { setCookies } = await get(URL_FUENTE)
  if (!setCookies?.length) throw new Error('La fuente no entregó cookie de sesión')
  return setCookies.map((c) => c.split(';')[0]).join('; ')
}

/** Consulta los extractos de una fecha (ISO o DD/MM/YYYY). Devuelve HTML crudo. */
export async function obtenerHTMLFecha(fecha) {
  const cookie = await obtenerCookie()
  const dd_mm_yyyy = fecha.includes('/')
    ? fecha
    : fecha.slice(8, 10) + '/' + fecha.slice(5, 7) + '/' + fecha.slice(0, 4)
  const { html } = await get(`${URL_FUENTE}extractos/search?imputacion=0&fecha=${dd_mm_yyyy}`, cookie)
  return html
}

/** Convierte 'DD/MM/YYYY' -> 'YYYY-MM-DD'. */
export function fechaISO(desde) {
  const m = desde.match(/(\d{2})\/(\d{2})\/(\d{4})/)
  return m ? `${m[3]}-${m[2]}-${m[1]}` : null
}

/** Parsea el HTML de una fecha y devuelve los extractos válidos de la quiniela. */
export function parsearExtractos(html) {
  const extraidos = []
  const marcas = [...html.matchAll(/id="quiniela-ext-(\d+)-2"/g)]

  for (let i = 0; i < marcas.length; i++) {
    const idx = marcas[i].index
    const siguiente = i + 1 < marcas.length ? marcas[i + 1].index : idx + 90000
    const encabezado = html.slice(Math.max(0, idx - 8000), idx)
    const bloque = html.slice(idx, siguiente)

    const fechas = [...encabezado.matchAll(/title-strong[^>]*>(\d{2}\/\d{2}\/\d{4})</g)]
    const horas = [...encabezado.matchAll(/title-strong-medium[^>]*>(\d{2}:\d{2}):\d{2}</g)]
    const fecha = fechaISO(fechas.at(-1)?.[1] ?? '')
    const hora = horas.at(-1)?.[1]
    const nroSorteo = bloque.match(/sorteo-numero">\s*(\d+)/)?.[1] ?? null
    // Los números pueden ir como texto del div o dentro de un <span>,
    // y hay saltos de línea entre <div> y class.
    const numeros = [...bloque.matchAll(/p-0">\d{1,2}<\/div>\s*<div\s+class="col-md-8 col-8 numero[^"]*">\s*(?:<span>)?\s*(\d{4})\s*(?:<\/span>)?/g)].map((m) => m[1])

    if (!fecha || !hora || numeros.length < 20) continue
    const turno = HORA_A_TURNO[hora]
    if (!turno) continue

    extraidos.push({ fecha, turno, hora, sorteo: nroSorteo, numeros: numeros.slice(0, 20) })
  }
  return extraidos
}

/** Carga el historial acumulado en disco. */
export async function cargarHistorial() {
  try {
    return JSON.parse(await readFile(ARCHIVO_HISTORIAL, 'utf-8'))
  } catch {
    return { actualizado: null, fechas: {} }
  }
}

/** Guarda el historial en disco. */
export async function guardarHistorial(historial) {
  mkdirSync(dirname(ARCHIVO_HISTORIAL), { recursive: true })
  historial.actualizado = new Date().toISOString()
  await writeFile(ARCHIVO_HISTORIAL, JSON.stringify(historial, null, 2), 'utf-8')
}

/** Agrega extractos al historial, evitando duplicados. Devuelve cantidad de cambios. */
export function fusionar(historial, extractos) {
  let cambios = 0
  for (const e of extractos) {
    if (!historial.fechas[e.fecha]) historial.fechas[e.fecha] = {}
    const actual = historial.fechas[e.fecha][e.turno]
    if (!actual || actual.sorteo !== e.sorteo) {
      historial.fechas[e.fecha][e.turno] = { hora: e.hora, sorteo: e.sorteo, numeros: e.numeros }
      cambios++
    }
  }
  return cambios
}
