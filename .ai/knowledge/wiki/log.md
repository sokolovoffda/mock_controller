# Project Wiki Log

## [2026-12-03] ingest bootstrap

- **Type:** ingest
- **Summary:** Инициализация wiki + перенос workflow-правил из dealing-console-ui (`AGENTS.md`, `.cursor/rules`).
- **Updated pages:**
  - `index.md`
  - `log.md`
- **Sources:**
  - `dealing-console-ui/AGENTS.md`, `.cursor/rules/*`
  - уточнение пользователя от 2026-12-03 (mock controller на ПК)
- **Open questions:**
  - нет (уточнено 2026-12-03: mock = WS-server `:8765`, полный handshake, равная сетка 1–6, Vite+Node)

## [2026-12-03] decision mock architecture MVP

- **Type:** decision
- **Summary:** Mock подменяет SODS как server на 8765; Goose+Handset; equal columns; simple click; локальный кейс LOCAL-MOCK-1.
- **Updated pages:**
  - `product/overview.md`
  - `log.md`
- **Sources:**
  - уточнение пользователя 2026-12-03
  - `.ai/tasks/LOCAL-MOCK-1/case.md`

## [2026-12-03] task-update LOCAL-MOCK-1 step 2 protocol stub

- **Type:** task-update
- **Summary:** Черновик протокола mock: register accept, sysinfo/modulesinfo/netinfo stubs, LED no-op; запуск `npm run server`.
- **Updated pages:**
  - `protocol/controller-ws.md`
  - `index.md`
  - `log.md`
- **Sources:**
  - `server/*`
  - dealing `src/shared/controller/`
  - `.ai/tasks/LOCAL-MOCK-1/implementation_plan_1.md` шаг 2
- **Open questions:**
  - рисовать ли Hub в UI сетки mock (сейчас только в modulesinfo)

## [2026-12-03] task-update LOCAL-MOCK-1 step 5 layout DnD naming

- **Type:** task-update
- **Summary:** Зафиксированы L/R labels 1…6, DnD с пересчётом positionLabel/sender, persist layout.
- **Updated pages:**
  - `domain/module-layout.md`
  - `index.md`
  - `log.md`
- **Sources:**
  - `src/shared/layout-contract/positions.ts`
  - `.ai/tasks/LOCAL-MOCK-1/implementation_plan_1.md` шаг 5
- **Open questions:**
  - рисовать ли Hub в UI-сетке

## [2026-12-03] task-update LOCAL-MOCK-1 step 6 wiki checkpoint

- **Type:** task-update
- **Summary:** Checkpoint MVP: protocol handshake+events+runbook, overview limits, unit AAA на layout/events/register.
- **Updated pages:**
  - `protocol/controller-ws.md`
  - `product/overview.md`
  - `index.md`
  - `log.md`
- **Sources:**
  - `server/*`, `src/shared/layout-contract/*`, `src/shared/controller-events/*`
  - `.ai/tasks/LOCAL-MOCK-1/implementation_plan_1.md` шаг 6
- **Open questions:**
  - Hub в UI-сетке — по-прежнему открыт
