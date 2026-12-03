<script setup lang="ts">
import { buildTarget, gooseButtons } from '@/shared/controller-events'
import { pushControllerEvents } from '@/shared/event-sync'
import { Button } from '@/shared/ui'

const props = defineProps<{
  sender: string
}>()

const speakButton = gooseButtons[0]
const lineButtons = gooseButtons.slice(1)

const onClick = async (suffix: string) => {
  const target = buildTarget(props.sender, suffix)
  const sent = await pushControllerEvents({
    kind: 'click',
    sender: props.sender,
    target,
  })
  if (!sent)
    console.warn('[mock-controller-ui] failed to send goose click', target)
}
</script>

<template>
  <div class="flex flex-col gap-2">
    <Button
      class="w-full"
      @click="onClick(speakButton.suffix)"
    >
      {{ speakButton.label }}
    </Button>
    <div class="grid grid-cols-3 gap-1.5">
      <Button
        v-for="button in lineButtons"
        :key="button.id"
        variant="outline"
        size="sm"
        @click="onClick(button.suffix)"
      >
        {{ button.label }}
      </Button>
    </div>
  </div>
</template>
