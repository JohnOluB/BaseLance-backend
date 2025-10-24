const express = require("express");
const router = express.Router();
const authController = require("../controllers/authCotroler");

router.get("/nonce/:walletAddress", authController.getNonce);
router.post("/login", authController.login);

module.exports = router;
