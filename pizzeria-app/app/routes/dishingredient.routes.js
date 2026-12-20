module.exports = app => {
  const dishIngredient = require("../controllers/dishingredient.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     DishIngredient:
   *       type: object
   *       required: [dishId, ingredientId, amount]
   *       properties:
   *         dishId:
   *           type: integer
   *           description: Код блюда
   *           example: 1
   *         ingredientId:
   *           type: integer
   *           description: Код ингредиента
   *           example: 1
   *         amount:
   *           type: number
   *           description: Количество на порцию
   *           example: 150.0
   */

  /**
   * @swagger
   * /api/dishingredients:
   *   post:
   *     summary: Создать запись (состав блюда)
   *     tags: [DishIngredient]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/DishIngredient'
   *     responses:
   *       201:
   *         description: Запись создана
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/DishIngredient'
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.post("/", dishIngredient.create);

  /**
   * @swagger
   * /api/dishingredients:
   *   get:
   *     summary: Получить список строк состава блюд
   *     tags: [DishIngredient]
   *     responses:
   *       200:
   *         description: Список записей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/DishIngredient'
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/", dishIngredient.findAll);

  /**
   * @swagger
   * /api/dishingredients/{dishId}/{ingredientId}:
   *   get:
   *     summary: Получить запись по ключу (состав блюда)
   *     tags: [DishIngredient]
   *     parameters:
   *       - in: path
   *         name: dishId
   *         required: true
   *         schema:
   *           type: integer
   *         description: dishId
   *       - in: path
   *         name: ingredientId
   *         required: true
   *         schema:
   *           type: integer
   *         description: ingredientId
   *     responses:
   *       200:
   *         description: Запись
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/DishIngredient'
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/:dishId/:ingredientId", dishIngredient.findOne);

  /**
   * @swagger
   * /api/dishingredients/{dishId}/{ingredientId}:
   *   put:
   *     summary: Изменить запись (состав блюда)
   *     tags: [DishIngredient]
   *     parameters:
   *       - in: path
   *         name: dishId
   *         required: true
   *         schema:
   *           type: integer
   *         description: dishId
   *       - in: path
   *         name: ingredientId
   *         required: true
   *         schema:
   *           type: integer
   *         description: ingredientId
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/DishIngredient'
   *     responses:
   *       200:
   *         description: Запись изменена
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/DishIngredient'
   *       400:
   *         description: Ошибка в данных запроса
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.put("/:dishId/:ingredientId", dishIngredient.update);

  /**
   * @swagger
   * /api/dishingredients/{dishId}/{ingredientId}:
   *   delete:
   *     summary: Удалить запись (состав блюда)
   *     tags: [DishIngredient]
   *     parameters:
   *       - in: path
   *         name: dishId
   *         required: true
   *         schema:
   *           type: integer
   *         description: dishId
   *       - in: path
   *         name: ingredientId
   *         required: true
   *         schema:
   *           type: integer
   *         description: ingredientId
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
  router.delete("/:dishId/:ingredientId", dishIngredient.delete);

  /**
   * @swagger
   * /api/dishingredients:
   *   delete:
   *     summary: Удалить все записи (состав блюда)
   *     tags: [DishIngredient]
   *     responses:
   *       200:
   *         description: Записи удалены
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.delete("/", dishIngredient.deleteAll);

  app.use("/api/dishingredients", router);
};
