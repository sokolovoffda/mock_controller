<script setup lang="ts">
import { storeToRefs } from 'pinia'

import { LayoutToolbar, useModuleLayoutStore } from '@/entities/module-layout'

import ModulePanelCard from './ModulePanelCard.vue'

const store = useModuleLayoutStore()
const { slots, columnCount } = storeToRefs(store)
</script>

<template>
  <div class="flex h-full flex-col gap-4 p-4">
    <LayoutToolbar />
    <div
      class="grid min-h-0 flex-1 gap-3"
      :style="{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }"
    >
      <ModulePanelCard
        v-for="slot in slots"
        :key="slot.id"
        :slot="slot"
      />
    </div>
  </div>
</template>
