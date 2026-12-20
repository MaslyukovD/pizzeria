# Заказы пиццерии (pizzeria-project)

Серверное приложение для учёта заказов пиццерии. Хранит меню, рецептуры, клиентов, сотрудников и историю заказов и даёт к ним доступ через REST API.

Проект решает три задачи:

- фиксирует приём, оплату и выдачу каждого заказа;
- сохраняет цену блюда на момент заказа, поэтому изменение меню не искажает историю;
- отвечает на вопросы о составе блюд, аллергенах и продажах.

Стек: Node.js, Express, Sequelize, PostgreSQL, Docker, Swagger.

## Схема БД

![Схема БД](docs/db-schema.png)

## Установка

Нужны [Git](https://git-scm.com/) и [Docker Desktop](https://docs.docker.com/desktop/).

1. Скачайте репозиторий и перейдите в его папку.
2. Создайте файл с настройками из образца:

   ```
   cp .env.sample .env
   ```

3. Соберите и запустите контейнеры:

   ```
   docker compose up -d --build
   ```

4. При первом запуске загрузите тестовые данные. **Команда пересоздаёт таблицы и удаляет прежние данные.**

   ```
   docker compose exec app npm run seed
   ```

## Использование

- Приложение: http://localhost:8080
- Документация API (Swagger): http://localhost:8080/api-docs
- База данных: `localhost:5433`, имя БД, пользователь и пароль указаны в `.env`

Для каждой сущности доступны создание, чтение, изменение и удаление:

| Путь | Сущность |
|---|---|
| `/api/menucategories` | Категории меню |
| `/api/dishes` | Блюда |
| `/api/ingredients` | Ингредиенты |
| `/api/customers` | Клиенты |
| `/api/employees` | Сотрудники |
| `/api/orders` | Заказы |
| `/api/dishingredients` | Состав блюд |
| `/api/orderitems` | Позиции заказов |

Список блюд можно получать постранично: `GET /api/dishes/paged?page=1&size=10`.

Нестандартные запросы:

| Запрос | Результат |
|---|---|
| `GET /api/dishes/:id/categoryname` | Название категории блюда |
| `GET /api/dishes/:id/category` | Категория блюда целиком |
| `GET /api/dishes/:id/ingredients` | Ингредиенты блюда |
| `GET /api/dishes/popular?limit=` | Самые заказываемые блюда |
| `GET /api/ingredients/:id/dishes` | Блюда с заданным ингредиентом |
| `GET /api/customers/:id/orders?from=&to=` | Заказы клиента за период, дата `to` не включается |
| `GET /api/orders/:id/dishes` | Блюда заказа с количеством и ценой |
| `GET /api/orders/:id/total` | Сумма заказа |

Пример: сумма заказа № 1 из тестовых данных.

```
curl http://localhost:8080/api/orders/1/total
```

```json
{ "id": 1, "total": "1280.00" }
```

## Документация

- [Проектирование БД](docs/lab6-design.md)
- [Нормализация и даталогическая модель](docs/lab7-normalization.md)
- [SQL-скрипт создания таблиц](docs/schema.sql)

## Вклад в проект

1. Создайте ветку от `main`.
2. Внесите изменения и опишите новые методы в комментариях `@swagger`.
3. Откройте pull request с кратким описанием изменений.

## Лицензия

Учебный проект, лицензия не назначена.

## Контакты

Вопросы и замечания оставляйте в разделе Issues репозитория.

## Благодарности

Проект использует открытые библиотеки [Express](https://expressjs.com/), [Sequelize](https://sequelize.org/), [swagger-jsdoc](https://github.com/Surnet/swagger-jsdoc) и [swagger-ui-express](https://github.com/scottie1984/swagger-ui-express).
