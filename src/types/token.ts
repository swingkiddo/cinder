export interface Transaction {
  id: string;
  type: 'buy' | 'sell' | 'burn';
  senderAddress: string;
  recipientAddress: string;
  fuelAmount: string;
  tokenAmount: string;
  tokenPrice: string;
  txHash: string;
  timestamp: string;
  burnAmount?: string; // For burn transactions
}

export interface TokenHolder {
  address: string;
  balance: string;
  percentage: number;
}

export interface BurnEvent {
  id: string;
  amount: string;
  timestamp: string;
  txHash: string;
  triggerType: 'trade' | 'manual' | 'auto';
}

export interface TokenDetails {
  id: string;
  address: string;
  name: string;
  symbol: string;
  description: string;
  logo: string;
  creatorAddress: string;
  createdAt: string;
  website?: string;
  twitter?: string;
  telegram?: string;
  discord?: string;
  
  // Market data
  currentPrice: string;
  marketCap: string;
  totalSupply: string;
  circulatingSupply: string;
  burnedSupply: string;
  burnRate: number; // Percentage of burns per trade
  
  // Statistics
  totalHolders: number;
  totalTransactions: number;
  totalVolume: string;
  totalBurned: string;
  
  // Progress to DEX
  progressToDex: number;
  
  // Social metrics
  holders: TokenHolder[];
  transactions: Transaction[];
  burnEvents: BurnEvent[];
}

export interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  message: string;
  timestamp: string;
  userColor: string;
  isPremium?: boolean;
  icon?: string;
}

export interface ChatUser {
  id: string;
  username: string;
  color: string;
  isPremium?: boolean;
  icon?: string;
  isOnline: boolean;
}

export interface ChatState {
  messages: ChatMessage[];
  users: ChatUser[];
  isConnected: boolean;
}