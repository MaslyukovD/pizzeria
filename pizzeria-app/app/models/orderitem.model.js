const { DataTypes } = require("sequelize");

// Позиция заказа
module.exports = (sequelize) => {
  const OrderItem = sequelize.define("orderItem", {
    // Номер заказа
    orderId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    // Код блюда
    dishId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      allowNull: false
    },
    // Количество
    qty: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1 }
    },
    // Цена блюда на момент заказа
    price: {
      type: DataTypes.DECIMAL(8, 2),
      allowNull: false,
      validate: { min: 0 }
    }
  }, {
    tableName: "order_items"
  });

  return OrderItem;
};
