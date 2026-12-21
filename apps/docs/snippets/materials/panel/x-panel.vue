<template>
  <section class="x-panel" :class="`x-panel--${status}`">
    <header class="x-panel__header" @click="toggle">
      <strong>{{ title }}</strong>
      <span v-for="tag in tags" :key="tag.text" class="x-panel__tag">
        {{ tag.text }}
      </span>
      <span class="x-panel__extra" @click.stop><slot name="extra" /></span>
    </header>
    <div v-show="open" class="x-panel__body"><slot /></div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'

withDefaults(
  defineProps<{
    title?: string
    status?: 'normal' | 'warning'
    tags?: { text: string }[]
  }>(),
  { title: '面板', status: 'normal', tags: () => [] },
)
const emit = defineEmits<{ toggle: [open: boolean] }>()

const open = ref(true)
function toggle() {
  open.value = !open.value
  emit('toggle', open.value)
}
</script>

<style scoped>
.x-panel {
  border: 1px solid #ddd;
  border-radius: 6px;
}
.x-panel--warning {
  border-color: #faad14;
}
.x-panel__header {
  display: flex;
  gap: 8px;
  padding: 12px;
  cursor: pointer;
}
.x-panel__tag {
  padding: 0 6px;
  font-size: 12px;
  background: #f0f0f0;
  border-radius: 4px;
}
.x-panel__extra {
  margin-left: auto;
}
.x-panel__body {
  padding: 12px;
  border-top: 1px solid #eee;
}
</style>
