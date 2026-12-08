<script setup>
import { ref, computed, onMounted } from 'vue'
import ItemList from './components/ItemList.vue'
import MigrationMap from './components/MigrationMap.vue'
import { loadItems } from './api.js'
import { statusOf } from './utils.js'

const items = ref([])
const query = ref('')
const filter = ref('all')
const scenario = ref('main')
const loading = ref(false)
const error = ref('')
const selectedId = ref(null)

const scenarios = [
  { id: 'main', label: 'Основной (items.json)' },
  { id: 'empty_list', label: 'Пустой список (edge case)' },
  { id: 'missing_optional', label: 'Нет поля active (edge case)' },
  { id: 'broken', label: 'Ошибка загрузки' }
]
const filters = [
  { id: 'all', label: 'Все' }, { id: 'active', label: 'Активные' },
  { id: 'inactive', label: 'Неактивные' }, { id: 'unknown', label: 'Без статуса' }
]

const visibleItems = computed(() => {
  const q = query.value.trim().toLowerCase()
  return items.value.filter(item =>
    (filter.value === 'all' || statusOf(item) === filter.value) &&
    (item.title || '').toLowerCase().includes(q))
})
const activeCount = computed(() => items.value.filter(item => statusOf(item) === 'active').length)

async function load() {
  loading.value = true
  error.value = ''
  try {
    items.value = await loadItems(scenario.value)
  } catch (e) {
    items.value = []
    error.value = e.message
  } finally {
    loading.value = false
  }
}
function select(id) { selectedId.value = selectedId.value === id ? null : id }
function toggle(id) {
  const item = items.value.find(i => i.id === id)
  if (item) item.active = item.active !== true
}

onMounted(load)
</script>

<template>
  <div class="layout">
    <aside class="rail">
      <h1>Options API → Composition API</h1>
      <p class="lead">Миграция списка элементов. Данные читаются из папки dataset.</p>
      <label class="field">Набор данных
        <select v-model="scenario" @change="load">
          <option v-for="s in scenarios" :key="s.id" :value="s.id">{{ s.label }}</option>
        </select>
      </label>
      <MigrationMap />
    </aside>
    <main class="main" id="items">
      <header class="toolbar">
        <input v-model="query" type="search" placeholder="Поиск по названию" aria-label="Поиск по названию">
        <div class="seg" role="group" aria-label="Фильтр по статусу">
          <button
            v-for="f in filters"
            :key="f.id"
            type="button"
            :class="{ on: filter === f.id }"
            :aria-pressed="filter === f.id"
            @click="filter = f.id"
          >{{ f.label }}</button>
        </div>
      </header>
      <p class="count" aria-live="polite">Показано {{ visibleItems.length }} из {{ items.length }}, активных: {{ activeCount }}</p>
      <p v-if="loading" class="state">Загружаем данные…</p>
      <p v-else-if="error" class="state error" role="alert">{{ error }}<button type="button" @click="load">Повторить</button></p>
      <p v-else-if="!items.length" class="state">В этом наборе нет элементов. Выберите другой набор данных.</p>
      <p v-else-if="!visibleItems.length" class="state">Ничего не найдено. Измените поиск или фильтр.</p>
      <ItemList v-else :items="visibleItems" :selected-id="selectedId" @select="select" @toggle="toggle" />
    </main>
  </div>
</template>
