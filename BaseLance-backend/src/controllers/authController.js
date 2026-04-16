const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');
const { verifySignature } = require('../middleware/auth');

// Get nonce for wallet
exports.getNonce = async (req, res) => {
  try {
    const { walletAddress } = req.params;
    
    let user = await User.findOne({ walletAddress: walletAddress.toLowerCase() });
    
    if (!user) {
      const nonce = crypto.randomBytes(16).toString('hex');
      user = new User({
        walletAddress: walletAddress.toLowerCase(),
        nonce
      });
      await user.save();
    }
    
    res.json({ nonce: user.nonce });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Verify signature and login
exports.login = async (req, res) => {
  try {
    const { walletAddress, signature } = req.body;
    
    const user = await User.findOne({ walletAddress: walletAddress.toLowerCase() });
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const message = `Sign this message to authenticate: ${user.nonce}`;
    const isValid = verifySignature(message, signature, walletAddress);
    
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid signature' });
    }
    
    // Generate new nonce
    user.nonce = crypto.randomBytes(16).toString('hex');
    await user.save();
    
    // Generate JWT
    const token = jwt.sign(
      { walletAddress: user.walletAddress },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.json({ token, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
