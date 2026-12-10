/**
 * Clubes del fútbol argentino y sus números en la quiniela, según la
 * tradición popular ("los cuadros" y las tablas de sueños quinieleras).
 * No es una tabla oficial del organismo: circulan variantes por región.
 *
 * Cada club tiene:
 *  - nombre: denominación completa
 *  - n2: número tradicional de 2 cifras (tabla clásica 00-99) si existe
 *  - n3: número de 3 cifras (tablas de sueños más recientes) si existe
 *  - alias: nombres cortos para buscar más fácil
 */
export const CLUBES = [
  { nombre: 'Tigre', n2: '00', n3: null, alias: ['tigre'] },
  { nombre: 'Ferrocarril Oeste (Ferro)', n2: '02', n3: '656', alias: ['ferro', 'ferrocarril oeste'] },
  { nombre: 'San Miguel', n2: '03', n3: null, alias: ['san miguel'] },
  { nombre: 'San Lorenzo', n2: '04', n3: null, alias: ['san lorenzo', 'ciclón', 'casla'] },
  { nombre: 'Defensa y Justicia', n2: '07', n3: '010', alias: ['defensa y justicia', 'defe'] },
  { nombre: 'Rosario Central', n2: '08', n3: null, alias: ['central', 'rosario central', 'canalla'] },
  { nombre: 'Almagro', n2: '10', n3: '405', alias: ['almagro'] },
  { nombre: 'Quilmes', n2: '12', n3: null, alias: ['quilmes'] },
  { nombre: 'Gimnasia y Esgrima La Plata', n2: '14', n3: '013', alias: ['gimnasia', 'gimnasia lp', 'lobo'] },
  { nombre: 'Almirante Brown', n2: '16', n3: '286', alias: ['almirante brown'] },
  { nombre: 'Boca Juniors', n2: '18', n3: '818', alias: ['boca', 'xeneize', 'boca juniors'] },
  { nombre: 'Estudiantes de Buenos Aires', n2: '20', n3: null, alias: ['estudiantes buenos aires', 'estudiantes de caseros'] },
  { nombre: 'Dock Sud', n2: '22', n3: null, alias: ['dock sud'] },
  { nombre: 'Unión de Santa Fe', n2: '23', n3: null, alias: ['union', 'union santa fe', 'tatengue'] },
  { nombre: 'Vélez Sarsfield', n2: '24', n3: null, alias: ['velez', 'fortin'] },
  { nombre: 'River Plate', n2: '25', n3: '682', alias: ['river', 'river plate', 'millonario'] },
  { nombre: 'Talleres de Córdoba', n2: '27', n3: null, alias: ['talleres', 'talleres cordoba', 'matador'] },
  { nombre: 'Huracán', n2: '30', n3: '583', alias: ['huracan', 'globo'] },
  { nombre: 'Nueva Chicago', n2: '39', n3: null, alias: ['nueva chicago', 'chicago'] },
  { nombre: 'Estudiantes de La Plata', n2: '41', n3: '332', alias: ['estudiantes', 'estudiantes lp', 'pincha'] },
  { nombre: 'Belgrano de Córdoba', n2: '43', n3: '998', alias: ['belgrano', 'pirata', 'belgrano cordoba'] },
  { nombre: 'Banfield', n2: '46', n3: '379', alias: ['banfield', 'taladro'] },
  { nombre: 'Chacarita Juniors', n2: '47', n3: '894', alias: ['chacarita', 'funebrero'] },
  { nombre: 'Defensores de Belgrano', n2: '48', n3: '111', alias: ['defensores de belgrano', 'defensores'] },
  { nombre: 'Brown de Adrogué', n2: '51', n3: null, alias: ['brown de adrogue', 'brown'] },
  { nombre: 'Los Andes', n2: '52', n3: null, alias: ['los andes', 'mil rayos'] },
  { nombre: 'Deportivo Español', n2: '55', n3: null, alias: ['español', 'deportivo espanol'] },
  { nombre: 'Excursionistas', n2: '57', n3: null, alias: ['excursionistas'] },
  { nombre: 'Racing Club', n2: '58', n3: null, alias: ['racing', 'academia', 'racing club'] },
  { nombre: 'Arsenal de Sarandí', n2: '63', n3: '607', alias: ['arsenal', 'sarandi'] },
  { nombre: 'Lanús', n2: '64', n3: '204', alias: ['lanus', 'granate'] },
  { nombre: 'Atlanta', n2: '67', n3: null, alias: ['atlanta', 'bohemio'] },
  { nombre: 'Argentinos Juniors', n2: '68', n3: '501', alias: ['argentinos', 'bicho', 'argentinos juniors'] },
  { nombre: 'Platense', n2: '78', n3: null, alias: ['platense', 'calamar'] },
  { nombre: 'All Boys', n2: '84', n3: '965', alias: ['all boys'] },
  { nombre: 'Independiente', n2: '85', n3: '206', alias: ['independiente', 'rojo'] },
  { nombre: "Newell's Old Boys", n2: '87', n3: null, alias: ['newells', 'newells old boys', 'nob', 'lepra'] },
  { nombre: 'Deportivo Morón', n2: '90', n3: null, alias: ['moron', 'deportivo moron', 'gallo'] },
  { nombre: 'Colón de Santa Fe', n2: '98', n3: '412', alias: ['colon', 'colon santa fe', 'sabalero'] },
  // Solo con número en las tablas de 3 cifras
  { nombre: 'Aldosivi', n2: null, n3: '216', alias: ['aldosivi', 'tiburon'] },
  { nombre: 'Atlético Policial', n2: null, n3: '460', alias: ['policial', 'atletico policial'] },
  { nombre: 'Atlético Rafaela', n2: null, n3: '715', alias: ['rafaela', 'atletico rafaela', 'crema'] },
  { nombre: 'Atlético Tucumán', n2: null, n3: '003', alias: ['atletico tucuman', 'decano', 'tucuman'] },
  { nombre: 'Boca Unidos', n2: null, n3: '449', alias: ['boca unidos'] },
  { nombre: 'Central Córdoba', n2: null, n3: '439', alias: ['central cordoba', 'ferroviario', 'santiago'] },
  { nombre: 'Central Norte', n2: null, n3: '524', alias: ['central norte'] },
  { nombre: 'Chicoletti (Chipoletti)', n2: null, n3: '617', alias: ['chicoletti', 'chipoletti'] },
  { nombre: 'Crucero del Norte', n2: null, n3: '725', alias: ['crucero del norte', 'crucero'] },
  { nombre: 'Deportivo Merlo', n2: null, n3: '743', alias: ['merlo', 'deportivo merlo'] },
  { nombre: 'Desamparados (San Juan)', n2: null, n3: '851', alias: ['desamparados'] },
  { nombre: 'Gimnasia y Esgrima de Jujuy', n2: null, n3: '855', alias: ['gimnasia jujuy', 'lobo jujeno'] },
  { nombre: 'Godoy Cruz', n2: null, n3: '414', alias: ['godoy cruz', 'tomba', 'expreso'] },
  { nombre: 'Instituto de Córdoba', n2: null, n3: '088', alias: ['instituto', 'gloria'] },
  { nombre: 'Juventud Antoniana', n2: null, n3: '121', alias: ['juventud antoniana', 'antoniana'] },
  { nombre: 'Deportivo Maipú', n2: null, n3: '300', alias: ['maipu', 'cruzado'] },
]

/**
 * Busca clubes cuyo nombre o alias contenga la consulta.
 * Prioriza coincidencia exacta y de alias.
 */
export function buscarClubes(consulta, limite = 6) {
  const q = consulta.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim()
  if (!q) return []
  // Coincidencia por palabra completa: "diente" no debe matchear "independiente".
  const patron = new RegExp(`\\b${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i')
  const resultado = []
  for (const club of CLUBES) {
    const nombre = club.nombre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    const alias = club.alias.map((a) => a.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''))
    const exacto = nombre === q || alias.includes(q)
    const contiene = patron.test(nombre) || alias.some((a) => patron.test(a))
    if (exacto) resultado.unshift(club)
    else if (contiene) resultado.push(club)
    if (resultado.length >= limite + 3) break
  }
  return resultado.slice(0, limite)
}
