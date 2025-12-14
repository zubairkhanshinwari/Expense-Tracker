import React, { useState } from 'react';
import { useApp } from '../contexts/Store';
import { TransactionType } from '../types';
import { ArrowLeft, Check, Calendar } from 'lucide-react';

const AddTransaction = () => {
  const { categories, addTransaction, setPage, settings } = useApp();
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const filteredCategories = categories.filter(c => c.type === type);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !categoryId) return;

    addTransaction({
        amount: parseFloat(amount),
        categoryId,
        note,
        type,
        date: new Date(date).toISOString(),
    });

    setPage('dashboard');
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-6 pb-2">
        <button onClick={() => setPage('dashboard')} className="flex items-center text-slate-500 mb-4">
            <ArrowLeft size={20} className="mr-1" /> Back
        </button>
        <h1 className="text-2xl font-bold text-slate-800">Add Transaction</h1>
      </div>

      {/* Type Switcher */}
      <div className="px-6 py-2">
          <div className="flex bg-slate-100 p-1 rounded-xl">
              <button 
                onClick={() => { setType('expense'); setCategoryId(''); }}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${type === 'expense' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500'}`}
              >
                  Expense
              </button>
              <button 
                onClick={() => { setType('income'); setCategoryId(''); }}
                className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${type === 'income' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'}`}
              >
                  Income
              </button>
          </div>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 p-6 space-y-6 overflow-y-auto no-scrollbar pb-24">
          
          {/* Amount Input */}
          <div className="space-y-2">
              <label className="text-sm font-medium text-slate-500">Amount ({settings.currency})</label>
              <input 
                type="number" 
                step="0.01" 
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className={`w-full text-4xl font-bold bg-transparent border-b-2 focus:outline-none p-2 ${type === 'expense' ? 'text-rose-600 border-rose-100 focus:border-rose-500' : 'text-emerald-600 border-emerald-100 focus:border-emerald-500'}`}
                required
                autoFocus
              />
          </div>

          {/* Category Grid */}
          <div className="space-y-2">
              <label className="text-sm font-medium text-slate-500">Category</label>
              <div className="grid grid-cols-3 gap-3">
                  {filteredCategories.map(cat => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategoryId(cat.id)}
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center space-y-2 transition-all ${categoryId === cat.id ? `bg-${type === 'income' ? 'emerald' : 'rose'}-50 border-${type === 'income' ? 'emerald' : 'rose'}-500 ring-1 ring-${type === 'income' ? 'emerald' : 'rose'}-500` : 'border-slate-200 hover:bg-slate-50'}`}
                      >
                          <div 
                            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm"
                            style={{ backgroundColor: cat.color }}
                          >
                             {cat.name.charAt(0)}
                          </div>
                          <span className="text-xs font-medium text-slate-700">{cat.name}</span>
                      </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setPage('categories')}
                    className="p-3 rounded-xl border border-dashed border-slate-300 flex flex-col items-center justify-center space-y-2 text-slate-400 hover:bg-slate-50"
                  >
                      <span className="text-2xl">+</span>
                      <span className="text-xs">Edit</span>
                  </button>
              </div>
          </div>

          {/* Date Picker */}
          <div className="space-y-2">
              <label className="text-sm font-medium text-slate-500">Date</label>
              <div className="relative">
                  <Calendar className="absolute left-3 top-3 text-slate-400" size={20} />
                  <input 
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 pl-10 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
              </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
              <label className="text-sm font-medium text-slate-500">Note (Optional)</label>
              <textarea 
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="What was this for?"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
          </div>

          {/* Submit Button */}
          <button 
            type="submit"
            className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg transition-transform active:scale-95 flex items-center justify-center space-x-2 ${type === 'expense' ? 'bg-rose-600 shadow-rose-200' : 'bg-emerald-600 shadow-emerald-200'}`}
          >
              <Check size={24} />
              <span>Save Transaction</span>
          </button>

      </form>
    </div>
  );
};

export default AddTransaction;
