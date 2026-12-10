import { describe, it, expect, vi } from 'vitest'
import { ref } from 'vue'
import { loadItems } from '../src/api.js'
import { useItems } from '../src/composables/useItems.js'

vi.mock('../src/api.js', () => ({ loadItems: vi.fn() }))

describe('useItems', () => {
  it('загружает данные и фильтрует через computed', async () => {
    loadItems.mockResolvedValue([{ id: 1, title: 'a', active: true }, { id: 2, title: null, active: false }])
    const state = useItems(ref('main'))
    await state.load()
    expect(state.visibleItems.value).toHaveLength(2)
    state.filter.value = 'active'
    expect(state.visibleItems.value).toHaveLength(1)
  })
  it('при ошибке сохраняет сообщение и очищает список', async () => {
    loadItems.mockRejectedValue(new Error('boom'))
    const state = useItems(ref('broken'))
    await state.load()
    expect(state.error.value).toBe('boom')
    expect(state.items.value).toEqual([])
  })
})
