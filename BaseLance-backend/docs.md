# Job Marketplace Backend

Onchain job marketplace backend built with Node.js, Express, MongoDB, and Ethers.js for Base blockchain.

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/job-marketplace
JWT_SECRET=your_jwt_secret_key_here

# Base Blockchain
RPC_URL=https://sepolia.base.org
CHAIN_ID=84532

# Contract Addresses (Update after deployment)
USER_PROFILE_ADDRESS=0x...
JOB_MARKETPLACE_ADDRESS=0x...
ESCROW_ADDRESS=0x...
REPUTATION_ADDRESS=0x...
USDC_ADDRESS=0x...
```

### 3. Install and Start MongoDB

```bash
# On macOS
brew install mongodb-community
brew services start mongodb-community

# On Ubuntu
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### 4. Deploy Smart Contracts

1. Deploy all contracts to Base Sepolia using Remix
2. Copy contract addresses to `.env` file
3. Get Base Sepolia USDC address from faucet

### 5. Start the Server

```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication

- `GET /api/auth/nonce/:walletAddress` - Get nonce for wallet
- `POST /api/auth/login` - Login with signature

### Profile

- `GET /api/profile/:walletAddress` - Get user profile
- `PUT /api/profile` - Update profile (auth required)
- `GET /api/profile/freelancers` - Get all freelancers

### Jobs

- `POST /api/jobs` - Create job (auth required)
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:jobId` - Get job by ID
- `GET /api/jobs/client/:walletAddress` - Get jobs by client
- `GET /api/jobs/freelancer/:walletAddress` - Get jobs by freelancer
- `PUT /api/jobs/:jobId` - Update job status (auth required)

### Proposals

- `POST /api/proposals` - Submit proposal (auth required)
- `GET /api/proposals/job/:jobId` - Get proposals for a job
- `GET /api/proposals/freelancer/:walletAddress` - Get freelancer's proposals
- `PUT /api/proposals/:proposalId` - Update proposal status (auth required)

### Escrow

- `GET /api/escrow/job/:jobId` - Get escrow details for a job

## Authentication Flow

1. Frontend requests nonce: `GET /api/auth/nonce/:walletAddress`
2. User signs message with MetaMask: `Sign this message to authenticate: {nonce}`
3. Frontend sends signature: `POST /api/auth/login`
4. Backend verifies signature and returns JWT token
5. Use JWT token in Authorization header: `Bearer {token}`

## Blockchain Integration

The backend listens to smart contract events and syncs data to MongoDB:

- JobPosted
- ProposalSubmitted
- FreelancerHired
- FundsReleased

## Tech Stack

- **Node.js & Express** - Backend framework
- **MongoDB & Mongoose** - Database
- **Ethers.js** - Blockchain interaction
- **JWT** - Authentication
- **Base Blockchain** - Smart contracts deployment

## Testing

Test the API using Postman or curl:

```bash
# Get nonce
curl http://localhost:5000/api/auth/nonce/0xYourWalletAddress

# Health check
curl http://localhost:5000/health
```
