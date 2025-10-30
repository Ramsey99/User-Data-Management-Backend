const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("../db/db");
const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, "First name is required"],
      minLength: 3,
    },
    lastName: {
      type: String,
      required: [true, "Last name is required"],
      minLength: 3,
    },
    email: {
      type: String,
      required: [true, "Emaail is required"],
      validate: {
        validator: (emailValue) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue),
        message: (props) => `${props.value} is invalid`,
      },
      unique: true,
      lowercase: true,
    },
    pass: {
      type: String,
      required: true,
      validate: {
        validator: (passValue) =>
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,16}$/.test(
            passValue
          ),
        message: (props) =>
          `${props.value} is not valid. Password Should contains atleast one upperCase, one lowerCase, one digit, one special character and minimum 6 to maximum 16 characters`,
      },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

userSchema.pre("save", function (next) {
  if (this.isModified("pass")) {
    const salt = bcrypt.genSaltSync(10);
    this.pass = bcrypt.hashSync(this.pass, salt);
  }
  next();
});

module.exports = mongoose.model("userModel", userSchema, "users");
console.log("User model is working");
