<script setup>
import { ref, onMounted } from 'vue'
import { loadMigrationMap } from '../api.js'

const rows = ref([])
const error = ref('')

onMounted(async () => {
  try {
    rows.value = await loadMigrationMap()
  } catch (e) {
    error.value = e.message
  }
})
</script>

<template>
  <section class="map" aria-labelledby="map-title">
    <h2 id="map-title">Карта миграции</h2>
    <p v-if="error" class="state error" role="alert">{{ error }}</p>
    <table v-else>
      <thead><tr><th>Options API</th><th>Composition API</th></tr></thead>
      <tbody>
        <tr v-for="row in rows" :key="row.from">
          <td class="before">{{ row.from }}</td>
          <td class="after">{{ row.to }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>
