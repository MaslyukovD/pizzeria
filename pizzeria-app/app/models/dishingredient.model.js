const { DataTypes } = require("sequelize");

// Состав блюда
module.exports = (sequelize) => {
  const DishIngredient = sequelize.define("dishIngredient", {
    // Код блюда
    dishId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    // Код ингредиента
    ingredientId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    // Количество на порцию
    amount: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: false,
      validate: { min: 0.01 }
    }
  }, {
    tableName: "dish_ingredients"
  });

  return DishIngredient;
};
