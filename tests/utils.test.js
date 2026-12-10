import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { filterItems, titleOf, parseCsv } from '../src/utils.js'

// npm test запускается из корня проекта; new URL(..., import.meta.url) в среде jsdom даёт неверный путь на Windows
const read = name => readFileSync(resolve(process.cwd(), 'public/dataset', name), 'utf8')
const items = [
  { id: 1, title: 'Vue guide', active: true },
  { id: 2, title: 'React', active: false },
  { id: 3, title: 'Vue router', active: true }
]

describe('filterItems', () => {
  it('фильтрует по запросу', () => {
    expect(filterItems(items, 'all', 'vue')).toHaveLength(2)
  })
  it('фильтрует по статусу', () => {
    expect(filterItems(items, 'inactive', '')).toEqual([items[1]])
  })
  it('B04: не падает на broken_items.json', () => {
    const broken = JSON.parse(read('broken_items.json'))
    expect(() => filterItems(broken, 'all', 'ok')).not.toThrow()
    expect(filterItems(broken, 'all', 'ok')).toHaveLength(1)
  })
})

describe('titleOf и parseCsv', () => {
  it('подставляет запасное название для null и отсутствующего title', () => {
    expect(titleOf({ id: 2 })).toBe('Без названия')
    expect(titleOf({ id: 3, title: null })).toBe('Без названия')
  })
  it('читает quality_checklist.csv (BOM, разделитель ;)', () => {
    const rows = parseCsv(read('quality_checklist.csv'))
    expect(rows).toHaveLength(6)
    expect(rows[0][0]).toBe('Console without errors')
  })
})
