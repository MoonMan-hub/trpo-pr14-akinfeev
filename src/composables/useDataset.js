import { ref, onMounted } from 'vue'

// Общая логика трёх панелей аудита: загрузить набор при монтировании и сохранить ошибку
export function useDataset(load) {
  const data = ref([])
  const error = ref('')

  onMounted(async () => {
    try {
      data.value = await load()
    } catch (e) {
      error.value = e.message
    }
  })

  return { data, error }
}
