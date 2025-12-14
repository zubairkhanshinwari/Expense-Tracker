import React, { useState } from 'react';
import { useApp } from '../contexts/Store';
import { ArrowLeft, Trash2, Plus } from 'lucide-react';
import { TransactionType } from '../types';

const Categories = () => {
  const { categories, addCategory, removeCategory, setPage } = useApp();
  const [newCatName, setNewCatName] = useState('');
  const [newCatType, setNewCatType] = useState<TransactionType>('expense');
  const [showAdd, setShowAdd] = useState(false);

  // Simplified color palette picker
  const colors = ['#ef4444', '#f97316', '#f59e0b', '#84cc16', '#10b981', '#06b6d4', '#3b82f6', '#8b5cf6', '#d946ef', '#f43f5e', '#64748b'];
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName) return;
    addCategory({
      name: newCatName,
      type: newCatType,
      color: selectedColor,
      icon: 'circle' // Default generic icon
    });
    setNewCatName('');
    setShowAdd(false);
  };

  return (
    <div className="h-full flex flex-col p-6 bg-white">
      <div className="flex items-center mb-6">
        <button onClick={() => setPage('add')} className="mr-4 text-slate-500"><ArrowLeft /></button>
        <h1 className="text-2xl font-bold text-slate-800">Categories</h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar space-y-4 pb-20">
        {categories.map(cat => (
          <div key={cat.id} className="flex items-center justify-between p-3 border border-slate-100 rounded-xl shadow-sm">
             <div className="flex items-center space-x-3">
               <div className="w-8 h-8 rounded-full" style={{ backgroundColor: cat.color }}></div>
               <div>
                 <p className="font-semibold text-slate-700">{cat.name}</p>
                 <p className="text-xs text-slate-400 uppercase">{cat.type}</p>
               </div>
             </div>
             <button onClick={() => removeCategory(cat.id)} className="text-slate-300 hover:text-rose-500">
               <Trash2 size={18} />
             </button>
          </div>
        ))}
        
        {showAdd && (
          <form onSubmit={handleAdd} className="bg-slate-50 p-4 rounded-xl border border-slate-200 mt-4 space-y-4">
             <input 
               autoFocus
               className="w-full p-2 rounded-lg border focus:outline-emerald-500"
               placeholder="Category Name"
               value={newCatName}
               onChange={e => setNewCatName(e.target.value)}
             />
             <div className="flex space-x-2">
                <button type="button" onClick={() => setNewCatType('expense')} className={`flex-1 py-1 text-xs rounded border ${newCatType === 'expense' ? 'bg-rose-100 border-rose-300 text-rose-700' : 'bg-white'}`}>Expense</button>
                <button type="button" onClick={() => setNewCatType('income')} className={`flex-1 py-1 text-xs rounded border ${newCatType === 'income' ? 'bg-emerald-100 border-emerald-300 text-emerald-700' : 'bg-white'}`}>Income</button>
             </div>
             <div className="flex flex-wrap gap-2">
                {colors.map(c => (
                  <button 
                    type="button"
                    key={c} 
                    onClick={() => setSelectedColor(c)}
                    className={`w-6 h-6 rounded-full ${selectedColor === c ? 'ring-2 ring-offset-1 ring-slate-400' : ''}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
             </div>
             <div className="flex space-x-2">
                <button type="button" onClick={() => setShowAdd(false)} className="flex-1 py-2 bg-slate-200 rounded-lg text-sm">Cancel</button>
                <button type="submit" className="flex-1 py-2 bg-emerald-600 text-white rounded-lg text-sm">Save</button>
             </div>
          </form>
        )}

        {!showAdd && (
          <button 
            onClick={() => setShowAdd(true)}
            className="w-full py-3 border-2 border-dashed border-emerald-200 text-emerald-600 rounded-xl font-medium flex items-center justify-center space-x-2"
          >
             <Plus size={20} /> <span>New Category</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default Categories;
