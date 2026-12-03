import { describe, expect, it } from 'vitest'

import { buildClickEvents, buildControllerEvent, buildTarget } from './index.ts'

describe('controller-events', () => {
  it('should build full button target from sender and suffix', () => {
    // Arrange
    const sender = 'goose_L1'
    const suffix = ':key_speak'

    // Act
    const target = buildTarget(sender, suffix)

    // Assert
    expect(target).toBe('goose_L1:key_speak')
  })

  it('should map UI click to pressed then released payloads', () => {
    // Arrange
    const sender = 'handset_R1'
    const target = 'handset_R1:key_2_2'

    // Act
    const events = buildClickEvents(sender, target)

    // Assert
    expect(events).toHaveLength(2)
    expect(events[0]).toMatchObject({
      model: 'event',
      name: 'pressed',
      sender,
      target,
      message: null,
      version: '1.0',
    })
    expect(events[1]).toMatchObject({
      model: 'event',
      name: 'released',
      sender,
      target,
    })
    expect(events[0].uid).not.toBe(events[1].uid)
  })

  it('should build cradle pickup/hangup named events', () => {
    // Arrange
    const sender = 'handset_L1'
    const target = 'handset_L1:handset'

    // Act
    const pickup = buildControllerEvent('pickup', sender, target)

    // Assert
    expect(pickup).toMatchObject({
      model: 'event',
      name: 'pickup',
      sender,
      target,
      message: null,
    })
  })
})
