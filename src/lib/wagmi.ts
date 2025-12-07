import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { base } from 'wagmi/chains';

const walletConnectProjectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID ?? '<fallback_project_id>';

export const config = getDefaultConfig({
  appName: 'GiftFlow',
  projectId: 'walletConnectProjectId', // Default WalletConnect Project ID
  chains: [base],
  ssr: false,
});
