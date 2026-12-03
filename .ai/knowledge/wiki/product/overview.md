# Mock controller — overview

## Назначение

Статус: требует заполнения

Десктопное/браузерное приложение для имитации аппаратных модулей пульта (Goose, Handset и далее) при разработке dealing-console на ПК без железа.

## Текущее понимание

- UI: сетка 1–6 **равных** колонок; слоты Goose / Handset, DnD, persist в localStorage.
- Стек: Vue 3 + Vite + Pinia + localStorage (не Electron).
- Mock = WebSocket **server** на `127.0.0.1:8765` (подмена SODS).
- Handshake полный (register + sysinfo/modulesinfo/netinfo); LED-команды no-op.
- MVP: клик = pressed→released → dealing-console; обратно LED UI позже.
- Контракт: WUI-5819 / docs в `.ai/knowledge/raw/WUI-5819/`.

## Источники

- Уточнение пользователя от 2026-12-03
- dealing-console-ui: WUI-5819, wiki `controller-ws.md`
- `.ai/tasks/LOCAL-MOCK-1/case.md`
