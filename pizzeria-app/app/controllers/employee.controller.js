const db = require("../models");
const sendError = require("./error.helper");
const Employee = db.employee;

// Создать: сотрудник
exports.create = (req, res) => {
  // Проверка обязательных полей
  if (req.body.name === undefined || req.body.position === undefined || req.body.phone === undefined) {
    res.status(400).send({ message: "Required fields: name, position, phone" });
    return;
  }

  const employee = {
    name: req.body.name,
    position: req.body.position,
    phone: req.body.phone
  };

  Employee.create(employee)
    .then(data => res.status(201).send(data))
    .catch(err => sendError(res, err, "Error while creating employee."));
};

// Получить список сотрудников
exports.findAll = (req, res) => {
  Employee.findAll({ order: ["id"] })
    .then(data => res.send(data))
    .catch(err => sendError(res, err, "Error while retrieving employees."));
};

// Получить по ключу
exports.findOne = (req, res) => {
  Employee.findOne({ where: { id: req.params.id } })
    .then(data => data ? res.send(data) : res.status(404).send({ message: "Employee not found." }))
    .catch(err => sendError(res, err, "Error while retrieving employee."));
};

// Изменить по ключу
exports.update = async (req, res) => {
  try {
    const employee = await Employee.findOne({ where: { id: req.params.id } });
    if (!employee) {
      res.status(404).send({ message: "Employee not found." });
      return;
    }
    res.send(await employee.update(req.body));
  } catch (err) {
    sendError(res, err, "Error while updating employee.");
  }
};

// Удалить по ключу
exports.delete = (req, res) => {
  Employee.destroy({ where: { id: req.params.id } })
    .then(num => num ? res.send({ message: "Employee was deleted successfully." }) : res.status(404).send({ message: "Employee not found." }))
    .catch(err => sendError(res, err, "Error while deleting employee."));
};

// Удалить все записи
exports.deleteAll = (req, res) => {
  Employee.destroy({ where: {} })
    .then(num => res.send({ message: `${num} records were deleted successfully.` }))
    .catch(err => sendError(res, err, "Error while deleting all employees."));
};
