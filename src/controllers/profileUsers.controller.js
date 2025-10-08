const profileUsersModel = require("../models/profileUsersModel");
const verifyToken = require("../config/verifyToken");

function userId(decoded) {
  return decoded.userId;
}

exports.getUser = (req, res, next) => {
  profileUsersModel
    .getUser(req.params.id, userId(verifyToken(req)))
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => next(err));
};

exports.addUser = (req, res, next) => {
  profileUsersModel
    .addUser(req.params.id, userId(verifyToken(req)))
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => next(err));
};

exports.deleteUser = (req, res, next) => {
  profileUsersModel
    .deleteUser(req.params.id, userId(verifyToken(req)))
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => next(err));
};

exports.acceptAdd = (req, res, next) => {
  profileUsersModel
    .acceptAdd(req.params.id, userId(verifyToken(req)))
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => next(err));
};

exports.rejectAdd = (req, res, next) => {
  profileUsersModel
    .rejectAdd(req.params.id, userId(verifyToken(req)))
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => next(err));
};

exports.cancelAdd = (req, res, next) => {
  profileUsersModel
    .cancelAdd(req.params.id, userId(verifyToken(req)))
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => next(err));
};
