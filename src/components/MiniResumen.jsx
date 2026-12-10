import { useMemo } from 'react'
import { NOMBRE_HORA } from '../data/quinielaData.js'
import { masAtrasados, masFrecuentes } from '../utils/stats.js'
import { fechaCorta } from '../utils/fechas.js'

/**
 * Panel lateral de la página principal: últimos resultados, números
 * frecuentes y atrasados en formato compacto. Los títulos navegan a la
 * sección correspondiente al hacer clic.
 */
export default function MiniResumen({ registros, setSeccion }) {
  const ultimos = useMemo(() => registros.slice(-6).reverse(), [registros])
  const frecuentes = useMemo(() => masFrecuentes(registros, 2, 5), [registros])
  const atrasados = useMemo(() => masAtrasados(registros, 2, 3), [registros])

  return (
    <aside className="mini-resumen">
      <div className="panel-mini">
        <button className="titulo-mini" onClick={() => setSeccion('historico')}>
          🕐 Últimos resultados <span className="flecha">→</span>
        </button>
        <ul className="lista-mini">
          {ultimos.map((r) => (
            <li key={r.fecha + r.hora}>
              <span className="mini-fecha">{fechaCorta(r.fecha)}</span>
              <span className="mini-turno">{NOMBRE_HORA[r.hora] || r.hora}</span>
              <span className="valor">{r.numero}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="panel-mini">
        <button className="titulo-mini" onClick={() => setSeccion('recomendados')}>
          🔥 Más salidos <span className="flecha">→</span>
        </button>
        <ul className="lista-mini">
          {frecuentes.map((e) => (
            <li key={e.valor}>
              <span className="valor">{e.valor}</span>
              <span className="mini-detalle">{e.veces} veces</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="panel-mini">
        <button className="titulo-mini" onClick={() => setSeccion('recomendados')}>
          ⏳ Más atrasados <span className="flecha">→</span>
        </button>
        <ul className="lista-mini">
          {atrasados.map((e) => (
            <li key={e.valor}>
              <span className="valor">{e.valor}</span>
              <span className="mini-detalle">{e.atraso} sin salir</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
