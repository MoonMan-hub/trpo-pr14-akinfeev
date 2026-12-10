<script setup>
import ItemCard from './ItemCard.vue'

defineProps({
  items: { type: Array, required: true },
  selectedId: { type: Number, default: null }
})
const emit = defineEmits(['select', 'toggle'])
</script>

<template>
  <ul class="list">
    <ItemCard
      v-for="(item, index) in items"
      :key="index"
      :item="item"
      :selected="item.id === selectedId"
      @select="emit('select', item.id)"
      @toggle="emit('toggle', item.id)"
    />
  </ul>
</template>
