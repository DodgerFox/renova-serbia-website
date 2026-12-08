# NOVA Admin

Админка защищена паролем. Сессии — HTTP-only Secure SameSite=Strict cookies, токены хэшируются, логин с rate-limit.

## Настройка

1. Сгенерируй хэш пароля:

```bash
node scripts/hash-admin-password.mjs "твой-пароль"
```

2. В Railway добавь переменные:

- `ADMIN_PASSWORD_HASH` — хэш из шага 1
- `NOTION_TOKEN` — токен Notion integration (для мастеров)
- `NOTION_MASTERS_DS` — `41f875c3-1cff-817e-ac2b-000bf6c87f30` (опционально)

3. Задеплой. Админка будет на `/admin`.

## Что есть

- Список объектов
- Форма объекта: название, адрес, город, координаты, смета, сроки, статус
- Назначение мастеров из базы Notion
- Карта с маркерами (OpenStreetMap)
- Выход по POST `/api/admin/logout`
