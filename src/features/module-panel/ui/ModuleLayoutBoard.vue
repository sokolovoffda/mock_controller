<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'

import { LayoutToolbar, useModuleLayoutStore } from '@/entities/module-layout'

import ModulePanelCard from './ModulePanelCard.vue'

const store = useModuleLayoutStore()
const { slots, columnCount } = storeToRefs(store)

const dragFromIndex = ref<number | null>(null)
const dragOverIndex = ref<number | null>(null)

const onDragStart = (index: number, event: DragEvent) => {
  dragFromIndex.value = index
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', String(index))
  }
}

const onDragOver = (index: number, event: DragEvent) => {
  event.preventDefault()
  if (event.dataTransfer)
    event.dataTransfer.dropEffect = 'move'
  dragOverIndex.value = index
}

const onDrop = (index: number, event: DragEvent) => {
  event.preventDefault()
  const from = dragFromIndex.value
  dragFromIndex.value = null
  dragOverIndex.value = null
  if (from == null || from === index) return
  store.moveSlot(from, index)
}

const onDragEnd = () => {
  dragFromIndex.value = null
  dragOverIndex.value = null
}
</script>

<template>
  <div class="flex h-full flex-col gap-4 p-4">
    <LayoutToolbar />
    <div
      class="grid min-h-0 flex-1 gap-3"
      :style="{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }"
    >
      <div
        v-for="(slot, index) in slots"
        :key="slot.id"
        class="min-h-0 rounded-xl transition-shadow"
        :class="dragOverIndex === index && dragFromIndex !== index ? 'ring-2 ring-primary/40' : ''"
        @dragover="onDragOver(index, $event)"
        @drop="onDrop(index, $event)"
      >
        <ModulePanelCard
          :slot="slot"
          @drag-start="onDragStart(index, $event)"
          @drag-end="onDragEnd"
        />
      </div>
    </div>
  </div>
</template>
