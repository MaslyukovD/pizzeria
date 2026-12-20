const { DataTypes } = require("sequelize");

// Заказ
module.exports = (sequelize) => {
  const Order = sequelize.define("order", {
    // Код клиента
    customerId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    // Код оператора, принявшего заказ
    operatorId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    // Код курьера
    courierId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    // Адрес доставки (пусто при самовывозе)
    deliveryAddress: {
      type: DataTypes.STRING(256),
      allowNull: true
    },
    // Время приёма заказа
    acceptedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    // Время оплаты
    paidAt: {
      type: DataTypes.DATE,
      allowNull: true
    },
    // Время выдачи или доставки
    completedAt: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    tableName: "orders",
    validate: {
      // Явные ограничения целостности из лабораторной работы 7
      timesInOrder() {
        if (this.paidAt && new Date(this.paidAt) < new Date(this.acceptedAt)) {
          throw new Error("paidAt must not be earlier than acceptedAt");
        }
        if (this.completedAt && !this.paidAt) {
          throw new Error("completedAt requires paidAt");
        }
        if (this.completedAt && new Date(this.completedAt) < new Date(this.paidAt)) {
          throw new Error("completedAt must not be earlier than paidAt");
        }
      },
      courierNeedsAddress() {
        if (this.courierId && !this.deliveryAddress) {
          throw new Error("courierId requires deliveryAddress");
        }
      }
    }
  });

  return Order;
};
