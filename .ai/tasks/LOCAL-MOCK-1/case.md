# LOCAL-MOCK-1 — Mock controller: имитация Goose/Handset на ПК

## Исходная задача

Локальная задача (без Jira): приложение-мок аппаратного контроллера пульта для разработки dealing-console на ПК.

Цель MVP:
- На экране сетка модулей (1–6 равных колонок).
- В слотах: **Goose** и/или **Handset** (вперемешку), DnD смена мест.
- Клик по кнопке модуля → событие нажатия в dealing-console так же, как от реального SODS.
- Пока только **в одну сторону**: mock → console (кнопки). LED/обратная связь — позже.
- Стек: Vue 3 + Vite + Pinia + localStorage; FSD; UI — **Tailwind + shadcn-vue**; workflow как в dealing-console-ui (`AGENTS.md`).

## Уточнения пользователя

От 2026-12-03:

1. Mock — WebSocket **server** на `ws://127.0.0.1:8765` (подмена SODS). Клиент к живому coreserv не подходит: внешний клиент не может инжектить `model: "event"`.
2. Handshake делаем **полный**: register accept + ответы на `get_version` / `modulesinfo` / `netinfo` (и no-op на LED-команды, чтобы UI не падал).
3. Контракт брать из реального контроллера / доков **WUI-5819** (также лежат в dealing `WUI-5023/docs-from-WUI-5819` и wiki `controller-ws.md`). Имена модулей/аудио — актуальный формат (`L*_Handset` / `L*_Goose` и т.п.).
4. В сетке MVP только **Goose** и **Handset** (Hub не рисуем, если не потребуется для handshake).
5. Сетка: колонки **равномерные** по числу модулей (1–6), без пресетов ширин workspace.
6. UI mock: **не Electron** — Vite в браузере + локальный Node WS-сервер на 8765.
7. Кнопки: пока простые нажатия (pressed → released подряд), без hold/PTT-gestures.
8. Номер Jira нет — кейс `LOCAL-MOCK-1`.
9. Сначала правила в репо, затем план.
10. UI-kit: **shadcn-vue + Tailwind** (не `@wui/common-library`). Подключение/базовые компоненты — в рамках шага 3 вместе с layout UI.

## Ограничения

- Не ломать контракт событий, который ждёт dealing-console (`sender` вида `handset_L1` / `goose_R1`, `name: pressed|released`, `target` кнопок).
- Не добавлять лишние зависимости без согласования.
- Один шаг плана = один коммит; код только после одобрения плана.
- Одновременно с mock на ПК нельзя держать ssh-forward реального `:8765`.

## Связанные материалы

- dealing-console-ui: `.ai/knowledge/wiki/backend-integration/controller-ws.md`
- dealing-console-ui: `.ai/tasks/WUI-5819/case.md`
- dealing-console-ui: `.ai/tasks/WUI-5023/docs-from-WUI-5819/`
- mock: `.ai/knowledge/raw/WUI-5819/`
- mock: `.ai/knowledge/raw/controller-ws-notes.md`
- dealing: `src/shared/controller/` (`REGISTER_MESSAGE`, `incomingControllerEventHandler`, constants)
