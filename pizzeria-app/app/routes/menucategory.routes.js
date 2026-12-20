module.exports = app => {
  const menuCategory = require("../controllers/menucategory.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     MenuCategory:
   *       type: object
   *       required: [name]
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           example: 1
   *         name:
   *           type: string
   *           description: Название
   *           example: "Пицца"
   *         description:
   *           type: string
   *           nullable: true
   *           description: Описание
   *           example: "Пицца на тонком и пышном тесте"
   *         baseCategoryId:
   *           type: integer
   *           nullable: true
   *           description: Код базовой категории
   *           example: null
   */

  /**
   * @swagger
   * /api/menucategories:
   *   post:
   *     summary: Создать запись (категория меню)
   *     tags: [MenuCategory]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/MenuCategory'
   *     responses:
   *       201:
   *         description: Запись создана
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/MenuCategory'
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.post("/", menuCategory.create);

  /**
   * @swagger
   * /api/menucategories:
   *   get:
   *     summary: Получить список категорий меню
   *     tags: [MenuCategory]
   *     responses:
   *       200:
   *         description: Список записей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/MenuCategory'
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/", menuCategory.findAll);

  /**
   * @swagger
   * /api/menucategories/{id}:
   *   get:
   *     summary: Получить запись по ключу (категория меню)
   *     tags: [MenuCategory]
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
   *               $ref: '#/components/schemas/MenuCategory'
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/:id", menuCategory.findOne);

  /**
   * @swagger
   * /api/menucategories/{id}:
   *   put:
   *     summary: Изменить запись (категория меню)
   *     tags: [MenuCategory]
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
   *             $ref: '#/components/schemas/MenuCategory'
   *     responses:
   *       200:
   *         description: Запись изменена
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/MenuCategory'
   *       400:
   *         description: Ошибка в данных запроса
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.put("/:id", menuCategory.update);

  /**
   * @swagger
   * /api/menucategories/{id}:
   *   delete:
   *     summary: Удалить запись (категория меню)
   *     tags: [MenuCategory]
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
  router.delete("/:id", menuCategory.delete);

  /**
   * @swagger
   * /api/menucategories:
   *   delete:
   *     summary: Удалить все записи (категория меню)
   *     tags: [MenuCategory]
   *     responses:
   *       200:
   *         description: Записи удалены
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.delete("/", menuCategory.deleteAll);

  app.use("/api/menucategories", router);
};
