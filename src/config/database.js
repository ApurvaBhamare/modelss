const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "your_database_name",
  "root",
  "password",
  {
    host: "localhost",
    dialect: "mysql"
  }
);

module.exports = sequelize;