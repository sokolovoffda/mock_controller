# Module layout (mock grid)

## Назначение

Правила сетки mock-контроллера: число колонок, позиции L/R, типы Goose/Handset, DnD и связь с `sender` / `modulesinfo`.

## Текущее понимание

- Сетка: **1…6 равных колонок** (CSS `repeat(N, 1fr)`), без пресетов ширин workspace.
- В UI MVP только **Goose** и **Handset** (Hub не рисуем). Hub всё же есть в `modulesinfo` для handshake dealing-console.
- Порядок слотов persist в `localStorage` (`mock-controller:layout`) и sync на server через `PUT /layout` → `data/layout.json`.
- DnD меняет порядок слотов; **position labels пересчитываются по индексу** после drop.

## Нумерация позиций (L/R)

Фиксированная карта по `columnCount` (left-heavy, затем right):

| N | labels |
|---|--------|
| 1 | L1 |
| 2 | L1, R1 |
| 3 | L1, L2, R1 |
| 4 | L1, L2, R1, R2 |
| 5 | L1, L2, L3, R1, R2 |
| 6 | L1, L2, L3, R1, R2, R3 |

Источник: `src/shared/layout-contract/positions.ts` (`POSITION_LABELS_BY_COUNT`).

## Sender / target

- `sender` модуля: `{type}_{positionLabel}` — например `goose_L1`, `handset_R2`.
- Кнопка: `target = sender + suffix` — например `goose_L1:key_speak`, `handset_R1:key_1_1`.
- После DnD у слота меняется только `positionLabel` (и производный sender); `id` и `type` сохраняются.

## Пользовательские сценарии

- Выбрать 1–6 колонок → слоты обрезаются/добавляются с сохранением порядка слева.
- Сменить тип слота Goose ↔ Handset.
- Перетащить слот за grip → порядок и L/R labels обновляются, события кнопок идут с новым sender.

## Правила и ограничения

- Одновременно с mock нельзя держать ssh-forward реального `:8765`.
- LED UI / Hub panel в сетке — вне MVP.

## Связанные страницы

- `../protocol/controller-ws.md`
- `../product/overview.md`

## Источники

- `src/shared/layout-contract/positions.ts`
- `.ai/tasks/LOCAL-MOCK-1/case.md`, `implementation_plan_1.md` шаг 5
- Уточнение пользователя от 2026-12-03

## Открытые вопросы

- Нужно ли когда-либо рисовать Hub в UI-сетке (сейчас только в modulesinfo).
