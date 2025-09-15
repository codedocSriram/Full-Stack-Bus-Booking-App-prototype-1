const Users = require("../models/users");

const addNewUser = async (req, res) => {
  try {
    const { name, email, phone, busnumber } = req.body;
    await Users.create({
      name: name,
      email: email,
      phone: phone,
      busnumber: busnumber
    });

    res.status(201).send(`User: ${name} has been added to table Successfully!`);
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
    res.end();
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await Users.findAll();
    if (JSON.stringify(users) === "[]") {
      console.log(`Users table is Empty`);
      res.status(404).send(`Users table is Empty`);
      res.end();
      return;
    }
    console.log(users);
    res.status(201).json(users);
  } catch (error) {
    console.log(error);
    res.status(500).send("An error occured");
  }
};

const getSingleUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await Users.findByPk(id);
    if (user === null) {
      console.log(`User with id ${id} is not present`);
      res.status(404).send(`User with id ${id} is not present`);
      res.end();
      return;
    }
    console.log(user);
    res.status(201).json(user);
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, busnumber } = req.body;
    const user = await Users.findByPk(id);
    if (user === null) {
      console.log(`User with id:${id} not found`);
      res.status(404).send(`User with id:${id} not found`);
      res.end();
      return;
    }
    user.name = name;
    user.email = email;
    user.phone = phone;
    user.busnumber = busnumber;
    await user.save();
    res.status(201).send(`User with id:${id} has been updated`);
  } catch (error) {
    res.status(500).send(`User with id:${id} has been updated`);
    console.log(error);
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await Users.destroy({
      where: {
        id: id
      }
    });
    if (user === 0) {
      console.log(`User with id:${id} not found`);
      res.status(404).send(`User with id:${id} not found`);
      res.end();
      return;
    }
    console.log(`User with id ${id} deleted successfully!`);
    res.status(201).send(`User with id ${id} deleted successfully!`);
  } catch (error) {
    console.log(error);
    res.status(500).send("Internal error occured: " + error);
    res.end();
  }
};

module.exports = {
  addNewUser,
  getAllUsers,
  getSingleUser,
  updateUser,
  deleteUser
};
