const express = require("express");
const cors = require("cors");
require("dotenv").config();
const userRouter = require("./routes/user.routes");
const db = require("./db/db");

const app = express();
const port = process.env.PORT || 5000;
const host = process.env.HOST || "localhost";

app.use(cors({ origin: "*", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/users", userRouter);

app.get("/", (req, res) => {
  res.send("<h1>Welcome to express app for users</h1>");
});

app.listen(port, host, () => {
  console.log(`API is running at http://${host}:${port}`);
});
