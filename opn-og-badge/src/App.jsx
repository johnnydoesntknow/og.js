import React, { useState, useEffect, useRef } from 'react';
import { PrivyProvider, usePrivy, useWallets } from '@privy-io/react-auth';
import logoImage from './assets/favicon.jpeg';
import badgeImage from './assets/badge.png'; 

// Environment variables for Vite
const ENV = {
  PRIVY_APP_ID: import.meta?.env?.VITE_PRIVY_APP_ID || 'YOUR_PRIVY_APP_ID',
  VIDEO_URL: import.meta?.env?.VITE_VIDEO_URL || '/src/assets/video.mp4',
  CONTRACT_ADDRESS: import.meta?.env?.VITE_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000',
  RPC_URL: import.meta?.env?.VITE_RPC_URL || 'https://testnet-rpc.iopn.tech',
};

// OPN Chain configuration
const opnChain = {
  id: 984,
  name: 'OPN Testnet',
  network: 'opn-testnet',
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
};

// Subtle Animated Background Component - FIXED
// Subtle Animated Background Component - REFINED
const SubtleAnimatedBackground = () => {
  const isMobile = window.innerWidth < 768;
  const lineCount = isMobile ? 3 : 5;  // Fewer lines
  
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <defs>
          <style>{`
            @keyframes gentleFloat { 
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-10px); }
            }
            @keyframes gentleDrift { 
              0%, 100% { transform: translateX(0px); }
              50% { transform: translateX(10px); }
            }
          `}</style>
        </defs>
        
        {/* Sparse horizontal lines with gentle curves */}
        {[...Array(lineCount)].map((_, i) => (
          <path
            key={i}
            d={`M -50 ${200 + i * 200} Q 300 ${200 + i * 200 + (i % 2 ? 15 : -15)}, 600 ${200 + i * 200} T 1050 ${200 + i * 200}`}
            stroke="rgba(255, 255, 255, 0.3)"  // Very subtle 8% opacity
            strokeWidth="0.03"  // Ultra-thin
            fill="none"
            style={{
              animation: `gentleFloat ${20 + i * 3}s ease-in-out ${i * 2}s infinite`,  // Much slower
            }}
          />
        ))}
      </svg>
    </div>
  );
};

// Pink Animated Background
const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 1 }}>
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="pink-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C15483" stopOpacity="0" />
            <stop offset="50%" stopColor="#C15483" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#C15483" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {[...Array(6)].map((_, i) => (
          <g key={i}>
            <line
              x1="-100%"
              y1={`${15 + i * 15}%`}
              x2="200%"
              y2={`${15 + i * 15}%`}
              stroke="url(#pink-gradient)"
              strokeWidth="1"
              opacity="0.4"
            >
              <animateTransform
                attributeName="transform"
                type="translate"
                from="0 0"
                to="100 0"
                dur={`${20 + i * 5}s`}
                repeatCount="indefinite"
              />
            </line>
            
            <path
              d={`M -100 ${200 + i * 120} Q ${150 + i * 30} ${180 + i * 60} 400 ${200 + i * 120} T 1200 ${200 + i * 120}`}
              stroke="#C15483"
              strokeWidth="0.3"
              fill="none"
              opacity="0.2"
            >
              <animate
                attributeName="d"
                values={`
                  M -100 ${200 + i * 120} Q ${150 + i * 30} ${180 + i * 60} 400 ${200 + i * 120} T 1200 ${200 + i * 120};
                  M -100 ${200 + i * 120} Q ${150 + i * 30} ${220 + i * 60} 400 ${180 + i * 120} T 1200 ${200 + i * 120};
                  M -100 ${200 + i * 120} Q ${150 + i * 30} ${180 + i * 60} 400 ${200 + i * 120} T 1200 ${200 + i * 120}
                `}
                dur={`${15 + i * 3}s`}
                repeatCount="indefinite"
              />
            </path>
          </g>
        ))}
      </svg>
    </div>
  );
};

// Landing/Connect Page - REMOVED bg-black
const ConnectPage = ({ onNavigate }) => {
  const { ready, authenticated, login } = usePrivy();

  useEffect(() => {
    if (authenticated) {
      onNavigate('video');
    }
  }, [authenticated, onNavigate]);

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-between p-8">
      <SubtleAnimatedBackground />  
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

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8 relative z-10">
        <button
          onClick={login}
          disabled={!ready}
          className="px-12 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {!ready ? 'Loading...' : 'Connect Wallet'}
        </button>
        <button
          className="px-12 py-4 border border-purple-800/50 text-white font-medium rounded-full transition-all duration-300 hover:border-purple-600/50 hover:bg-purple-900/20"
        >
          Learn More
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
          <div className="text-center space-y-8 relative z-10">
            <h2 className="text-4xl md:text-6xl font-extralight text-white">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400"
                    style={{ textShadow: '0 0 40px rgba(193,84,131,0.4)' }}>
                Ready to claim?
              </span>
            </h2>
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

// Claim Page - REMOVED bg-black from success state
const ClaimPage = ({ onNavigate }) => {
  const { authenticated, logout } = usePrivy();
  const { wallets } = useWallets();
  const [claiming, setClaiming] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const [hasClaimed, setHasClaimed] = useState(false);

  useEffect(() => {
    if (!authenticated) {
      onNavigate('connect');
    }
  }, [authenticated, onNavigate]);

  useEffect(() => {
    const checkClaimed = async () => {
      const address = wallets[0]?.address;
      if (address && localStorage.getItem(`claimed_${address}`)) {
        setHasClaimed(true);
      }
    };
    
    if (wallets.length > 0) {
      checkClaimed();
    }
  }, [wallets]);

  const handleClaim = async () => {
    setClaiming(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const address = wallets[0]?.address;
    if (address) {
      localStorage.setItem(`claimed_${address}`, 'true');
    }
    
    setClaiming(false);
    setClaimed(true);
  };

  const handleDisconnect = () => {
    logout();
    onNavigate('connect');
  };

  if (claimed) {
    return (
      <div className="min-h-screen relative flex flex-col items-center justify-center p-8"> {/* REMOVED bg-black */}
        <SubtleAnimatedBackground />  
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
            
             <a href={`${opnChain.blockExplorers.default.url}/address/${wallets[0]?.address}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-full hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 transition-all"
            >
              View on Explorer
            </a>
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

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-between p-8"> {/* REMOVED bg-black */}
      <SubtleAnimatedBackground />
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
          <div className="mb-16">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-20"></div>
              <div className="relative w-72 h-96 rounded-2xl overflow-hidden border border-purple-900/50 bg-gradient-to-b from-purple-950/30 to-black">
                <img 
                  src={badgeImage} 
                  alt="SERVER OG Badge" 
                  className="w-full h-full object-contain p-4"
                />
              </div>
            </div>
          </div>
          
          {/* Claim Button */}
          {hasClaimed ? (
            <div className="text-gray-400">
              <p className="mb-8 text-lg">Badge already claimed</p>
              <button
                onClick={handleDisconnect}
                className="px-10 py-4 border border-purple-800/50 text-gray-400 rounded-full hover:border-purple-600/50 hover:bg-purple-900/20 transition-all"
              >
                Disconnect Wallet
              </button>
            </div>
          ) : (
            <>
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
                    Claiming...
                  </span>
                ) : (
                  'Claim Badge'
                )}
              </button>
              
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
  );
};

// Main App Component - CRITICAL: Added black background BEFORE components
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