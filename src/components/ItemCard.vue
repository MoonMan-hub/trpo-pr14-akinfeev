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
    <button class="pick" type="button" @click="$emit('select')">
      <span class="title">{{ titleOf(item) }}</span>
      <span class="badge">{{ label }}</span>
    </button>
    <button class="toggle" type="button" @click="$emit('toggle')">Сменить статус</button>
  </li>
</template>
