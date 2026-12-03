# Controller WebSocket (mock)

## Назначение

Локальный mock SODS: WebSocket **server** на `ws://127.0.0.1:8765`, чтобы dealing-console на ПК проходил handshake без железа и ssh-forward.

## Текущее понимание

- Dealing-console подключается как **клиент** (`useController` → `REGISTER_MESSAGE`).
- Mock принимает `model: "register"` и отвечает `register_answer` со `state: "accept_registration"`.
- После accept UI шлёт:
  - `get_version` → `sysinfo:sysinfo`
  - `get` → `sysinfo:modulesinfo`
  - `get` → `sysinfo:netinfo`
- Ответы команд: `command_received`, затем `command_exec` с тем же `uid`.
- LED-команды (`effect` / `animation` / `set_light` / `brightness`) — no-op ack (UI не должен падать).
- События кнопок (`model: "event"`) mock будет **бродкастить** клиентам (шаг 4). Живой SODS внешним клиентам события не транслирует — поэтому mock и нужен как server.

## Запуск

```bash
npm run server
```

Перед запуском освободить порт `8765` (остановить `ssh -L 8765:...`).

## Stub modules (MVP)

Пока фиксированный снимок: `hub` + `goose_L1` + `handset_R1` с актуальными `audiolabel` (`Main` / `L1_Goose` / `R1_Handset`). Layout store подключится на шаге 3.

## Связанные страницы

- `../product/overview.md`
- `.ai/knowledge/raw/controller-ws-notes.md`
- `.ai/knowledge/raw/WUI-5819/`

## Источники

- `server/main.ts`, `server/message-handler.ts`, `server/stubs.ts`
- dealing-console-ui: `src/shared/controller/` (`REGISTER_MESSAGE`, `commandExecHandler`, types)
- dealing-console-ui wiki: `backend-integration/controller-ws.md`
- Уточнение пользователя от 2026-12-03

## Открытые вопросы

- Нужен ли stub Hub в UI сетки mock (сейчас только в `modulesinfo` для handshake).
