<script setup>
import { loadChecklist } from '../api.js'
import { useDataset } from '../composables/useDataset.js'

const { data: rows, error } = useDataset(loadChecklist)
</script>

<template>
  <section class="block" aria-labelledby="quality-title">
    <h2 id="quality-title">Чек-лист качества</h2>
    <p v-if="error" class="state error" role="alert">{{ error }}</p>
    <table v-else>
      <tbody>
        <tr v-for="row in rows" :key="row.check">
          <th scope="row">{{ row.check }}</th>
          <td :class="row.status === 'выполнено' ? 'ok' : 'todo'">{{ row.status || 'не проверено' }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
