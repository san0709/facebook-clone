const express = require("express");
const router = express.Router();
const {
    registerUser,
    loginUser,
} = require("../controllers/authController");

router.post("/register", registerUser); // 👈 signup
router.post("/login", loginUser);       // 👈 login

module.exports = router;
