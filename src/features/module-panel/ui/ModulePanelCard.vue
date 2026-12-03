<script setup lang="ts">
import { GripVertical } from '@lucide/vue'
import { computed } from 'vue'

import { GoosePanel } from '@/entities/goose-module'
import { HandsetPanel } from '@/entities/handset-module'
import { useModuleLayoutStore } from '@/entities/module-layout'
import { MODULE_TYPES, moduleSender, type LayoutSlot, type ModuleType } from '@/shared/layout-contract'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, ToggleGroup, ToggleGroupItem } from '@/shared/ui'

const props = defineProps<{
  slot: LayoutSlot
}>()

const emit = defineEmits<{
  dragStart: [event: DragEvent]
  dragEnd: []
}>()

const store = useModuleLayoutStore()
const sender = computed(() => moduleSender(props.slot))

const onTypeChange = (value: string | string[] | undefined) => {
  const raw = Array.isArray(value) ? value[0] : value
  if (!raw) return
  if (raw === MODULE_TYPES.goose || raw === MODULE_TYPES.handset)
    store.updateSlotType(props.slot.id, raw as ModuleType)
}
</script>

<template>
  <Card class="h-full min-h-64">
    <CardHeader class="gap-1">
      <div class="flex items-start justify-between gap-2">
        <div class="min-w-0">
          <CardTitle class="text-base">
            {{ props.slot.positionLabel }}
          </CardTitle>
          <CardDescription class="font-mono text-xs">
            {{ sender }}
          </CardDescription>
        </div>
        <button
          type="button"
          class="mt-0.5 cursor-grab touch-none rounded-md p-1 text-muted-foreground hover:bg-muted active:cursor-grabbing"
          draggable="true"
          aria-label="Перетащить модуль"
          title="Перетащить"
          @dragstart="emit('dragStart', $event)"
          @dragend="emit('dragEnd')"
        >
          <GripVertical class="size-4" />
        </button>
      </div>
    </CardHeader>
    <CardContent class="flex flex-col gap-3">
      <ToggleGroup
        type="single"
        :model-value="props.slot.type"
        variant="outline"
        size="sm"
        class="justify-start"
        @update:model-value="onTypeChange"
      >
        <ToggleGroupItem :value="MODULE_TYPES.goose">
          Goose
        </ToggleGroupItem>
        <ToggleGroupItem :value="MODULE_TYPES.handset">
          Handset
        </ToggleGroupItem>
      </ToggleGroup>

      <GoosePanel
        v-if="props.slot.type === MODULE_TYPES.goose"
        :sender="sender"
      />
      <HandsetPanel
        v-else
        :sender="sender"
      />
    </CardContent>
  </Card>
</template>
