const express = require("express");
const router = express.Router();
const profileController = require("../controllers/profileController");
const { auth } = require("../middleware/auth");

router.get("/freelancers", profileController.getFreelancers);
router.get("/:walletAddress", profileController.getProfile);
router.put("/", auth, profileController.updateProfile);

module.exports = router;
