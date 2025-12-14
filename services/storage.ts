import { Category, Transaction, AppSettings } from '../types';

const KEYS = {
  TRANSACTIONS: 'expensify_transactions',
  CATEGORIES: 'expensify_categories',
  SETTINGS: 'expensify_settings',
};

// Default Data
const defaultCategories: Category[] = [
  { id: 'c1', name: 'Food', type: 'expense', color: '#ef4444', icon: 'utensils' },
  { id: 'c2', name: 'Transport', type: 'expense', color: '#3b82f6', icon: 'bus' },
  { id: 'c3', name: 'Rent', type: 'expense', color: '#a855f7', icon: 'home' },
  { id: 'c4', name: 'Shopping', type: 'expense', color: '#f59e0b', icon: 'shopping-bag' },
  { id: 'c5', name: 'Bills', type: 'expense', color: '#64748b', icon: 'file-text' },
  { id: 'c6', name: 'Salary', type: 'income', color: '#10b981', icon: 'briefcase' },
  { id: 'c7', name: 'Freelance', type: 'income', color: '#059669', icon: 'laptop' },
];

const defaultSettings: AppSettings = {
  currency: 'USD',
  theme: 'light',
  securityPin: null,
  isPinEnabled: false,
};

// Repository Pattern Implementation
export const StorageService = {
  // Transactions
  getTransactions: (): Transaction[] => {
    try {
      const data = localStorage.getItem(KEYS.TRANSACTIONS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Failed to load transactions", e);
      return [];
    }
  },

  saveTransaction: (transaction: Transaction) => {
    const transactions = StorageService.getTransactions();
    const existingIndex = transactions.findIndex(t => t.id === transaction.id);
    if (existingIndex >= 0) {
      transactions[existingIndex] = transaction;
    } else {
      transactions.push(transaction);
    }
    localStorage.setItem(KEYS.TRANSACTIONS, JSON.stringify(transactions));
  },

  deleteTransaction: (id: string) => {
    const transactions = StorageService.getTransactions();
    const filtered = transactions.filter(t => t.id !== id);
    localStorage.setItem(KEYS.TRANSACTIONS, JSON.stringify(filtered));
  },

  // Categories
  getCategories: (): Category[] => {
    try {
      const data = localStorage.getItem(KEYS.CATEGORIES);
      return data ? JSON.parse(data) : defaultCategories;
    } catch (e) {
      return defaultCategories;
    }
  },

  saveCategory: (category: Category) => {
    const categories = StorageService.getCategories();
    const existingIndex = categories.findIndex(c => c.id === category.id);
    if (existingIndex >= 0) {
      categories[existingIndex] = category;
    } else {
      categories.push(category);
    }
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(categories));
  },

  deleteCategory: (id: string) => {
    const categories = StorageService.getCategories();
    // Prevent deleting default if we wanted, but for now allow all
    const filtered = categories.filter(c => c.id !== id);
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(filtered));
  },

  // Settings
  getSettings: (): AppSettings => {
    try {
      const data = localStorage.getItem(KEYS.SETTINGS);
      return data ? JSON.parse(data) : defaultSettings;
    } catch (e) {
      return defaultSettings;
    }
  },

  saveSettings: (settings: AppSettings) => {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  },

  // Export/Import
  exportData: (): string => {
    const data = {
      transactions: StorageService.getTransactions(),
      categories: StorageService.getCategories(),
      settings: StorageService.getSettings(),
    };
    return JSON.stringify(data);
  },

  importData: (jsonString: string): boolean => {
    try {
      const data = JSON.parse(jsonString);
      if (data.transactions && data.categories) {
        localStorage.setItem(KEYS.TRANSACTIONS, JSON.stringify(data.transactions));
        localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(data.categories));
        if (data.settings) localStorage.setItem(KEYS.SETTINGS, JSON.stringify(data.settings));
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  },
  
  clearAll: () => {
      localStorage.removeItem(KEYS.TRANSACTIONS);
      localStorage.removeItem(KEYS.CATEGORIES);
      localStorage.removeItem(KEYS.SETTINGS);
  }
};
