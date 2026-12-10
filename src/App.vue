<script setup>
import { ref, onMounted } from 'vue'
import ItemList from './components/ItemList.vue'
import BugLog from './components/BugLog.vue'
import PerfRunner from './components/PerfRunner.vue'
import QualityChecklist from './components/QualityChecklist.vue'
import { useItems } from './composables/useItems.js'

const scenario = ref('main')
const selectedId = ref(null)
const { items, query, filter, loading, error, visibleItems, activeCount, load, toggleActive: toggle } = useItems(scenario)

const scenarios = [
  { id: 'main', label: 'Основной (items.json)' },
  { id: 'empty_list', label: 'Пустой список (edge case)' },
  { id: 'missing_optional', label: 'Нет поля active (edge case)' },
  { id: 'broken_items', label: 'Битые записи (broken_items.json)' },
  { id: 'broken', label: 'Ошибка загрузки' }
]
const filters = [
  { id: 'all', label: 'Все' }, { id: 'active', label: 'Активные' },
  { id: 'inactive', label: 'Неактивные' }, { id: 'unknown', label: 'Без статуса' }
]

function select(id) { selectedId.value = selectedId.value === id ? null : id }

onMounted(load)
</script>

<template>
  <div class="sheet">
    <header class="titleblock">
      <h1>Аудит каталога</h1>
      <dl>
        <div><dt>Работа</dt><dd>ПР 14, ТРПО</dd></div>
        <div><dt>Ветка</dt><dd>quality</dd></div>
        <div>
          <dt><label for="scenario">Набор данных</label></dt>
          <dd>
            <select id="scenario" v-model="scenario" @change="load">
              <option v-for="s in scenarios" :key="s.id" :value="s.id">{{ s.label }}</option>
            </select>
          </dd>
        </div>
      </dl>
    </header>
    <div class="cols">
      <main class="catalog" id="items">
        <div class="toolbar">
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
        </div>
        <p class="count" aria-live="polite">Показано {{ visibleItems.length }} из {{ items.length }}, активных: {{ activeCount }}</p>
        <p v-if="loading" class="state">Загружаем данные…</p>
        <p v-else-if="error" class="state error" role="alert">{{ error }}<button type="button" @click="load">Повторить</button></p>
        <p v-else-if="!items.length" class="state">В этом наборе нет элементов. Выберите другой набор данных.</p>
        <p v-else-if="!visibleItems.length" class="state">Ничего не найдено. Измените поиск или фильтр.</p>
        <ItemList v-else :items="visibleItems" :selected-id="selectedId" @select="select" @toggle="toggle" />
      </main>
      <aside class="ledger">
        <BugLog />
        <PerfRunner />
        <QualityChecklist />
      </aside>
    </div>
  </div>
</template>
