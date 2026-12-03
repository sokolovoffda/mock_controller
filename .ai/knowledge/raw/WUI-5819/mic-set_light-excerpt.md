# Микрофон Goose — фрагмент led_and_keys.md (WUI-5819)

Источник: https://jira.satel.org/secure/attachment/146528/led_and_keys.md (Андрей Паламарчук, 01.10.2026)

## Микрофон (`<mod>:mic`)

Установка яркости индикатора микрофона.

```json
{
  "sender": "test",
  "uid": "4c0b190e-ec99-46f7-9c21-5ad88f57f702",
  "timestamp": 1733144601.351924,
  "name": "set_light",
  "target": "goose_R1:mic",
  "recipients": [],
  "attrs": {
    "index": 255
  },
  "model": "command",
  "version": "1.0"
}
```

- `name` — `set_light`
- `target` — `goose_<L|R><N>:mic`
- `attrs.index` — яркость `0..255`
- Для корректной работы эффект клавиатуры должен быть в **интерактивном режиме** (effect index `1` на `<mod>:keyboard`)

## Клавиша speak

`animation` на `goose_<L|R><N>:key_speak` с `{ r, g, b, freq }`.

## Регистрация и события

Клиент с минимальной регистрацией (`devices: []`) получает все события кнопок.
