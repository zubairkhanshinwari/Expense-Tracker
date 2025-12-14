import React, { useState } from 'react';
import { useApp } from '../contexts/Store';
import { Search, Trash2, Edit2, X } from 'lucide-react';
import { format } from 'date-fns';
import { Transaction } from '../types';

const Transactions = () => {
  const { transactions, categories, settings, removeTransaction, updateTransaction } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Edit State
  const [editAmount, setEditAmount] = useState('');
  const [editNote, setEditNote] = useState('');

  const getCategory = (id: string) => categories.find(c => c.id === id);

  const filtered = transactions.filter(t => {
      const cat = getCategory(t.categoryId);
      const searchLower = searchTerm.toLowerCase();
      return (
          t.note.toLowerCase().includes(searchLower) ||
          (cat?.name.toLowerCase().includes(searchLower)) ||
          t.amount.toString().includes(searchLower)
      );
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleEditStart = (t: Transaction) => {
      setEditingId(t.id);
      setEditAmount(t.amount.toString());
      setEditNote(t.note);
  };

  const handleEditSave = (t: Transaction) => {
      if (!editAmount) return;
      updateTransaction({
          ...t,
          amount: parseFloat(editAmount),
          note: editNote
      });
      setEditingId(null);
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Transactions</h1>

      <div className="relative mb-6">
          <Search className="absolute left-3 top-3 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-100 p-3 pl-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pb-24 no-scrollbar">
          {filtered.length === 0 ? (
              <div className="text-center text-slate-400 mt-10">
                  <p>No transactions found.</p>
              </div>
          ) : (
              filtered.map(t => {
                  const category = getCategory(t.categoryId);
                  const isEditing = editingId === t.id;

                  if (isEditing) {
                      return (
                          <div key={t.id} className="bg-white p-4 rounded-xl shadow-lg border-2 border-emerald-500 space-y-3">
                              <div className="flex justify-between items-center mb-2">
                                  <h3 className="font-bold text-slate-700">Edit Transaction</h3>
                                  <button onClick={() => setEditingId(null)}><X size={20} className="text-slate-400" /></button>
                              </div>
                              <input 
                                type="number" 
                                value={editAmount} 
                                onChange={(e) => setEditAmount(e.target.value)}
                                className="w-full p-2 border rounded-lg"
                                placeholder="Amount"
                              />
                              <input 
                                type="text" 
                                value={editNote} 
                                onChange={(e) => setEditNote(e.target.value)}
                                className="w-full p-2 border rounded-lg"
                                placeholder="Note"
                              />
                              <button 
                                onClick={() => handleEditSave(t)}
                                className="w-full bg-emerald-600 text-white p-2 rounded-lg font-medium"
                              >
                                  Save Changes
                              </button>
                          </div>
                      );
                  }

                  return (
                      <div key={t.id} className="group bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex justify-between items-center hover:shadow-md transition">
                          <div className="flex items-center space-x-3">
                            <div 
                              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                              style={{ backgroundColor: category?.color || '#94a3b8' }}
                            >
                                {category?.name.charAt(0)}
                            </div>
                            <div>
                                <p className="font-semibold text-slate-800">{category?.name}</p>
                                <p className="text-xs text-slate-400">{format(new Date(t.date), 'MMM d')} • {t.note || 'No note'}</p>
                            </div>
                          </div>
                          <div className="text-right">
                              <p className={`font-bold ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}`}>
                                {t.type === 'income' ? '+' : '-'}{settings.currency}{t.amount.toFixed(2)}
                              </p>
                              <div className="flex justify-end space-x-2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button onClick={() => handleEditStart(t)} className="text-slate-400 hover:text-emerald-600"><Edit2 size={14} /></button>
                                  <button onClick={() => removeTransaction(t.id)} className="text-slate-400 hover:text-rose-600"><Trash2 size={14} /></button>
                              </div>
                          </div>
                      </div>
                  )
              })
          )}
      </div>
    </div>
  );
};

export default Transactions;
