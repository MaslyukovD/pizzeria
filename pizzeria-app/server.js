require("dotenv").config();

const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const app = express();

const PORT = process.env.NODE_DOCKER_PORT || 8080;

app.use(cors({ origin: "*" }));

// parse requests of content-type - application/json
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

// Swagger setup
const swaggerDocs = swaggerJsDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Pizzeria-APP API",
      version: "1.0.0",
      description: "API системы учёта заказов пиццерии"
    },
    // Относительный адрес: запросы идут на тот же хост и порт, где открыт Swagger
    servers: [{ url: "/" }]
  },
  apis: ["./app/routes/*.routes.js"]
});
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

const db = require("./app/models");

// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to pizzeria-app application." });
});

// routes
require("./app/routes/menucategory.routes")(app);
require("./app/routes/dish.routes")(app);
require("./app/routes/ingredient.routes")(app);
require("./app/routes/customer.routes")(app);
require("./app/routes/employee.routes")(app);
require("./app/routes/order.routes")(app);
require("./app/routes/dishingredient.routes")(app);
require("./app/routes/orderitem.routes")(app);

// При изменении структуры таблиц один раз запустить с sync({ force: true }):
// таблицы будут пересозданы, а данные в них удалены
db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

// set port, listen for requests
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
