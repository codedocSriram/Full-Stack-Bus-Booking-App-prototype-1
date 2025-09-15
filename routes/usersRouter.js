const express = require("express");
const usersController = require("../controller/usersController");
const usersRouter = express.Router();

usersRouter.get("/all", usersController.getAllUsers);
usersRouter.get("/:id", usersController.getSingleUser);
usersRouter.post("/add", usersController.addNewUser);
usersRouter.put("/update/:id", usersController.updateUser);
usersRouter.delete("/delete/:id", usersController.deleteUser);

module.exports = usersRouter;
