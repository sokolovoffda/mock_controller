import { randomUUID } from 'node:crypto'

import { getModulesinfoFromLayout } from './layout-state.ts'
import { stubNetinfo, stubSysinfoVersions } from './stubs.ts'
import type { IncomingCommandMessage, IncomingControllerMessage, IncomingRegisterMessage } from './types.ts'

const PROTOCOL_VERSION = '1.0'
const CORE_SENDER = 'core'

const LED_COMMAND_NAMES = new Set([
  'effect',
  'animation',
  'brightness',
  'set_light',
])

const nowTimestamp = () => `${Date.now() / 1000}`

const isRegisterMessage = (message: IncomingControllerMessage): message is IncomingRegisterMessage =>
  message.model === 'register' && message.name === 'register'

const isCommandMessage = (message: IncomingControllerMessage): message is IncomingCommandMessage =>
  message.model === 'command' && typeof message.name === 'string' && typeof message.target === 'string'

const buildRegisterAnswer = (incoming: IncomingRegisterMessage) => ({
  sender: CORE_SENDER,
  uid: incoming.uid || randomUUID(),
  timestamp: nowTimestamp(),
  state: 'accept_registration' as const,
  message: 'ok',
  model: 'register_answer' as const,
  version: PROTOCOL_VERSION,
})

const buildCommandReceived = (incoming: IncomingCommandMessage) => ({
  sender: CORE_SENDER,
  uid: incoming.uid,
  timestamp: nowTimestamp(),
  state: 'ok',
  message: 'command_received',
  model: 'command_received' as const,
  version: PROTOCOL_VERSION,
})

const buildCommandExec = (incoming: IncomingCommandMessage, returnValue: unknown) => ({
  sender: CORE_SENDER,
  uid: incoming.uid,
  timestamp: nowTimestamp(),
  state: 'ok',
  return_value: returnValue,
  model: 'command_exec' as const,
  version: PROTOCOL_VERSION,
})

const resolveCommandReturnValue = (command: IncomingCommandMessage): unknown => {
  if (command.name === 'get_version' && command.target === 'sysinfo:sysinfo')
    return stubSysinfoVersions

  if (command.name === 'get' && command.target === 'sysinfo:netinfo')
    return stubNetinfo

  if (command.name === 'get' && command.target === 'sysinfo:modulesinfo')
    return getModulesinfoFromLayout()

  if (LED_COMMAND_NAMES.has(command.name))
    return {}

  // play_melody / play_tone / unknown — silent ack so UI does not hang
  return {}
}

export type OutgoingMessage = Record<string, unknown>

export const handleIncomingMessage = (raw: string): OutgoingMessage[] => {
  let parsed: IncomingControllerMessage

  try {
    parsed = JSON.parse(raw) as IncomingControllerMessage
  } catch {
    console.warn('[mock-controller] invalid JSON from client')
    return []
  }

  if (isRegisterMessage(parsed)) {
    console.info(`[mock-controller] register from ${parsed.sender}`)
    return [buildRegisterAnswer(parsed)]
  }

  if (isCommandMessage(parsed)) {
    console.info(`[mock-controller] command ${parsed.name} → ${parsed.target}`)
    return [
      buildCommandReceived(parsed),
      buildCommandExec(parsed, resolveCommandReturnValue(parsed)),
    ]
  }

  console.debug('[mock-controller] ignored message', parsed)
  return []
}
