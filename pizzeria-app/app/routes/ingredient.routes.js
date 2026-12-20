module.exports = app => {
  const ingredient = require("../controllers/ingredient.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Ingredient:
   *       type: object
   *       required: [name, unit]
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           example: 1
   *         name:
   *           type: string
   *           description: Название
   *           example: "Моцарелла"
   *         unit:
   *           type: string
   *           description: Единица измерения
   *           example: "г"
   *         isAllergen:
   *           type: boolean
   *           description: Признак аллергена
   *           example: true
   */

  /**
   * @swagger
   * /api/ingredients:
   *   post:
   *     summary: Создать запись (ингредиент)
   *     tags: [Ingredient]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Ingredient'
   *     responses:
   *       201:
   *         description: Запись создана
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Ingredient'
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.post("/", ingredient.create);

  /**
   * @swagger
   * /api/ingredients:
   *   get:
   *     summary: Получить список ингредиентов
   *     tags: [Ingredient]
   *     responses:
   *       200:
   *         description: Список записей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Ingredient'
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/", ingredient.findAll);

  /**
   * @swagger
   * /api/ingredients/{id}/dishes:
   *   get:
   *     summary: Получить блюда, в которых есть ингредиент
   *     tags: [Ingredient]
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
   *                 $ref: '#/components/schemas/Dish'
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/:id/dishes", ingredient.getDishes);

  /**
   * @swagger
   * /api/ingredients/{id}:
   *   get:
   *     summary: Получить запись по ключу (ингредиент)
   *     tags: [Ingredient]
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
   *               $ref: '#/components/schemas/Ingredient'
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/:id", ingredient.findOne);

  /**
   * @swagger
   * /api/ingredients/{id}:
   *   put:
   *     summary: Изменить запись (ингредиент)
   *     tags: [Ingredient]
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
   *             $ref: '#/components/schemas/Ingredient'
   *     responses:
   *       200:
   *         description: Запись изменена
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Ingredient'
   *       400:
   *         description: Ошибка в данных запроса
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.put("/:id", ingredient.update);

  /**
   * @swagger
   * /api/ingredients/{id}:
   *   delete:
   *     summary: Удалить запись (ингредиент)
   *     tags: [Ingredient]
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
  router.delete("/:id", ingredient.delete);

  /**
   * @swagger
   * /api/ingredients:
   *   delete:
   *     summary: Удалить все записи (ингредиент)
   *     tags: [Ingredient]
   *     responses:
   *       200:
   *         description: Записи удалены
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.delete("/", ingredient.deleteAll);

  app.use("/api/ingredients", router);
};
