'use client';

import { useState, useEffect, use } from 'react';
import Header from '@/components/Header';
import { 
  TrendingUp, 
  Users, 
  MapPin, 
  Briefcase, 
  Zap, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles,
  BarChart4,
  Target,
  Award
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import Link from 'next/link';

interface CompanyStats {
  name: string;
  count: number;
  median: number;
  p25: number;
  p75: number;
  p90: number;
  levels: { level: string; count: number }[];
  recent: any[];
}

export default function CompanyPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = use(params);
  const [stats, setStats] = useState<CompanyStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, [name]);

  const fetchStats = async () => {
    try {
      const res = await fetch(`/api/company/${name}`);
      const data = await res.json();
      if (res.ok) {
        setStats(data);
      } else {
        setStats(null);
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      setStats(null);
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

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-black text-gray-500 uppercase tracking-widest">Analyzing Market Data...</p>
        </div>
      </div>
    );
  }

  if (!stats || !stats.name) {
    return (
      <div className="min-h-screen bg-white dark:bg-black">
        <Header />
        <div className="container mx-auto px-4 pt-44 text-center">
          <div className="w-20 h-20 bg-gray-100 dark:bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-8">
            <Users className="w-10 h-10 text-gray-400" />
          </div>
          <h1 className="text-4xl font-black mb-4 tracking-tighter">Company Data Not Available</h1>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">We don't have enough verified data points for this company yet. Be the first to share your compensation!</p>
          <Link href="/salaries" className="premium-button inline-block">
            Back to Market Explorer
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-gray-100">
      <Header />
      
      <main className="container mx-auto px-4 pt-44 pb-24">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Hero Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-gray-100 dark:border-gray-800">
            <div className="flex items-center space-x-8">
              <div className="w-24 h-24 rounded-[2rem] bg-blue-600 flex items-center justify-center text-white text-5xl font-black capitalize shadow-2xl shadow-blue-500/20">
                {stats.name.charAt(0)}
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-blue-600">
                  <ShieldCheck className="w-5 h-5" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">Verified Professional Benchmarks</span>
                </div>
                <h1 className="text-6xl font-black capitalize tracking-tighter">{stats.name}</h1>
                <div className="flex items-center space-x-4 text-sm font-bold text-gray-500 uppercase tracking-widest">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4" />
                    <span>{stats.count} Data Points</span>
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />
                  <span>Market Leader</span>
                </div>
              </div>
            </div>
            
            <div className="glass-card p-8 rounded-[2rem] min-w-[280px]">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Median Total Compensation</p>
              <p className="text-5xl font-black tracking-tighter">{formatCurrency(stats.median)}</p>
              <div className="flex items-center space-x-2 text-green-500 mt-2">
                <TrendingUp className="w-4 h-4" />
                <span className="text-[10px] font-black uppercase tracking-widest">Top 15% of Market</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: '25th Percentile', val: stats.p25, color: 'text-gray-500' },
              { label: '50th (Median)', val: stats.median, color: 'text-blue-600' },
              { label: '75th Percentile', val: stats.p75, color: 'text-purple-600' },
              { label: '90th Percentile', val: stats.p90, color: 'text-orange-500' },
            ].map((p) => (
              <div key={p.label} className="glass-card p-6 rounded-3xl space-y-2 group hover:border-blue-500/30 transition-all">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{p.label}</p>
                <p className={`text-2xl font-black ${p.color}`}>{formatCurrency(p.val)}</p>
                <div className="w-full h-1 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden mt-2">
                  <div className={`h-full bg-current opacity-50`} style={{ width: '60%' }} />
                </div>
              </div>
            ))}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Level Distribution */}
            <div className="lg:col-span-2 space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-black tracking-tight flex items-center space-x-3">
                  <BarChart4 className="w-6 h-6 text-blue-600" />
                  <span>Level Distribution</span>
                </h2>
                <div className="px-4 py-2 rounded-2xl bg-gray-50 dark:bg-gray-800 text-[10px] font-black uppercase tracking-widest">Standardized L3-L6</div>
              </div>
              
              <div className="glass-card p-8 rounded-[2.5rem] h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.levels}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888820" />
                    <XAxis 
                      dataKey="level" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#888', fontSize: 12, fontWeight: 'bold' }} 
                    />
                    <YAxis hide />
                    <Tooltip 
                      cursor={{ fill: 'transparent' }}
                      contentStyle={{ 
                        borderRadius: '16px', 
                        border: 'none', 
                        boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                        fontWeight: 'bold'
                      }}
                    />
                    <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                      {stats.levels.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#2563eb' : '#6366f1'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Market Comparison */}
            <div className="space-y-8">
              <h2 className="text-3xl font-black tracking-tight flex items-center space-x-3">
                <Target className="w-6 h-6 text-purple-600" />
                <span>Quick Intel</span>
              </h2>
              
              <div className="space-y-4">
                {[
                  { label: "Level L3 (Junior)", avg: "₹18L - ₹24L", icon: Sparkles },
                  { label: "Level L4 (Mid)", avg: "₹32L - ₹45L", icon: Zap },
                  { label: "Level L5 (Senior)", avg: "₹55L - ₹75L", icon: Award },
                ].map((item) => (
                  <div key={item.label} className="glass-card p-6 rounded-[2rem] group hover:bg-blue-600 hover:text-white transition-all cursor-default">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 group-hover:bg-white/20 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-blue-600 group-hover:text-white" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-60">{item.label}</p>
                        <p className="text-base font-black tracking-tight">{item.avg}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-8 rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-2xl shadow-blue-500/20">
                <h4 className="text-xl font-black mb-2">Offer Coming in?</h4>
                <p className="text-sm font-medium opacity-80 mb-6">Use our comparison engine to see exactly where your offer sits in the market.</p>
                <Link href="/compare" className="block w-full py-4 bg-white text-blue-600 text-center font-black rounded-2xl hover:scale-[1.02] transition-transform">
                  Launch Compare Engine
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
