const { contracts } = require('../config/web3');

// Get escrow by job ID
exports.getEscrowByJobId = async (req, res) => {
  try {
    const { jobId } = req.params;
    
    const escrow = await contracts.escrow.getEscrowByJobId(jobId);
    
    res.json({
      jobId: escrow.jobId.toString(),
      client: escrow.client,
      freelancer: escrow.freelancer,
      amount: escrow.amount.toString(),
      isReleased: escrow.isReleased,
      isRefunded: escrow.isRefunded,
      createdAt: escrow.createdAt.toString()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};