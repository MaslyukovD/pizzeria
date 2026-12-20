module.exports = app => {
  const employee = require("../controllers/employee.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     Employee:
   *       type: object
   *       required: [name, position, phone]
   *       properties:
   *         id:
   *           type: integer
   *           readOnly: true
   *           example: 1
   *         name:
   *           type: string
   *           description: Имя
   *           example: "Игорь Петров"
   *         position:
   *           type: string
   *           description: Должность
   *           example: "оператор"
   *         phone:
   *           type: string
   *           description: Телефон
   *           example: "+70000000101"
   */

  /**
   * @swagger
   * /api/employees:
   *   post:
   *     summary: Создать запись (сотрудник)
   *     tags: [Employee]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Employee'
   *     responses:
   *       201:
   *         description: Запись создана
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Employee'
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.post("/", employee.create);

  /**
   * @swagger
   * /api/employees:
   *   get:
   *     summary: Получить список сотрудников
   *     tags: [Employee]
   *     responses:
   *       200:
   *         description: Список записей
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Employee'
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/", employee.findAll);

  /**
   * @swagger
   * /api/employees/{id}:
   *   get:
   *     summary: Получить запись по ключу (сотрудник)
   *     tags: [Employee]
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
   *               $ref: '#/components/schemas/Employee'
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.get("/:id", employee.findOne);

  /**
   * @swagger
   * /api/employees/{id}:
   *   put:
   *     summary: Изменить запись (сотрудник)
   *     tags: [Employee]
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
   *             $ref: '#/components/schemas/Employee'
   *     responses:
   *       200:
   *         description: Запись изменена
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Employee'
   *       400:
   *         description: Ошибка в данных запроса
   *       404:
   *         description: Запись не найдена
   *       500:
   *         description: Ошибка сервера
   */
  router.put("/:id", employee.update);

  /**
   * @swagger
   * /api/employees/{id}:
   *   delete:
   *     summary: Удалить запись (сотрудник)
   *     tags: [Employee]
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
  router.delete("/:id", employee.delete);

  /**
   * @swagger
   * /api/employees:
   *   delete:
   *     summary: Удалить все записи (сотрудник)
   *     tags: [Employee]
   *     responses:
   *       200:
   *         description: Записи удалены
   *       400:
   *         description: Ошибка в данных запроса
   *       500:
   *         description: Ошибка сервера
   */
  router.delete("/", employee.deleteAll);

  app.use("/api/employees", router);
};
