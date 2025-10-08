const router = require("express").Router();

const authController = require("../controllers/auth.controller");
const addImage = require("../middlewares/uploadImage")

router
  .post("/signup", addImage, authController.signup)
  .post("/login", authController.login);

module.exports = router;
