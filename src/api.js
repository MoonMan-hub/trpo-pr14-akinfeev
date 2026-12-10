import { parseCsv } from './utils.js'

const base = import.meta.env.BASE_URL + 'dataset/'

async function get(name) {
  const response = await fetch(base + name)
  if (!response.ok) throw new Error(`Не удалось загрузить ${name} (код ${response.status})`)
  return response
}

export async function loadJson(name) {
  const response = await get(name)
  try {
    return await response.json()
  } catch {
    throw new Error(`Файл ${name} не удалось прочитать как JSON`)
  }
}

// scenario: main (items.json), имя случая из edge_cases.json или broken (проверка ошибки)
export async function loadItems(scenario) {
  if (scenario === 'main') return loadJson('items.json')
  if (scenario === 'broken') return loadJson('missing.json')
  if (scenario === 'broken_items') return loadJson('broken_items.json')
  const cases = await loadJson('edge_cases.json')
  const found = cases.find(c => c.case === scenario)
  if (!found) throw new Error(`В edge_cases.json нет случая ${scenario}`)
  return found.items
}

export async function loadChecklist() {
  const response = await get('quality_checklist.csv')
  return parseCsv(await response.text()).map(([check, status]) => ({ check, status: status || '' }))
}
