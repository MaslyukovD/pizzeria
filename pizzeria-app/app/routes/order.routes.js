module.exports = app => {
  const order = require("../controllers/order.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Order:
   *       type: object
   *       required: [customerId, operatorId]
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           example: 1
   *         customerId:
   *           type: integer
   *           description: Код клиента
   *           example: 1
   *         operatorId:
   *           type: integer
   *           description: Код оператора, принявшего заказ
   *           example: 1
   *         courierId:
   *           type: integer
   *           nullable: true
   *           description: Код курьера
   *           example: 3
   *         deliveryAddress:
   *           type: string
   *           nullable: true
   *           description: Адрес доставки (пусто при самовывозе)
   *           example: "ул. Примерная, д. 1, кв. 10"
   *         acceptedAt:
   *           type: string
   *           format: date-time
   *           description: Время приёма заказа
   *           example: "2026-12-20T12:00:00.000Z"
   *         paidAt:
   *           type: string
   *           format: date-time
   *           nullable: true
   *           description: Время оплаты
   *           example: "2026-12-20T12:05:00.000Z"
   *         completedAt:
   *           type: string
   *           format: date-time
   *           nullable: true
   *           description: Время выдачи или доставки
   *           example: "2026-12-20T12:50:00.000Z"
   */

  /**
   * @swagger
   * /api/orders:
   *   post:
   *     summary: Создать запись (заказ)
   *     tags: [Order]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Order'
   *     responses:
   *       201:
   *         description: Запись создана
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Order'
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.post("/", order.create);

  /**
   * @swagger
   * /api/orders:
   *   get:
   *     summary: Получить список заказов
   *     tags: [Order]
   *     responses:
   *       200:
   *         description: Список записей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Order'
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/", order.findAll);

  /**
   * @swagger
   * /api/orders/{id}/dishes:
   *   get:
   *     summary: Получить блюда заказа
   *     tags: [Order]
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
  router.get("/:id/dishes", order.getDishes);

  /**
   * @swagger
   * /api/orders/{id}/total:
   *   get:
   *     summary: Получить сумму заказа
   *     tags: [Order]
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
  router.get("/:id/total", order.getTotal);

  /**
   * @swagger
   * /api/orders/{id}:
   *   get:
   *     summary: Получить запись по ключу (заказ)
   *     tags: [Order]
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
   *               $ref: '#/components/schemas/Order'
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/:id", order.findOne);

  /**
   * @swagger
   * /api/orders/{id}:
   *   put:
   *     summary: Изменить запись (заказ)
   *     tags: [Order]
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
   *             $ref: '#/components/schemas/Order'
   *     responses:
   *       200:
   *         description: Запись изменена
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Order'
   *       400:
   *         description: Ошибка в данных запроса
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.put("/:id", order.update);

  /**
   * @swagger
   * /api/orders/{id}:
   *   delete:
   *     summary: Удалить запись (заказ)
   *     tags: [Order]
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
  router.delete("/:id", order.delete);

  /**
   * @swagger
   * /api/orders:
   *   delete:
   *     summary: Удалить все записи (заказ)
   *     tags: [Order]
   *     responses:
   *       200:
   *         description: Записи удалены
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.delete("/", order.deleteAll);

  app.use("/api/orders", router);
};
