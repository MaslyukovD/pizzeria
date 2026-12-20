// Связи между сущностями приложения
module.exports = (db) => {
  // Категория меню: иерархия категорий
  db.menuCategory.belongsTo(db.menuCategory, { foreignKey: "baseCategoryId", onDelete: "CASCADE" });

  // Блюдо -> категория меню
  db.dish.belongsTo(db.menuCategory, { foreignKey: "categoryId", onDelete: "RESTRICT" });

  // Состав блюда -> блюдо, ингредиент
  db.dishIngredient.belongsTo(db.dish, { foreignKey: "dishId", onDelete: "CASCADE" });
  db.dishIngredient.belongsTo(db.ingredient, { foreignKey: "ingredientId", onDelete: "RESTRICT" });

  // Заказ -> клиент, оператор, курьер
  db.order.belongsTo(db.customer, { foreignKey: "customerId", onDelete: "RESTRICT" });
  db.order.belongsTo(db.employee, { as: "operator", foreignKey: "operatorId", onDelete: "RESTRICT" });
  db.order.belongsTo(db.employee, { as: "courier", foreignKey: "courierId", onDelete: "RESTRICT" });

  // Позиция заказа -> заказ, блюдо
  db.orderItem.belongsTo(db.order, { foreignKey: "orderId", onDelete: "CASCADE" });
  db.orderItem.belongsTo(db.dish, { foreignKey: "dishId", onDelete: "RESTRICT" });
};
