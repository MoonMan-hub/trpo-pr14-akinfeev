<script>
import ItemList from './components/ItemList.vue'
import MigrationMap from './components/MigrationMap.vue'
import { loadItems } from './api.js'
import { statusOf } from './utils.js'

export default {
  components: { ItemList, MigrationMap },
  data: () => ({
    items: [], query: '', filter: 'all', scenario: 'main', loading: false, error: '', selectedId: null,
    scenarios: [
      { id: 'main', label: 'Основной (items.json)' },
      { id: 'empty_list', label: 'Пустой список (edge case)' },
      { id: 'missing_optional', label: 'Нет поля active (edge case)' },
      { id: 'broken', label: 'Ошибка загрузки' }
    ],
    filters: [
      { id: 'all', label: 'Все' }, { id: 'active', label: 'Активные' },
      { id: 'inactive', label: 'Неактивные' }, { id: 'unknown', label: 'Без статуса' }
    ]
  }),
  computed: {
    visibleItems() {
      const q = this.query.trim().toLowerCase()
      return this.items.filter(item =>
        (this.filter === 'all' || statusOf(item) === this.filter) &&
        (item.title || '').toLowerCase().includes(q))
    },
    activeCount() { return this.items.filter(item => statusOf(item) === 'active').length }
  },
  methods: {
    async load() {
      this.loading = true
      this.error = ''
      try {
        this.items = await loadItems(this.scenario)
      } catch (e) {
        this.items = []
        this.error = e.message
      } finally {
        this.loading = false
      }
    },
    select(id) { this.selectedId = this.selectedId === id ? null : id },
    toggle(id) {
      const item = this.items.find(i => i.id === id)
      if (item) item.active = item.active !== true
    }
  },
  mounted() { this.load() }
}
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
