# Controller WebSocket (mock)

## Назначение

Локальный mock SODS: WebSocket **server** на `ws://127.0.0.1:8765`, чтобы dealing-console на ПК проходил handshake и получал события кнопок без железа и ssh-forward.

## Как запускать рядом с dealing-console

1. Остановить ssh-forward реального пульта на `8765` (`ssh -L 8765:...`).
2. В mock-репо: `npm run dev:all` (UI `:5173` + HTTP/WS `:8765`).
3. В dealing-console на ПК — обычный коннект к `ws://127.0.0.1:8765` (как к SODS).
4. В mock UI: сетка модулей, клики по кнопкам → dealing получает `model: "event"`.

По отдельности: `npm run server` / `npm run dev`.

## Handshake

- Клиент шлёт `model: "register"` (`ServiceRegister`, `devices: []` достаточно).
- Mock отвечает `register_answer` / `state: "accept_registration"`.
- После accept UI обычно шлёт:
  - `get_version` → `sysinfo:sysinfo`
  - `get` → `sysinfo:modulesinfo`
  - `get` → `sysinfo:netinfo`
- Ответы: `command_received`, затем `command_exec` с тем же `uid`.
- LED-команды (`effect` / `animation` / `set_light` / `brightness`) — no-op ack (без падения UI).

## События кнопок (mock → dealing)

- UI mock: `POST /event` (`kind: click` или `named` pickup/hangup).
- Сервер бродкастит всем WS-клиентам `model: "event"`.
- Click MVP: `pressed` затем `released` (один target).
- Cradle: `pickup` / `hangup`, target `handset_*:handset`.
- `sender` / `target` — как у железа (`goose_L1:key_speak`, `handset_R1:key_1_1`).

Живой SODS внешним клиентам `model: "event"` **не** транслирует — поэтому mock и есть server.

## Layout → modulesinfo

- Снимок layout: `PUT/GET /layout`, persist `data/layout.json` + UI localStorage.
- `modulesinfo` строится из layout (+ stub Hub для handshake).
- Naming L/R и DnD: `../domain/module-layout.md`.

## Ограничения MVP

- Нет LED UI / обратной связи от dealing к «железу» в UI mock (команды LED только ack).
- Hub **не** рисуется в сетке mock (только в `modulesinfo`).
- Нет hold/PTT-gestures — только click pressed→released.
- Одновременно нельзя держать ssh-forward реального `:8765`.

## Связанные страницы

- `../domain/module-layout.md`
- `../product/overview.md`
- `.ai/knowledge/raw/controller-ws-notes.md`
- `.ai/knowledge/raw/WUI-5819/`

## Источники

- `server/main.ts`, `server/message-handler.ts`, `server/http-event.ts`, `server/layout-state.ts`
- `src/shared/controller-events/`, `src/shared/layout-contract/`
- dealing-console-ui: `src/shared/controller/`
- Уточнение пользователя от 2026-12-03
- LOCAL-MOCK-1 шаги 2–6

## Открытые вопросы

- Нужен ли stub Hub в UI-сетке mock (сейчас только в `modulesinfo`).
