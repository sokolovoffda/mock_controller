<script setup lang="ts">
import { storeToRefs } from 'pinia'

import type { ModuleType } from '@/shared/layout-contract'

import { useModuleLayoutStore } from '../model/layout-store'
import LayoutToolbar from './LayoutToolbar.vue'
import ModuleSlotCard from './ModuleSlotCard.vue'

const store = useModuleLayoutStore()
const { slots, columnCount } = storeToRefs(store)

const onChangeType = (slotId: string, type: ModuleType) => {
  store.updateSlotType(slotId, type)
}
</script>

<template>
  <div class="flex h-full flex-col gap-4 p-4">
    <LayoutToolbar />
    <div
      class="grid min-h-0 flex-1 gap-3"
      :style="{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }"
    >
      <ModuleSlotCard
        v-for="slot in slots"
        :key="slot.id"
        :slot="slot"
        @change-type="(type) => onChangeType(slot.id, type)"
      />
    </div>
  </div>
</template>
