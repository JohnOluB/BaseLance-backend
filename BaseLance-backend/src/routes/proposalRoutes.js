const express = require("express");
const router = express.Router();
const proposalController = require("../controllers/proposalController");
const { auth } = require("../middleware/auth");

router.post("/", auth, proposalController.createProposal);
router.get("/job/:jobId", proposalController.getProposalsByJob);
router.get(
  "/freelancer/:walletAddress",
  proposalController.getProposalsByFreelancer
);
router.put("/:proposalId", auth, proposalController.updateProposalStatus);

module.exports = router;
