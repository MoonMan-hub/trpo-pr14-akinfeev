// Статус элемента: поле active может отсутствовать (edge case missing_optional)
export function statusOf(item) {
  if (item.active === true) return 'active'
  if (item.active === false) return 'inactive'
  return 'unknown'
}

// Чистая функция фильтрации: её можно тестировать и вызывать из computed
export function filterItems(items, filter = 'all', query = '') {
  const q = query.trim().toLowerCase()
  return items.filter(item =>
    (filter === 'all' || statusOf(item) === filter) &&
    (item.title ?? '').toLowerCase().includes(q))
}

// Название для вывода: в данных его может не быть или оно может быть null
export const titleOf = item => item.title || 'Без названия'

export const statusLabels = { active: 'активен', inactive: 'неактивен', unknown: 'статус не указан' }

// migration_map.csv: разделитель «;», в начале файла может быть BOM
export function parseCsv(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter(line => line.trim())
  return lines.slice(1).map(line => {
    const [from, to] = line.split(';')
    return { from, to }
  })
}
