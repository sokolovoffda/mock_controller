# Mock Controller

Имитация аппаратного контроллера пульта (Goose / Handset) для разработки dealing-console на ПК.

## Quickstart

```bash
npm install
npm run dev:all
```

Одним процессом: UI Vite + WS mock.

- UI: `http://127.0.0.1:5173`
- Mock SODS: `ws://127.0.0.1:8765`

По отдельности: `npm run dev` (только UI) и `npm run server` (только `:8765`).

## WebSocket mock (`:8765`)

Mock **заменяет** SODS: поднимает WebSocket **server** на `ws://127.0.0.1:8765`.

**Важно:** перед запуском остановите ssh-forward реального пульта на этот порт:

```bash
# если было что-то вроде:
# ssh -L 8765:127.0.0.1:8765 administrator@<IP_ПУЛЬТА>
# — сессию нужно закрыть / убрать -L 8765
```

Handshake stub:
- `model: register` → `register_answer` / `accept_registration`
- `get_version` → `sysinfo:sysinfo`
- `get` → `sysinfo:modulesinfo` / `sysinfo:netinfo` (`modulesinfo` из layout UI)
- LED-команды (`animation` / `set_light` / `effect` / …) — ack / no-op
- Layout sync: UI → `PUT http://127.0.0.1:8765/layout` (+ `data/layout.json`)
- Button events: UI → `POST http://127.0.0.1:8765/event` → broadcast `model: event` (pressed→released; cradle pickup/hangup)

UI: Vue 3 + Tailwind 4 + **shadcn-vue** (`src/shared/ui`).

## Проверки

```bash
npm run ts:check
npm run test
npm run build
```
