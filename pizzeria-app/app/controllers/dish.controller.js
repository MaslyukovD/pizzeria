const db = require("../models");
const { QueryTypes } = require("sequelize");
const sendError = require("./error.helper");
const Dish = db.dish;
const Ingredient = db.ingredient;
const MenuCategory = db.menuCategory;

// Создать: блюдо
exports.create = (req, res) => {
  // Проверка обязательных полей
  if (req.body.name === undefined || req.body.article === undefined || req.body.price === undefined || req.body.categoryId === undefined) {
    res.status(400).send({ message: "Required fields: name, article, price, categoryId" });
    return;
  }

  const dish = {
    name: req.body.name,
    article: req.body.article,
    price: req.body.price,
    weight: req.body.weight,
    description: req.body.description,
    categoryId: req.body.categoryId
  };

  Dish.create(dish)
    .then(data => res.status(201).send(data))
    .catch(err => sendError(res, err, "Error while creating dish."));
};

// Получить список блюд
exports.findAll = (req, res) => {
  Dish.findAll({ order: ["id"] })
    .then(data => res.send(data))
    .catch(err => sendError(res, err, "Error while retrieving dishes."));
};

// Получить страницу списка блюд (page - номер страницы, size - размер страницы)
exports.findAllPaged = async (req, res) => {
  const page = Math.max(parseInt(req.query.page) || 1, 1);
  const size = Math.min(Math.max(parseInt(req.query.size) || 10, 1), 100);

  try {
    const { count, rows } = await Dish.findAndCountAll({
      limit: size,
      offset: (page - 1) * size,
      order: ["id"]
    });
    res.send({
      totalItems: count,
      totalPages: Math.ceil(count / size),
      currentPage: page,
      items: rows
    });
  } catch (err) {
    sendError(res, err, "Error while retrieving dishes page.");
  }
};

// Получить по ключу
exports.findOne = (req, res) => {
  Dish.findOne({ where: { id: req.params.id } })
    .then(data => data ? res.send(data) : res.status(404).send({ message: "Dish not found." }))
    .catch(err => sendError(res, err, "Error while retrieving dish."));
};

// Изменить по ключу
exports.update = async (req, res) => {
  try {
    const dish = await Dish.findOne({ where: { id: req.params.id } });
    if (!dish) {
      res.status(404).send({ message: "Dish not found." });
      return;
    }
    res.send(await dish.update(req.body));
  } catch (err) {
    sendError(res, err, "Error while updating dish.");
  }
};

// Удалить по ключу
exports.delete = (req, res) => {
  Dish.destroy({ where: { id: req.params.id } })
    .then(num => num ? res.send({ message: "Dish was deleted successfully." }) : res.status(404).send({ message: "Dish not found." }))
    .catch(err => sendError(res, err, "Error while deleting dish."));
};

// Удалить все записи
exports.deleteAll = (req, res) => {
  Dish.destroy({ where: {} })
    .then(num => res.send({ message: `${num} records were deleted successfully.` }))
    .catch(err => sendError(res, err, "Error while deleting all dishes."));
};

// Получить название категории блюда (raw query)
exports.getCategoryName = (req, res) => {
  db.sequelize.query('SELECT mc.name FROM menu_categories mc JOIN dishes d ON mc.id = d.category_id WHERE d.id = :id', {
    replacements: { id: req.params.id },
    type: QueryTypes.SELECT
  })
    .then(result => result[0] ? res.send({ name: result[0].name }) : res.status(404).send({ message: "Dish not found." }))
    .catch(err => sendError(res, err, "Error while executing query."));
};

// Получить категорию блюда целиком (raw query)
exports.getCategory = (req, res) => {
  db.sequelize.query('SELECT mc.* FROM menu_categories mc JOIN dishes d ON mc.id = d.category_id WHERE d.id = :id', {
    model: MenuCategory,
    mapToModel: true,
    replacements: { id: req.params.id },
    type: QueryTypes.SELECT
  })
    .then(result => result[0] ? res.send(result[0]) : res.status(404).send({ message: "Dish not found." }))
    .catch(err => sendError(res, err, "Error while executing query."));
};

// Получить ингредиенты блюда (raw query)
exports.getIngredients = (req, res) => {
  db.sequelize.query('SELECT i.* FROM ingredients i JOIN dish_ingredients di ON di.ingredient_id = i.id WHERE di.dish_id = :id ORDER BY i.name', {
    model: Ingredient,
    mapToModel: true,
    replacements: { id: req.params.id },
    type: QueryTypes.SELECT
  })
    .then(result => res.send(result))
    .catch(err => sendError(res, err, "Error while executing query."));
};

// Получить самые заказываемые блюда (raw query)
exports.findPopular = (req, res) => {
  const limit = Math.min(Math.max(parseInt(req.query.limit) || 5, 1), 100);

  db.sequelize.query('SELECT d.*, SUM(oi.qty)::int AS "totalQty" FROM dishes d JOIN order_items oi ON oi.dish_id = d.id GROUP BY d.id ORDER BY "totalQty" DESC, d.name LIMIT :limit', {
    model: Dish,
    mapToModel: true,
    replacements: { limit },
    type: QueryTypes.SELECT
  })
    .then(result => res.send(result))
    .catch(err => sendError(res, err, "Error while executing query."));
};
