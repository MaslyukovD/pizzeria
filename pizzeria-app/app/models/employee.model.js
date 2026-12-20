const { DataTypes } = require("sequelize");

// Сотрудник
module.exports = (sequelize) => {
  const Employee = sequelize.define("employee", {
    // Имя
    name: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    // Должность
    position: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    // Телефон
    phone: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true
    }
  }, {
    tableName: "employees"
  });

  return Employee;
};
