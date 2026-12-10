<script setup>
import { ref } from 'vue'
import { loadJson } from '../api.js'
import { useDataset } from '../composables/useDataset.js'
import { filterItems } from '../utils.js'

const { data: cases, error } = useDataset(() => loadJson('performance_cases.json'))
const results = ref({})
const modes = ['all', 'active', 'inactive']

function makeItems(count) {
  return Array.from({ length: count }, (_, i) => ({ id: i + 1, title: `Элемент ${i + 1}`, active: i % 2 === 0 }))
}

// callsPerRender: сколько раз за один рендер вычисляется фильтр.
// До исправления B01 шаблон фильтровал 3 раза, после (computed) один раз.
function measure(items, rounds, callsPerRender) {
  const start = performance.now()
  for (let r = 0; r < rounds; r++) {
    for (let k = 0; k < callsPerRender; k++) filterItems(items, modes[r % modes.length], '')
  }
  return performance.now() - start
}

function run(testCase) {
  const items = makeItems(testCase.items ?? 1000)
  const rounds = testCase.switches ?? 1
  results.value[testCase.case] = { before: measure(items, rounds, 3), after: measure(items, rounds, 1) }
}

const fmt = ms => ms.toFixed(2)
</script>

<template>
  <section class="block" aria-labelledby="perf-title">
    <h2 id="perf-title">Замеры, мс (до и после B01)</h2>
    <p v-if="error" class="state error" role="alert">{{ error }}</p>
    <table v-else>
      <tbody>
        <tr v-for="c in cases" :key="c.case">
          <th scope="row">{{ c.case }}</th>
          <td class="num-cell">
            <template v-if="results[c.case]">{{ fmt(results[c.case].before) }} → {{ fmt(results[c.case].after) }}</template>
            <template v-else>—</template>
          </td>
          <td><button type="button" class="toggle" @click="run(c)">Замерить</button></td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
