import { useState } from 'react'
import { buscarSuenos, numeroDePalabra, normalizar } from '../data/suenos.js'
import { buscarClubes } from '../data/clubes.js'

export default function Suenos() {
  const [consulta, setConsulta] = useState('')
  const [cifras, setCifras] = useState(2)
  const q = consulta.trim()
  const resultados = q ? buscarSuenos(consulta, 18) : []
  const clubes = q ? buscarClubes(consulta, 5) : []

  const exacta = resultados.find((r) => normalizar(r.palabra) === normalizar(consulta))
  const nada = resultados.length === 0 && clubes.length === 0
  const sugerido = !exacta && q ? numeroDePalabra(consulta, cifras) : null

  const sinAcentos = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  const clubExacto = clubes.find(
    (c) => sinAcentos(c.nombre) === sinAcentos(consulta) || c.alias.some((a) => sinAcentos(a) === sinAcentos(consulta))
  )

  return (
    <section className="panel">
      <h2>🌙 Significado de los sueños</h2>
      <p className="nota">
        Escribí una palabra ("agua", "dinero", "la cabeza") o el nombre de un club de fútbol ("boca",
        "river", "racing") y te mostramos el número tradicional de la quiniela asociado, en 2, 3 o 4 cifras.
      </p>

      <div className="form-suenos">
        <input
          className="input-busqueda"
          value={consulta}
          onChange={(e) => setConsulta(e.target.value)}
          placeholder="Escribí tu sueño o un club…"
          autoFocus
        />
        <div className="selector-cifras">
          {[2, 3, 4].map((c) => (
            <button key={c} className={cifras === c ? 'activo' : ''} onClick={() => setCifras(c)}>
              {c} cifras
            </button>
          ))}
        </div>
      </div>

      {q === '' ? (
        <p className="sugerencias">
          Probá con: <button onClick={() => setConsulta('agua')}>agua</button>
          <button onClick={() => setConsulta('dinero')}>dinero</button>
          <button onClick={() => setConsulta('la cabeza')}>🧠 la cabeza</button>
          <button onClick={() => setConsulta('piernas')}>🦵 piernas</button>
          <button onClick={() => setConsulta('boca')}>⚽ boca</button>
          <button onClick={() => setConsulta('river')}>⚽ river</button>
        </p>
      ) : (
        <>
          {/* Clubes de fútbol */}
          {clubes.length > 0 && (
            <div className="bloque-clubes">
              {clubes.map((c) => (
                <div className={`card-club ${c === clubExacto ? 'destacado' : ''}`} key={c.nombre}>
                  <div className="club-nombre">
                    <span className="club-escudo">⚽</span>
                    {c.nombre}
                    {!c.n2 && !c.n3 && <span className="mini"> sin número tradicional</span>}
                  </div>
                  <div className="club-numeros">
                    {c.n2 && (
                      <span className="club-num" title="Tabla clásica 00-99">
                        <em>2 cifras</em>
                        {c.n2}
                      </span>
                    )}
                    {c.n3 && (
                      <span className="club-num" title="Tabla de sueños">
                        <em>3 cifras</em>
                        {c.n3}
                      </span>
                    )}
                  </div>
                </div>
              ))}
              <p className="nota">
                Números según la tradición quinielera ("los cuadros"); no es una tabla oficial del organismo y
                circulan variantes por región.
              </p>
            </div>
          )}

          {/* Sueños */}
          {resultados.length > 0 && (
            <div className="lista-suenos">
              {exacta && (
                <div className="resultado-sueno destacado">
                  <p className="palabra">{exacta.palabra}</p>
                  <span className="numero-grande">
                    {cifras === 2
                      ? exacta.numero.padStart(2, '0').slice(-2)
                      : cifras === 3
                        ? exacta.numero.padStart(3, '0').slice(-3)
                        : exacta.numero.padStart(4, '0')}
                  </span>
                  <p className="nota">
                    {exacta.fuente === 'oficial' &&
                      `Número tradicional de la tabla clásica de la quiniela asociado al sueño
                      "${exacta.palabra}".`}
                    {exacta.fuente === 'popular' &&
                      `Número de una variante popular de tablas de sueños para "${exacta.palabra}".`}
                    {exacta.fuente === 'sugerido' &&
                      `Sugerencia determinista para "${exacta.palabra}": esta palabra no forma parte de
                      la tabla tradicional de la quiniela.`}{' '}
                    El diccionario de sueños es una tradición popular: no hay ninguna relación real
                    entre un sueño y el resultado del sorteo.
                  </p>
                </div>
              )}
              {resultados
                .filter((r) => r !== exacta)
                .map((r) => (
                  <div className="item-sueno" key={r.palabra}>
                    <span className="palabra">
                      {r.palabra}
                      {r.fuente === 'popular' && <em className="badge-popular">variante popular</em>}
                      {r.fuente === 'sugerido' && <em className="badge-popular">sugerido · no tradicional</em>}
                    </span>
                    <span className="valor">
                      {cifras === 2
                        ? r.numero.padStart(2, '0').slice(-2)
                        : cifras === 3
                          ? r.numero.padStart(3, '0').slice(-3)
                          : r.numero.padStart(4, '0')}
                    </span>
                  </div>
                ))}
            </div>
          )}

          {/* Sin coincidencias: sugerencia determinista */}
          {nada && (
            <div className="resultado-sueno">
              <p className="sin-resultado">
                No encontramos "{consulta}" en los diccionarios, pero por tu palabra te sugerimos:
              </p>
              <span className="numero-grande">{sugerido}</span>
              <p className="nota">
                Es una sugerencia determinista generada a partir de la palabra (siempre da el mismo número),
                no una predicción.
              </p>
            </div>
          )}

          {!exacta && !clubExacto && resultados.length > 0 && (
            <div className="item-sueno sugerido">
              <span className="palabra">"{consulta}" (sugerido)</span>
              <span className="valor">{sugerido}</span>
            </div>
          )}
        </>
      )}
    </section>
  )
}
