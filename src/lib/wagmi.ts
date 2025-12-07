import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { base } from 'wagmi/chains';

// Get the WalletConnect Project ID from environment variables
const walletConnectProjectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID;

// Validate that the Project ID exists
if (!walletConnectProjectId || walletConnectProjectId === '<fallback_project_id>') {
  console.error('⚠️ VITE_WALLETCONNECT_PROJECT_ID is not set in environment variables');
  console.error('Please add VITE_WALLETCONNECT_PROJECT_ID to your .env file');
  console.error('Get your Project ID from: https://cloud.walletconnect.com/');
}

export const config = getDefaultConfig({
  appName: 'GiftFlow',
  projectId: walletConnectProjectId || 'a3e5f77b1d66d611f00ca3100325d393', // Use the variable, not a string
  chains: [base],
  ssr: false,
});
