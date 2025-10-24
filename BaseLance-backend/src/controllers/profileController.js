const User = require('../models/User');

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const user = await User.findOne({ walletAddress: walletAddress.toLowerCase() });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, email, bio, skills, portfolio, hourlyRate, isFreelancer } = req.body;
    
    const user = await User.findOneAndUpdate(
      { walletAddress: req.user.walletAddress },
      {
        name,
        email,
        bio,
        skills,
        portfolio,
        hourlyRate,
        isFreelancer
      },
      { new: true }
    );
    
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all freelancers
exports.getFreelancers = async (req, res) => {
  try {
    const freelancers = await User.find({ isFreelancer: true });
    res.json(freelancers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};