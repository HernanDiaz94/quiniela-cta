/**
 * Diccionario de sueños -> números de la quiniela.
 *
 * Dos fuentes:
 *  1. TABLA OFICIAL/TRADICIONAL (00-99): el diccionario clásico de la quiniela
 *     argentina, que coincide con el publicado por la Caja de Acción Social
 *     (web.cas.gob.ar/juegos/suenos) y con el que cita la prensa catamarqueña
 *     (p. ej. El Esquíu: "El 54 en sueños... La vaca").
 *  2. VARIANTES POPULARES de 3 cifras que circulan en tablas quinieleras
 *     (marcadas como "variante popular" en la interfaz).
 *
 * La búsqueda admite coincidencias parciales (sin acentos).
 */

// Tabla tradicional 00-99 (fuente: diccionario clásico de la quiniela).
const OFICIAL = [
  { palabra: 'huevos', numero: '00' },
  { palabra: 'agua', numero: '01' },
  { palabra: 'niño', numero: '02' },
  { palabra: 'san cono', numero: '03' },
  { palabra: 'la cama', numero: '04' },
  { palabra: 'gato', numero: '05' },
  { palabra: 'perro', numero: '06' },
  { palabra: 'revólver', numero: '07' },
  { palabra: 'incendio', numero: '08' },
  { palabra: 'arroyo', numero: '09' },
  { palabra: 'cañón', numero: '10' },
  { palabra: 'minero', numero: '11' },
  { palabra: 'soldado', numero: '12' },
  { palabra: 'la yeta', numero: '13' },
  { palabra: 'borracho', numero: '14' },
  { palabra: 'niña bonita', numero: '15' },
  { palabra: 'anillo', numero: '16' },
  { palabra: 'desgracia', numero: '17' },
  { palabra: 'sangre', numero: '18' },
  { palabra: 'pescado', numero: '19' },
  { palabra: 'la fiesta', numero: '20' },
  { palabra: 'mujer', numero: '21' },
  { palabra: 'loco', numero: '22' },
  { palabra: 'cocinero', numero: '23' },
  { palabra: 'caballo', numero: '24' },
  { palabra: 'gallina', numero: '25' },
  { palabra: 'la misa', numero: '26' },
  { palabra: 'el peine', numero: '27' },
  { palabra: 'el cerro', numero: '28' },
  { palabra: 'san pedro', numero: '29' },
  { palabra: 'santa rosa', numero: '30' },
  { palabra: 'la luz', numero: '31' },
  { palabra: 'dinero', numero: '32' },
  { palabra: 'el cristo', numero: '33' },
  { palabra: 'la cabeza', numero: '34' },
  { palabra: 'el pajarito', numero: '35' },
  { palabra: 'la castaña', numero: '36' },
  { palabra: 'eucalipto', numero: '37' },
  { palabra: 'piedras', numero: '38' },
  { palabra: 'la lluvia', numero: '39' },
  { palabra: 'el cura', numero: '40' },
  { palabra: 'el cuchillo', numero: '41' },
  { palabra: 'zapatillas', numero: '42' },
  { palabra: 'el balcón', numero: '43' },
  { palabra: 'la cárcel', numero: '44' },
  { palabra: 'el vino', numero: '45' },
  { palabra: 'tomates', numero: '46' },
  { palabra: 'el muerto', numero: '47' },
  { palabra: 'el muerto hablando', numero: '48' },
  { palabra: 'la carne', numero: '49' },
  { palabra: 'el pan', numero: '50' },
  { palabra: 'el serrucho', numero: '51' },
  { palabra: 'madre e hijos', numero: '52' },
  { palabra: 'el barco', numero: '53' },
  { palabra: 'la vaca', numero: '54' },
  { palabra: 'la música', numero: '55' },
  { palabra: 'la caída', numero: '56' },
  { palabra: 'el jorobado', numero: '57' },
  { palabra: 'el ahogado', numero: '58' },
  { palabra: 'las plantas', numero: '59' },
  { palabra: 'la virgen', numero: '60' },
  { palabra: 'la escopeta', numero: '61' },
  { palabra: 'la inundación', numero: '62' },
  { palabra: 'el casamiento', numero: '63' },
  { palabra: 'el llanto', numero: '64' },
  { palabra: 'el cazador', numero: '65' },
  { palabra: 'las lombrices', numero: '66' },
  { palabra: 'la mordida', numero: '67' },
  { palabra: 'los sobrinos', numero: '68' },
  { palabra: 'los vicios', numero: '69' },
  { palabra: 'el muerto en sueño', numero: '70' },
  { palabra: 'excrementos', numero: '71' },
  { palabra: 'la sorpresa', numero: '72' },
  { palabra: 'el hospital', numero: '73' },
  { palabra: 'los negros', numero: '74' },
  { palabra: 'los besos', numero: '75' },
  { palabra: 'las llamas', numero: '76' },
  { palabra: 'las piernas', numero: '77' },
  { palabra: 'la ramera', numero: '78' },
  { palabra: 'el ladrón', numero: '79' },
  { palabra: 'la bocha', numero: '80' },
  { palabra: 'las flores', numero: '81' },
  { palabra: 'la pelea', numero: '82' },
  { palabra: 'el mal tiempo', numero: '83' },
  { palabra: 'la iglesia', numero: '84' },
  { palabra: 'la linterna', numero: '85' },
  { palabra: 'el humo', numero: '86' },
  { palabra: 'los piojos', numero: '87' },
  { palabra: 'el papa', numero: '88' },
  { palabra: 'la rata', numero: '89' },
  { palabra: 'el miedo', numero: '90' },
  { palabra: 'el excusado', numero: '91' },
  { palabra: 'el médico', numero: '92' },
  { palabra: 'el enamorado', numero: '93' },
  { palabra: 'el cementerio', numero: '94' },
  { palabra: 'los anteojos', numero: '95' },
  { palabra: 'el marido', numero: '96' },
  { palabra: 'la mesa', numero: '97' },
  { palabra: 'la lavandera', numero: '98' },
  { palabra: 'los hermanos', numero: '99' },
].map((s) => ({ ...s, fuente: 'oficial' }))

// Variantes populares de 3 cifras (tablas de sueños no oficiales que circulan).
const POPULAR = [
  { palabra: 'oro', numero: '100' },
  { palabra: 'plata', numero: '102' },
  { palabra: 'bolsa de dinero', numero: '105' },
  { palabra: 'robo', numero: '106' },
  { palabra: 'ladron', numero: '107' },
  { palabra: 'policía', numero: '108' },
  { palabra: 'cárcel grande', numero: '109' },
  { palabra: 'boda de oro', numero: '118' },
  { palabra: 'embarazo', numero: '115' },
  { palabra: 'cheque', numero: '121' },
  { palabra: 'billetes', numero: '122' },
  { palabra: 'estafa', numero: '130' },
  { palabra: 'empleo', numero: '140' },
  { palabra: 'sueldo', numero: '150' },
  { palabra: 'doctor', numero: '160' },
  { palabra: 'cirugía', numero: '170' },
  { palabra: 'enfermera', numero: '180' },
  { palabra: 'pastillas', numero: '190' },
  { palabra: 'ambulancia', numero: '200' },
  { palabra: 'funeral', numero: '210' },
  { palabra: 'cementerio grande', numero: '220' },
  { palabra: 'fantasma', numero: '230' },
  { palabra: 'bruja', numero: '240' },
  { palabra: 'iglesia grande', numero: '250' },
  { palabra: 'bautismo', numero: '260' },
  { palabra: 'comunión', numero: '270' },
  { palabra: 'corazón roto', numero: '280' },
  { palabra: 'enfermedad', numero: '290' },
  { palabra: 'fiebre', numero: '300' },
  { palabra: 'hospital grande', numero: '310' },
  { palabra: 'operación', numero: '320' },
  { palabra: 'accidente de auto', numero: '330' },
  { palabra: 'policía grande', numero: '340' },
  { palabra: 'juicio', numero: '350' },
  { palabra: 'abogado', numero: '360' },
  { palabra: 'concurso', numero: '370' },
  { palabra: 'triunfo', numero: '380' },
  { palabra: 'medalla', numero: '390' },
  { palabra: 'bandera argentina', numero: '400' },
  { palabra: 'escuela vieja', numero: '410' },
  { palabra: 'maestra', numero: '420' },
  { palabra: 'examen aprobado', numero: '430' },
  { palabra: 'título', numero: '440' },
  { palabra: 'biblioteca', numero: '450' },
  { palabra: 'biblia', numero: '460' },
  { palabra: 'oración', numero: '470' },
  { palabra: 'milagro', numero: '480' },
  { palabra: 'santo grande', numero: '490' },
  { palabra: 'virgen grande', numero: '500' },
].map((s) => ({ ...s, fuente: 'popular' }))

export const SUENOS = [...OFICIAL, ...POPULAR]

// Partes del cuerpo que NO figuran en la tabla tradicional (solo la cabeza 34,
// las piernas 77 y la sangre 18). Se incluyen como sugerencias con número
// determinista, y la interfaz las marca como "sugerido".
const PARTES_DEL_CUERPO = [
  'boca', 'diente', 'dientes', 'ojo', 'ojos', 'mano', 'manos', 'pie', 'pies',
  'pelo', 'cabello', 'nariz', 'oreja', 'brazo', 'espalda', 'estómago',
  'corazón', 'codo', 'rodilla', 'hombro', 'dedo', 'lengua', 'cuello', 'panza',
].map((palabra) => ({
  palabra,
  numero: numeroDePalabra(palabra, 2),
  fuente: 'sugerido',
}))

export const SUENOS_CON_CUERPO = [...SUENOS, ...PARTES_DEL_CUERPO]

/**
 * Normaliza una palabra: minúsculas, sin acentos, sin espacios extra.
 */
export function normalizar(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Busca palabras que contengan el texto dado (coincidencia parcial).
 */
export function buscarSuenos(consulta, limite = 24) {
  const q = normalizar(consulta)
  if (!q) return []
  const resultados = SUENOS_CON_CUERPO.filter((s) => normalizar(s.palabra).includes(q))
  // Prioriza coincidencias que empiezan con la consulta; luego oficiales,
  // populares y sugeridas.
  resultados.sort((a, b) => {
    const aEmp = normalizar(a.palabra).startsWith(q) ? 0 : 1
    const bEmp = normalizar(b.palabra).startsWith(q) ? 0 : 1
    const orden = { oficial: 0, popular: 1, sugerido: 2 }
    return aEmp - bEmp || orden[a.fuente] - orden[b.fuente] || a.palabra.localeCompare(b.palabra)
  })
  return resultados.slice(0, limite)
}

/**
 * Para palabras que no están en el diccionario, genera un número estable
 * a partir de la palabra (determinista) con la cantidad de cifras pedida.
 */
export function numeroDePalabra(palabra, cifras) {
  const p = normalizar(palabra)
  let h = 0
  for (let i = 0; i < p.length; i++) {
    h = (h * 31 + p.charCodeAt(i)) >>> 0
  }
  const max = Math.pow(10, cifras) - 1
  const min = cifras === 2 ? 0 : Math.pow(10, cifras - 1)
  const n = min + (h % (max - min + 1))
  return String(n).padStart(cifras, '0')
}
