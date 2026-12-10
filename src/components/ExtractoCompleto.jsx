/**
 * Muestra las 20 posiciones de un sorteo, como en el extracto oficial.
 * Si el registro no tiene posiciones (datos viejos o de ejemplo), no renderiza nada.
 */
import { NOMBRE_HORA, HORA_TURNO } from '../data/quinielaData.js'

export default function ExtractoCompleto({ posiciones, sorteo, turno }) {
  if (!posiciones || posiciones.length === 0) return null

  return (
    <div className="extracto-completo">
      <p className="extracto-meta">
        Extracto completo{turno ? ` · ${NOMBRE_HORA[turno]}` : ''}{sorteo ? ` · Sorteo Nº ${sorteo}` : ''}{turno ? ` · ${HORA_TURNO[turno]} hs` : ''}
      </p>
      <div className="extracto-grid">
        {posiciones.map((n, i) => (
          <span className="extracto-item" key={i}>
            <em>{i + 1}</em>
            {n}
          </span>
        ))}
      </div>
    </div>
  )
}
