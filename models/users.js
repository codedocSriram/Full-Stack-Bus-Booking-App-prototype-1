const { DataTypes } = require("sequelize");

const sequelize = require("../utils/dbConnection");

const Users = sequelize.define("users", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false
  },
  busnumber: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

module.exports = Users;
