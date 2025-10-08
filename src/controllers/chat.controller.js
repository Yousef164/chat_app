const chatModel = require("../models/chatModel");
const verifyToken = require("../config/verifyToken");

exports.getUser = (req, res, next) => {
  chatModel
    .getUser(req.params.id, verifyToken(req).userId)
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => next(err));
};
