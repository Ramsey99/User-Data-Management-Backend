const userModel = require("../model/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

exports.signUp = async (req, res) => {
  try {
    const {firstName, lastName, email, pass} = req.body;
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists!" });
    }

    const user = await userModel.create({firstName, lastName, email, pass});
    if (!user) {
      res.status(500).json({ message: "Error sign up" });
    } else {     
      res.status(200).json({ message: "Sign up successfull!", user });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.signIn = async (req, res) => {
  try {
    const {email} = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "No user found with such email" });
    } else {
      let db_pass = user.pass;
      let isMatch = bcrypt.compareSync(req.body.pass, user.pass);
      if (isMatch) {
        const token = jwt.sign({ user_id: user._id }, process.env.JWT_SECRET, {
          expiresIn: "1h",
        });
        const { pass, ...userData } = user.toObject();
        res
          .status(200)
          .json({
            message: "Login successfull!",
            user: userData,
            token: token,
          });
      } else {
        res.status(500).json({ message: "Wrong credentials" });
      }
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.getAllProfile = async (req, res) => {
  try {
    const users = await userModel.find().select("-pass");
    res.status(200).json({message: "All user profiles fetched", user: users,});
  } catch (error) {
    console.error(error);
    res.status(500).json({message: "Internal server error"});
  }
};

console.log("User controller is working");

