const { ethers } = require('ethers');

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

const userProfileABI = [
		{
			"anonymous": false,
			"inputs": [
				{
					"indexed": true,
					"internalType": "address",
					"name": "user",
					"type": "address"
				},
				{
					"indexed": false,
					"internalType": "bool",
					"name": "isFreelancer",
					"type": "bool"
				}
			],
			"name": "ProfileCreated",
			"type": "event"
		},
		{
			"anonymous": false,
			"inputs": [
				{
					"indexed": true,
					"internalType": "address",
					"name": "user",
					"type": "address"
				}
			],
			"name": "ProfileUpdated",
			"type": "event"
		},
		{
			"inputs": [
				{
					"internalType": "string",
					"name": "_name",
					"type": "string"
				},
				{
					"internalType": "string",
					"name": "_bio",
					"type": "string"
				},
				{
					"internalType": "string",
					"name": "_skills",
					"type": "string"
				},
				{
					"internalType": "string",
					"name": "_portfolio",
					"type": "string"
				},
				{
					"internalType": "uint256",
					"name": "_hourlyRate",
					"type": "uint256"
				},
				{
					"internalType": "bool",
					"name": "_isFreelancer",
					"type": "bool"
				}
			],
			"name": "createProfile",
			"outputs": [],
			"stateMutability": "nonpayable",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "_user",
					"type": "address"
				}
			],
			"name": "getProfile",
			"outputs": [
				{
					"components": [
						{
							"internalType": "string",
							"name": "name",
							"type": "string"
						},
						{
							"internalType": "string",
							"name": "bio",
							"type": "string"
						},
						{
							"internalType": "string",
							"name": "skills",
							"type": "string"
						},
						{
							"internalType": "string",
							"name": "portfolio",
							"type": "string"
						},
						{
							"internalType": "uint256",
							"name": "hourlyRate",
							"type": "uint256"
						},
						{
							"internalType": "bool",
							"name": "isFreelancer",
							"type": "bool"
						},
						{
							"internalType": "bool",
							"name": "exists",
							"type": "bool"
						}
					],
					"internalType": "struct UserProfile.Profile",
					"name": "",
					"type": "tuple"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "address",
					"name": "",
					"type": "address"
				}
			],
			"name": "profiles",
			"outputs": [
				{
					"internalType": "string",
					"name": "name",
					"type": "string"
				},
				{
					"internalType": "string",
					"name": "bio",
					"type": "string"
				},
				{
					"internalType": "string",
					"name": "skills",
					"type": "string"
				},
				{
					"internalType": "string",
					"name": "portfolio",
					"type": "string"
				},
				{
					"internalType": "uint256",
					"name": "hourlyRate",
					"type": "uint256"
				},
				{
					"internalType": "bool",
					"name": "isFreelancer",
					"type": "bool"
				},
				{
					"internalType": "bool",
					"name": "exists",
					"type": "bool"
				}
			],
			"stateMutability": "view",
			"type": "function"
		},
		{
			"inputs": [
				{
					"internalType": "string",
					"name": "_name",
					"type": "string"
				},
				{
					"internalType": "string",
					"name": "_bio",
					"type": "string"
				},
				{
					"internalType": "string",
					"name": "_skills",
					"type": "string"
				},
				{
					"internalType": "string",
					"name": "_portfolio",
					"type": "string"
				},
				{
					"internalType": "uint256",
					"name": "_hourlyRate",
					"type": "uint256"
				}
			],
			"name": "updateProfile",
			"outputs": [],
			"stateMutability": "nonpayable",
			"type": "function"
		}
	]

const jobMarketplaceABI = [
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "jobId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "freelancer",
                "type": "address"
            }
        ],
        "name": "FreelancerHired",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "jobId",
                "type": "uint256"
            }
        ],
        "name": "JobCompleted",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "jobId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "client",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "budget",
                "type": "uint256"
            }
        ],
        "name": "JobPosted",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "jobId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "freelancer",
                "type": "address"
            }
        ],
        "name": "ProposalSubmitted",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_jobId",
                "type": "uint256"
            }
        ],
        "name": "getJob",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "uint256",
                        "name": "id",
                        "type": "uint256"
                    },
                    {
                        "internalType": "address",
                        "name": "client",
                        "type": "address"
                    },
                    {
                        "internalType": "string",
                        "name": "title",
                        "type": "string"
                    },
                    {
                        "internalType": "string",
                        "name": "description",
                        "type": "string"
                    },
                    {
                        "internalType": "uint256",
                        "name": "budget",
                        "type": "uint256"
                    },
                    {
                        "internalType": "address",
                        "name": "freelancer",
                        "type": "address"
                    },
                    {
                        "internalType": "bool",
                        "name": "isActive",
                        "type": "bool"
                    },
                    {
                        "internalType": "bool",
                        "name": "isCompleted",
                        "type": "bool"
                    },
                    {
                        "internalType": "uint256",
                        "name": "createdAt",
                        "type": "uint256"
                    }
                ],
                "internalType": "struct JobMarketplace.Job",
                "name": "",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_jobId",
                "type": "uint256"
            }
        ],
        "name": "getJobProposals",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "uint256",
                        "name": "jobId",
                        "type": "uint256"
                    },
                    {
                        "internalType": "address",
                        "name": "freelancer",
                        "type": "address"
                    },
                    {
                        "internalType": "string",
                        "name": "coverLetter",
                        "type": "string"
                    },
                    {
                        "internalType": "uint256",
                        "name": "proposedBudget",
                        "type": "uint256"
                    },
                    {
                        "internalType": "uint256",
                        "name": "timestamp",
                        "type": "uint256"
                    }
                ],
                "internalType": "struct JobMarketplace.Proposal[]",
                "name": "",
                "type": "tuple[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_jobId",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "_freelancer",
                "type": "address"
            }
        ],
        "name": "hireFreelancer",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "jobCounter",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "jobProposals",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "jobId",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "freelancer",
                "type": "address"
            },
            {
                "internalType": "string",
                "name": "coverLetter",
                "type": "string"
            },
            {
                "internalType": "uint256",
                "name": "proposedBudget",
                "type": "uint256"
            },
            {
                "internalType": "uint256",
                "name": "timestamp",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "jobs",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "id",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "client",
                "type": "address"
            },
            {
                "internalType": "string",
                "name": "title",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "description",
                "type": "string"
            },
            {
                "internalType": "uint256",
                "name": "budget",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "freelancer",
                "type": "address"
            },
            {
                "internalType": "bool",
                "name": "isActive",
                "type": "bool"
            },
            {
                "internalType": "bool",
                "name": "isCompleted",
                "type": "bool"
            },
            {
                "internalType": "uint256",
                "name": "createdAt",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "string",
                "name": "_title",
                "type": "string"
            },
            {
                "internalType": "string",
                "name": "_description",
                "type": "string"
            },
            {
                "internalType": "uint256",
                "name": "_budget",
                "type": "uint256"
            }
        ],
        "name": "postJob",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_jobId",
                "type": "uint256"
            },
            {
                "internalType": "string",
                "name": "_coverLetter",
                "type": "string"
            },
            {
                "internalType": "uint256",
                "name": "_proposedBudget",
                "type": "uint256"
            }
        ],
        "name": "submitProposal",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }
]

const escrowABI = [
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_usdcToken",
                "type": "address"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "escrowId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "jobId",
                "type": "uint256"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "EscrowCreated",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "escrowId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "client",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "FundsRefunded",
        "type": "event"
    },
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "escrowId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "freelancer",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            }
        ],
        "name": "FundsReleased",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_jobId",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "_freelancer",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "_amount",
                "type": "uint256"
            }
        ],
        "name": "createEscrow",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "escrowCounter",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "escrows",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "jobId",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "client",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "freelancer",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "amount",
                "type": "uint256"
            },
            {
                "internalType": "bool",
                "name": "isReleased",
                "type": "bool"
            },
            {
                "internalType": "bool",
                "name": "isRefunded",
                "type": "bool"
            },
            {
                "internalType": "uint256",
                "name": "createdAt",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_escrowId",
                "type": "uint256"
            }
        ],
        "name": "getEscrow",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "uint256",
                        "name": "jobId",
                        "type": "uint256"
                    },
                    {
                        "internalType": "address",
                        "name": "client",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "freelancer",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "amount",
                        "type": "uint256"
                    },
                    {
                        "internalType": "bool",
                        "name": "isReleased",
                        "type": "bool"
                    },
                    {
                        "internalType": "bool",
                        "name": "isRefunded",
                        "type": "bool"
                    },
                    {
                        "internalType": "uint256",
                        "name": "createdAt",
                        "type": "uint256"
                    }
                ],
                "internalType": "struct Escrow.EscrowData",
                "name": "",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_jobId",
                "type": "uint256"
            }
        ],
        "name": "getEscrowByJobId",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "uint256",
                        "name": "jobId",
                        "type": "uint256"
                    },
                    {
                        "internalType": "address",
                        "name": "client",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "freelancer",
                        "type": "address"
                    },
                    {
                        "internalType": "uint256",
                        "name": "amount",
                        "type": "uint256"
                    },
                    {
                        "internalType": "bool",
                        "name": "isReleased",
                        "type": "bool"
                    },
                    {
                        "internalType": "bool",
                        "name": "isRefunded",
                        "type": "bool"
                    },
                    {
                        "internalType": "uint256",
                        "name": "createdAt",
                        "type": "uint256"
                    }
                ],
                "internalType": "struct Escrow.EscrowData",
                "name": "",
                "type": "tuple"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "jobToEscrow",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_escrowId",
                "type": "uint256"
            }
        ],
        "name": "refundFunds",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_escrowId",
                "type": "uint256"
            }
        ],
        "name": "releaseFunds",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "usdcToken",
        "outputs": [
            {
                "internalType": "contract IERC20",
                "name": "",
                "type": "address"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
]

const reputationABI = [
    {
        "anonymous": false,
        "inputs": [
            {
                "indexed": true,
                "internalType": "uint256",
                "name": "jobId",
                "type": "uint256"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "reviewer",
                "type": "address"
            },
            {
                "indexed": true,
                "internalType": "address",
                "name": "reviewee",
                "type": "address"
            },
            {
                "indexed": false,
                "internalType": "uint8",
                "name": "rating",
                "type": "uint8"
            }
        ],
        "name": "ReviewSubmitted",
        "type": "event"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_user",
                "type": "address"
            }
        ],
        "name": "getAverageRating",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_user",
                "type": "address"
            }
        ],
        "name": "getReviewCount",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "_user",
                "type": "address"
            }
        ],
        "name": "getUserReviews",
        "outputs": [
            {
                "components": [
                    {
                        "internalType": "uint256",
                        "name": "jobId",
                        "type": "uint256"
                    },
                    {
                        "internalType": "address",
                        "name": "reviewer",
                        "type": "address"
                    },
                    {
                        "internalType": "address",
                        "name": "reviewee",
                        "type": "address"
                    },
                    {
                        "internalType": "uint8",
                        "name": "rating",
                        "type": "uint8"
                    },
                    {
                        "internalType": "string",
                        "name": "comment",
                        "type": "string"
                    },
                    {
                        "internalType": "uint256",
                        "name": "timestamp",
                        "type": "uint256"
                    }
                ],
                "internalType": "struct Reputation.Review[]",
                "name": "",
                "type": "tuple[]"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "jobReviewed",
        "outputs": [
            {
                "internalType": "bool",
                "name": "",
                "type": "bool"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "name": "reviewCount",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "uint256",
                "name": "_jobId",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "_reviewee",
                "type": "address"
            },
            {
                "internalType": "uint8",
                "name": "_rating",
                "type": "uint8"
            },
            {
                "internalType": "string",
                "name": "_comment",
                "type": "string"
            }
        ],
        "name": "submitReview",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            }
        ],
        "name": "totalRatings",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [
            {
                "internalType": "address",
                "name": "",
                "type": "address"
            },
            {
                "internalType": "uint256",
                "name": "",
                "type": "uint256"
            }
        ],
        "name": "userReviews",
        "outputs": [
            {
                "internalType": "uint256",
                "name": "jobId",
                "type": "uint256"
            },
            {
                "internalType": "address",
                "name": "reviewer",
                "type": "address"
            },
            {
                "internalType": "address",
                "name": "reviewee",
                "type": "address"
            },
            {
                "internalType": "uint8",
                "name": "rating",
                "type": "uint8"
            },
            {
                "internalType": "string",
                "name": "comment",
                "type": "string"
            },
            {
                "internalType": "uint256",
                "name": "timestamp",
                "type": "uint256"
            }
        ],
        "stateMutability": "view",
        "type": "function"
    }
] 

const contracts = {
    userProfile: new ethers.Contract(process.env.USER_PROFILE_ADDRESS, userProfileABI, provider),
    jobMarketplace: new ethers.Contract(process.env.JOB_MARKETPLACE_ADDRESS, jobMarketplaceABI, provider),
    escrow: new ethers.Contract(process.env.ESCROW_ADDRESS, escrowABI, provider),
    reputation: new ethers.Contract(process.env.REPUTATION_ADDRESS, reputationABI, provider)
};

module.exports = { provider, contracts };