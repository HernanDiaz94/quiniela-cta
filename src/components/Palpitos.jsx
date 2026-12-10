import { useEffect, useState } from 'react'

const CLAVE = 'palpitos-quiniela-cta'

function cargar() {
  try {
    const raw = localStorage.getItem(CLAVE)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export default function Palpitos() {
  const [palpitos, setPalpitos] = useState(cargar)
  const [numero, setNumero] = useState('')
  const [monto, setMonto] = useState('')
  const [nota, setNota] = useState('')

  useEffect(() => {
    localStorage.setItem(CLAVE, JSON.stringify(palpitos))
  }, [palpitos])

  const agregar = (e) => {
    e.preventDefault()
    const limpio = numero.replace(/\D/g, '')
    if (limpio.length < 1 || limpio.length > 4) return
    setPalpitos([
      { id: Date.now(), numero: limpio, monto: monto || '—', nota, fecha: new Date().toLocaleDateString('es-AR') },
      ...palpitos,
    ])
    setNumero('')
    setMonto('')
    setNota('')
  }

  const quitar = (id) => setPalpitos(palpitos.filter((p) => p.id !== id))

  const total = palpitos.reduce((acc, p) => acc + (parseFloat(p.monto) || 0), 0)

  return (
    <section className="panel">
      <h2>❤️ Mis palpitós</h2>
      <p className="nota">
        Anotá los números que tenés ganas de jugar hoy. Quedan guardados en este navegador (localStorage).
      </p>

      <form className="form-palpitos" onSubmit={agregar}>
        <label>
          Número (hasta 4 cifras)
          <input
            value={numero}
            onChange={(e) => setNumero(e.target.value)}
            inputMode="numeric"
            maxLength={4}
            placeholder="Ej: 1234"
            required
          />
        </label>
        <label>
          Apuesta (opcional)
          <input value={monto} onChange={(e) => setMonto(e.target.value)} inputMode="decimal" placeholder="$ 0" />
        </label>
        <label>
          Nota (opcional)
          <input value={nota} onChange={(e) => setNota(e.target.value)} maxLength={60} placeholder="¿Por qué lo jugás?" />
        </label>
        <button type="submit" className="btn-primario">Agregar palpito</button>
      </form>

      {palpitos.length === 0 ? (
        <p className="vacio">Todavía no anotaste ningún palpito.</p>
      ) : (
        <ul className="lista-palpitos">
          {palpitos.map((p) => (
            <li key={p.id}>
              <span className="valor">{p.numero}</span>
              <span className="detalle">
                {p.monto !== '—' ? `$ ${p.monto} · ` : ''}{p.fecha}{p.nota ? ` · ${p.nota}` : ''}
              </span>
              <button className="btn-borrar" onClick={() => quitar(p.id)} aria-label="Quitar">×</button>
            </li>
          ))}
        </ul>
      )}

      {total > 0 && <p className="total">Total anotado: $ {total.toLocaleString('es-AR')}</p>}
    </section>
  )
}
