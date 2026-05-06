'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import { supabase } from '@/lib/supabase';
import { Zap, ArrowRight, TrendingUp, ShieldCheck, Scale, Sparkles, ChevronDown } from 'lucide-react';

interface Salary {
  id: string;
  company: string;
  role: string;
  level: string;
  total_compensation: number;
}

export default function ComparePage() {
  const [salaries, setSalaries] = useState<Salary[]>([]);
  const [id1, setId1] = useState('');
  const [id2, setId2] = useState('');
  const [comparison, setComparison] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchSalaries();
  }, []);

  const fetchSalaries = async () => {
    const { data } = await supabase
      .from('Salary')
      .select('id, company, role, level, total_compensation')
      .order('created_at', { ascending: false });
    
    if (Array.isArray(data)) {
      setSalaries(data);
    }
  };

  const handleCompare = async () => {
    if (!id1 || !id2) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/compare?id1=${id1}&id2=${id2}`);
      const data = await res.json();
      setComparison(data);
    } catch (error) {
      console.error('Comparison error:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100">
      <Header />
      
      <main className="container mx-auto px-4 pt-44 pb-24">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Hero Section */}
          <div className="text-center space-y-4 max-w-3xl mx-auto animate-in slide-in-from-top duration-700">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-widest border border-blue-100 dark:border-blue-800">
              <Scale className="w-3 h-3" />
              <span>Decision Engine</span>
            </div>
            <h1 className="text-6xl font-black tracking-tighter">Compare Offers</h1>
            <p className="text-xl text-gray-500 font-medium">Standardize your market research. Select two data points to analyze the delta.</p>
          </div>

          {/* Selection UI */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative animate-in zoom-in duration-700 delay-200">
            {/* Center "VS" Badge */}
            <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="w-16 h-16 rounded-full bg-white dark:bg-gray-950 border-[6px] border-gray-50 dark:border-gray-900 flex items-center justify-center shadow-xl">
                <Zap className="w-6 h-6 text-blue-600 fill-current" />
              </div>
            </div>

            {[
              { id: id1, setId: setId1, label: 'OFFER A' },
              { id: id2, setId: setId2, label: 'OFFER B' }
            ].map((picker, idx) => (
              <div key={idx} className="glass-card p-10 rounded-[3rem] space-y-6 group hover:border-blue-500/30 transition-all">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{picker.label}</span>
                  <div className={`w-3 h-3 rounded-full ${picker.id ? 'bg-green-500 shadow-lg shadow-green-500/20' : 'bg-gray-200 dark:bg-gray-800'}`} />
                </div>
                <div className="relative">
                  <select
                    className="w-full px-8 py-5 rounded-3xl bg-gray-50 dark:bg-gray-800/50 border-none outline-none appearance-none focus:ring-2 focus:ring-blue-500 font-black text-lg transition-all"
                    value={picker.id}
                    onChange={(e) => picker.setId(e.target.value)}
                  >
                    <option value="">Select Salary Data...</option>
                    {salaries.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.company.toUpperCase()} - {s.role} ({s.level})
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                </div>
                {picker.id && (
                  <div className="pt-4 flex items-center space-x-3 text-sm font-bold text-gray-500">
                    <Sparkles className="w-4 h-4 text-blue-500" />
                    <span>Real-time benchmark selected</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-center animate-in fade-in duration-1000 delay-500">
            <button
              onClick={handleCompare}
              disabled={loading || !id1 || !id2}
              className="premium-button px-16 py-6 text-xl shadow-blue-500/25 flex items-center space-x-4 group"
            >
              <span>{loading ? 'Analyzing Data...' : 'Analyze Market Delta'}</span>
              {!loading && <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />}
            </button>
          </div>

          {/* Comparison Results */}
          {comparison && (
            <div className="animate-in slide-in-from-bottom duration-1000">
              <div className="glass-card rounded-[4rem] overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100 dark:divide-gray-800">
                  
                  {/* Left Column (Offer A) */}
                  <div className="p-12 space-y-8 bg-gray-50/30 dark:bg-white/[0.01]">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-blue-500/20">
                        {comparison.salary1.company.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-2xl font-black capitalize">{comparison.salary1.company}</h3>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{comparison.salary1.level} • {comparison.salary1.role}</p>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Base Salary</p>
                        <p className="text-2xl font-black">{formatCurrency(comparison.salary1.base)}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Bonus & Equity</p>
                        <p className="text-2xl font-black">{formatCurrency(comparison.salary1.bonus + comparison.salary1.stock)}</p>
                      </div>
                    </div>
                  </div>

                  {/* Middle Column (Analytics Delta) */}
                  <div className="p-12 space-y-8 flex flex-col items-center justify-center text-center relative overflow-hidden bg-white dark:bg-gray-950">
                    <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600" />
                    <div className="space-y-2">
                       <p className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Total Value Delta</p>
                       <h2 className={`text-6xl font-black tracking-tighter ${comparison.difference.total >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                         {comparison.difference.total >= 0 ? '+' : ''}{formatCurrency(comparison.difference.total)}
                       </h2>
                    </div>
                    <div className="px-6 py-3 rounded-2xl bg-gray-100 dark:bg-gray-900 text-sm font-black uppercase tracking-widest">
                       {comparison.difference.level}
                    </div>
                    <div className="flex items-center space-x-2 text-xs font-bold text-gray-500">
                      <ShieldCheck className="w-4 h-4 text-green-500" />
                      <span>Verified Comparative Intel</span>
                    </div>
                  </div>

                  {/* Right Column (Offer B) */}
                  <div className="p-12 space-y-8 bg-gray-50/30 dark:bg-white/[0.01]">
                    <div className="flex items-center space-x-4 justify-end text-right">
                      <div className="space-y-1">
                        <h3 className="text-2xl font-black capitalize">{comparison.salary2.company}</h3>
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{comparison.salary2.level} • {comparison.salary2.role}</p>
                      </div>
                      <div className="w-14 h-14 rounded-2xl bg-purple-600 flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-purple-500/20">
                        {comparison.salary2.company.charAt(0)}
                      </div>
                    </div>
                    <div className="space-y-6 text-right">
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Base Salary</p>
                        <p className="text-2xl font-black">{formatCurrency(comparison.salary2.base)}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Bonus & Equity</p>
                        <p className="text-2xl font-black">{formatCurrency(comparison.salary2.bonus + comparison.salary2.stock)}</p>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
