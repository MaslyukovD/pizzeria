const db = require("../models");
const sendError = require("./error.helper");
const DishIngredient = db.dishIngredient;

// Создать: состав блюда
exports.create = (req, res) => {
  // Проверка обязательных полей
  if (req.body.dishId === undefined || req.body.ingredientId === undefined || req.body.amount === undefined) {
    res.status(400).send({ message: "Required fields: dishId, ingredientId, amount" });
    return;
  }

  const dishIngredient = {
    dishId: req.body.dishId,
    ingredientId: req.body.ingredientId,
    amount: req.body.amount
  };

  DishIngredient.create(dishIngredient)
    .then(data => res.status(201).send(data))
    .catch(err => sendError(res, err, "Error while creating dishIngredient."));
};

// Получить список строк состава блюд
exports.findAll = (req, res) => {
  DishIngredient.findAll({ order: ["dishId", "ingredientId"] })
    .then(data => res.send(data))
    .catch(err => sendError(res, err, "Error while retrieving dishingredients."));
};

// Получить по ключу
exports.findOne = (req, res) => {
  DishIngredient.findOne({ where: { dishId: req.params.dishId, ingredientId: req.params.ingredientId } })
    .then(data => data ? res.send(data) : res.status(404).send({ message: "DishIngredient not found." }))
    .catch(err => sendError(res, err, "Error while retrieving dishIngredient."));
};

// Изменить по ключу
exports.update = async (req, res) => {
  try {
    const dishIngredient = await DishIngredient.findOne({ where: { dishId: req.params.dishId, ingredientId: req.params.ingredientId } });
    if (!dishIngredient) {
      res.status(404).send({ message: "DishIngredient not found." });
      return;
    }
    res.send(await dishIngredient.update(req.body));
  } catch (err) {
    sendError(res, err, "Error while updating dishIngredient.");
  }
};

// Удалить по ключу
exports.delete = (req, res) => {
  DishIngredient.destroy({ where: { dishId: req.params.dishId, ingredientId: req.params.ingredientId } })
    .then(num => num ? res.send({ message: "DishIngredient was deleted successfully." }) : res.status(404).send({ message: "DishIngredient not found." }))
    .catch(err => sendError(res, err, "Error while deleting dishIngredient."));
};

// Удалить все записи
exports.deleteAll = (req, res) => {
  DishIngredient.destroy({ where: {} })
    .then(num => res.send({ message: `${num} records were deleted successfully.` }))
    .catch(err => sendError(res, err, "Error while deleting all dishingredients."));
};
