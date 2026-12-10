import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ItemCard from '../src/components/ItemCard.vue'

describe('ItemCard', () => {
  it('B02: отправляет toggle и не мутирует prop', async () => {
    const item = { id: 1, title: 'A', active: false }
    const wrapper = mount(ItemCard, { props: { item } })
    await wrapper.find('.toggle').trigger('click')
    expect(wrapper.emitted('toggle')).toHaveLength(1)
    expect(item.active).toBe(false)
  })
  it('B04: показывает запасное название при title = null', () => {
    const wrapper = mount(ItemCard, { props: { item: { id: 3, title: null, active: true } } })
    expect(wrapper.text()).toContain('Без названия')
  })
})
