const router = require("express").Router();

const friendsController = require("../controllers/friends.controller");

router
  .get("/", friendsController.getAllFriends)
  .delete("/:id", friendsController.deleteFriend);

module.exports = router;
