'use client';

import { useState, useMemo } from 'react';
import { X, CheckCircle2, TrendingUp, ShieldCheck, Sparkles } from 'lucide-react';

interface AddSalaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddSalaryModal({ isOpen, onClose }: AddSalaryModalProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    company: '',
    role: 'Software Engineer',
    level_standardized: 'L3',
    location: 'Bangalore, India',
    experience_years: 2,
    base_salary: 1500000,
    bonus: 200000,
    stock: 300000,
    confidence: 1.0,
  });

  const totalComp = useMemo(() => {
    return formData.base_salary + formData.bonus + formData.stock;
  }, [formData.base_salary, formData.bonus, formData.stock]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/ingest-salary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          onClose();
        }, 2000);
      } else {
        const err = await res.json();
        // Use a more professional error display than alert
        console.error('Submission Error:', err);
        alert(err.error || 'Failed to add salary. Please check your inputs.');
      }
    } catch (error) {
      console.error('Error adding salary:', error);
      alert('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white dark:bg-gray-950 w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden relative border border-gray-100 dark:border-gray-800 animate-in zoom-in duration-500">
        
        {success ? (
          <div className="p-20 text-center space-y-6 animate-in zoom-in duration-500">
            <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-black tracking-tighter">Verification Complete</h2>
              <p className="text-gray-500 font-medium max-w-xs mx-auto">Your compensation data has been standardized and pushed to the live market table.</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col h-full max-h-[90vh]">
            {/* Header */}
            <div className="flex items-center justify-between p-8 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-white/[0.02]">
              <div className="space-y-1">
                <div className="flex items-center space-x-2 text-blue-600">
                   <ShieldCheck className="w-4 h-4" />
                   <span className="text-[10px] font-black uppercase tracking-widest">Secure & Anonymous</span>
                </div>
                <h2 className="text-2xl font-black tracking-tight">Add Your Intel</h2>
              </div>
              <button onClick={onClose} className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-8 space-y-8 overflow-y-auto custom-scrollbar">
              {/* Dynamic TC Card */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl opacity-20 blur-lg group-hover:opacity-40 transition-opacity" />
                <div className="relative p-6 rounded-3xl bg-gray-900 text-white flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-400">Standardized Market TC</p>
                    <p className="text-4xl font-black tracking-tighter">{formatCurrency(totalComp)}</p>
                  </div>
                  <div className="flex flex-col items-end text-right">
                    <Sparkles className="w-6 h-6 text-yellow-400 mb-2" />
                    <span className="text-[10px] font-bold opacity-50 uppercase tracking-widest">Computed in real-time</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Company Entity</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Google"
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-transparent focus:border-blue-500/50 outline-none transition-all font-bold text-lg"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Job Role</label>
                  <input
                    required
                    type="text"
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-transparent focus:border-blue-500/50 outline-none transition-all font-bold text-lg"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Standardized Level</label>
                  <div className="relative">
                    <select
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-transparent focus:border-blue-500/50 outline-none transition-all font-bold text-lg appearance-none"
                      value={formData.level_standardized}
                      onChange={(e) => setFormData({ ...formData, level_standardized: e.target.value })}
                    >
                      <option value="L3">L3 (Junior / Entry)</option>
                      <option value="L4">L4 (Mid / SDE-2)</option>
                      <option value="L5">L5 (Senior / Staff)</option>
                      <option value="L6">L6 (Principal)</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                       <TrendingUp className="w-4 h-4" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Experience (Years)</label>
                  <input
                    required
                    type="number"
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-transparent focus:border-blue-500/50 outline-none transition-all font-bold text-lg"
                    value={formData.experience_years}
                    onChange={(e) => setFormData({ ...formData, experience_years: Number(e.target.value) })}
                  />
                </div>
              </div>

              <div className="p-8 rounded-[2rem] bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100/50 dark:border-blue-800/50 space-y-6">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-blue-600 uppercase tracking-widest ml-1">Base Salary (Annual Gross)</label>
                    <input
                      required
                      type="number"
                      className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-gray-950 border border-transparent focus:border-blue-500/50 outline-none transition-all font-black text-2xl text-blue-600"
                      value={formData.base_salary}
                      onChange={(e) => setFormData({ ...formData, base_salary: Number(e.target.value) })}
                    />
                 </div>
                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Variable Bonus</label>
                      <input
                        type="number"
                        className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-gray-950 border border-transparent focus:border-blue-500/50 outline-none transition-all font-bold text-lg"
                        value={formData.bonus}
                        onChange={(e) => setFormData({ ...formData, bonus: Number(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Stock (RSU/ESOP/Yr)</label>
                      <input
                        type="number"
                        className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-gray-950 border border-transparent focus:border-blue-500/50 outline-none transition-all font-bold text-lg"
                        value={formData.stock}
                        onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                      />
                    </div>
                 </div>
              </div>

              <button
                disabled={loading}
                type="submit"
                className="premium-button w-full py-6 text-xl shadow-2xl flex items-center justify-center space-x-3"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Processing Intel...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Submit Compensation</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
