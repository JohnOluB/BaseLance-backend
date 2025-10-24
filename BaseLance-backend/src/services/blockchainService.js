const { contracts, provider } = require('../config/web3');
const Job = require('../models/Job');
const Proposal = require('../models/Proposal');

let lastProcessedBlock = 0;

// Poll for new events every 15 seconds
const pollForEvents = async () => {
  try {
    const currentBlock = await provider.getBlockNumber();
    
    if (lastProcessedBlock === 0) {
      // Start from 100 blocks ago on first run
      lastProcessedBlock = currentBlock - 100;
    }
    
    if (currentBlock <= lastProcessedBlock) {
      return; // No new blocks
    }
    
    console.log(`Checking blocks ${lastProcessedBlock} to ${currentBlock}`);
    
    // Get JobPosted events
    const jobFilter = contracts.jobMarketplace.filters.JobPosted();
    const jobEvents = await contracts.jobMarketplace.queryFilter(
      jobFilter,
      lastProcessedBlock,
      currentBlock
    );
    
    for (const event of jobEvents) {
      await handleJobPosted(event);
    }
    
    // Get ProposalSubmitted events
    const proposalFilter = contracts.jobMarketplace.filters.ProposalSubmitted();
    const proposalEvents = await contracts.jobMarketplace.queryFilter(
      proposalFilter,
      lastProcessedBlock,
      currentBlock
    );
    
    for (const event of proposalEvents) {
      await handleProposalSubmitted(event);
    }
    
    // Get FreelancerHired events
    const hiredFilter = contracts.jobMarketplace.filters.FreelancerHired();
    const hiredEvents = await contracts.jobMarketplace.queryFilter(
      hiredFilter,
      lastProcessedBlock,
      currentBlock
    );
    
    for (const event of hiredEvents) {
      await handleFreelancerHired(event);
    }
    
    // Get FundsReleased events
    const releasedFilter = contracts.escrow.filters.FundsReleased();
    const releasedEvents = await contracts.escrow.queryFilter(
      releasedFilter,
      lastProcessedBlock,
      currentBlock
    );
    
    for (const event of releasedEvents) {
      await handleFundsReleased(event);
    }
    
    lastProcessedBlock = currentBlock;
    
  } catch (error) {
    console.error('Error polling for events:', error.message);
  }
};

const handleJobPosted = async (event) => {
  try {
    const jobId = event.args.jobId.toString();
    
    // Check if already exists
    const existing = await Job.findOne({ jobId });
    if (existing) return;
    
    const jobDetails = await contracts.jobMarketplace.getJob(jobId);
    
    const job = new Job({
      jobId,
      client: jobDetails.client.toLowerCase(),
      title: jobDetails.title,
      description: jobDetails.description,
      budget: jobDetails.budget.toString(),
      txHash: event.transactionHash
    });
    
    await job.save();
    console.log('✅ Job saved:', jobId);
  } catch (error) {
    console.error('Error handling JobPosted:', error.message);
  }
};

const handleProposalSubmitted = async (event) => {
  try {
    const jobId = event.args.jobId.toString();
    const freelancer = event.args.freelancer.toLowerCase();
    
    // Check if already exists
    const existing = await Proposal.findOne({ jobId, freelancer });
    if (existing) return;
    
    const proposals = await contracts.jobMarketplace.getJobProposals(jobId);
    const proposal = proposals.find(p => p.freelancer.toLowerCase() === freelancer);
    
    if (proposal) {
      const newProposal = new Proposal({
        jobId,
        freelancer,
        coverLetter: proposal.coverLetter,
        proposedBudget: proposal.proposedBudget.toString(),
        txHash: event.transactionHash
      });
      
      await newProposal.save();
      console.log('✅ Proposal saved:', jobId, freelancer);
    }
  } catch (error) {
    console.error('Error handling ProposalSubmitted:', error.message);
  }
};

const handleFreelancerHired = async (event) => {
  try {
    const jobId = event.args.jobId.toString();
    const freelancer = event.args.freelancer.toLowerCase();
    
    await Job.findOneAndUpdate(
      { jobId },
      { freelancer }
    );
    
    await Proposal.findOneAndUpdate(
      { jobId, freelancer },
      { status: 'accepted' }
    );
    
    console.log('✅ Freelancer hired updated:', jobId);
  } catch (error) {
    console.error('Error handling FreelancerHired:', error.message);
  }
};

const handleFundsReleased = async (event) => {
  try {
    const escrowId = event.args.escrowId.toString();
    const escrow = await contracts.escrow.getEscrow(escrowId);
    const jobId = escrow.jobId.toString();
    
    await Job.findOneAndUpdate(
      { jobId },
      { isCompleted: true, isActive: false }
    );
    
    console.log('✅ Job completed:', jobId);
  } catch (error) {
    console.error('Error handling FundsReleased:', error.message);
  }
};

// Start polling every 15 seconds
const startBlockchainPolling = () => {
  console.log('🔄 Starting blockchain event polling (every 15 seconds)...');
  setInterval(pollForEvents, 120000); // Poll every 15 seconds
  pollForEvents(); // Run immediately on start
};

module.exports = { startBlockchainPolling };