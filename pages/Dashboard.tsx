import React, { useMemo } from 'react';
import { useApp } from '../contexts/Store';
import { ArrowUpRight, ArrowDownRight, Wallet, History } from 'lucide-react';
import { format } from 'date-fns';

const Dashboard = () => {
  const { transactions, categories, settings, setPage } = useApp();

  const summary = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const monthlyTransactions = transactions.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const income = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);

    const expense = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);

    const totalBalance = transactions
        .reduce((acc, t) => acc + (t.type === 'income' ? t.amount : -t.amount), 0);

    return { income, expense, balance: totalBalance };
  }, [transactions]);

  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const getCategory = (id: string) => categories.find(c => c.id === id);

  return (
    <div className="p-6 pb-20 space-y-6">
      <header className="flex justify-between items-center mb-2">
        <div>
          <h2 className="text-slate-500 text-sm font-medium">Total Balance</h2>
          <h1 className="text-3xl font-bold text-slate-800 mt-1">
            {settings.currency} {summary.balance.toFixed(2)}
          </h1>
        </div>
        <div className="p-2 bg-emerald-100 rounded-full">
            <Wallet className="text-emerald-600" size={24} />
        </div>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
          <div className="flex items-center space-x-2 text-emerald-600 mb-2">
            <div className="bg-white p-1.5 rounded-full">
                <ArrowDownRight size={16} />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wide">Income</span>
          </div>
          <p className="text-xl font-bold text-slate-800">
            {settings.currency} {summary.income.toFixed(2)}
          </p>
          <p className="text-xs text-slate-400 mt-1">This Month</p>
        </div>

        <div className="bg-rose-50 p-4 rounded-2xl border border-rose-100">
          <div className="flex items-center space-x-2 text-rose-600 mb-2">
            <div className="bg-white p-1.5 rounded-full">
                <ArrowUpRight size={16} />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wide">Expense</span>
          </div>
          <p className="text-xl font-bold text-slate-800">
            {settings.currency} {summary.expense.toFixed(2)}
          </p>
          <p className="text-xs text-slate-400 mt-1">This Month</p>
        </div>
      </div>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-slate-800">Recent Transactions</h3>
          <button onClick={() => setPage('transactions')} className="text-sm text-emerald-600 font-medium">See All</button>
        </div>
        
        <div className="space-y-3">
          {recentTransactions.length === 0 ? (
             <div className="flex flex-col items-center justify-center py-8 text-slate-400">
                 <History size={48} className="mb-2 opacity-50"/>
                 <p className="text-sm">No transactions yet</p>
             </div>
          ) : (
            recentTransactions.map(t => {
                const category = getCategory(t.categoryId);
                return (
                    <div key={t.id} className="flex items-center justify-between bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                        <div className="flex items-center space-x-3">
                            <div 
                              className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg"
                              style={{ backgroundColor: category?.color || '#cbd5e1' }}
                            >
                                {/* Simple text icon representation for simplicity without full icon set map */}
                                {category?.name.charAt(0)}
                            </div>
                            <div>
                                <p className="font-semibold text-slate-800">{category?.name || 'Unknown'}</p>
                                <p className="text-xs text-slate-400">{format(new Date(t.date), 'MMM d, yyyy')}</p>
                            </div>
                        </div>
                        <div className={`font-bold ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                            {t.type === 'income' ? '+' : '-'}{settings.currency}{t.amount.toFixed(2)}
                        </div>
                    </div>
                );
            })
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
