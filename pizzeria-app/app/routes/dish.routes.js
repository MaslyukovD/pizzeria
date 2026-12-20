module.exports = app => {
  const dish = require("../controllers/dish.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Dish:
   *       type: object
   *       required: [name, article, price, categoryId]
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           example: 1
   *         name:
   *           type: string
   *           description: Название
   *           example: "Маргарита"
   *         article:
   *           type: string
   *           description: Артикул
   *           example: "PZ-001"
   *         price:
   *           type: number
   *           description: Текущая цена, руб.
   *           example: 490.0
   *         weight:
   *           type: integer
   *           nullable: true
   *           description: Вес порции, г
   *           example: 450
   *         description:
   *           type: string
   *           nullable: true
   *           description: Описание
   *           example: "Томатный соус, моцарелла, базилик"
   *         categoryId:
   *           type: integer
   *           description: Код категории меню
   *           example: 2
   */

  /**
   * @swagger
   * /api/dishes:
   *   post:
   *     summary: Создать запись (блюдо)
   *     tags: [Dish]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Dish'
   *     responses:
   *       201:
   *         description: Запись создана
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Dish'
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.post("/", dish.create);

  /**
   * @swagger
   * /api/dishes:
   *   get:
   *     summary: Получить список блюд
   *     tags: [Dish]
   *     responses:
   *       200:
   *         description: Список записей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Dish'
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/", dish.findAll);

  /**
   * @swagger
   * /api/dishes/paged:
   *   get:
   *     summary: Получить страницу списка блюд
   *     tags: [Dish]
   *     parameters:
   *       - in: query
   *         name: page
   *         required: false
   *         schema:
   *           type: integer
   *         description: Номер страницы (по умолчанию 1)
   *       - in: query
   *         name: size
   *         required: false
   *         schema:
   *           type: integer
   *         description: Размер страницы (по умолчанию 10)
   *     responses:
   *       200:
   *         description: Страница списка
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/paged", dish.findAllPaged);

  /**
   * @swagger
   * /api/dishes/popular:
   *   get:
   *     summary: Получить самые заказываемые блюда
   *     tags: [Dish]
   *     parameters:
   *       - in: query
   *         name: limit
   *         required: false
   *         schema:
   *           type: integer
   *         description: Количество блюд (по умолчанию 5)
   *     responses:
   *       200:
   *         description: Результат запроса
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Dish'
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/popular", dish.findPopular);

  /**
   * @swagger
   * /api/dishes/{id}/categoryname:
   *   get:
   *     summary: Получить название категории блюда
   *     tags: [Dish]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор
   *     responses:
   *       200:
   *         description: Результат запроса
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/:id/categoryname", dish.getCategoryName);

  /**
   * @swagger
   * /api/dishes/{id}/category:
   *   get:
   *     summary: Получить категорию блюда целиком
   *     tags: [Dish]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор
   *     responses:
   *       200:
   *         description: Результат запроса
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/MenuCategory'
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/:id/category", dish.getCategory);

  /**
   * @swagger
   * /api/dishes/{id}/ingredients:
   *   get:
   *     summary: Получить ингредиенты блюда
   *     tags: [Dish]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор
   *     responses:
   *       200:
   *         description: Результат запроса
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Ingredient'
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/:id/ingredients", dish.getIngredients);

  /**
   * @swagger
   * /api/dishes/{id}:
   *   get:
   *     summary: Получить запись по ключу (блюдо)
   *     tags: [Dish]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор
   *     responses:
   *       200:
   *         description: Запись
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Dish'
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/:id", dish.findOne);

  /**
   * @swagger
   * /api/dishes/{id}:
   *   put:
   *     summary: Изменить запись (блюдо)
   *     tags: [Dish]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Dish'
   *     responses:
   *       200:
   *         description: Запись изменена
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Dish'
   *       400:
   *         description: Ошибка в данных запроса
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.put("/:id", dish.update);

  /**
   * @swagger
   * /api/dishes/{id}:
   *   delete:
   *     summary: Удалить запись (блюдо)
   *     tags: [Dish]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор
   *     responses:
   *       200:
   *         description: Запись удалена
   *       400:
   *         description: Ошибка в данных запроса
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.delete("/:id", dish.delete);

  /**
   * @swagger
   * /api/dishes:
   *   delete:
   *     summary: Удалить все записи (блюдо)
   *     tags: [Dish]
   *     responses:
   *       200:
   *         description: Записи удалены
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.delete("/", dish.deleteAll);

  app.use("/api/dishes", router);
};
