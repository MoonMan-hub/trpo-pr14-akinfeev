<script setup>
import { loadJson } from '../api.js'
import { useDataset } from '../composables/useDataset.js'

const { data: bugs, error } = useDataset(() => loadJson('bug_cases.json'))
</script>

<template>
  <section class="block" aria-labelledby="bugs-title">
    <h2 id="bugs-title">Журнал дефектов</h2>
    <p v-if="error" class="state error" role="alert">{{ error }}</p>
    <table v-else>
      <tbody>
        <tr v-for="bug in bugs" :key="bug.id">
          <th scope="row">{{ bug.id }}</th>
          <td>{{ bug.description }}</td>
          <td class="ok">исправлен</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
