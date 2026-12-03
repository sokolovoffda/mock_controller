import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

import {
  createDefaultLayout,
  DEFAULT_COLUMN_COUNT,
  MAX_COLUMN_COUNT,
  MIN_COLUMN_COUNT,
  reorderSlots,
  resizeLayout,
  setSlotType,
  type LayoutSnapshot,
  type ModuleType,
} from '@/shared/layout-contract'
import { pushLayoutToServer } from '@/shared/layout-sync'

const STORAGE_KEY = 'mock-controller:layout'

const readStoredLayout = (): LayoutSnapshot => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return createDefaultLayout(DEFAULT_COLUMN_COUNT)

    const parsed = JSON.parse(raw) as LayoutSnapshot
    if (!parsed?.columnCount || !Array.isArray(parsed.slots))
      return createDefaultLayout(DEFAULT_COLUMN_COUNT)

    return resizeLayout(parsed, parsed.columnCount)
  } catch {
    return createDefaultLayout(DEFAULT_COLUMN_COUNT)
  }
}

export const useModuleLayoutStore = defineStore('module-layout', () => {
  const layout = ref<LayoutSnapshot>(readStoredLayout())

  const columnCount = computed(() => layout.value.columnCount)
  const slots = computed(() => layout.value.slots)

  const setColumnCount = (value: number) => {
    layout.value = resizeLayout(layout.value, value)
  }

  const updateSlotType = (slotId: string, type: ModuleType) => {
    layout.value = setSlotType(layout.value, slotId, type)
  }

  const moveSlot = (fromIndex: number, toIndex: number) => {
    layout.value = reorderSlots(layout.value, fromIndex, toIndex)
  }

  watch(
    layout,
    (value) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      void pushLayoutToServer(value)
    },
    { deep: true, immediate: true },
  )

  return {
    layout,
    columnCount,
    slots,
    minColumnCount: MIN_COLUMN_COUNT,
    maxColumnCount: MAX_COLUMN_COUNT,
    setColumnCount,
    updateSlotType,
    moveSlot,
  }
})
