import { useState } from 'react'

export default function Header({ seccion, setSeccion, tema, cambiarTema }) {
  const [menuAbierto, setMenuAbierto] = useState(false)

  const secciones = [
    { id: 'hoy', label: 'Resultados de hoy' },
    { id: 'historico', label: 'Histórico (1 año)' },
    { id: 'recomendados', label: 'Números destacados' },
    { id: 'palpitos', label: 'Mis palpitós' },
    { id: 'suenos', label: 'Sueños' },
  ]

  const irA = (id) => {
    setSeccion(id)
    setMenuAbierto(false)
  }

  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo" onClick={() => irA('hoy')}>
          <span className="logo-icono">☀️</span>
          <div>
            <h1>Quiniela Catamarca</h1>
            <p className="subtitulo">San Fernando del Valle</p>
          </div>
        </div>

        <div className="header-derecha">
          <button
            className="btn-tema"
            onClick={cambiarTema}
            title={tema === 'oscuro' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
            aria-label="Cambiar tema"
          >
            {tema === 'oscuro' ? '☀️' : '🌙'}
          </button>
          <button className="menu-boton" onClick={() => setMenuAbierto(!menuAbierto)} aria-label="Menú">
            ☰
          </button>
        </div>

        <nav className={`nav ${menuAbierto ? 'abierta' : ''}`}>
          {secciones.map((s) => (
            <button
              key={s.id}
              className={`nav-item ${seccion === s.id ? 'activo' : ''}`}
              onClick={() => irA(s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}
