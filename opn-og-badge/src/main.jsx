import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { PrivyProvider } from '@privy-io/react-auth'
import { sepolia } from 'viem/chains'

const PRIVY_APP_ID = import.meta.env.VITE_PRIVY_APP_ID

// OPN Chain configuration (commented out for testing)
// const opnChain = {
//   id: 984,
//   name: 'OPN Testnet',
//   network: 'opn-testnet',
//   nativeCurrency: {
//     decimals: 18,
//     name: 'OPN',
//     symbol: 'OPN',
//   },
//   rpcUrls: {
//     default: {
//       http: ['https://testnet-rpc.iopn.tech'],
//     },
//     public: {
//       http: ['https://testnet-rpc.iopn.tech'],
//     },
//   },
//   blockExplorers: {
//     default: { 
//       name: 'OPN Testnet Explorer', 
//       url: 'https://testnet.iopn.tech'
//     },
//   },
//   testnet: true,
// }

// Sepolia configuration for testing
const sepoliaChain = {
  id: 11155111,
  name: 'Sepolia',
  network: 'sepolia',
  nativeCurrency: {
    decimals: 18,
    name: 'Sepolia ETH',
    symbol: 'ETH',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc.sepolia.org'],
    },
    public: {
      http: ['https://rpc.sepolia.org'],
    },
  },
  blockExplorers: {
    default: { 
      name: 'Etherscan Sepolia', 
      url: 'https://sepolia.etherscan.io'
    },
  },
  testnet: true,
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PrivyProvider
      appId={PRIVY_APP_ID}
      config={{
        // Appearance
        appearance: {
          theme: 'dark',
          accentColor: '#C15483',
        },
        // WALLET ONLY - No email or social logins
        loginMethods: ['wallet'],
        
        // Chain configuration for Sepolia (testing)
        defaultChain: sepoliaChain,
        supportedChains: [sepoliaChain],
        
        // When ready for production, uncomment these lines:
        // defaultChain: opnChain,
        // supportedChains: [opnChain],
        
        // Wallet options
        walletList: ['metamask', 'wallet_connect', 'rainbow'],
      }}
    >
      <App />
    </PrivyProvider>
  </React.StrictMode>,
)