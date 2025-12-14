import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './contexts/Store';
import { Layout } from 'lucide-react';

// Components
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import AddTransaction from './pages/AddTransaction';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import Categories from './pages/Categories';

import { 
  LayoutDashboard, 
  ListOrdered, 
  PlusCircle, 
  PieChart, 
  Settings as SettingsIcon,
  Lock
} from 'lucide-react';

const AppContent = () => {
  const { currentPage, setPage, settings } = useApp();
  const [locked, setLocked] = useState(settings.isPinEnabled);
  const [pinInput, setPinInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
      if (settings.isPinEnabled) {
          setLocked(true);
      }
  }, [settings.isPinEnabled]);

  const handleUnlock = () => {
      if (pinInput === settings.securityPin) {
          setLocked(false);
          setPinInput('');
          setError('');
      } else {
          setError('Incorrect PIN');
          setPinInput('');
      }
  };

  if (locked) {
      return (
          <div className="flex flex-col items-center justify-center h-screen bg-slate-900 text-white p-6">
              <Lock className="w-16 h-16 mb-6 text-emerald-500" />
              <h1 className="text-2xl font-bold mb-8">App Locked</h1>
              <div className="flex flex-col space-y-4 w-full max-w-xs">
                  <input 
                    type="password" 
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="Enter PIN"
                    className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-center text-xl tracking-widest focus:outline-none focus:border-emerald-500"
                    maxLength={4}
                  />
                  {error && <p className="text-rose-500 text-center text-sm">{error}</p>}
                  <button 
                    onClick={handleUnlock}
                    className="bg-emerald-600 p-3 rounded-xl font-semibold active:bg-emerald-700 transition"
                  >
                      Unlock
                  </button>
              </div>
          </div>
      );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'transactions': return <Transactions />;
      case 'add': return <AddTransaction />;
      case 'analytics': return <Analytics />;
      case 'settings': return <Settings />;
      case 'categories': return <Categories />;
      default: return <Dashboard />;
    }
  };

  const NavItem = ({ page, icon: Icon, label }: { page: any, icon: any, label: string }) => {
    const isActive = currentPage === page;
    return (
      <button 
        onClick={() => setPage(page)}
        className={`flex flex-col items-center justify-center w-full py-2 transition-colors ${isActive ? 'text-emerald-600' : 'text-slate-400'}`}
      >
        <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
        <span className="text-[10px] font-medium mt-1">{label}</span>
      </button>
    );
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden">
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar relative">
        <div className="max-w-md mx-auto min-h-full bg-white shadow-xl overflow-hidden relative">
            {renderPage()}
        </div>
      </main>

      {/* Bottom Navigation */}
      <div className="bg-white border-t border-slate-100 safe-area-bottom">
        <div className="max-w-md mx-auto flex justify-around items-center">
            <NavItem page="dashboard" icon={LayoutDashboard} label="Home" />
            <NavItem page="transactions" icon={ListOrdered} label="History" />
            <div className="relative -top-5">
              <button 
                onClick={() => setPage('add')}
                className="bg-emerald-600 text-white p-4 rounded-full shadow-lg shadow-emerald-200 active:scale-95 transition-transform"
              >
                <PlusCircle size={32} />
              </button>
            </div>
            <NavItem page="analytics" icon={PieChart} label="Stats" />
            <NavItem page="settings" icon={SettingsIcon} label="Settings" />
        </div>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
