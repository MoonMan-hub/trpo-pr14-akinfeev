<script setup>
import { computed } from 'vue'
import { statusOf, statusLabels, titleOf } from '../utils.js'

const props = defineProps({ item: { type: Object, required: true }, selected: Boolean })
defineEmits(['select', 'toggle'])

const status = computed(() => statusOf(props.item))
const label = computed(() => statusLabels[status.value])
</script>

<template>
  <li class="row" :class="[status, { selected }]">
    <span class="num">{{ String(item.id).padStart(2, '0') }}</span>
    <button class="pick" type="button" @click="$emit('select')">
      <span class="title" :class="{ empty: !item.title }">{{ titleOf(item) }}</span>
      <span class="badge">{{ label }}</span>
    </button>
    <button class="toggle" type="button" @click="$emit('toggle')">Сменить</button>
  </li>
</template>
