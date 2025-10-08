const authModel = require("../models/authModel");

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
