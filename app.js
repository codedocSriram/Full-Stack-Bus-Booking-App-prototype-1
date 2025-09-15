const express = require("express");
// const cors = require("cors");
const db = require("./utils/dbConnection");

const usersRouter = require("./routes/usersRouter");
const app = express();

// app.use(cors("http://localhost:5500"));
app.use(express.json());

app.use(express.static("./public"));
app.use("/api/users", usersRouter);

db
  .sync({ force: true })
  .then(() => {
    app.listen(3000, () => {
      console.log("Server is up in port 3000");
    });
  })
  .catch(err => {
    console.log(err);
  });
