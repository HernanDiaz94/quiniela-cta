# 🎲 Quiniela Catamarca — San Fernando del Valle

Sitio web informativo y de entretenimiento sobre la Quiniela de Catamarca, con resultados
oficiales de los 5 turnos diarios, historial del último año, estadísticas de números,
palpitós y buscador de sueños (incluidos clubes del fútbol argentino).

> ⚠️ Sitio independiente sin relación oficial con Ca.Pre.S.Ca. Ante cualquier discrepancia,
> el único documento válido es el extracto oficial del organismo. Las estadísticas y el
> diccionario de sueños son orientativos: no predicen resultados. Cada sorteo es independiente.
> Solo mayores de 18 años. Jugá responsablemente.

## ✨ Funcionalidades

- **Resultados de hoy** — los 5 turnos (Primera 09:30, Matutina 11:30, Vespertina 13:30,
  de la Tarde 19:00 y Nocturna 21:00, lunes a sábado) con extracto completo de 20 posiciones
- **Histórico del último año** — con filtro por rango de fechas y extracto completo por día
- **Números destacados** — los más frecuentes y los más atrasados, en 2, 3 y 4 cifras
- **Mis palpitós** — anotá tus números con apuesta y nota (se guardan en el navegador)
- **Sueños y clubes** — buscador con ~480 palabras del diccionario tradicional y 57 clubes
  del fútbol argentino con sus números en 2 y 3 cifras

## 🛠️ Stack

- **Frontend:** React 18 + Vite, JavaScript y HTML/CSS
- **Backend:** servidor Node.js sin dependencias (scraper + API + historial en JSON)

## 📁 Estructura

```
├── index.html                  # HTML de la app
├── src/
│   ├── main.jsx                # Entry point de React
│   ├── App.jsx                 # Layout, secciones y conexión con la API
│   ├── styles.css
│   ├── components/             # Header, ResultadosHoy, Historico, Recomendados,
│   │                           # Palpitos, Suenos, ExtractoCompleto
│   ├── data/
│   │   ├── quinielaData.js     # Turnos, horarios y datos de ejemplo (respaldo)
│   │   ├── realData.js         # Cliente de la API de resultados
│   │   ├── suenos.js           # Diccionario de sueños (~480 palabras)
│   │   └── clubes.js           # Clubes de fútbol y sus números
│   └── utils/                  # stats.js (frecuencia/atraso), fechas.js
├── server/
│   ├── index.mjs               # API (GET /api/resultados) + refresco cada 5 min
│   ├── extractos.mjs           # Scraper de la fuente oficial (parseo de extractos)
│   └── backfill.mjs            # Relleno del historial día por día
└── data/
    └── resultados-real.json    # Historial real acumulado (se actualiza solo)
```

## 🚀 Uso local

Requiere Node.js 18+.

```bash
npm install

# Terminal 1 — API de datos (puerto 3001): consulta la fuente oficial,
# acumula el historial y expone /api/resultados
npm run server

# Terminal 2 — el sitio (puerto 5173)
npm run dev
```

Abrir http://localhost:5173 — el banner superior indica si hay **datos reales** (servidor
activo) o **datos de ejemplo**.

### Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Sitio en desarrollo (puerto 5173) |
| `npm run server` | API de resultados reales (puerto 3001) |
| `npm run build` | Compilación de producción en `dist/` |
| `npm run preview` | Sirve el build de producción |
| `node server/backfill.mjs 366 1200` | Rellena el historial: 366 días, pausa de 1200 ms entre consultas |

## 🔌 Fuente de datos

Los extractos se obtienen del sitio del operador de Ca.Pre.S.Ca (`cat.lotemovil.com.ar`),
que publica por cada turno la fecha, hora, número de sorteo y las 20 posiciones.
El scraper respeta la fuente con pausas entre consultas y guarda cada extracto una sola vez.
No existe una API pública documentada; por eso el proyecto usa un servidor intermedio que
además acumula el historial (la fuente solo publica el día actual).

## ☁️ Despliegue

### Vercel

Listo para desplegar con datos reales. La arquitectura serverless:

1. **`api/resultados.js`** — función serverless que reemplaza al proceso persistente:
   lee el historial commiteado en `data/resultados-real.json` (incluido en el bundle vía
   `includeFiles` en `vercel.json`) y suma en vivo los extractos del día consultando la
   fuente en cada request.
2. **`.github/workflows/actualizar-historial.yml`** — GitHub Action que corre el backfill
   3 veces al día (12:30, 18:30 y 00:30 UTC, cubriendo los 5 turnos) y commitea el JSON
   actualizado. Ese commit dispara el redeploy automático de Vercel, así el historial
   crece solo.

**Para desplegar:**

1. Entrá a [vercel.com/new](https://vercel.com/new) e importá el repositorio
   `HernanDiaz94/quiniela-cta` (conectando tu cuenta de GitHub).
2. Vercel detecta Vite solo: build `npm run build`, salida `dist`. No hace falta
   configurar nada más — `vercel.json` ya incluye el histórico en la función.
3. Aceptá y listo: cada push y cada ejecución del Action publican la versión actualizada.

### Alternativas sin cambios

Render, Railway o Fly.io ejecutan el proyecto tal cual está (proceso Node persistente),
con `npm run server` como servicio y `npm run build` + `dist/` para el frontend.

## 📄 Licencia

Uso educativo y de entretenimiento. Los resultados pertenecen a Ca.Pre.S.Ca (Catamarca).
