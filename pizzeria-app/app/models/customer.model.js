const { DataTypes } = require("sequelize");

// Клиент
module.exports = (sequelize) => {
  const Customer = sequelize.define("customer", {
    // Имя
    name: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    // Телефон
    phone: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true
    },
    // Эл. почта
    email: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    // Адрес по умолчанию
    address: {
      type: DataTypes.STRING(256),
      allowNull: true
    }
  }, {
    tableName: "customers"
  });

  return Customer;
};
