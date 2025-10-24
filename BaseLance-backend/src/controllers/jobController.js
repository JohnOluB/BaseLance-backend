const Job = require('../models/Job');
const { contracts } = require('../config/web3');

// Create job (save to DB after blockchain tx)
exports.createJob = async (req, res) => {
  try {
    const { jobId, title, description, budget, txHash } = req.body;
    
    const job = new Job({
      jobId,
      client: req.user.walletAddress,
      title,
      description,
      budget,
      txHash
    });
    
    await job.save();
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all jobs
exports.getAllJobs = async (req, res) => {
  try {
    const { isActive } = req.query;
    const filter = isActive ? { isActive: true } : {};
    
    const jobs = await Job.find(filter).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get job by ID
exports.getJobById = async (req, res) => {
  try {
    const { jobId } = req.params;
    const job = await Job.findOne({ jobId: parseInt(jobId) });
    
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }
    
    res.json(job);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get jobs by client
exports.getJobsByClient = async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const jobs = await Job.find({ client: walletAddress.toLowerCase() }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get jobs by freelancer
exports.getJobsByFreelancer = async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const jobs = await Job.find({ freelancer: walletAddress.toLowerCase() }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update job status
exports.updateJobStatus = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { isCompleted, freelancer } = req.body;
    
    const job = await Job.findOneAndUpdate(
      { jobId: parseInt(jobId) },
      { isCompleted, freelancer: freelancer?.toLowerCase() },
      { new: true }
    );
    
    res.json(job);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};