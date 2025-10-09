const jwt = require("jsonwebtoken");
const User = require("./schemas/userSchema");

const { jwtSecret } = require("../config/env")

const throwError = (err) => {
  throw { message: err.message, status: err.status };
};

exports.addUser = async (data) => {
  try {
    const existingUser = await User.findOne({ phoneNumber: data.phoneNumber });
    if (existingUser) {
      throw { message: "This user exists", status: 400 };
    } else {
      const newUser = new User(data);
      await newUser.save();
      return { message: "User created successfully" };
    }
  } catch (err) {
    throwError(err);
  }
};

exports.login = async (data) => {
  try {
    const existingUser = await User.findOne({ phoneNumber: data.phoneNumber });
    if (existingUser) {
      const token = jwt.sign({ userId: existingUser._id }, jwtSecret, { expiresIn: "1h" });
      return { message: "Login successful", token: token };
    } else {
      if(!existingUser) {
        throw {message: "Enter your phone number"}
      }
      throw { message: "Sorry user is not exist" };
    }
  } catch (err) {
    throwError(err);
  }
};
