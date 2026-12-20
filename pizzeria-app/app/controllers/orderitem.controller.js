const db = require("../models");
const sendError = require("./error.helper");
const OrderItem = db.orderItem;

// Создать: позиция заказа
exports.create = (req, res) => {
  // Проверка обязательных полей
  if (req.body.orderId === undefined || req.body.dishId === undefined || req.body.qty === undefined || req.body.price === undefined) {
    res.status(400).send({ message: "Required fields: orderId, dishId, qty, price" });
    return;
  }

  const orderItem = {
    orderId: req.body.orderId,
    dishId: req.body.dishId,
    qty: req.body.qty,
    price: req.body.price
  };

  OrderItem.create(orderItem)
    .then(data => res.status(201).send(data))
    .catch(err => sendError(res, err, "Error while creating orderItem."));
};

// Получить список позиций заказов
exports.findAll = (req, res) => {
  OrderItem.findAll({ order: ["orderId", "dishId"] })
    .then(data => res.send(data))
    .catch(err => sendError(res, err, "Error while retrieving orderitems."));
};

// Получить по ключу
exports.findOne = (req, res) => {
  OrderItem.findOne({ where: { orderId: req.params.orderId, dishId: req.params.dishId } })
    .then(data => data ? res.send(data) : res.status(404).send({ message: "OrderItem not found." }))
    .catch(err => sendError(res, err, "Error while retrieving orderItem."));
};

// Изменить по ключу
exports.update = async (req, res) => {
  try {
    const orderItem = await OrderItem.findOne({ where: { orderId: req.params.orderId, dishId: req.params.dishId } });
    if (!orderItem) {
      res.status(404).send({ message: "OrderItem not found." });
      return;
    }
    res.send(await orderItem.update(req.body));
  } catch (err) {
    sendError(res, err, "Error while updating orderItem.");
  }
};

// Удалить по ключу
exports.delete = (req, res) => {
  OrderItem.destroy({ where: { orderId: req.params.orderId, dishId: req.params.dishId } })
    .then(num => num ? res.send({ message: "OrderItem was deleted successfully." }) : res.status(404).send({ message: "OrderItem not found." }))
    .catch(err => sendError(res, err, "Error while deleting orderItem."));
};

// Удалить все записи
exports.deleteAll = (req, res) => {
  OrderItem.destroy({ where: {} })
    .then(num => res.send({ message: `${num} records were deleted successfully.` }))
    .catch(err => sendError(res, err, "Error while deleting all orderitems."));
};
