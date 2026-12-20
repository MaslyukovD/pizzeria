const { DataTypes } = require("sequelize");

// Категория меню
module.exports = (sequelize) => {
  const MenuCategory = sequelize.define("menuCategory", {
    // Название
    name: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true
    },
    // Описание
    description: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    // Код базовой категории
    baseCategoryId: {
      type: DataTypes.INTEGER,
      allowNull: true
    }
  }, {
    tableName: "menu_categories"
  });

  return MenuCategory;
};
