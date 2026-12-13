# Speakwise: AI-школа англійської

Статичний сайт + крихітний Node-сервер (без залежностей), який безпечно звертається до Claude API.

## Запуск локально
    ANTHROPIC_API_KEY=sk-ant-... node server.js   # http://localhost:3000

Без ключа сайт працює, але AI-викладач, звіти Speaking і AI-плани вимкнені (вправи, словник, Reading, Listening працюють).

## Розгортання (постійне посилання)
Потрібен хостинг із Node 18+ (або Docker), HTTPS і **постійний диск** для `DATA_DIR`: у ньому лежать акаунти й прогрес. Без постійного диска дані зникають після кожного перезапуску.

- **Render:** New → Blueprint → вкажіть репозиторій із цими файлами (`render.yaml` уже готовий) → задайте `ANTHROPIC_API_KEY`.
- **Railway / Fly.io:** сервіс з Dockerfile, змонтуйте том у `/var/data`, змінні `DATA_DIR=/var/data` і `ANTHROPIC_API_KEY`.
- **Docker:** `docker build -t speakwise . && docker run -p 3000:3000 -v speakwise-data:/data -e DATA_DIR=/data -e ANTHROPIC_API_KEY=... speakwise`

Після запуску відкрийте адресу сайту, зареєструйтесь і перевірте AI Teacher. Мікрофон працює лише на HTTPS.

## Змінні середовища
`ANTHROPIC_API_KEY` (обов'язково для AI), `DATA_DIR`, `ANTHROPIC_MODEL` (за замовчуванням claude-sonnet-5-5), `RATE_LIMIT_PER_HOUR` (AI-запитів на користувача, 60), `MAX_USERS` (5000), `SESSION_SECRET` (необов'язково).

## Безпека й обмеження
Паролі зберігаються як scrypt-хеш, сесія в HttpOnly-куки на 30 днів, AI доступний лише залогіненим. Сховище користувачів це JSON-файл, його вистачає для сотень активних користувачів, для більшого навантаження замініть на базу даних. Відновлення пароля поштою поки немає.
