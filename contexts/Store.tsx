import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Transaction, Category, AppSettings, PageRoute, FilterState } from '../types';
import { StorageService } from '../services/storage';

interface AppContextType {
  transactions: Transaction[];
  categories: Category[];
  settings: AppSettings;
  currentPage: PageRoute;
  filter: FilterState;
  
  // Actions
  setPage: (page: PageRoute) => void;
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  updateTransaction: (t: Transaction) => void;
  removeTransaction: (id: string) => void;
  addCategory: (c: Omit<Category, 'id'>) => void;
  updateCategory: (c: Category) => void;
  removeCategory: (id: string) => void;
  updateSettings: (s: AppSettings) => void;
  setFilter: (f: FilterState) => void;
  exportData: () => void;
  importData: (json: string) => boolean;
  clearData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<AppSettings>(StorageService.getSettings());
  const [currentPage, setCurrentPage] = useState<PageRoute>('dashboard');
  const [filter, setFilter] = useState<FilterState>({ range: 'monthly' });

  // Load initial data
  useEffect(() => {
    setTransactions(StorageService.getTransactions());
    setCategories(StorageService.getCategories());
  }, []);

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const newT: Transaction = { ...t, id: crypto.randomUUID() };
    const updated = [...transactions, newT];
    setTransactions(updated);
    StorageService.saveTransaction(newT);
  };

  const updateTransaction = (t: Transaction) => {
    const updated = transactions.map(item => item.id === t.id ? t : item);
    setTransactions(updated);
    StorageService.saveTransaction(t);
  };

  const removeTransaction = (id: string) => {
    const updated = transactions.filter(t => t.id !== id);
    setTransactions(updated);
    StorageService.deleteTransaction(id);
  };

  const addCategory = (c: Omit<Category, 'id'>) => {
    const newC: Category = { ...c, id: crypto.randomUUID() };
    const updated = [...categories, newC];
    setCategories(updated);
    StorageService.saveCategory(newC);
  };

  const updateCategory = (c: Category) => {
      const updated = categories.map(item => item.id === c.id ? c : item);
      setCategories(updated);
      StorageService.saveCategory(c);
  };

  const removeCategory = (id: string) => {
      const updated = categories.filter(c => c.id !== id);
      setCategories(updated);
      StorageService.deleteCategory(id);
  };

  const updateSettingsState = (s: AppSettings) => {
    setSettings(s);
    StorageService.saveSettings(s);
  };

  const exportData = () => {
      const data = StorageService.exportData();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `expensify_backup_${new Date().toISOString().slice(0,10)}.json`;
      a.click();
  };

  const importData = (json: string) => {
      const success = StorageService.importData(json);
      if (success) {
          setTransactions(StorageService.getTransactions());
          setCategories(StorageService.getCategories());
          setSettings(StorageService.getSettings());
      }
      return success;
  };
  
  const clearData = () => {
      StorageService.clearAll();
      setTransactions([]);
      setCategories(StorageService.getCategories()); // Reset to defaults
      setSettings(StorageService.getSettings()); // Reset defaults
  };

  return (
    <AppContext.Provider value={{
      transactions,
      categories,
      settings,
      currentPage,
      filter,
      setPage: setCurrentPage,
      addTransaction,
      updateTransaction,
      removeTransaction,
      addCategory,
      updateCategory,
      removeCategory,
      updateSettings: updateSettingsState,
      setFilter,
      exportData,
      importData,
      clearData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};
