import { useMemo, useState } from 'react'
import { NOMBRE_HORA, agruparPorFecha } from '../data/quinielaData.js'
import ExtractoCompleto from './ExtractoCompleto.jsx'
import { fechaCorta } from '../utils/fechas.js'

export default function Historico({ registros }) {
  const [desde, setDesde] = useState('')
  const [hasta, setHasta] = useState('')
  const [limite, setLimite] = useState(30)
  const [diaExpandido, setDiaExpandido] = useState(null)

  const grupos = useMemo(() => agruparPorFecha(registros), [registros])
  const filtrados = useMemo(() => {
    return grupos.filter((g) => (!desde || g.fecha >= desde) && (!hasta || g.fecha <= hasta))
  }, [grupos, desde, hasta])

  const minFecha = grupos.length > 0 ? grupos[grupos.length - 1].fecha : ''
  const maxFecha = grupos.length > 0 ? grupos[0].fecha : ''

  return (
    <section className="panel">
      <h2>🗂️ Histórico del último año</h2>
      <p className="nota">
        Extractos reales de Ca.Pre.S.Ca. Tocá cualquier día para ver las 20 posiciones completas de cada
        sorteo. El historial se acumula día a día desde que el servidor de datos está activo.
      </p>

      <div className="filtros">
        <label>
          Desde
          <input type="date" value={desde} min={minFecha} max={maxFecha} onChange={(e) => setDesde(e.target.value)} />
        </label>
        <label>
          Hasta
          <input type="date" value={hasta} min={minFecha} max={maxFecha} onChange={(e) => setHasta(e.target.value)} />
        </label>
        <button className="btn-secundario" onClick={() => { setDesde(minFecha); setHasta(maxFecha) }}>
          Ver todo el año
        </button>
        <button className="btn-secundario" onClick={() => { setDesde(''); setHasta('') }}>
          Limpiar
        </button>
      </div>

      {filtrados.length === 0 && <p className="vacio">No hay registros para ese rango de fechas.</p>}

      <div className="tabla-historico">
        {filtrados.slice(0, limite).map((g) => (
          <div className={`fila-dia ${diaExpandido === g.fecha ? 'expandido' : ''}`} key={g.fecha}>
            <div
              className="fila-cabecera"
              onClick={() => setDiaExpandido(diaExpandido === g.fecha ? null : g.fecha)}
              title="Tocá para ver las 20 posiciones de cada sorteo"
            >
              <div className="fila-fecha">
                {fechaCorta(g.fecha)}
              </div>
              <div className="fila-sorteos">
                {g.sorteos.map((s) => (
                  <span className="chip-sorteo" key={s.hora} title={NOMBRE_HORA[s.hora]}>
                    <em>{NOMBRE_HORA[s.hora]}</em>
                    {s.numero}
                  </span>
                ))}
              </div>
            </div>
            {diaExpandido === g.fecha && (
              <div className="fila-detalle">
                {g.sorteos.map((s) => (
                  <ExtractoCompleto key={s.hora} posiciones={s.posiciones} sorteo={s.sorteo} turno={s.hora} />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {filtrados.length > limite && (
        <button className="btn-primario" onClick={() => setLimite(limite + 30)}>
          Mostrar más días ({filtrados.length - limite} restantes)
        </button>
      )}
    </section>
  )
}
