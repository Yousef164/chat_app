const homeModel = require("../models/homeModel");

exports.getAllUsers = (req, res, next) => {
  const search = req.query.search || "";
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const skip = (page - 1) * limit;

  homeModel
    .getAllUsers(search, page, limit, skip)
    .then((result) => {
      res.status(200).json(result);
    })
    .catch((err) => {
      next(err);
    });
};
