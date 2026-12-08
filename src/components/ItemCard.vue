<script>
import { statusOf, statusLabels } from '../utils.js'

export default {
  props: { item: { type: Object, required: true }, selected: Boolean },
  emits: ['select', 'toggle'],
  computed: {
    status() { return statusOf(this.item) },
    label() { return statusLabels[this.status] }
  }
}
</script>

<template>
  <li class="row" :class="[status, { selected }]">
    <button class="pick" type="button" @click="$emit('select')">
      <span class="title">{{ item.title }}</span>
      <span class="badge">{{ label }}</span>
    </button>
    <button class="toggle" type="button" @click="$emit('toggle')">Сменить статус</button>
  </li>
</template>
