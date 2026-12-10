import { parseCsv } from './utils.js'

const base = import.meta.env.BASE_URL + 'dataset/'

async function get(name) {
  const response = await fetch(base + name)
  if (!response.ok) throw new Error(`Не удалось загрузить ${name} (код ${response.status})`)
  return response
}

async function getJson(name) {
  const response = await get(name)
  try {
    return await response.json()
  } catch {
    throw new Error(`Файл ${name} не удалось прочитать как JSON`)
  }
}

// scenario: main (items.json), имя случая из edge_cases.json или broken (проверка ошибки)
export async function loadItems(scenario) {
  if (scenario === 'main') return getJson('items.json')
  if (scenario === 'broken') return getJson('missing.json')
  if (scenario === 'broken_items') return getJson('broken_items.json')
  const cases = await getJson('edge_cases.json')
  const found = cases.find(c => c.case === scenario)
  if (!found) throw new Error(`В edge_cases.json нет случая ${scenario}`)
  return found.items
}

export async function loadMigrationMap() {
  const response = await get('migration_map.csv')
  return parseCsv(await response.text())
}
