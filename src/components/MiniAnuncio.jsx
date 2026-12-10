import { anuncioPara } from '../data/anuncios.js'

/**
 * Mini anuncio: tarjeta compacta con etiqueta "Publicidad".
 * `posicion` rota entre los anuncios definidos en src/data/anuncios.js.
 */
export default function MiniAnuncio({ posicion = 0, compacto = false }) {
  const a = anuncioPara(posicion)
  if (!a) return null

  return (
    <div className={`mini-anuncio ${compacto ? 'compacto' : ''}`}>
      <span className="anuncio-etiqueta">{a.etiqueta}</span>
      <p className="anuncio-titulo">{a.titulo}</p>
      {!compacto && <p className="anuncio-texto">{a.texto}</p>}
      <a className="anuncio-enlace" href={a.enlace} target="_blank" rel="noopener noreferrer nofollow">
        {a.textoEnlace} →
      </a>
    </div>
  )
}
