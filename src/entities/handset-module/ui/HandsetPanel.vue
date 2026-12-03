<script setup lang="ts">
import { computed, ref } from 'vue'

import {
  buildTarget,
  HANDSET_CRADLE_SUFFIX,
  handsetActionButtons,
  handsetDialButtons,
} from '@/shared/controller-events'
import { pushControllerEvents } from '@/shared/event-sync'
import { Badge, Button } from '@/shared/ui'

const props = defineProps<{
  sender: string
}>()

const isOffHook = ref(false)

const cradleBadge = computed(() =>
  isOffHook.value
    ? { label: 'Трубка снята', variant: 'default' as const }
    : { label: 'Трубка положена', variant: 'secondary' as const },
)

const onClick = async (suffix: string) => {
  const target = buildTarget(props.sender, suffix)
  const sent = await pushControllerEvents({
    kind: 'click',
    sender: props.sender,
    target,
  })
  if (!sent)
    console.warn('[mock-controller-ui] failed to send handset click', target)
}

const onCradle = async (name: 'pickup' | 'hangup') => {
  const target = buildTarget(props.sender, HANDSET_CRADLE_SUFFIX)
  const sent = await pushControllerEvents({
    kind: 'named',
    name,
    sender: props.sender,
    target,
  })
  if (!sent) {
    console.warn('[mock-controller-ui] failed to send cradle', name)
    return
  }
  isOffHook.value = name === 'pickup'
}
</script>

<template>
  <div class="flex flex-col gap-2">
    <div class="flex items-center justify-between gap-2">
      <Badge :variant="cradleBadge.variant">
        {{ cradleBadge.label }}
      </Badge>
    </div>

    <div class="grid grid-cols-2 gap-1.5">
      <Button
        size="sm"
        variant="secondary"
        :disabled="isOffHook"
        @click="onCradle('pickup')"
      >
        Pickup
      </Button>
      <Button
        size="sm"
        variant="secondary"
        :disabled="!isOffHook"
        @click="onCradle('hangup')"
      >
        Hangup
      </Button>
    </div>

    <div class="grid grid-cols-3 gap-1.5">
      <Button
        v-for="button in handsetDialButtons"
        :key="button.id"
        variant="outline"
        size="sm"
        @click="onClick(button.suffix)"
      >
        {{ button.label }}
      </Button>
    </div>

    <div class="grid grid-cols-3 gap-1.5">
      <Button
        v-for="button in handsetActionButtons"
        :key="button.id"
        size="sm"
        :variant="button.id === 'decline' ? 'destructive' : 'default'"
        @click="onClick(button.suffix)"
      >
        {{ button.label }}
      </Button>
    </div>
  </div>
</template>
