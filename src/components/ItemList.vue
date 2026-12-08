<script>
import ItemCard from './ItemCard.vue'

export default {
  components: { ItemCard },
  props: { items: { type: Array, required: true }, selectedId: { type: Number, default: null } },
  emits: ['select', 'toggle']
}
</script>

<template>
  <ul class="list">
    <ItemCard
      v-for="item in items"
      :key="item.id"
      :item="item"
      :selected="item.id === selectedId"
      @select="$emit('select', item.id)"
      @toggle="$emit('toggle', item.id)"
    />
  </ul>
</template>
