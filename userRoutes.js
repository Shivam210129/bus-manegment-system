const express = require("express");
const router = express.Router();

const {
  addUser,
  getUsers
} = require("../controllers/userController");

router.post("/users", addUser);
router.get("/users", getUsers);

module.exports = router;