const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("testdb", "root", "abcd1234", {
  host: "localhost",
  dialect: "mysql"
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection to testdb database successful!");
  } catch (error) {
    console.log(error);
  }
})();

module.exports = sequelize;
