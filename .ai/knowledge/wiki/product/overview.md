# Mock controller — overview

## Назначение

Десктопное/браузерное приложение для имитации аппаратных модулей пульта (Goose, Handset) при разработке dealing-console на ПК без железа.

## Текущее понимание

- UI: Vite + Vue 3 + Pinia + Tailwind + **shadcn-vue**; сетка **1–6 равных** колонок; слоты Goose / Handset; DnD; persist localStorage.
- Mock = WebSocket **server** на `127.0.0.1:8765` (подмена SODS) + HTTP `/layout`, `/event`.
- Запуск: `npm run dev:all`.
- Handshake полный (register + sysinfo/modulesinfo/netinfo); LED-команды no-op.
- MVP: клик = pressed→released (cradle: pickup/hangup) → broadcast в dealing-console.
- Naming: `goose_L1` / `handset_R2`, audiolabel `L1_Goose` / `R1_Handset` — см. `../domain/module-layout.md`.

## Ограничения MVP

- Нет LED UI / визуальной обратной связи.
- Hub не в UI-сетке (только в modulesinfo).
- Нет hold/PTT-gestures.
- Не держать одновременно ssh-forward реального `:8765`.

## Источники

- Уточнение пользователя от 2026-12-03
- dealing-console-ui: WUI-5819, wiki `controller-ws.md`
- `.ai/tasks/LOCAL-MOCK-1/case.md`
