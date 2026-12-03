# Raw notes: controller WS (из dealing-console-ui)

Источник: `dealing-console-ui/.ai/knowledge/wiki/backend-integration/controller-ws.md` + код `src/shared/controller/`.

## Важно для mock

- Dealing-console подключается к `ws://127.0.0.1:8765` как **клиент**.
- Реальный SODS (`websocketclient` / coreserv) — сервер на этом порту.
- Внешний клиент **не может** инжектировать `model: "event"` через живой SODS: события кнопок другим клиентам не транслируются.
- Вывод: mock для PC-dev должен **заменять** SODS и быть WebSocket **server** на `8765`, принимать register от UI и слать `model: "event"`.

## Событие кнопки (входящее в UI)

Поля (упрощённо): `model: 'event'`, `name: pressed|released`, `sender` (`handset_*` / `goose_*` / `hub_*`), `target` (имя кнопки), `uid`, `timestamp`, `version`.

## Регистрация

UI шлёт `ServiceRegister`; ждёт `register_answer` / accept; затем может запрашивать `modulesinfo` / `sysinfo`.
