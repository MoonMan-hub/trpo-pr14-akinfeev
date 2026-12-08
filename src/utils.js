// Статус элемента: поле active может отсутствовать (edge case missing_optional)
export function statusOf(item) {
  if (item.active === true) return 'active'
  if (item.active === false) return 'inactive'
  return 'unknown'
}

export const statusLabels = { active: 'активен', inactive: 'неактивен', unknown: 'статус не указан' }

// migration_map.csv: разделитель «;», в начале файла может быть BOM
export function parseCsv(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter(line => line.trim())
  return lines.slice(1).map(line => {
    const [from, to] = line.split(';')
    return { from, to }
  })
}
