# Mock Controller

Имитация аппаратного контроллера пульта (Goose / Handset) для разработки dealing-console на ПК.

## Quickstart

```bash
npm install
npm run dev
```

UI: `http://127.0.0.1:5173`

## WebSocket mock (`:8765`)

Mock **заменяет** SODS: поднимает WebSocket **server** на `ws://127.0.0.1:8765`.

**Важно:** перед запуском остановите ssh-forward реального пульта на этот порт:

```bash
# если было что-то вроде:
# ssh -L 8765:127.0.0.1:8765 administrator@<IP_ПУЛЬТА>
# — сессию нужно закрыть / убрать -L 8765
```

Запуск сервера:

```bash
npm run server
```

Handshake stub:
- `model: register` → `register_answer` / `accept_registration`
- `get_version` → `sysinfo:sysinfo`
- `get` → `sysinfo:modulesinfo` / `sysinfo:netinfo`
- LED-команды (`animation` / `set_light` / `effect` / …) — ack / no-op

## Проверки

```bash
npm run ts:check
npm run build
```
