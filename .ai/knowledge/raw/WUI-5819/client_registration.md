# Регистрация для работы с coreserv

События рассылаются **всем зарегистрированным** клиентам.

Поэтому минимальный пакет регистрации — с пустым `devices`. Его достаточно, чтобы получать события, отправлять команды в сторону любого сервиса (в т.ч. `sysinfo:sysinfo`, `sysinfo:netinfo`, `sysinfo:modulesinfo`) и получать ответы на команды (ответы приходят по полю `sender`).

Файл `reg_all.json`:

```json
{
  "sender": "test",
  "uid": "66864fd9-26e1-48da-935e-301d03361618",
  "timestamp": "1728600418.345984",
  "name": "register",
  "message": {
    "name": "test",
    "uid": "5843c94a-5967-4bea-b917-8db4adcc04b9",
    "devices": [],
    "model": "ServiceRegister",
    "version": "1.0"
  },
  "model": "register",
  "version": "1.0"
}
```

Источник: вложение WUI-5819 `client_registration.md` (2026-10-02).
