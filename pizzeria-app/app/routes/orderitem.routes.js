module.exports = app => {
  const orderItem = require("../controllers/orderitem.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     OrderItem:
   *       type: object
   *       required: [orderId, dishId, qty, price]
   *       properties:
   *         orderId:
   *           type: integer
   *           description: Номер заказа
   *           example: 1
   *         dishId:
   *           type: integer
   *           description: Код блюда
   *           example: 1
   *         qty:
   *           type: integer
   *           description: Количество
   *           example: 2
   *         price:
   *           type: number
   *           description: Цена блюда на момент заказа
   *           example: 490.0
   */

  /**
   * @swagger
   * /api/orderitems:
   *   post:
   *     summary: Создать запись (позиция заказа)
   *     tags: [OrderItem]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/OrderItem'
   *     responses:
   *       201:
   *         description: Запись создана
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/OrderItem'
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.post("/", orderItem.create);

  /**
   * @swagger
   * /api/orderitems:
   *   get:
   *     summary: Получить список позиций заказов
   *     tags: [OrderItem]
   *     responses:
   *       200:
   *         description: Список записей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/OrderItem'
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/", orderItem.findAll);

  /**
   * @swagger
   * /api/orderitems/{orderId}/{dishId}:
   *   get:
   *     summary: Получить запись по ключу (позиция заказа)
   *     tags: [OrderItem]
   *     parameters:
   *       - in: path
   *         name: orderId
   *         required: true
   *         schema:
   *           type: integer
   *         description: orderId
   *       - in: path
   *         name: dishId
   *         required: true
   *         schema:
   *           type: integer
   *         description: dishId
   *     responses:
   *       200:
   *         description: Запись
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/OrderItem'
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/:orderId/:dishId", orderItem.findOne);

  /**
   * @swagger
   * /api/orderitems/{orderId}/{dishId}:
   *   put:
   *     summary: Изменить запись (позиция заказа)
   *     tags: [OrderItem]
   *     parameters:
   *       - in: path
   *         name: orderId
   *         required: true
   *         schema:
   *           type: integer
   *         description: orderId
   *       - in: path
   *         name: dishId
   *         required: true
   *         schema:
   *           type: integer
   *         description: dishId
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/OrderItem'
   *     responses:
   *       200:
   *         description: Запись изменена
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/OrderItem'
   *       400:
   *         description: Ошибка в данных запроса
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.put("/:orderId/:dishId", orderItem.update);

  /**
   * @swagger
   * /api/orderitems/{orderId}/{dishId}:
   *   delete:
   *     summary: Удалить запись (позиция заказа)
   *     tags: [OrderItem]
   *     parameters:
   *       - in: path
   *         name: orderId
   *         required: true
   *         schema:
   *           type: integer
   *         description: orderId
   *       - in: path
   *         name: dishId
   *         required: true
   *         schema:
   *           type: integer
   *         description: dishId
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
  router.delete("/:orderId/:dishId", orderItem.delete);

  /**
   * @swagger
   * /api/orderitems:
   *   delete:
   *     summary: Удалить все записи (позиция заказа)
   *     tags: [OrderItem]
   *     responses:
   *       200:
   *         description: Записи удалены
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.delete("/", orderItem.deleteAll);

  app.use("/api/orderitems", router);
};
