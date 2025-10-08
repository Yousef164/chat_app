const router = require("express").Router();

const chatController = require("../controllers/chat.controller");

router
  .get("/:id", chatController.getUser);

module.exports = router;
