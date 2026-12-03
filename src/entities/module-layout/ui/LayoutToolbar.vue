<script setup lang="ts">
import { storeToRefs } from 'pinia'

import { useModuleLayoutStore } from '../model/layout-store'
import { Button, ToggleGroup, ToggleGroupItem } from '@/shared/ui'

const store = useModuleLayoutStore()
const { columnCount } = storeToRefs(store)
const minColumnCount = store.minColumnCount
const maxColumnCount = store.maxColumnCount

const columnOptions = Array.from(
  { length: maxColumnCount - minColumnCount + 1 },
  (_, index) => String(minColumnCount + index),
)

const onColumnChange = (value: string | string[] | undefined) => {
  const raw = Array.isArray(value) ? value[0] : value
  if (!raw) return
  store.setColumnCount(Number(raw))
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <span class="text-sm text-muted-foreground">
      Columns
    </span>
    <ToggleGroup
      type="single"
      :model-value="String(columnCount)"
      variant="outline"
      size="sm"
      @update:model-value="onColumnChange"
    >
      <ToggleGroupItem
        v-for="option in columnOptions"
        :key="option"
        :value="option"
        :aria-label="`${option} columns`"
      >
        {{ option }}
      </ToggleGroupItem>
    </ToggleGroup>
    <Button
      variant="ghost"
      size="sm"
      class="text-muted-foreground"
      disabled
    >
      DnD — later
    </Button>
  </div>
</template>
