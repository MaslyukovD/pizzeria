const db = require("../models");
const { QueryTypes } = require("sequelize");
const sendError = require("./error.helper");
const Customer = db.customer;
const Order = db.order;

// Создать: клиент
exports.create = (req, res) => {
  // Проверка обязательных полей
  if (req.body.name === undefined || req.body.phone === undefined) {
    res.status(400).send({ message: "Required fields: name, phone" });
    return;
  }

  const customer = {
    name: req.body.name,
    phone: req.body.phone,
    email: req.body.email,
    address: req.body.address
  };

  Customer.create(customer)
    .then(data => res.status(201).send(data))
    .catch(err => sendError(res, err, "Error while creating customer."));
};

// Получить список клиентов
exports.findAll = (req, res) => {
  Customer.findAll({ order: ["id"] })
    .then(data => res.send(data))
    .catch(err => sendError(res, err, "Error while retrieving customers."));
};

// Получить по ключу
exports.findOne = (req, res) => {
  Customer.findOne({ where: { id: req.params.id } })
    .then(data => data ? res.send(data) : res.status(404).send({ message: "Customer not found." }))
    .catch(err => sendError(res, err, "Error while retrieving customer."));
};

// Изменить по ключу
exports.update = async (req, res) => {
  try {
    const customer = await Customer.findOne({ where: { id: req.params.id } });
    if (!customer) {
      res.status(404).send({ message: "Customer not found." });
      return;
    }
    res.send(await customer.update(req.body));
  } catch (err) {
    sendError(res, err, "Error while updating customer.");
  }
};

// Удалить по ключу
exports.delete = (req, res) => {
  Customer.destroy({ where: { id: req.params.id } })
    .then(num => num ? res.send({ message: "Customer was deleted successfully." }) : res.status(404).send({ message: "Customer not found." }))
    .catch(err => sendError(res, err, "Error while deleting customer."));
};

// Удалить все записи
exports.deleteAll = (req, res) => {
  Customer.destroy({ where: {} })
    .then(num => res.send({ message: `${num} records were deleted successfully.` }))
    .catch(err => sendError(res, err, "Error while deleting all customers."));
};

// Получить заказы клиента за период (raw query)
exports.getOrders = (req, res) => {
  // Без параметров период не ограничен; дата to не включается
  const from = req.query.from || "-infinity";
  const to = req.query.to || "infinity";

  db.sequelize.query('SELECT o.* FROM orders o WHERE o.customer_id = :id AND o.accepted_at >= :from AND o.accepted_at < :to ORDER BY o.accepted_at DESC', {
    model: Order,
    mapToModel: true,
    replacements: { id: req.params.id, from, to },
    type: QueryTypes.SELECT
  })
    .then(result => res.send(result))
    .catch(err => sendError(res, err, "Error while executing query."));
};
