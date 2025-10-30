const express = require("express");
const { signUp, signIn, getAllProfile } = require("../controllers/user.controller");
const checkAuth = require("../middlewares/auth.middleware");
const userRouter = express.Router();

userRouter.post("/signup", signUp);
userRouter.post("/signin", signIn);
userRouter.get("/profile", checkAuth, getAllProfile);

module.exports = userRouter;
console.log("User router is working");
