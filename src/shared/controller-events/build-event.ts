export type ControllerEventName = 'pressed' | 'released' | 'pickup' | 'hangup'

export type OutgoingControllerEvent = {
  message: null
  model: 'event'
  name: ControllerEventName
  sender: string
  target: string
  timestamp: string
  uid: string
  version: '1.0'
}

const nowTimestamp = () => `${Date.now() / 1000}`

export const buildControllerEvent = (
  name: ControllerEventName,
  sender: string,
  target: string,
): OutgoingControllerEvent => ({
  message: null,
  model: 'event',
  name,
  sender,
  target,
  timestamp: nowTimestamp(),
  uid: crypto.randomUUID(),
  version: '1.0',
})

/** MVP: click = pressed then released (same target, new uid each). */
export const buildClickEvents = (sender: string, target: string): OutgoingControllerEvent[] => [
  buildControllerEvent('pressed', sender, target),
  buildControllerEvent('released', sender, target),
]
