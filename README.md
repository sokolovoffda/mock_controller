# Mock Controller

Имитация аппаратного контроллера пульта (Goose / Handset) для разработки dealing-console на ПК.

## Quickstart

```bash
npm install
npm run dev
```

UI: `http://127.0.0.1:5173`

Проверки:

```bash
npm run ts:check
npm run build
```

WebSocket-сервер на `:8765` появится в следующих шагах. Перед ним остановите ssh-forward реального SODS на порту 8765.
