const jwt = require("jsonwebtoken");
const { jwtSecret } = require("../config/env");

exports.verifyJWT = (token) => {
  try {
    return jwt.verify(token, jwtSecret);
  } catch (err) {
    return null;
  }
};