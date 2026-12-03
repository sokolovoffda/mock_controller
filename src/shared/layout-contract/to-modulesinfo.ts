import { moduleSender } from './positions.ts'
import { MODULE_TYPES, type LayoutSnapshot, type LayoutSlot } from './types.ts'

const hubModule = {
  position: 'center',
  available: true,
  id: 'hub',
  name: 'HUB',
  pcb: 'MOCK.HUB',
  revision: 1,
  serial: 'MOCK-SERIAL-001',
  type: 0,
  audiolabel: 'Main',
  firmware_version: '0.0.1-mock',
  features: {
    audio_in: true,
    audio_out: true,
    display: true,
  },
  sinks: ['Main'],
  sources: ['Main'],
  mcu_uuid: 'mock-hub-mcu-uuid',
}

const slotToModule = (slot: LayoutSlot) => {
  const id = moduleSender(slot)
  const isGoose = slot.type === MODULE_TYPES.goose
  const audiolabel = isGoose
    ? `${slot.positionLabel}_Goose`
    : `${slot.positionLabel}_Handset`

  return {
    position: slot.positionLabel,
    available: true,
    id,
    name: isGoose ? 'GOOSE' : 'HANDSET',
    pcb: isGoose ? 'MOCK.GOOSE' : 'MOCK.HANDSET',
    revision: 1,
    serial: `MOCK-${id.toUpperCase()}`,
    type: isGoose ? 1 : 2,
    audiolabel,
    firmware_version: '0.0.1-mock',
    features: {
      audio_in: true,
      audio_out: !isGoose,
      display: false,
    },
    sinks: [audiolabel],
    sources: [audiolabel],
    mcu_uuid: `mock-${id}-mcu`,
  }
}

export const layoutToModulesinfo = (snapshot: LayoutSnapshot) => ({
  modules: [hubModule, ...snapshot.slots.map(slotToModule)],
})
