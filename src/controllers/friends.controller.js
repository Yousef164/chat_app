const friendsModel = require("../models/friendsModel");
const verifyToken = require("../config/verifyToken");

exports.getAllFriends = (req, res, next) => {
  const decoded = verifyToken(req);
  friendsModel
    .getAllFriends(decoded.userId)
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => next(err));
};

exports.deleteFriend = (req, res, next) => {
  friendsModel
    .deleteFriend(req.params.id)
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => next(err));
};
