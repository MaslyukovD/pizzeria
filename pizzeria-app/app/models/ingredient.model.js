const { DataTypes } = require("sequelize");

// Ингредиент
module.exports = (sequelize) => {
  const Ingredient = sequelize.define("ingredient", {
    // Название
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true
    },
    // Единица измерения
    unit: {
      type: DataTypes.STRING(10),
      allowNull: false
    },
    // Признак аллергена
    isAllergen: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    }
  }, {
    tableName: "ingredients"
  });

  return Ingredient;
};
