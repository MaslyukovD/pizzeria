const db = require("../models");
const sendError = require("./error.helper");
const MenuCategory = db.menuCategory;

// Создать: категория меню
exports.create = (req, res) => {
  // Проверка обязательных полей
  if (req.body.name === undefined) {
    res.status(400).send({ message: "Required fields: name" });
    return;
  }

  const menuCategory = {
    name: req.body.name,
    description: req.body.description,
    baseCategoryId: req.body.baseCategoryId
  };

  MenuCategory.create(menuCategory)
    .then(data => res.status(201).send(data))
    .catch(err => sendError(res, err, "Error while creating menuCategory."));
};

// Получить список категорий меню
exports.findAll = (req, res) => {
  MenuCategory.findAll({ order: ["id"] })
    .then(data => res.send(data))
    .catch(err => sendError(res, err, "Error while retrieving menucategories."));
};

// Получить по ключу
exports.findOne = (req, res) => {
  MenuCategory.findOne({ where: { id: req.params.id } })
    .then(data => data ? res.send(data) : res.status(404).send({ message: "MenuCategory not found." }))
    .catch(err => sendError(res, err, "Error while retrieving menuCategory."));
};

// Изменить по ключу
exports.update = async (req, res) => {
  try {
    const menuCategory = await MenuCategory.findOne({ where: { id: req.params.id } });
    if (!menuCategory) {
      res.status(404).send({ message: "MenuCategory not found." });
      return;
    }
    res.send(await menuCategory.update(req.body));
  } catch (err) {
    sendError(res, err, "Error while updating menuCategory.");
  }
};

// Удалить по ключу
exports.delete = (req, res) => {
  MenuCategory.destroy({ where: { id: req.params.id } })
    .then(num => num ? res.send({ message: "MenuCategory was deleted successfully." }) : res.status(404).send({ message: "MenuCategory not found." }))
    .catch(err => sendError(res, err, "Error while deleting menuCategory."));
};

// Удалить все записи
exports.deleteAll = (req, res) => {
  MenuCategory.destroy({ where: {} })
    .then(num => res.send({ message: `${num} records were deleted successfully.` }))
    .catch(err => sendError(res, err, "Error while deleting all menucategories."));
};
