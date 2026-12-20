// Заполнение БД тестовыми данными: npm run seed
// ВНИМАНИЕ: таблицы пересоздаются, прежние данные удаляются
require("dotenv").config();
const db = require("./app/models");

async function seed() {
  await db.sequelize.sync({ force: true });

  await db.menuCategory.bulkCreate([
    { name: "Основное меню", description: "Горячие блюда" },
    { name: "Пицца", description: "Пицца на тонком тесте", baseCategoryId: 1 },
    { name: "Закуски", description: "Закуски к пицце", baseCategoryId: 1 },
    { name: "Напитки", description: "Холодные напитки" }
  ]);
  await db.dish.bulkCreate([
    { name: "Маргарита", article: "PZ-001", price: 490, weight: 450, description: "Томатный соус, моцарелла, базилик", categoryId: 2 },
    { name: "Пепперони", article: "PZ-002", price: 590, weight: 480, description: "Томатный соус, моцарелла, пепперони", categoryId: 2 },
    { name: "Четыре сыра", article: "PZ-003", price: 650, weight: 460, description: "Моцарелла, пармезан, горгонзола, чеддер", categoryId: 2 },
    { name: "Сырные палочки", article: "SN-001", price: 290, weight: 180, description: "Моцарелла в панировке", categoryId: 3 },
    { name: "Морс клюквенный", article: "DR-001", price: 150, weight: 500, description: "Домашний морс", categoryId: 4 }
  ]);
  await db.ingredient.bulkCreate([
    { name: "Моцарелла", unit: "г", isAllergen: true },
    { name: "Томатный соус", unit: "г" },
    { name: "Базилик", unit: "г" },
    { name: "Пепперони", unit: "г" },
    { name: "Пармезан", unit: "г", isAllergen: true },
    { name: "Клюква", unit: "г" }
  ]);
  await db.dishIngredient.bulkCreate([
    { dishId: 1, ingredientId: 1, amount: 150 },
    { dishId: 1, ingredientId: 2, amount: 80 },
    { dishId: 1, ingredientId: 3, amount: 5 },
    { dishId: 2, ingredientId: 1, amount: 140 },
    { dishId: 2, ingredientId: 2, amount: 80 },
    { dishId: 2, ingredientId: 4, amount: 70 },
    { dishId: 3, ingredientId: 1, amount: 100 },
    { dishId: 3, ingredientId: 5, amount: 40 },
    { dishId: 4, ingredientId: 1, amount: 120 },
    { dishId: 5, ingredientId: 6, amount: 60 }
  ]);
  await db.customer.bulkCreate([
    { name: "Анна Смирнова", phone: "+70000000001", email: "anna@example.com", address: "ул. Примерная, д. 1, кв. 10" },
    { name: "Олег Иванов", phone: "+70000000002", address: "ул. Тестовая, д. 5" },
    { name: "Мария Кузнецова", phone: "+70000000003" }
  ]);
  await db.employee.bulkCreate([
    { name: "Игорь Петров", position: "оператор", phone: "+70000000101" },
    { name: "Елена Соколова", position: "оператор", phone: "+70000000102" },
    { name: "Павел Орлов", position: "курьер", phone: "+70000000103" }
  ]);
  await db.order.bulkCreate([
    { customerId: 1, operatorId: 1, courierId: 3, deliveryAddress: "ул. Примерная, д. 1, кв. 10", acceptedAt: "2026-12-18T12:00:00Z", paidAt: "2026-12-18T12:05:00Z", completedAt: "2026-12-18T12:50:00Z" },
    { customerId: 2, operatorId: 2, courierId: 3, deliveryAddress: "ул. Тестовая, д. 5", acceptedAt: "2026-12-19T15:30:00Z", paidAt: "2026-12-19T15:32:00Z" },
    { customerId: 3, operatorId: 1, acceptedAt: "2026-12-19T16:00:00Z" },
    { customerId: 1, operatorId: 2, courierId: 3, deliveryAddress: "ул. Примерная, д. 1, кв. 10", acceptedAt: "2026-12-19T18:10:00Z" }
  ], { validate: true });
  await db.orderItem.bulkCreate([
    { orderId: 1, dishId: 1, qty: 2, price: 490 },
    { orderId: 1, dishId: 5, qty: 2, price: 150 },
    { orderId: 2, dishId: 2, qty: 1, price: 590 },
    { orderId: 2, dishId: 4, qty: 1, price: 290 },
    { orderId: 3, dishId: 3, qty: 1, price: 650 },
    { orderId: 4, dishId: 1, qty: 1, price: 490 },
    { orderId: 4, dishId: 2, qty: 3, price: 590 }
  ]);
  console.log("Test data loaded.");
}

seed()
  .catch((err) => {
    console.error("Failed to load test data: " + err.message);
    process.exitCode = 1;
  })
  .finally(() => db.sequelize.close());
