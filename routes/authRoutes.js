// routes/authRoutes.js
const express = require("express");
const {
    getRegister, postRegister,
    getLogin, postLogin,
    logout,
    getProfile
} = require("../controllers/authController");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.get("/register", getRegister);
router.post("/register", postRegister);
router.get("/login", getLogin);
router.post("/login", postLogin);
router.get("/logout", logout);
router.get("/profile", requireAuth, getProfile);

module.exports = router;