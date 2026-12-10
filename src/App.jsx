import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import MiniResumen from './components/MiniResumen.jsx'
import MiniAnuncio from './components/MiniAnuncio.jsx'
import ResultadosHoy from './components/ResultadosHoy.jsx'
import Historico from './components/Historico.jsx'
import Recomendados from './components/Recomendados.jsx'
import Palpitos from './components/Palpitos.jsx'
import Suenos from './components/Suenos.jsx'
import { generarRegistros } from './data/quinielaData.js'
import { fetchResultadosReales } from './data/realData.js'

export default function App() {
  const [seccion, setSeccion] = useState('hoy')
  const [reales, setReales] = useState(null)

  // Tema claro/oscuro con preferencia guardada en el navegador (por defecto: oscuro).
  const [tema, setTema] = useState(() => localStorage.getItem('tema') || 'oscuro')
  useEffect(() => {
    document.documentElement.dataset.tema = tema
    localStorage.setItem('tema', tema)
  }, [tema])
  const cambiarTema = () => setTema(tema === 'oscuro' ? 'claro' : 'oscuro')

  // Título dinámico por sección (SEO y pestaña del navegador).
  useEffect(() => {
    const titulos = {
      hoy: 'Resultados de hoy — Quiniela Catamarca (San Fernando del Valle)',
      historico: 'Histórico del último año — Quiniela Catamarca',
      recomendados: 'Números atrasados y frecuentes — Quiniela Catamarca',
      palpitos: 'Mis palpitós — Quiniela Catamarca',
      suenos: 'Significado de los sueños y números de clubes — Quiniela Catamarca',
    }
    document.title = titulos[seccion] || 'Quiniela Catamarca'
  }, [seccion])

  // Registros de ejemplo (respaldo si no hay servidor de datos).
  const ejemplo = useMemo(() => generarRegistros(365), [])

  // Intenta conectar con la fuente real (API del servidor scraper).
  useEffect(() => {
    let activo = true
    const consultar = async () => {
      const datos = await fetchResultadosReales()
      if (activo && datos) setReales(datos)
    }
    consultar()
    const t = setInterval(consultar, 2 * 60 * 1000) // reconsulta cada 2 minutos
    return () => { activo = false; clearInterval(t) }
  }, [])

  const fuenteReal = Boolean(reales?.registros?.length)
  const registros = fuenteReal ? reales.registros : ejemplo

  return (
    <div className="app">
      <Header seccion={seccion} setSeccion={setSeccion} tema={tema} cambiarTema={cambiarTema} />

      <div className="guarda" aria-hidden="true" />

      <div className={`banner-fuente ${fuenteReal ? 'real' : 'ejemplo'}`}>
        {fuenteReal ? (
          <>
            ✅ <strong>Datos reales</strong> de Ca.Pre.S.Ca — {reales.cantidadFechas} fecha(s) acumulada(s).
            Última actualización: {new Date(reales.actualizado).toLocaleString('es-AR')}. El historial real
            crece día a día desde que el servidor está activo.
          </>
        ) : (
          <>
            ⚠️ <strong>Datos de ejemplo</strong> — para resultados reales ejecutá el servidor de datos
            (<code>npm run server</code>) y recargá. Mientras tanto, los números que ves son simulados.
          </>
        )}
      </div>

      <main className="contenido">
        {seccion === 'hoy' && (
          <div className="dashboard">
            <ResultadosHoy registros={registros} />
            <div className="columna-lateral">
              <MiniResumen registros={registros} setSeccion={setSeccion} />
              <MiniAnuncio posicion={0} />
            </div>
          </div>
        )}
        {seccion === 'historico' && <Historico registros={registros} />}
        {seccion === 'recomendados' && <Recomendados registros={registros} />}
        {seccion === 'palpitos' && <Palpitos />}
        {seccion === 'suenos' && <Suenos />}
      </main>

      <div className="guarda" aria-hidden="true" />

      <div className="franja-anuncio">
        <MiniAnuncio posicion={1} compacto />
      </div>

      <footer className="footer">
        <p>
          Sitio informativo y de entretenimiento sobre la Quiniela de Catamarca (San Fernando del Valle).
          Fuente de resultados reales: extractos de Ca.Pre.S.Ca vía cat.lotemovil.com.ar. Ante cualquier
          discrepancia, el único documento válido es el extracto oficial del organismo.
        </p>
        <p>
          Las estadísticas, recomendaciones y el diccionario de sueños son <strong>orientativos</strong>: no
          predicen ni garantizan resultados. Cada sorteo es independiente. Jugá responsablemente. Prohibida la
          participación de menores de 18 años.
        </p>
      </footer>
    </div>
  )
}
