const db = require("../models");
const { QueryTypes } = require("sequelize");
const sendError = require("./error.helper");
const Ingredient = db.ingredient;
const Dish = db.dish;

// Создать: ингредиент
exports.create = (req, res) => {
  // Проверка обязательных полей
  if (req.body.name === undefined || req.body.unit === undefined) {
    res.status(400).send({ message: "Required fields: name, unit" });
    return;
  }

  const ingredient = {
    name: req.body.name,
    unit: req.body.unit,
    isAllergen: req.body.isAllergen
  };

  Ingredient.create(ingredient)
    .then(data => res.status(201).send(data))
    .catch(err => sendError(res, err, "Error while creating ingredient."));
};

// Получить список ингредиентов
exports.findAll = (req, res) => {
  Ingredient.findAll({ order: ["id"] })
    .then(data => res.send(data))
    .catch(err => sendError(res, err, "Error while retrieving ingredients."));
};

// Получить по ключу
exports.findOne = (req, res) => {
  Ingredient.findOne({ where: { id: req.params.id } })
    .then(data => data ? res.send(data) : res.status(404).send({ message: "Ingredient not found." }))
    .catch(err => sendError(res, err, "Error while retrieving ingredient."));
};

// Изменить по ключу
exports.update = async (req, res) => {
  try {
    const ingredient = await Ingredient.findOne({ where: { id: req.params.id } });
    if (!ingredient) {
      res.status(404).send({ message: "Ingredient not found." });
      return;
    }
    res.send(await ingredient.update(req.body));
  } catch (err) {
    sendError(res, err, "Error while updating ingredient.");
  }
};

// Удалить по ключу
exports.delete = (req, res) => {
  Ingredient.destroy({ where: { id: req.params.id } })
    .then(num => num ? res.send({ message: "Ingredient was deleted successfully." }) : res.status(404).send({ message: "Ingredient not found." }))
    .catch(err => sendError(res, err, "Error while deleting ingredient."));
};

// Удалить все записи
exports.deleteAll = (req, res) => {
  Ingredient.destroy({ where: {} })
    .then(num => res.send({ message: `${num} records were deleted successfully.` }))
    .catch(err => sendError(res, err, "Error while deleting all ingredients."));
};

// Получить блюда, в которых есть ингредиент (raw query)
exports.getDishes = (req, res) => {
  db.sequelize.query('SELECT d.* FROM dishes d JOIN dish_ingredients di ON di.dish_id = d.id WHERE di.ingredient_id = :id ORDER BY d.name', {
    model: Dish,
    mapToModel: true,
    replacements: { id: req.params.id },
    type: QueryTypes.SELECT
  })
    .then(result => res.send(result))
    .catch(err => sendError(res, err, "Error while executing query."));
};
