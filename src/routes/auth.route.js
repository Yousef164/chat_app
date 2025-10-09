const router = require("express").Router();

const passport = require("passport");
const authController = require("../controllers/auth.controller");
const addImage = require("../middlewares/uploadImage")

router
  .post("/signup", addImage, authController.signup)
  .post("/login", authController.login)
  .get("/google", passport.authenticate("google", { scope: ["profile"] }))
  .get("/google/callback", passport.authenticate("google", { session: false }), authController.googleLogin)

module.exports = router;
