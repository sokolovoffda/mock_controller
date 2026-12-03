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
