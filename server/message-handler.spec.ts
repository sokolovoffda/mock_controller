import { beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('./layout-state.ts', () => ({
  getModulesinfoFromLayout: () => ({
    modules: [{ id: 'hub' }, { id: 'goose_L1' }],
  }),
}))

import { handleIncomingMessage } from './message-handler.ts'

describe('server/message-handler', () => {
  beforeEach(() => {
    vi.spyOn(console, 'info').mockImplementation(() => undefined)
    vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    vi.spyOn(console, 'debug').mockImplementation(() => undefined)
  })

  it('should accept ServiceRegister with register_answer accept_registration', () => {
    // Arrange
    const register = {
      sender: 'input_test',
      uid: 'reg-uid',
      timestamp: '1',
      name: 'register',
      message: {
        name: 'input_test',
        uid: 'svc-uid',
        devices: [],
        model: 'ServiceRegister',
        version: '1.0',
      },
      model: 'register',
      version: '1.0',
    }

    // Act
    const replies = handleIncomingMessage(JSON.stringify(register))

    // Assert
    expect(replies).toHaveLength(1)
    expect(replies[0]).toMatchObject({
      model: 'register_answer',
      state: 'accept_registration',
      uid: 'reg-uid',
      sender: 'core',
    })
  })

  it('should answer get_version / modulesinfo / netinfo with command_received then command_exec', () => {
    // Arrange
    const command = {
      sender: 'input_test',
      uid: 'cmd-uid',
      timestamp: '1',
      name: 'get',
      target: 'sysinfo:modulesinfo',
      recipients: [],
      attrs: [],
      model: 'command',
      version: '1.0',
    }

    // Act
    const replies = handleIncomingMessage(JSON.stringify(command))

    // Assert
    expect(replies.map((item) => item.model)).toEqual(['command_received', 'command_exec'])
    expect(replies[1]).toMatchObject({
      uid: 'cmd-uid',
      return_value: {
        modules: [{ id: 'hub' }, { id: 'goose_L1' }],
      },
    })
  })

  it('should no-op LED commands without throwing', () => {
    // Arrange
    const command = {
      sender: 'input_test',
      uid: 'led-uid',
      timestamp: '1',
      name: 'animation',
      target: 'goose_L1:key_speak',
      recipients: [],
      attrs: { r: 255, g: 0, b: 0, freq: 0 },
      model: 'command',
      version: '1.0',
    }

    // Act
    const replies = handleIncomingMessage(JSON.stringify(command))

    // Assert
    expect(replies).toHaveLength(2)
    expect(replies[1]).toMatchObject({
      model: 'command_exec',
      uid: 'led-uid',
      return_value: {},
    })
  })

  it('should return empty list for invalid JSON', () => {
    // Arrange
    const raw = '{not-json'

    // Act
    const replies = handleIncomingMessage(raw)

    // Assert
    expect(replies).toEqual([])
  })
})
