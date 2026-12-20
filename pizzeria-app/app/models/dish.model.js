const { DataTypes } = require("sequelize");

// Блюдо
module.exports = (sequelize) => {
  const Dish = sequelize.define("dish", {
    // Название
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true
    },
    // Артикул
    article: {
      type: DataTypes.STRING(40),
      allowNull: false,
      unique: true
    },
    // Текущая цена, руб.
    price: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: false,
      validate: { min: 0 }
    },
    // Вес порции, г
    weight: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: { min: 0 }
    },
    // Описание
    description: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    // Код категории меню
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    tableName: "dishes"
  });

  return Dish;
};
