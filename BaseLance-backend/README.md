# 🚀 BaseLance - Onchain Job Marketplace

A decentralized job marketplace built on Base blockchain where clients can post jobs and hire freelancers with USDC payments secured by smart contract escrow. Think Upwork/Fiverr, but fully onchain.

## 🎯 Features

### For Clients

- 💼 Post jobs with USDC budget
- 📋 Review freelancer proposals
- 🤝 Hire freelancers with escrow protection
- ✅ Approve work and release funds
- ⭐ Leave reviews for freelancers

### For Freelancers

- 🔍 Browse available jobs
- 📝 Submit proposals with custom rates
- 💰 Get paid in USDC automatically
- 🏆 Build onchain reputation
- 💳 Cash out to Naira or keep in wallet

### Smart Contract Features

- 🔒 **Escrow System** - Funds locked until work is approved
- 👤 **User Profiles** - Onchain identity for clients & freelancers
- 📊 **Reputation System** - Transparent reviews and ratings
- 💸 **USDC Payments** - Stablecoin payments for price stability

## 🛠 Tech Stack

### Smart Contracts

- **Solidity** ^0.8.0
- **Base Sepolia** Testnet
- **Remix IDE** for deployment

### Backend

- **Node.js** & **Express.js**
- **MongoDB** with Mongoose
- **Ethers.js** v6 for blockchain interaction
- **JWT** for authentication
- **Web3 Wallet Authentication** (Sign-in with Ethereum)

### Blockchain

- **Network**: Base Sepolia Testnet
- **Chain ID**: 84532
- **Token**: USDC (ERC20)

## 📁 Project Structure

```
├── contracts/                  # Smart Contracts
│   ├── UserProfile.sol        # User profile management
│   ├── JobMarketplace.sol     # Job posting & proposals
│   ├── Escrow.sol             # USDC escrow system
│   ├── Reputation.sol         # Reviews & ratings
│   └── MockUSDC.sol           # Test USDC token
│
└── backend/                    # Node.js Backend
    ├── src/
    │   ├── config/            # Database & Web3 config
    │   ├── controllers/       # Route handlers
    │   ├── middleware/        # Auth & validation
    │   ├── models/            # MongoDB schemas
    │   ├── routes/            # API routes
    │   ├── services/          # Blockchain event listeners
    │   └── app.js             # Express app
    ├── .env                   # Environment variables
    ├── server.js              # Server entry point
    └── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js v16+ and npm
- MongoDB (local or Atlas)
- MetaMask wallet
- Base Sepolia testnet ETH

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd decentra-work
```

### 2. Deploy Smart Contracts

#### Get Test Tokens

1. Add Base Sepolia to MetaMask:

   - Network: Base Sepolia
   - RPC: `https://sepolia.base.org`
   - Chain ID: `84532`
   - Currency: ETH

2. Get testnet ETH:
   - https://www.coinbase.com/faucets/base-ethereum-goerli-faucet
   - https://www.alchemy.com/faucets/base-sepolia

#### Deploy on Remix

1. Go to https://remix.ethereum.org
2. Create files for each contract in `contracts/` folder
3. Compile with Solidity 0.8.0+
4. Deploy in this order:

   - `MockUSDC.sol` (for testing)
   - `UserProfile.sol`
   - `Reputation.sol`
   - `JobMarketplace.sol`
   - `Escrow.sol` (pass MockUSDC address as constructor parameter)

5. **Save all deployed addresses!**

### 3. Setup Backend

#### Install Dependencies

```bash
cd backend
npm install
```

#### Configure Environment

Create `.env` file:

```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/job-marketplace
JWT_SECRET=your_super_secret_jwt_key_here

# Base Blockchain
RPC_URL=https://sepolia.base.org
CHAIN_ID=84532

# Deployed Contract Addresses
USER_PROFILE_ADDRESS=0x...
JOB_MARKETPLACE_ADDRESS=0x...
ESCROW_ADDRESS=0x...
REPUTATION_ADDRESS=0x...
USDC_ADDRESS=0x...
```

#### Start MongoDB

**Local MongoDB:**

```bash
# macOS
brew services start mongodb-community

# Ubuntu
sudo systemctl start mongodb
```

**Or use MongoDB Atlas:**

1. Create free cluster at https://www.mongodb.com/cloud/atlas
2. Get connection string
3. Update `MONGODB_URI` in `.env`

#### Start Server

```bash
# Development mode (auto-reload)
npm run dev

# Production mode
npm start
```

Server runs at: `http://localhost:5000`

### 4. Test the API

#### Health Check

```bash
curl http://localhost:5000/health
```

#### Get Nonce for Authentication

```bash
curl http://localhost:5000/api/auth/nonce/0xYourWalletAddress
```

#### Get All Jobs

```bash
curl http://localhost:5000/api/jobs
```

## 📡 API Endpoints

### Authentication

- `GET /api/auth/nonce/:walletAddress` - Get nonce for signing
- `POST /api/auth/login` - Login with signature

### User Profiles

- `GET /api/profile/:walletAddress` - Get user profile
- `PUT /api/profile` - Update profile (auth required)
- `GET /api/profile/freelancers` - Get all freelancers

### Jobs

- `POST /api/jobs` - Create job (auth required)
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:jobId` - Get job by ID
- `GET /api/jobs/client/:walletAddress` - Get client's jobs
- `GET /api/jobs/freelancer/:walletAddress` - Get freelancer's jobs
- `PUT /api/jobs/:jobId` - Update job status (auth required)

### Proposals

- `POST /api/proposals` - Submit proposal (auth required)
- `GET /api/proposals/job/:jobId` - Get proposals for job
- `GET /api/proposals/freelancer/:walletAddress` - Get freelancer's proposals
- `PUT /api/proposals/:proposalId` - Update proposal status (auth required)

### Escrow

- `GET /api/escrow/job/:jobId` - Get escrow details for job

## 🔐 Authentication Flow

1. **Request Nonce**

   ```javascript
   GET /api/auth/nonce/:walletAddress
   Response: { "nonce": "abc123..." }
   ```

2. **Sign Message with MetaMask**

   ```javascript
   const message = `Sign this message to authenticate: ${nonce}`;
   const signature = await signer.signMessage(message);
   ```

3. **Login**

   ```javascript
   POST /api/auth/login
   Body: { "walletAddress": "0x...", "signature": "0x..." }
   Response: { "token": "jwt_token...", "user": {...} }
   ```

4. **Use Token**
   ```javascript
   Headers: { "Authorization": "Bearer jwt_token..." }
   ```

## 💼 User Flow Examples

### Client Posts a Job

```javascript
// 1. Post to blockchain
const tx = await jobMarketplaceContract.postJob(
  "Build a DeFi Dashboard",
  "Need a React developer...",
  ethers.parseUnits("500", 6) // 500 USDC
);
const receipt = await tx.wait();

// 2. Save to backend
await fetch("http://localhost:5000/api/jobs", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    jobId: receipt.logs[0].args.jobId.toString(),
    title: "Build a DeFi Dashboard",
    description: "Need a React developer...",
    budget: "500000000", // 500 USDC (6 decimals)
    txHash: receipt.hash,
  }),
});
```

### Freelancer Submits Proposal

```javascript
// 1. Submit to blockchain
const tx = await jobMarketplaceContract.submitProposal(
  jobId,
  "I have 5 years experience...",
  ethers.parseUnits("450", 6) // 450 USDC
);
await tx.wait();

// 2. Save to backend
await fetch("http://localhost:5000/api/proposals", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    jobId: jobId,
    coverLetter: "I have 5 years experience...",
    proposedBudget: "450000000",
    txHash: receipt.hash,
  }),
});
```

### Client Creates Escrow & Hires

```javascript
// 1. Approve USDC spending
const usdcContract = new ethers.Contract(USDC_ADDRESS, USDC_ABI, signer);
await usdcContract.approve(ESCROW_ADDRESS, amount);

// 2. Create escrow
const tx = await escrowContract.createEscrow(jobId, freelancerAddress, amount);
await tx.wait();

// 3. Hire freelancer
await jobMarketplaceContract.hireFreelancer(jobId, freelancerAddress);
```

### Client Releases Funds

```javascript
// Get escrow ID for job
const escrow = await escrowContract.getEscrowByJobId(jobId);

// Release funds to freelancer
const tx = await escrowContract.releaseFunds(escrow.escrowId);
await tx.wait();
```

## 🔄 Blockchain Event Syncing

The backend automatically syncs blockchain events to MongoDB using polling (every 15 seconds):

- ✅ **JobPosted** - New jobs added to database
- ✅ **ProposalSubmitted** - Proposals saved
- ✅ **FreelancerHired** - Job & proposal updated
- ✅ **FundsReleased** - Job marked as completed

## 🐛 Troubleshooting

### MongoDB Connection Error

```bash
# Check if MongoDB is running
mongosh
# or
mongo
```

### CORS Error

Update `src/app.js`:

```javascript
app.use(
  cors({
    origin: "http://localhost:3000", // Your frontend URL
  })
);
```

### RPC Rate Limiting

For production, use Alchemy or QuickNode instead of public RPC:

```bash
# Get free API from https://www.alchemy.com
RPC_URL=https://base-sepolia.g.alchemy.com/v2/YOUR-API-KEY
```

### Contract Not Found Error

- Double-check contract addresses in `.env`
- Verify contracts are deployed on Base Sepolia
- Check network in MetaMask

## 📦 Deployment

### Backend Deployment (Railway)

```bash
npm i -g @railway/cli
railway login
railway init
railway up
```

### Backend Deployment (Render)

1. Connect GitHub repo
2. Create Web Service
3. Add environment variables
4. Deploy

### Frontend Integration

Set API base URL in your frontend:

```javascript
const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";
```

## 🧪 Testing with Mock USDC

For testing, mint free USDC:

```javascript
const mockUSDC = new ethers.Contract(USDC_ADDRESS, MOCK_USDC_ABI, signer);
await mockUSDC.mint(ethers.parseUnits("10000", 6)); // Mint 10,000 USDC
```

## 📄 Smart Contract Addresses (Base Sepolia)

After deployment, update these:

- UserProfile: `0x...`
- JobMarketplace: `0x...`
- Escrow: `0x...`
- Reputation: `0x...`
- MockUSDC: `0x...`

Verify contracts on BaseScan: https://sepolia.basescan.org

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

MIT License - feel free to use for your hackathon!

## 🙏 Acknowledgments

- Base blockchain for fast, cheap transactions
- Remix IDE for easy contract deployment
- Ethers.js for blockchain interaction
- MongoDB for flexible data storage

## 📞 Support

For issues or questions:

- Open an issue on GitHub
- Check the troubleshooting section
- Review API documentation

---

**Built with ❤️ for Base Hackathon**

_Empowering the future of decentralized work_
