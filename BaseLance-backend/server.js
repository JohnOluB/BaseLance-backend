require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/dbConfig");
const { startBlockchainPolling } = require("./src/services/blockchainService");

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Start blockchain event polling (works with public RPC)
startBlockchainPolling();

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}`);
});
