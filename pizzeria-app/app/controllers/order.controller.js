const db = require("../models");
const { QueryTypes } = require("sequelize");
const sendError = require("./error.helper");
const Order = db.order;
const Dish = db.dish;

// Создать: заказ
exports.create = (req, res) => {
  // Проверка обязательных полей
  if (req.body.customerId === undefined || req.body.operatorId === undefined) {
    res.status(400).send({ message: "Required fields: customerId, operatorId" });
    return;
  }

  const order = {
    customerId: req.body.customerId,
    operatorId: req.body.operatorId,
    courierId: req.body.courierId,
    deliveryAddress: req.body.deliveryAddress,
    acceptedAt: req.body.acceptedAt,
    paidAt: req.body.paidAt,
    completedAt: req.body.completedAt
  };

  Order.create(order)
    .then(data => res.status(201).send(data))
    .catch(err => sendError(res, err, "Error while creating order."));
};

// Получить список заказов
exports.findAll = (req, res) => {
  Order.findAll({ order: ["id"] })
    .then(data => res.send(data))
    .catch(err => sendError(res, err, "Error while retrieving orders."));
};

// Получить по ключу
exports.findOne = (req, res) => {
  Order.findOne({ where: { id: req.params.id } })
    .then(data => data ? res.send(data) : res.status(404).send({ message: "Order not found." }))
    .catch(err => sendError(res, err, "Error while retrieving order."));
};

// Изменить по ключу
exports.update = async (req, res) => {
  try {
    const order = await Order.findOne({ where: { id: req.params.id } });
    if (!order) {
      res.status(404).send({ message: "Order not found." });
      return;
    }
    res.send(await order.update(req.body));
  } catch (err) {
    sendError(res, err, "Error while updating order.");
  }
};

// Удалить по ключу
exports.delete = (req, res) => {
  Order.destroy({ where: { id: req.params.id } })
    .then(num => num ? res.send({ message: "Order was deleted successfully." }) : res.status(404).send({ message: "Order not found." }))
    .catch(err => sendError(res, err, "Error while deleting order."));
};

// Удалить все записи
exports.deleteAll = (req, res) => {
  Order.destroy({ where: {} })
    .then(num => res.send({ message: `${num} records were deleted successfully.` }))
    .catch(err => sendError(res, err, "Error while deleting all orders."));
};

// Получить блюда заказа (raw query)
exports.getDishes = (req, res) => {
  db.sequelize.query('SELECT d.*, oi.qty AS "orderedQty", oi.price AS "orderedPrice" FROM dishes d JOIN order_items oi ON oi.dish_id = d.id WHERE oi.order_id = :id ORDER BY d.name', {
    model: Dish,
    mapToModel: true,
    replacements: { id: req.params.id },
    type: QueryTypes.SELECT
  })
    .then(result => res.send(result))
    .catch(err => sendError(res, err, "Error while executing query."));
};

// Получить сумму заказа (raw query)
exports.getTotal = (req, res) => {
  db.sequelize.query('SELECT o.id, COALESCE(SUM(oi.qty * oi.price), 0) AS total FROM orders o LEFT JOIN order_items oi ON oi.order_id = o.id WHERE o.id = :id GROUP BY o.id', {
    replacements: { id: req.params.id },
    type: QueryTypes.SELECT
  })
    .then(result => result[0] ? res.send(result[0]) : res.status(404).send({ message: "Order not found." }))
    .catch(err => sendError(res, err, "Error while executing query."));
};
