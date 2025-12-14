export type TransactionType = 'income' | 'expense';

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  color: string;
  icon: string;
}

export interface Transaction {
  id: string;
  amount: number;
  date: string; // ISO String
  categoryId: string;
  note: string;
  type: TransactionType;
}

export interface AppSettings {
  currency: string;
  theme: 'light' | 'dark';
  securityPin: string | null;
  isPinEnabled: boolean;
}

export interface FilterState {
  range: 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
  startDate?: string;
  endDate?: string;
}

export type PageRoute = 'dashboard' | 'transactions' | 'add' | 'analytics' | 'settings' | 'categories';
