/**
 * Convierte una fecha ISO ('YYYY-MM-DD') al formato dd/MM/yyyy.
 * Devuelve '—' si no hay fecha.
 */
export function fechaCorta(iso) {
  if (!iso) return '—'
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}
