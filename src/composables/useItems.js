import { ref, computed } from 'vue'
import { loadItems } from '../api.js'
import { statusOf } from '../utils.js'

// Загрузка, фильтрация и состояния loading/error. Про HTML-разметку ничего не знает.
// scenario — ref с названием набора данных, поэтому при смене набора load() берёт новое значение.
export function useItems(scenario) {
  const items = ref([])
  const query = ref('')
  const filter = ref('all')
  const loading = ref(false)
  const error = ref('')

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

  function toggleActive(id) {
    const item = items.value.find(i => i.id === id)
    if (item) item.active = item.active !== true
  }

  return { items, query, filter, loading, error, visibleItems, activeCount, load, toggleActive }
}
