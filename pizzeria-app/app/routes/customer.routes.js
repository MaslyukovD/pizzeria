module.exports = app => {
  const customer = require("../controllers/customer.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Customer:
   *       type: object
   *       required: [name, phone]
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           example: 1
   *         name:
   *           type: string
   *           description: Имя
   *           example: "Анна Смирнова"
   *         phone:
   *           type: string
   *           description: Телефон
   *           example: "+70000000001"
   *         email:
   *           type: string
   *           nullable: true
   *           description: Эл. почта
   *           example: "anna@example.com"
   *         address:
   *           type: string
   *           nullable: true
   *           description: Адрес по умолчанию
   *           example: "ул. Примерная, д. 1, кв. 10"
   */

  /**
   * @swagger
   * /api/customers:
   *   post:
   *     summary: Создать запись (клиент)
   *     tags: [Customer]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Customer'
   *     responses:
   *       201:
   *         description: Запись создана
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Customer'
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.post("/", customer.create);

  /**
   * @swagger
   * /api/customers:
   *   get:
   *     summary: Получить список клиентов
   *     tags: [Customer]
   *     responses:
   *       200:
   *         description: Список записей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Customer'
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/", customer.findAll);

  /**
   * @swagger
   * /api/customers/{id}/orders:
   *   get:
   *     summary: Получить заказы клиента за период
   *     tags: [Customer]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Идентификатор
   *       - in: query
   *         name: from
   *         required: false
   *         schema:
   *           type: string
   *           format: date
   *         description: Начало периода
   *       - in: query
   *         name: to
   *         required: false
   *         schema:
   *           type: string
   *           format: date
   *         description: Конец периода (не включается)
   *     responses:
   *       200:
   *         description: Результат запроса
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Order'
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/:id/orders", customer.getOrders);

  /**
   * @swagger
   * /api/customers/{id}:
   *   get:
   *     summary: Получить запись по ключу (клиент)
   *     tags: [Customer]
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
   *               $ref: '#/components/schemas/Customer'
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/:id", customer.findOne);

  /**
   * @swagger
   * /api/customers/{id}:
   *   put:
   *     summary: Изменить запись (клиент)
   *     tags: [Customer]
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
   *             $ref: '#/components/schemas/Customer'
   *     responses:
   *       200:
   *         description: Запись изменена
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Customer'
   *       400:
   *         description: Ошибка в данных запроса
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.put("/:id", customer.update);

  /**
   * @swagger
   * /api/customers/{id}:
   *   delete:
   *     summary: Удалить запись (клиент)
   *     tags: [Customer]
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
  router.delete("/:id", customer.delete);

  /**
   * @swagger
   * /api/customers:
   *   delete:
   *     summary: Удалить все записи (клиент)
   *     tags: [Customer]
   *     responses:
   *       200:
   *         description: Записи удалены
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.delete("/", customer.deleteAll);

  app.use("/api/customers", router);
};
