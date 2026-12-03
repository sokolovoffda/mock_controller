export type IncomingRegisterMessage = {
  model: 'register'
  name: 'register'
  sender: string
  uid: string
  timestamp: string
  version: string
  message: {
    name: string
    uid: string
    devices: unknown[]
    model: 'ServiceRegister'
    version: string
  }
}

export type IncomingCommandMessage = {
  model: 'command'
  name: string
  sender: string
  target: string
  uid: string
  timestamp: string
  version: string
  recipients?: string[]
  attrs?: unknown
}

export type IncomingControllerMessage = IncomingRegisterMessage | IncomingCommandMessage | Record<string, unknown>
