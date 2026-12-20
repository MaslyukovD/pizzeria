const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  // Имена полей в таблицах БД - в snake_case
  define: {
    underscored: true
  },
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.menuCategory = require("./menucategory.model.js")(sequelize);
db.dish = require("./dish.model.js")(sequelize);
db.ingredient = require("./ingredient.model.js")(sequelize);
db.customer = require("./customer.model.js")(sequelize);
db.employee = require("./employee.model.js")(sequelize);
db.order = require("./order.model.js")(sequelize);
db.dishIngredient = require("./dishingredient.model.js")(sequelize);
db.orderItem = require("./orderitem.model.js")(sequelize);

require("./references.model.js")(db);

module.exports = db;
