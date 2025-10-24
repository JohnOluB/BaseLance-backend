const express = require("express");
const router = express.Router();
const escrowController = require("../controllers/escrowController");

router.get("/job/:jobId", escrowController.getEscrowByJobId);

module.exports = router;
