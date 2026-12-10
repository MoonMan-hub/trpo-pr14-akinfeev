// Замер B01: сколько занимает фильтрация, если шаблон вызывает её 3 раза за рендер (до)
// и если значение берётся из computed один раз (после). Запуск: npm run measure
import { readFileSync } from 'node:fs'
import { filterItems } from '../src/utils.js'

const cases = JSON.parse(readFileSync(new URL('../public/dataset/performance_cases.json', import.meta.url), 'utf8'))
const modes = ['all', 'active', 'inactive']
const items = count => Array.from({ length: count }, (_, i) => ({ id: i + 1, title: `Элемент ${i + 1}`, active: i % 2 === 0 }))

function median(list) { return [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)] }

function measure(data, rounds, callsPerRender) {
  const times = []
  for (let run = 0; run < 21; run++) {
    const start = performance.now()
    for (let r = 0; r < rounds; r++) {
      for (let k = 0; k < callsPerRender; k++) filterItems(data, modes[r % modes.length], '')
    }
    times.push(performance.now() - start)
  }
  return median(times)
}

console.log('| Сценарий | Элементов | Рендеров | Вызовов фильтра до → после | Время до, мс | Время после, мс |')
console.log('| --- | --- | --- | --- | --- | --- |')
for (const c of cases) {
  const count = c.items ?? 1000
  const rounds = c.switches ?? 1
  const data = items(count)
  const before = measure(data, rounds, 3)
  const after = measure(data, rounds, 1)
  console.log(`| ${c.case} | ${count} | ${rounds} | ${3 * rounds} → ${rounds} | ${before.toFixed(3)} | ${after.toFixed(3)} |`)
}
