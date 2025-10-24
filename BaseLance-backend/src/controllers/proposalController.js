const Proposal = require('../models/Proposal');

// Create proposal
exports.createProposal = async (req, res) => {
  try {
    const { jobId, coverLetter, proposedBudget, txHash } = req.body;
    
    const proposal = new Proposal({
      jobId,
      freelancer: req.user.walletAddress,
      coverLetter,
      proposedBudget,
      txHash
    });
    
    await proposal.save();
    res.status(201).json(proposal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get proposals by job
exports.getProposalsByJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const proposals = await Proposal.find({ jobId: parseInt(jobId) }).sort({ createdAt: -1 });
    res.json(proposals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get proposals by freelancer
exports.getProposalsByFreelancer = async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const proposals = await Proposal.find({ freelancer: walletAddress.toLowerCase() }).sort({ createdAt: -1 });
    res.json(proposals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update proposal status
exports.updateProposalStatus = async (req, res) => {
  try {
    const { proposalId } = req.params;
    const { status } = req.body;
    
    const proposal = await Proposal.findByIdAndUpdate(
      proposalId,
      { status },
      { new: true }
    );
    
    res.json(proposal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};