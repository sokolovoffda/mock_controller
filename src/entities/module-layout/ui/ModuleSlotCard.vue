<script setup lang="ts">
import { MODULE_TYPES, moduleSender, type LayoutSlot, type ModuleType } from '@/shared/layout-contract'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, ToggleGroup, ToggleGroupItem } from '@/shared/ui'

const props = defineProps<{
  slot: LayoutSlot
}>()

const emit = defineEmits<{
  changeType: [type: ModuleType]
}>()

const onTypeChange = (value: string | string[] | undefined) => {
  const raw = Array.isArray(value) ? value[0] : value
  if (!raw) return
  if (raw === MODULE_TYPES.goose || raw === MODULE_TYPES.handset)
    emit('changeType', raw)
}
</script>

<template>
  <Card class="h-full min-h-48">
    <CardHeader class="gap-1">
      <CardTitle class="text-base">
        {{ props.slot.positionLabel }}
      </CardTitle>
      <CardDescription class="font-mono text-xs">
        {{ moduleSender(props.slot) }}
      </CardDescription>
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
      <p class="text-xs text-muted-foreground">
        Module buttons — step 4
      </p>
    </CardContent>
  </Card>
</template>
