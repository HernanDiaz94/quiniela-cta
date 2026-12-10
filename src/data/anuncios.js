/**
 * Mini anuncios autoadministrados.
 *
 * Editá este archivo para publicar tus propios anuncios (promos, afiliados,
 * comercios locales). Cada anuncio se muestra en los espacios del sitio.
 *
 * Campos:
 *  - etiqueta: texto pequeño encima (ej. "Publicidad", "Recomendado")
 *  - titulo: titular del anuncio
 *  - texto: descripción breve
 *  - enlace: URL al hacer clic (abre en pestaña nueva)
 *  - textoEnlace: texto del botón
 *
 * Para Google AdSense: cuando tengas tu ID de editor, cargá el script en
 * index.html y reemplazá este componente por las etiquetas <ins> de AdSense.
 */
export const ANUNCIOS = [
  {
    etiqueta: 'Espacio publicitario',
    titulo: 'Promocioná tu negocio acá',
    texto: 'Espacio disponible para comercios y servicios de San Fernando del Valle y la provincia.',
    enlace: 'https://github.com/HernanDiaz94/quiniela-cta',
    textoEnlace: 'Más información',
  },
  {
    etiqueta: 'Recomendado',
    titulo: 'Jugá responsablemente',
    texto: 'La quiniela es un entretenimiento para mayores de 18 años. Jugá con moderación: los resultados no se pueden predecir.',
    enlace: 'https://www.argentina.gob.ar/salud/mental/prevenir-el-juego-excesivo',
    textoEnlace: 'Conocer más',
  },
]

/** Devuelve un anuncio distinto según la posición, rotando la lista. */
export function anuncioPara(indice = 0) {
  if (ANUNCIOS.length === 0) return null
  return ANUNCIOS[indice % ANUNCIOS.length]
}
