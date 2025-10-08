const router = require("express").Router();

const profileUsers = require("../controllers/profileUsers.controller");

router
  .get("/getUser/:id", profileUsers.getUser)
  .put("/add/:id",     profileUsers.addUser)
  .put("/accept/:id", profileUsers.acceptAdd)
  .put("/reject/:id", profileUsers.rejectAdd)
  .put("/cancel/:id", profileUsers.cancelAdd)
  .delete("/delete/:id", profileUsers.deleteUser);

module.exports = router;
