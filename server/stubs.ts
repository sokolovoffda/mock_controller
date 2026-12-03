/** Stub payloads for sysinfo commands (WUI-5819 / dealing commandExecHandler). */

export const stubSysinfoVersions = {
  'sods-audio-config': '0.5.8-mock',
  'sods-backend': '1.1.11-mock',
  'sods-webview-kiosk': 'Неизвестна',
  'sods-kiosk': '0.6.2-mock',
}

export const stubNetinfo = {
  hostname: 'mock-controller',
  interfaces: [
    {
      name: 'eth0',
      mac_address: '02:00:00:00:00:01',
      ip_address: '127.0.0.1',
      broadcast: '127.0.0.1',
      gateway: '127.0.0.1',
      speed: '1000 Мб/с',
      label: 'Mock',
    },
  ],
}

/**
 * Минимальный набор модулей для handshake.
 * Layout store (шаг 3) позже подставит реальный снимок сетки.
 */
export const stubModulesinfo = {
  modules: [
    {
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
    },
    {
      position: 'L1',
      available: true,
      id: 'goose_L1',
      name: 'GOOSE',
      pcb: 'MOCK.GOOSE',
      revision: 1,
      serial: 'MOCK-GOOSE-L1',
      type: 1,
      audiolabel: 'L1_Goose',
      firmware_version: '0.0.1-mock',
      features: {
        audio_in: true,
        audio_out: false,
        display: false,
      },
      sinks: ['L1_Goose'],
      sources: ['L1_Goose'],
      mcu_uuid: 'mock-goose-l1-mcu',
    },
    {
      position: 'R1',
      available: true,
      id: 'handset_R1',
      name: 'HANDSET',
      pcb: 'MOCK.HANDSET',
      revision: 1,
      serial: 'MOCK-HANDSET-R1',
      type: 2,
      audiolabel: 'R1_Handset',
      firmware_version: '0.0.1-mock',
      features: {
        audio_in: true,
        audio_out: true,
        display: false,
      },
      sinks: ['R1_Handset'],
      sources: ['R1_Handset'],
      mcu_uuid: 'mock-handset-r1-mcu',
    },
  ],
}
