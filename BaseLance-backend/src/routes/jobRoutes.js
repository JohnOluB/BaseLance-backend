const express = require("express");
const router = express.Router();
const jobController = require("../controllers/jobController");
const { auth } = require("../middleware/auth");

router.post("/", auth, jobController.createJob);
router.get("/", jobController.getAllJobs);
router.get("/:jobId", jobController.getJobById);
router.get("/client/:walletAddress", jobController.getJobsByClient);
router.get("/freelancer/:walletAddress", jobController.getJobsByFreelancer);
router.put("/:jobId", auth, jobController.updateJobStatus);

module.exports = router;
