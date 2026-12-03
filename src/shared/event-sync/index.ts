import type { ControllerEventName, OutgoingControllerEvent } from '@/shared/controller-events'

const EVENT_HTTP_URL = 'http://127.0.0.1:8765/event'

export type EventPushPayload =
  | {
    kind: 'click'
    sender: string
    target: string
  }
  | {
    kind: 'named'
    name: Extract<ControllerEventName, 'pickup' | 'hangup'>
    sender: string
    target: string
  }

export const pushControllerEvents = async (
  payload: EventPushPayload,
): Promise<OutgoingControllerEvent[] | null> => {
  try {
    const response = await fetch(EVENT_HTTP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!response.ok) return null
    return await response.json() as OutgoingControllerEvent[]
  } catch {
    return null
  }
}
