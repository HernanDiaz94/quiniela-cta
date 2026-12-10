import { useMemo, useState } from 'react'
import { masAtrasados, masFrecuentes } from '../utils/stats.js'
import { fechaCorta } from '../utils/fechas.js'

export default function Recomendados({ registros }) {
  const [cifras, setCifras] = useState(2)

  const { frecuentes, atrasados } = useMemo(() => ({
    frecuentes: masFrecuentes(registros, cifras, 12),
    atrasados: masAtrasados(registros, cifras, 12),
  }), [registros, cifras])

  const etiqueta = cifras === 2 ? '2 cifras (la jugada clásica)' : cifras === 3 ? '3 cifras' : '4 cifras (número completo)'

  return (
    <section className="panel">
      <h2>🎯 Números destacados</h2>

      <div className="selector-cifras">
        {[2, 3, 4].map((c) => (
          <button key={c} className={cifras === c ? 'activo' : ''} onClick={() => setCifras(c)}>
            {c} {c === 1 ? 'cifra' : 'cifras'}
          </button>
        ))}
        <span className="nota-inline">{etiqueta}</span>
      </div>

      <div className="dos-columnas">
        <div className="subpanel">
          <h3>🔥 Los que más salieron</h3>
          <p className="nota">Números con más apariciones en el último año.</p>
          <ul className="lista-numeros">
            {frecuentes.map((e) => (
              <li key={e.valor}>
                <span className="valor">{e.valor}</span>
                <span className="detalle">{e.veces} veces · última: {fechaCorta(e.ultimaFecha)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="subpanel">
          <h3>⏳ Los más atrasados</h3>
          <p className="nota">Números que llevan más sorteos sin aparecer.</p>
          <ul className="lista-numeros">
            {atrasados.map((e) => (
              <li key={e.valor}>
                <span className="valor">{e.valor}</span>
                <span className="detalle">
                  {e.atraso} sorteos sin salir{e.ultimaFecha ? ` · última: ${fechaCorta(e.ultimaFecha)}` : ' · nunca salió'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="advertencia">
        <strong>⚠️ Importante:</strong> en la quiniela cada sorteo es independiente y todos los números tienen
        la misma probabilidad. Que un número salga seguido o lleve tiempo sin salir <em>no</em> cambia su
        probabilidad futura. Estas listas son solo un resumen estadístico del pasado, con fines informativos y
        de entretenimiento: <strong>no predicen resultados</strong>.
      </div>
    </section>
  )
}
