import React, { useState } from 'react';
import { useApp } from '../contexts/Store';
import { Download, Upload, Trash, Lock, DollarSign, ChevronRight } from 'lucide-react';

const Settings = () => {
  const { settings, updateSettings, exportData, importData, clearData } = useApp();
  const [showPinInput, setShowPinInput] = useState(false);
  const [pinVal, setPinVal] = useState('');

  const handleCurrencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateSettings({ ...settings, currency: e.target.value });
  };

  const handlePinSetup = () => {
      if (pinVal.length === 4) {
          updateSettings({ ...settings, isPinEnabled: true, securityPin: pinVal });
          setShowPinInput(false);
          setPinVal('');
      }
  };

  const handleDisablePin = () => {
      updateSettings({ ...settings, isPinEnabled: false, securityPin: null });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
              if (event.target?.result) {
                  const success = importData(event.target.result as string);
                  if (success) alert('Data restored successfully!');
                  else alert('Invalid backup file.');
              }
          };
          reader.readAsText(file);
      }
  };

  return (
    <div className="p-6 h-full bg-slate-50">
      <h1 className="text-2xl font-bold text-slate-800 mb-8">Settings</h1>

      <div className="space-y-6">
        
        {/* General Section */}
        <section>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">General</h3>
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 flex justify-between items-center border-b border-slate-50">
                    <div className="flex items-center space-x-3 text-slate-700">
                        <DollarSign size={20} />
                        <span>Currency</span>
                    </div>
                    <select 
                      value={settings.currency} 
                      onChange={handleCurrencyChange}
                      className="bg-slate-50 border border-slate-200 rounded px-2 py-1 text-sm focus:outline-emerald-500"
                    >
                        <option value="$">USD ($)</option>
                        <option value="€">EUR (€)</option>
                        <option value="£">GBP (£)</option>
                        <option value="¥">JPY (¥)</option>
                        <option value="₹">INR (₹)</option>
                    </select>
                </div>
                
                {/* Security */}
                <div className="p-4 flex flex-col space-y-3">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-3 text-slate-700">
                            <Lock size={20} />
                            <span>App Lock</span>
                        </div>
                        <div 
                          className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${settings.isPinEnabled ? 'bg-emerald-500' : 'bg-slate-300'}`}
                          onClick={() => settings.isPinEnabled ? handleDisablePin() : setShowPinInput(!showPinInput)}
                        >
                            <div className={`w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform ${settings.isPinEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
                        </div>
                    </div>
                    {showPinInput && !settings.isPinEnabled && (
                        <div className="flex space-x-2 mt-2">
                            <input 
                              type="text" 
                              maxLength={4}
                              placeholder="Set 4-digit PIN"
                              value={pinVal}
                              onChange={(e) => setPinVal(e.target.value.replace(/\D/g,''))}
                              className="flex-1 border p-2 rounded text-sm"
                            />
                            <button onClick={handlePinSetup} className="bg-emerald-600 text-white px-3 rounded text-sm">Save</button>
                        </div>
                    )}
                </div>
            </div>
        </section>

        {/* Data Section */}
        <section>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Data Management</h3>
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <button onClick={exportData} className="w-full p-4 flex items-center space-x-3 text-slate-700 hover:bg-slate-50 text-left border-b border-slate-50">
                    <Download size={20} className="text-emerald-600" />
                    <div className="flex-1">
                        <p className="font-medium">Backup Data</p>
                        <p className="text-xs text-slate-400">Download JSON file</p>
                    </div>
                    <ChevronRight size={16} className="text-slate-300" />
                </button>

                <label className="w-full p-4 flex items-center space-x-3 text-slate-700 hover:bg-slate-50 cursor-pointer border-b border-slate-50">
                    <Upload size={20} className="text-blue-600" />
                    <div className="flex-1">
                        <p className="font-medium">Restore Data</p>
                        <p className="text-xs text-slate-400">Upload JSON file</p>
                    </div>
                    <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
                    <ChevronRight size={16} className="text-slate-300" />
                </label>

                <button 
                  onClick={() => { if(window.confirm('Are you sure? This cannot be undone.')) clearData(); }}
                  className="w-full p-4 flex items-center space-x-3 text-rose-600 hover:bg-rose-50 text-left"
                >
                    <Trash size={20} />
                    <div className="flex-1">
                        <p className="font-medium">Reset All Data</p>
                        <p className="text-xs text-rose-400">Clear all transactions</p>
                    </div>
                </button>
            </div>
        </section>

        <div className="text-center pt-8">
            <p className="text-xs text-slate-400">Expensify Web App v1.0</p>
        </div>

      </div>
    </div>
  );
};

export default Settings;
