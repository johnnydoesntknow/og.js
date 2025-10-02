import React, { useState, useEffect, useRef } from 'react';
import { PrivyProvider, usePrivy, useWallets } from '@privy-io/react-auth';
import { createPublicClient, createWalletClient, custom, http, defineChain } from 'viem';
import { sepolia } from 'viem/chains';
import logoImage from './assets/favicon.jpeg';
import badgeImage from './assets/badge.png'; 

// Environment variables for Vite
const ENV = {
  PRIVY_APP_ID: import.meta?.env?.VITE_PRIVY_APP_ID || 'YOUR_PRIVY_APP_ID',
  VIDEO_URL: import.meta?.env?.VITE_VIDEO_URL || '/src/assets/video.mp4',
  CONTRACT_ADDRESS: import.meta?.env?.VITE_CONTRACT_ADDRESS || '0xfea4962CBd4ed58642F6194902d928ddF57fCc32',
  RPC_URL: import.meta?.env?.VITE_RPC_URL || 'https://rpc.sepolia.org',
};

// OPN Chain configuration (keeping for future use)
const opnChain = defineChain({
  id: 984,
  name: 'OPN Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'OPN',
    symbol: 'OPN',
  },
  rpcUrls: {
    default: {
      http: ['https://testnet-rpc.iopn.tech'],
    },
    public: {
      http: ['https://testnet-rpc.iopn.tech'],
    },
  },
  blockExplorers: {
    default: { 
      name: 'OPN Testnet Explorer', 
      url: 'https://testnet.iopn.tech'
    },
  },
  testnet: true,
});

// Use Sepolia for testing
const currentChain = sepolia; // Switch back to opnChain when ready

// OGBadge Contract ABI - only the functions we need
const OG_BADGE_ABI = [
  {
    "inputs": [],
    "name": "claim",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "owner",
        "type": "address"
      }
    ],
    "name": "balanceOf",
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
    "inputs": [],
    "name": "claimOpen",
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
    "anonymous": false,
    "inputs": [
      {
        "indexed": true,
        "name": "to",
        "type": "address"
      },
      {
        "indexed": true,
        "name": "tokenId",
        "type": "uint256"
      }
    ],
    "name": "BadgeClaimed",
    "type": "event"
  }
];

// Error definitions from the contract
const CONTRACT_ERRORS = {
  'AlreadyClaimed': 'You have already claimed your OG Badge',
  'ClaimClosed': 'Claiming is not open yet. Please check back later',
  'Soulbound': 'This badge is soulbound and cannot be transferred',
};

// Blue Animated Background - Flowing squiggly lines
const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 1 }}>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="blue-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4105b6" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#7B328D" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#4105b6" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="blue-gradient-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7B328D" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#4105b6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#C15483" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        
        {/* Floating squiggly lines that move around the entire screen */}
        {[...Array(5)].map((_, i) => (
          <g key={i}>
            
            
            {/* Additional flowing ribbon */}
            <path
              d={`M ${100 - i * 8} ${20 + i * 5} 
                  C ${80 - i * 6} ${40 + i * 3}, ${60 - i * 4} ${30 - i * 2}, ${40 - i * 2} ${50 + i * 4}
                  S ${20 + i * 3} ${60 - i * 3}, ${-10 + i * 5} ${40 + i * 5}`}
              stroke="#4105b6"
              strokeWidth="0.1"
              fill="none"
              opacity="0.3"
            >
              {/* Circular movement pattern */}
              <animateTransform
                attributeName="transform"
                type="translate"
                values={`0,0; ${-30 + i * 6},${20 - i * 4}; ${20 - i * 5},${-30 + i * 6}; ${30 - i * 4},${10 + i * 3}; 0,0`}
                dur={`${35 + i * 4}s`}
                repeatCount="indefinite"
              />
              {/* Shape morphing */}
              <animate
                attributeName="d"
                values={`
                  M ${100 - i * 8} ${20 + i * 5} C ${80 - i * 6} ${40 + i * 3}, ${60 - i * 4} ${30 - i * 2}, ${40 - i * 2} ${50 + i * 4} S ${20 + i * 3} ${60 - i * 3}, ${-10 + i * 5} ${40 + i * 5};
                  M ${100 - i * 8} ${30 + i * 5} C ${85 - i * 6} ${20 + i * 3}, ${65 - i * 4} ${40 - i * 2}, ${45 - i * 2} ${30 + i * 4} S ${25 + i * 3} ${50 - i * 3}, ${-10 + i * 5} ${35 + i * 5};
                  M ${100 - i * 8} ${25 + i * 5} C ${75 - i * 6} ${50 + i * 3}, ${55 - i * 4} ${25 - i * 2}, ${35 - i * 2} ${55 + i * 4} S ${15 + i * 3} ${65 - i * 3}, ${-10 + i * 5} ${45 + i * 5};
                  M ${100 - i * 8} ${20 + i * 5} C ${80 - i * 6} ${40 + i * 3}, ${60 - i * 4} ${30 - i * 2}, ${40 - i * 2} ${50 + i * 4} S ${20 + i * 3} ${60 - i * 3}, ${-10 + i * 5} ${40 + i * 5}
                `}
                dur={`${28 + i * 2}s`}
                repeatCount="indefinite"
              />
            </path>
          </g>
        ))}
      </svg>
    </div>
  );
};

// Landing/Connect Page
const ConnectPage = ({ onNavigate }) => {
  const { ready, authenticated, login } = usePrivy();

  useEffect(() => {
    if (authenticated) {
      onNavigate('video');
    }
  }, [authenticated, onNavigate]);

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-between p-8">
      <AnimatedBackground />
      
      {/* Top Logo */}
      <div className="w-full flex justify-center pt-8 relative z-10">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-xl opacity-30" />
          <img 
            src={logoImage} 
            alt="OPN Chain" 
            className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover relative z-10 border-2 border-purple-500/20"
            style={{ filter: 'brightness(1.1) contrast(1.1)' }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center text-center max-w-5xl mx-auto relative z-10">
        <h1 className="text-6xl md:text-8xl font-extralight text-white mb-8 tracking-tight"
            style={{ textShadow: '0 0 40px rgba(193,84,131,0.5)' }}>
          OG Badge
        </h1>
        
        <div className="space-y-2 mb-16">
          <h2 className="text-4xl md:text-7xl font-extralight leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400"
                  style={{ textShadow: '0 0 60px rgba(193,84,131,0.5)' }}>
              The Definitive
            </span>
          </h2>
          <h2 className="text-4xl md:text-7xl font-extralight leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400"
                  style={{ textShadow: '0 0 60px rgba(123,50,141,0.5)' }}>
              OPn Chain Badge
            </span>
          </h2>
        </div>

        <p className="text-gray-400 text-sm md:text-base tracking-[0.3em] uppercase">
          Exclusive Access | Limited Edition
        </p>
      </div>

      {/* Action Button */}
      <div className="flex justify-center mb-8 relative z-10">
        <button
          onClick={login}
          disabled={!ready}
          className="px-16 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {!ready ? 'Loading...' : 'Connect Wallet'}
        </button>
      </div>
    </div>
  );
};

// Video Page
const VideoPage = ({ onNavigate }) => {
  const videoRef = useRef(null);
  const [videoEnded, setVideoEnded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const { authenticated } = usePrivy();

  useEffect(() => {
    if (!authenticated) {
      onNavigate('connect');
    }
  }, [authenticated, onNavigate]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(err => {
        console.log('Auto-play was prevented, user needs to click play');
        setIsPlaying(false);
      });
      setIsPlaying(true);
    }
  }, []);

  const handleVideoEnd = () => {
    setVideoEnded(true);
    setIsPlaying(false);
  };

  const handleContinue = () => {
    onNavigate('claim');
  };

  const handleReplay = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
      setVideoEnded(false);
      setIsPlaying(true);
    }
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src={ENV.VIDEO_URL}
        onEnded={handleVideoEnd}
        playsInline
        controls={true}
      />
      
      {!videoEnded && (
        <button
          onClick={togglePlayPause}
          className="absolute bottom-8 left-8 z-20 bg-black/50 backdrop-blur-sm p-3 rounded-full hover:bg-black/70 transition-all"
        >
          {isPlaying ? (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 9v6m4-6v6"></path>
            </svg>
          ) : (
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path>
            </svg>
          )}
        </button>
      )}
      
      {videoEnded && (
        <div className="absolute inset-0 bg-black/90 flex items-center justify-center backdrop-blur-sm">
          <AnimatedBackground />
          <div className="text-center space-y-8 relative z-10 max-w-2xl px-6">
            <h1 className="text-5xl md:text-7xl font-extralight text-white">
  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"
        style={{ textShadow: '0 0 40px rgba(193,84,131,0.4)' }}>
    You're ready to claim the OG Badge
  </span>
</h1>

{/* OG Badge Description */}
<div className="text-gray-300 space-y-4 px-4">
<p className="text-lg leading-relaxed" style={{ color: '#f8fdf1' }}>                This soulbound NFT represents your status as an original member of the OPN Chain community. 
                It's non-transferable and permanently linked to your wallet, serving as proof of your 
                early support and participation in the IOPn ecosystem.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleReplay}
                className="px-10 py-4 border border-purple-800/50 text-white font-medium rounded-full hover:border-purple-600/50 hover:bg-purple-900/20 transition-all"
              >
                Watch Again
              </button>
              <button
                onClick={handleContinue}
                className="px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-full hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 transition-all"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Claim Page with Smart Contract Integration
// Complete ClaimPage component with visible Learn More button
// Replace the entire ClaimPage component in your App.jsx with this:

const ClaimPage = ({ onNavigate }) => {
  const { authenticated, logout } = usePrivy();
  const { wallets } = useWallets();
  const [claiming, setClaiming] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const [hasClaimed, setHasClaimed] = useState(false);
  const [claimOpen, setClaimOpen] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(true);
  const [txHash, setTxHash] = useState(null);
  const [error, setError] = useState(null);
  const [showLearnMore, setShowLearnMore] = useState(false);

  // OPN Chain Information Modal
  const LearnMoreModal = () => {
    if (!showLearnMore) return null;
    
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-gradient-to-b from-purple-950/90 to-black border border-purple-500/30 rounded-2xl max-w-3xl max-h-[80vh] overflow-y-auto">
          <div className="p-8">
            {/* Close button */}
            <button
              onClick={() => setShowLearnMore(false)}
              className="float-right text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            {/* Content */}
            <h2 className="text-3xl font-extralight text-white mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                About OPN Chain
              </span>
            </h2>
            
            <div className="space-y-6 text-gray-300">
              <div>
                <h3 className="text-xl text-purple-400 mb-2">What is OPN Chain?</h3>
                <p className="leading-relaxed">
                  OPN Chain is the infrastructure layer of the IOPn ecosystem. It's a sovereign Layer 1 blockchain 
                  built using Cosmos SDK and fully EVM-compatible, providing scalability, upgradeability, and full 
                  composability for decentralized applications.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl text-purple-400 mb-2">Why OPN Chain Exists</h3>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start">
                    <span className="text-pink-400 mr-2">•</span>
                    <span>Give OPN Chain users full control over its infrastructure without reliance on Ethereum gas fees or upgrade cycles</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-pink-400 mr-2">•</span>
                    <span>empowers the IOPn ecosystem with sovereign infrastructure, enabling true decentralization and user ownership</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-pink-400 mr-2">•</span>
                    <span>Support future expansion into DeFi, DePin, and enterprise apps without scaling concerns</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-pink-400 mr-2">•</span>
                    <span>Power true sovereignty for every project built on OPN Chain</span>
                  </li>
                </ul>
              </div>
              
              <div className="pt-4 border-t border-purple-800/30">
                <p className="text-sm text-gray-400">
                  The foundation on which decentralized apps, smart contracts, infrastructure, token mechanics, 
                  and inter-chain value movement are built.
                </p>
                
              </div>
            </div>
            
            {/* Close button at bottom */}
            <div className="mt-8 flex justify-center">
              <button
                onClick={() => setShowLearnMore(false)}
                className="px-10 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-full hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 transition-all"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  useEffect(() => {
    if (!authenticated) {
      onNavigate('connect');
    }
  }, [authenticated, onNavigate]);

  // Check if user has already claimed and if claiming is open
  useEffect(() => {
    const checkClaimStatus = async () => {
      if (wallets.length === 0) return;
      
      setCheckingStatus(true);
      setError(null);
      
      try {
        const address = wallets[0]?.address;
        if (!address) return;

        // Create public client for reading blockchain data
        const publicClient = createPublicClient({
          chain: currentChain,
          transport: http(),
        });

        // Check if claiming is open
        const isClaimOpen = await publicClient.readContract({
          address: ENV.CONTRACT_ADDRESS,
          abi: OG_BADGE_ABI,
          functionName: 'claimOpen',
        });
        setClaimOpen(isClaimOpen);

        // Check if user has already claimed
        const balance = await publicClient.readContract({
          address: ENV.CONTRACT_ADDRESS,
          abi: OG_BADGE_ABI,
          functionName: 'balanceOf',
          args: [address],
        });
        
        setHasClaimed(balance > 0n);
      } catch (err) {
        console.error('Error checking claim status:', err);
        setError('Failed to check claim status. Please try refreshing the page.');
      } finally {
        setCheckingStatus(false);
      }
    };
    
    if (wallets.length > 0) {
      checkClaimStatus();
    }
  }, [wallets]);

  const handleClaim = async () => {
    setClaiming(true);
    setError(null);
    
    try {
      const wallet = wallets[0];
      if (!wallet) {
        throw new Error('No wallet connected');
      }

      // Get the provider from Privy wallet
      const provider = await wallet.getEthereumProvider();
      
      // Switch to the correct chain if needed
      await wallet.switchChain(currentChain.id);
      
      // Create wallet client for writing to blockchain
      const walletClient = createWalletClient({
        account: wallet.address,
        chain: currentChain,
        transport: custom(provider),
      });

      // Create public client for transaction receipt
      const publicClient = createPublicClient({
        chain: currentChain,
        transport: http(),
      });

      // Send the transaction directly without simulation
      const hash = await walletClient.writeContract({
        address: ENV.CONTRACT_ADDRESS,
        abi: OG_BADGE_ABI,
        functionName: 'claim',
      });

      setTxHash(hash);

      // Wait for transaction confirmation
      const receipt = await publicClient.waitForTransactionReceipt({
        hash,
        confirmations: 1,
      });

      if (receipt.status === 'success') {
        setClaimed(true);
        setHasClaimed(true);
      } else {
        throw new Error('Transaction failed');
      }
    } catch (err) {
      console.error('Error claiming badge:', err);
      
      // Handle user rejection
      if (err.message?.includes('rejected') || err.message?.includes('denied')) {
        setError('Transaction cancelled by user');
      } else if (err.message && Object.values(CONTRACT_ERRORS).includes(err.message)) {
        setError(err.message);
      } else {
        setError('Failed to claim badge. Please try again.');
      }
    } finally {
      setClaiming(false);
    }
  };

  const handleDisconnect = () => {
    logout();
    onNavigate('connect');
  };

  // Loading state while checking blockchain
  if (checkingStatus) {
    return (
      <div className="min-h-screen relative flex flex-col items-center justify-center p-8">
        <AnimatedBackground />
        <div className="text-center relative z-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Checking blockchain status...</p>
        </div>
      </div>
    );
  }

  // Success state after claiming
  if (claimed) {
    return (
      <div className="min-h-screen relative flex flex-col items-center justify-center p-8">
        <AnimatedBackground />
        <div className="text-center max-w-2xl mx-auto relative z-10">
          <div className="mb-12">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-purple-500/10 border border-purple-500/30">
              <svg className="w-12 h-12 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-extralight text-white mb-6"
              style={{ textShadow: '0 0 40px rgba(123,50,141,0.4)' }}>
            Success
          </h2>
          <p className="text-gray-400 text-lg mb-12">
            Your OG Badge has been minted to your wallet
          </p>
          
          <div className="space-y-4">
            {txHash && (
              <a href={`${currentChain.blockExplorers.default.url}/tx/${txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-full hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 transition-all"
              >
                View Transaction
              </a>
            )}
            <button
              onClick={handleDisconnect}
              className="block mx-auto text-gray-500 hover:text-purple-400 transition-colors"
            >
              Disconnect
            </button>
          </div>
        </div>
      </div> 
    );
  }

  // Main claim interface
  return (
    <>
      {/* Learn More Modal */}
      <LearnMoreModal />
      
      <div className="min-h-screen relative flex flex-col items-center justify-between p-8">
        <AnimatedBackground />
        
        {/* Logo at top */}
        <div className="w-full flex justify-center pt-8 relative z-10">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-xl opacity-30" />
            <img 
              src={logoImage} 
              alt="OPN Chain" 
              className="w-20 h-20 rounded-full object-cover relative z-10 border-2 border-purple-500/20"
              style={{ filter: 'brightness(1.1) contrast(1.1)' }}
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-extralight text-white mb-16">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400"
                    style={{ textShadow: '0 0 40px rgba(193,84,131,0.4)' }}>
                Claim Your Badge
              </span>
            </h2>
            
            {/* Badge Display */}
            <div className="mb-">
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-20"></div>
                <div className="relative w-72 h-96 rounded-2xl overflow-hidden border border-purple-900/50 bg-gradient-to-b from-purple-950/30 to-black">
                  <img 
                    src={badgeImage} 
                    alt="OG Badge" 
                    className="w-full h-full object-contain p-4"
                  />
                </div>
              </div>
            </div>
            
            {/* Error Display */}
            {error && (
              <div className="mb-8 px-6 py-3 bg-red-900/20 border border-red-500/30 rounded-lg">
                <p className="text-red-400">{error}</p>
              </div>
            )}
            
            {/* Claim Status and Buttons */}
            {hasClaimed ? (
              <div className="text-gray-400">
<p className="mb-4 text-lg">Badge already claimed ✓</p>                <div className="flex flex-col gap-3 items-center">
                  <button
                    onClick={() => setShowLearnMore(true)}
                    className="px-10 py-4 border border-purple-800/50 text-purple-400 rounded-full hover:border-purple-600/50 hover:bg-purple-900/20 transition-all w-48"
                  >
                    Learn More
                  </button>
                  <button
                    onClick={handleDisconnect}
                    className="px-10 py-4 border border-purple-800/50 text-gray-400 rounded-full hover:border-purple-600/50 hover:bg-purple-900/20 transition-all w-48"
                  >
                    Disconnect Wallet
                  </button>
                </div>
              </div>
            ) : !claimOpen ? (
              <div className="text-gray-400">
                <p className="mb-8 text-lg">Claiming is not open yet</p>
                <p className="text-sm text-purple-400/60 mb-8">Check back soon!</p>
                <div className="flex flex-col gap-3 items-center">
                  <button
                    onClick={() => setShowLearnMore(true)}
                    className="px-10 py-4 border border-purple-800/50 text-purple-400 rounded-full hover:border-purple-600/50 hover:bg-purple-900/20 transition-all w-48"
                  >
                    Learn More
                  </button>
                  <button
                    onClick={handleDisconnect}
                    className="px-10 py-4 border border-purple-800/50 text-gray-400 rounded-full hover:border-purple-600/50 hover:bg-purple-900/20 transition-all w-48"
                  >
                    Disconnect Wallet
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-4 items-center">
                  {/* Claim Button */}
                  <button
                    onClick={handleClaim}
                    disabled={claiming}
                    className="px-16 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-full hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {claiming ? (
                      <span className="flex items-center gap-3">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        {txHash ? 'Confirming...' : 'Claiming...'}
                      </span>
                    ) : (
                      'Claim Badge'
                    )}
                  </button>
                  
                  {/* Learn More Button - NOW VISIBLE! */}
                  <button
                    onClick={() => setShowLearnMore(true)}
                    className="px-12 py-3 border border-purple-800/50 text-purple-400 rounded-full hover:border-purple-600/50 hover:bg-purple-900/20 transition-all"
                  >
                    Learn More
                  </button>
                </div>
                
                <p className="mt-8 text-purple-400/60 text-sm">
                  {wallets[0]?.address?.slice(0, 6)}...{wallets[0]?.address?.slice(-4)}
                </p>
                
                <button
                  onClick={handleDisconnect}
                  className="mt-4 text-gray-500 hover:text-purple-400 transition-colors text-sm"
                >
                  Disconnect
                </button>
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-purple-400/40 text-sm relative z-10">
          <p>Built on OPN Chain</p>
        </footer>
      </div>
    </>
  );
};

// Main App Component
export default function App() {
  const [currentPage, setCurrentPage] = useState('connect');

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.location.hash = page === 'connect' ? '' : page;
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash === 'video' || hash === 'claim') {
        setCurrentPage(hash);
      } else {
        setCurrentPage('connect');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen relative">
      {/* Black background base layer */}
      <div className="fixed inset-0 bg-black" style={{ zIndex: -1 }}></div>
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600&display=swap');
        
        * {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        
        body {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }
        
        /* Center Privy modal on mobile */
        @media (max-width: 768px) {
          [data-privy-dialog], 
          .privy-dialog,
          div[role="dialog"] {
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            padding: 20px !important;
          }
          
          [data-privy-dialog] > div,
          .privy-dialog > div,
          div[role="dialog"] > div {
            margin: auto !important;
            position: relative !important;
            top: auto !important;
            left: auto !important;
            transform: none !important;
          }
        }
      `}</style>
      
      {currentPage === 'connect' && <ConnectPage onNavigate={handleNavigate} />}
      {currentPage === 'video' && <VideoPage onNavigate={handleNavigate} />}
      {currentPage === 'claim' && <ClaimPage onNavigate={handleNavigate} />}
    </div>
  );
}