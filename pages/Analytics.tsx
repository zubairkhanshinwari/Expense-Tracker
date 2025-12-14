import React, { useMemo, useState } from 'react';
import { useApp } from '../contexts/Store';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, CartesianGrid } from 'recharts';
import { GeminiService } from '../services/gemini';
import { Sparkles, Mic, RefreshCw } from 'lucide-react';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#a855f7', '#ec4899', '#6366f1'];

const Analytics = () => {
  const { transactions, categories, settings } = useApp();
  const [view, setView] = useState<'expense' | 'income'>('expense');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  // --- Data Preparation ---
  const dataByCategory = useMemo(() => {
    const filtered = transactions.filter(t => t.type === view);
    const grouped: Record<string, number> = {};

    filtered.forEach(t => {
      const catName = categories.find(c => c.id === t.categoryId)?.name || 'Other';
      grouped[catName] = (grouped[catName] || 0) + t.amount;
    });

    return Object.entries(grouped).map(([name, value]) => ({ name, value }));
  }, [transactions, categories, view]);

  const dataByMonth = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // Initialize
    const monthlyData = months.map(m => ({ name: m, income: 0, expense: 0 }));

    transactions.forEach(t => {
      const d = new Date(t.date);
      if (d.getFullYear() === currentYear) {
        if (t.type === 'income') monthlyData[d.getMonth()].income += t.amount;
        else monthlyData[d.getMonth()].expense += t.amount;
      }
    });

    return monthlyData;
  }, [transactions]);

  // --- AI Logic ---
  const handleAiAnalysis = async () => {
    setLoadingAi(true);
    const query = "Analyze my spending habits for this month. What are my biggest expenses? Give me one tip to save money.";
    const result = await GeminiService.analyzeFinances(transactions, categories, query);
    setAiResponse(result);
    setLoadingAi(false);
  };

  return (
    <div className="p-6 pb-24 space-y-8">
      <h1 className="text-2xl font-bold text-slate-800">Analytics</h1>

      {/* Toggles */}
      <div className="flex bg-slate-100 p-1 rounded-lg w-full">
        <button onClick={() => setView('expense')} className={`flex-1 py-1.5 text-sm rounded-md font-medium transition ${view === 'expense' ? 'bg-white shadow text-rose-600' : 'text-slate-500'}`}>Expense</button>
        <button onClick={() => setView('income')} className={`flex-1 py-1.5 text-sm rounded-md font-medium transition ${view === 'income' ? 'bg-white shadow text-emerald-600' : 'text-slate-500'}`}>Income</button>
      </div>

      {/* Category Breakdown (Pie) */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="font-bold text-slate-700 mb-4">{view === 'expense' ? 'Expense' : 'Income'} Breakdown</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={dataByCategory}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {dataByCategory.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${settings.currency} ${value.toFixed(2)}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4">
          {dataByCategory.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2 text-xs">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
              <span className="text-slate-600 truncate">{entry.name}: {settings.currency}{entry.value.toFixed(0)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Trends (Bar/Line) */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="font-bold text-slate-700 mb-4">Monthly Trends (Year To Date)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dataByMonth}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={10} />
              <Tooltip />
              <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expense" fill="#f43f5e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Smart Insight Section */}
      <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2 text-indigo-700">
            <Sparkles size={20} />
            <h3 className="font-bold">Smart Financial Advisor</h3>
          </div>
          <button 
            onClick={handleAiAnalysis} 
            disabled={loadingAi}
            className="p-2 bg-white rounded-full text-indigo-600 shadow-sm disabled:opacity-50"
          >
            {loadingAi ? <RefreshCw className="animate-spin" size={16} /> : <Sparkles size={16} />}
          </button>
        </div>

        {aiResponse ? (
          <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
            {aiResponse}
          </div>
        ) : (
          <p className="text-sm text-indigo-400">
            Tap the sparkle button to get personalized insights about your spending habits powered by Gemini AI.
          </p>
        )}
      </div>
    </div>
  );
};

export default Analytics;
