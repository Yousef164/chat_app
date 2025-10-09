const jwt = require("jsonwebtoken")

const authModel = require("../models/authModel");
const { jwtSecret } = require("../config/env");

exports.signup = (req, res, next) => {
  authModel
    .addUser(req.body)
    .then((result) => {
      res.status(201).json(result);
    })
    .catch((err) => {
      next(err);
    });
};

exports.login = (req, res, next) => {
  authModel
    .login(req.body)
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => {
      next(err);
    });
};

exports.googleLogin = (req, res, next) => {
  const payload = {
    id: req.user._id
  }
  const token = jwt.sign(payload, jwtSecret);
  res.status(200).json({ token: token, user: req.user });
}
