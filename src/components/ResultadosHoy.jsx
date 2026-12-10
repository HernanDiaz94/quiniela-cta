import { useState } from 'react'
import { HORARIOS, resultadosDeHoy } from '../data/quinielaData.js'
import ExtractoCompleto from './ExtractoCompleto.jsx'
import { fechaCorta } from '../utils/fechas.js'

function fechaISOHoy() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const dia = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${dia}`
}

export default function ResultadosHoy({ registros }) {
  const sorteos = resultadosDeHoy(registros)
  const fecha = sorteos.length > 0 ? sorteos[0].fecha : null
  const esHoy = fecha === fechaISOHoy()
  const publicados = new Map(sorteos.map((s) => [s.hora, s]))
  const [detalle, setDetalle] = useState(null)

  const fechaLegible = fechaCorta(fecha)

  return (
    <section className="panel">
      <h2>📅 Resultados de hoy</h2>
      <p className="fecha-legible">{fechaLegible}</p>
      <div className="grid-resultados">
        {HORARIOS.map(({ id, nombre, hora }) => {
          const s = publicados.get(id)
          const pendiente = !s
          const seleccionado = detalle === id
          return (
            <div className={`tarjeta-resultado ${pendiente ? 'pendiente' : ''}`} key={id}>
              <span className="hora">{nombre}</span>
              <span className="numero">{s ? s.numero : '····'}</span>
              <span className="mini">
                {s
                  ? `Sorteo ${hora} hs`
                  : esHoy
                    ? `Pendiente · sorteo ${hora} hs`
                    : 'Sin datos de este turno'}
              </span>
              {s && (
                <button className="btn-extracto" onClick={() => setDetalle(seleccionado ? null : id)}>
                  {seleccionado ? 'Ocultar extracto ▴' : 'Ver 20 posiciones ▾'}
                </button>
              )}
            </div>
          )
        })}
      </div>

      {detalle && publicados.get(detalle) && (
        <div className="detalle-extracto">
          <ExtractoCompleto
            posiciones={publicados.get(detalle).posiciones}
            sorteo={publicados.get(detalle).sorteo}
            turno={detalle}
          />
        </div>
      )}

      <p className="nota">
        Cinco turnos de lunes a sábado: Primera 09:30, Matutina 11:30, Vespertina 13:30, de la Tarde 19:00 y
        Nocturna 21:00 (los domingos no hay sorteo). Tocá “Ver 20 posiciones” para el extracto completo.
      </p>
    </section>
  )
}
