# Кейс: LOCAL-MOCK-1 — Mock controller Goose/Handset на ПК

## Описание текущей части кейса

С нуля поднять Vite+Vue+Pinia приложение и локальный WS-сервер `:8765`, который подменяет SODS: полный register/sysinfo handshake и отправка `pressed`/`released` с UI-кнопок Goose/Handset. Сетка 1–6 равных колонок, типы модулей и порядок в localStorage. Подробности — `case.md`.

## Контекст предыдущих частей

- Предыдущих планов нет.
- Контракт: WUI-5819 / `docs-from-WUI-5819` + dealing `shared/controller`.

## Связанные страницы проектной памяти

- `.ai/knowledge/wiki/product/overview.md`
- `.ai/knowledge/raw/controller-ws-notes.md`
- `.ai/knowledge/raw/WUI-5819/`

# План реализации: MVP mock controller

## Шаг 1: Scaffold Vite Vue TS + FSD каркас + Pinia

- **Описание:** инициализировать проект (`package.json`, Vite, Vue 3, TS, Pinia, Vue Router при необходимости одной страницы, Tailwind по желанию, алиасы `@/`). Каркас FSD: `app/`, `pages/`, `shared/`. Без бизнес-логики контроллера.
- **Файлы для изменений:** корень репо (`package.json`, `vite.config.ts`, `tsconfig*`, `index.html`, `src/app/*`, `src/pages/*`, `src/shared/*`, README quickstart)
- **Ожидаемый результат:** `npm run dev` поднимает пустую страницу без ошибок.
- **Проверка:** `npm install`, `npm run dev` / `npm run build` или `vue-tsc`.
- **Коммит после шага:** Да
- **Нужно ли обновить project wiki:** Нет

## Шаг 2: WS-сервер `:8765` — register + sysinfo stub

- **Описание:** отдельный Node (или Vite plugin / `ws` server) слушает `127.0.0.1:8765`. Принимает клиент dealing-console: ответ на `model: register` (`register_answer` / accept по контракту WUI-5819), отвечает на `get_version` → `sysinfo:sysinfo`, `get` → `modulesinfo` / `netinfo` (минимально валидные stub JSON в духе реальных ответов; модули строятся из текущего layout store). LED-команды (`animation` / `set_light` / `effect`) — ack/no-op без падения. Документировать в README: остановить ssh-forward на 8765 перед запуском.
- **Файлы для изменений:** `src/shared/controller-server/*` или `server/*`, скрипт `npm run server` / concurrent dev, raw fixtures при необходимости
- **Ожидаемый результат:** dealing-console на ПК коннектится к mock, проходит register, не сыпется на sysinfo.
- **Проверка:** ручной коннект UI к `8765`; логи register/command на сервере.
- **Коммит после шага:** Да
- **Нужно ли обновить project wiki:** Да — `protocol/controller-ws.md` (черновик)

## Шаг 3: Layout store + shadcn-vue/Tailwind — 1…6 слотов Goose/Handset

- **Описание:** Подключить **shadcn-vue** поверх уже стоящего Tailwind 4 (`components.json`, `src/shared/ui/*`, утилита `cn`, базовые примитивы под layout: Button / Select или ToggleGroup / Card — по необходимости). Pinia store: `columnCount` (1–6), массив слотов `{ id, type: 'goose'|'handset', positionLabel }` (позиции `L1`/`R1`… под `handset_*` / `goose_*` sender). Равномерная CSS-сетка на Tailwind. Persist в localStorage. Смена числа колонок пересобирает/обрезает слоты без потери порядка где возможно. UI picker колонок и слотов — на shadcn-компонентах. `modulesinfo` на сервере читает тот же снимок layout (простой bridge: JSON file sync / shared snapshot — выбрать минимальный вариант).
- **Файлы для изменений:** `components.json`, `src/shared/ui/*`, `src/entities/module-layout/*` (или `features/layout`), HomePage / layout UI, deps shadcn-vue (radix-vue / reka-ui, class-variance-authority, clsx, tailwind-merge — по CLI), `server` stub modules ← layout snapshot
- **Ожидаемый результат:** shadcn-компоненты собираются; выбор 1–6 колонок сохраняется после reload; равная ширина колонок.
- **Проверка:** `npm run build` / `npm run dev`; ручной reload layout; unit на reduce/expand слотов — позже по согласованию.
- **Коммит после шага:** Да
- **Нужно ли обновить project wiki:** Нет

## Шаг 4: UI модулей Handset/Goose + клик → pressed/released

- **Описание:** отрисовать панели кнопок Handset (цифры, answer/decline, mute, cradle-эквивалент если нужен UI) и Goose (Speak + line keys 1–9 по контракту dealing) на **shadcn-vue + Tailwind** (кнопки/карточки из `shared/ui`). Клик = `pressed` затем `released` с корректными `sender`/`target`/`uid`/`timestamp`/`version`. Сервер бродкастит `model: event` всем зарегистрированным клиентам (dealing-console).
- **Файлы для изменений:** `src/entities/handset-module/*`, `src/entities/goose-module/*` или `features/module-panel/*`, wiring в page, server broadcast
- **Ожидаемый результат:** клик в mock → в dealing-console срабатывает тот же handler, что с железа (открытие карточки / DTMF / line key — по сценарию).
- **Проверка:** smoke с dealing-console на ПК (трубка: цифра/ответ; goose: speak/line key).
- **Коммит после шага:** Да
- **Нужно ли обновить project wiki:** Нет

## Шаг 5: DnD перестановка модулей в сетке

- **Описание:** drag-and-drop слотов (VueUse / HTML5 DnD — без новых deps если возможно). Порядок пишется в store + localStorage; `sender`/position labels пересчитываются стабильно (правило нумерации L/R зафиксировать в wiki).
- **Файлы для изменений:** layout UI + store
- **Ожидаемый результат:** модули меняются местами, после reload порядок тот же; события уходят с актуальными sender.
- **Проверка:** ручной DnD + reload + одно нажатие после перестановки.
- **Коммит после шага:** Да
- **Нужно ли обновить project wiki:** Да — domain layout + naming

## Шаг 6: Тесты AAA + wiki checkpoint

- **Описание:** по апруву: unit на layout (columnCount, persist shape), на сборку event payload, на разбор register/command (чистые helpers). Обновить wiki: protocol handshake, naming Goose/Handset, ограничения MVP (no LED UI, no Hub panel).
- **Файлы для изменений:** `*.test.ts`, `.ai/knowledge/wiki/**`, `log.md`, `index.md`
- **Ожидаемый результат:** точечные тесты зелёные; wiki описывает, как запускать mock рядом с dealing-console.
- **Проверка:** `npx vitest run` (или выбранный test runner), ручной README smoke.
- **Коммит после шага:** Да
- **Нужно ли обновить project wiki:** Да
