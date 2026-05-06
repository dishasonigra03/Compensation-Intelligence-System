'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import { 
  TrendingUp, 
  Award, 
  Zap, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  MoveRight, 
  BarChart3,
  Globe,
  Lock,
  PieChart,
  MessageSquare,
  Search,
  ChevronRight,
  TrendingDown
} from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

interface TrendingCompany {
  name: string;
  count: number;
  avg_tc: number;
}

interface Stats {
  totalEntries: number;
  companyCount: number;
}

export default function Home() {
  const [trending, setTrending] = useState<TrendingCompany[]>([]);
  const [stats, setStats] = useState<Stats>({ totalEntries: 0, companyCount: 0 });

  useEffect(() => {
    fetchTrending();
    fetchStats();

    // Real-time stats listener
    const channel = supabase
      .channel('home_stats')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'Salary' },
        () => {
          fetchStats();
          fetchTrending();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const fetchTrending = async () => {
    try {
      const res = await fetch('/api/trending');
      const data = await res.json();
      if (Array.isArray(data)) {
        setTrending(data);
      } else {
        setTrending([]);
      }
    } catch (error) {
      console.error('Failed to fetch trending companies:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats');
      const data = await res.json();
      setStats(data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
      notation: 'compact',
    }).format(amount);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-black text-gray-900 dark:text-gray-100 selection:bg-blue-500/30 selection:text-blue-200">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section: Split Layout */}
        <section className="relative pt-44 pb-20 overflow-hidden border-b border-gray-100 dark:border-gray-900/50">
          {/* Animated Background Gradients */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
             <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
             <div className="absolute -bottom-1/4 -left-1/4 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px] animate-pulse delay-1000" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center max-w-7xl mx-auto">
              {/* Left Content */}
              <div className="space-y-10 animate-in slide-in-from-left duration-1000">
                <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100/50 dark:border-blue-800/50 text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-[0.2em]">
                  <Sparkles className="w-3 h-3" />
                  <span>Real-time Indian Tech Benchmarks</span>
                </div>
                
                <div className="space-y-6">
                  <h1 className="text-7xl md:text-[110px] font-black tracking-tighter leading-[0.8] mb-4">
                    The <span className="gradient-text">Gold Standard</span> <br />
                    for Levels.
                  </h1>
                  <p className="text-2xl text-gray-500 dark:text-gray-400 font-medium max-w-xl leading-relaxed">
                    Stop guessing your worth based on job titles. We map the entire market by <span className="text-gray-900 dark:text-gray-100 font-black">Standardized Levels (L3-L6)</span>.
                  </p>
                </div>

                <div className="pt-4 max-w-xl">
                  <div className="glass-card p-2 rounded-[2.5rem] shadow-2xl shadow-blue-500/10">
                    <SearchBar />
                  </div>
                  <div className="flex flex-wrap items-center gap-4 mt-6 text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <span>Trending:</span>
                    {['Google L4', 'Amazon L5', 'Flipkart SDE2'].map(tag => (
                      <button key={tag} className="px-3 py-1.5 rounded-lg bg-gray-50 dark:bg-gray-900 hover:bg-blue-600 hover:text-white transition-all">
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Live Market Card */}
              <div className="relative animate-in zoom-in duration-1000 delay-300">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[50px] opacity-10 blur-3xl" />
                <div className="glass-card p-1 rounded-[40px] shadow-2xl relative">
                  <div className="bg-white dark:bg-gray-950 rounded-[38px] p-10 space-y-8">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Global Market Stats</p>
                        <h4 className="text-xl font-black">Verification Pulse</h4>
                      </div>
                      <div className="flex items-center space-x-2 text-green-500">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                        <span className="text-[10px] font-black">LIVE</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div className="p-6 rounded-3xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Entries</p>
                        <p className="text-3xl font-black">{stats.totalEntries || '...'}</p>
                      </div>
                      <div className="p-6 rounded-3xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Companies</p>
                        <p className="text-3xl font-black">{stats.companyCount || '...'}</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Recent Verified Submissions</p>
                      {[
                        { company: 'Google', level: 'L4', tc: '₹42L' },
                        { company: 'Amazon', level: 'L5', tc: '₹68L' },
                        { company: 'Swiggy', level: 'SDE-2', tc: '₹35L' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50/50 dark:bg-gray-900/50">
                          <div className="flex items-center space-x-3">
                             <div className="w-8 h-8 rounded-lg bg-blue-600/10 flex items-center justify-center font-black text-blue-600 text-xs">
                               {item.company.charAt(0)}
                             </div>
                             <div>
                               <p className="text-xs font-bold">{item.company}</p>
                               <p className="text-[10px] text-gray-500">{item.level}</p>
                             </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-black">{item.tc}</p>
                            <p className="text-[8px] text-green-500 font-black">VERIFIED</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Link href="/salaries" className="block w-full py-4 bg-gray-900 dark:bg-blue-600 hover:bg-black dark:hover:bg-blue-700 text-white text-center font-black rounded-2xl transition-all shadow-lg shadow-blue-500/20">
                      Explore Live Table
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ticker Bar */}
        <div className="py-6 bg-gray-900 dark:bg-blue-600 overflow-hidden relative border-y border-white/10">
          <div className="flex whitespace-nowrap animate-ticker">
             {[...Array(10)].map((_, i) => (
               <div key={i} className="flex items-center space-x-8 px-8 text-[10px] font-black text-white/50 uppercase tracking-[0.3em]">
                 <span>Google L4 verified</span>
                 <Zap className="w-3 h-3 fill-current text-white/20" />
                 <span>Amazon L5 verified</span>
                 <Zap className="w-3 h-3 fill-current text-white/20" />
                 <span>Microsoft SDE-2 verified</span>
                 <Zap className="w-3 h-3 fill-current text-white/20" />
               </div>
             ))}
          </div>
        </div>

        {/* Level Brackets Section */}
        <section className="py-32 container mx-auto px-4">
           <div className="max-w-6xl mx-auto space-y-16">
              <div className="text-center space-y-4">
                 <h2 className="text-5xl font-black tracking-tighter">Standardized Levels (L3-L6)</h2>
                 <p className="text-gray-500 font-medium text-lg">We map every title to a global benchmark for pinpoint accuracy.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                  { level: 'L3', label: 'Junior / Entry', range: '₹15L - ₹25L', companies: 'Google, Amazon, Meta' },
                  { level: 'L4', label: 'Mid-Level', range: '₹32L - ₹48L', companies: 'Stripe, Uber, Microsoft' },
                  { level: 'L5', label: 'Senior / Staff', range: '₹55L - ₹85L', companies: 'Goldman, Flipkart, Atlassian' },
                  { level: 'L6', label: 'Principal', range: '₹1.2Cr+', companies: 'Founders, Tech Leads' }
                ].map((item) => (
                  <div key={item.level} className="glass-card p-8 rounded-[2.5rem] group hover:bg-blue-600 transition-all duration-500 hover:-translate-y-2">
                    <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-black text-xl mb-6 group-hover:bg-white group-hover:text-blue-600 transition-colors">
                      {item.level}
                    </div>
                    <h3 className="text-lg font-black group-hover:text-white mb-1">{item.label}</h3>
                    <p className="text-sm font-bold text-gray-400 group-hover:text-white/60 mb-6 tracking-widest uppercase">Benchmark Bracket</p>
                    <p className="text-2xl font-black group-hover:text-white tracking-tighter mb-4">{item.range}</p>
                    <p className="text-[10px] font-bold text-gray-500 group-hover:text-white/50 uppercase tracking-widest">{item.companies}</p>
                  </div>
                ))}
              </div>
           </div>
        </section>

        {/* Trending Section */}
        <section className="py-32 border-t border-gray-100 dark:border-gray-900/50 bg-gray-50/30 dark:bg-white/[0.02]">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="flex items-center justify-between mb-16">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-blue-600">
                    <TrendingUp className="w-5 h-5" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Market Activity</span>
                  </div>
                  <h2 className="text-5xl font-black tracking-tight">Trending Tiers</h2>
                </div>
                <Link href="/salaries" className="group flex items-center space-x-3 text-xs font-black uppercase tracking-widest text-gray-500 hover:text-blue-600 transition-all">
                  <span>Explore Full Table</span>
                  <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array.isArray(trending) && trending.length > 0 ? (
                  trending.map((company, i) => (
                    <Link 
                      key={company.name} 
                      href={`/company/${company.name}`}
                      className="group p-10 rounded-[2.5rem] glass-card hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-2 animate-in slide-in-from-bottom duration-700"
                      style={{ animationDelay: `${i * 100}ms` }}
                    >
                      <div className="flex justify-between items-start mb-8">
                        <div className="w-14 h-14 rounded-[1.25rem] bg-blue-600/10 dark:bg-blue-600/20 flex items-center justify-center text-blue-600 font-black text-2xl capitalize group-hover:scale-110 transition-transform">
                          {company.name.charAt(0)}
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{company.count} ENTRIES</span>
                          <div className="flex items-center space-x-1 text-green-500 mt-1">
                            <Zap className="w-3 h-3 fill-current" />
                            <span className="text-[10px] font-bold">HOT TIER</span>
                          </div>
                        </div>
                      </div>
                      <h3 className="text-3xl font-black capitalize mb-2 group-hover:text-blue-600 transition-colors">{company.name}</h3>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-8">Median Total Comp</p>
                      <div className="flex items-end justify-between">
                        <p className="text-4xl font-black text-gray-900 dark:text-gray-100 tracking-tighter">
                          {formatCurrency(company.avg_tc)}
                        </p>
                        <MoveRight className="w-6 h-6 text-gray-300 group-hover:text-blue-600 transition-colors" />
                      </div>
                    </Link>
                  ))
                ) : (
                  [1, 2, 3].map((n) => (
                    <div key={n} className="h-[320px] rounded-[2.5rem] bg-gray-50 dark:bg-gray-900 animate-pulse border border-gray-100 dark:border-gray-800" />
                  ))
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Feature Comparison UI Example */}
        <section className="py-32 border-t border-gray-100 dark:border-gray-900/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-6xl font-black tracking-tighter leading-[0.9]">
                    Side-by-side <br />
                    <span className="gradient-text">Offer Deltas.</span>
                  </h2>
                  <p className="text-lg text-gray-500 font-medium leading-relaxed">
                    Compare two specific data points to understand the exact difference in base pay, bonus potential, and equity vesting.
                  </p>
                </div>
                
                <div className="space-y-6">
                  {[
                    { label: "Level Parity", desc: "We ensure you compare apple-to-apple levels." },
                    { label: "Equity Vesting", desc: "Calculated annual value of RSU/ESOP grants." },
                    { label: "Confidence", desc: "Data trust scores based on verification depth." }
                  ].map((item) => (
                    <div key={item.label} className="flex items-start space-x-4">
                      <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0 mt-1">
                        <Zap className="w-3 h-3 text-blue-600 fill-current" />
                      </div>
                      <div>
                         <h4 className="font-black text-sm uppercase tracking-widest">{item.label}</h4>
                         <p className="text-sm text-gray-400 font-medium">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Link href="/compare" className="premium-button inline-flex items-center space-x-3 group">
                  <span>Open Comparison Engine</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="relative group">
                <div className="absolute -inset-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[50px] opacity-10 blur-[80px]" />
                <div className="glass-card p-1 rounded-[40px] shadow-2xl relative overflow-hidden">
                   {/* Mock UI */}
                   <div className="bg-white dark:bg-gray-950 rounded-[38px] p-10 space-y-8">
                      <div className="flex items-center justify-between">
                         <h4 className="text-xs font-black uppercase tracking-widest">Market Comparison</h4>
                         <span className="text-[10px] font-black text-green-500">+ ₹12.4L Delta</span>
                      </div>
                      <div className="space-y-4">
                         <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                            <div className="flex items-center space-x-3">
                               <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-xl">G</div>
                               <div><p className="text-xs font-black">Google L4</p><p className="text-[10px] text-gray-500">Bangalore</p></div>
                            </div>
                            <p className="text-lg font-black">₹42.5L</p>
                         </div>
                         <div className="flex justify-center -my-2 relative z-10">
                            <div className="w-10 h-10 rounded-full bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 flex items-center justify-center shadow-lg"><Zap className="w-4 h-4 text-blue-600" /></div>
                         </div>
                         <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                            <div className="flex items-center space-x-3">
                               <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white font-black text-xl">A</div>
                               <div><p className="text-xs font-black">Amazon L4</p><p className="text-[10px] text-gray-500">Hyderabad</p></div>
                            </div>
                            <p className="text-lg font-black">₹38.2L</p>
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global CTA */}
        <section className="py-32 container mx-auto px-4">
          <div className="max-w-6xl mx-auto rounded-[4rem] bg-gray-900 dark:bg-blue-600 p-20 text-center text-white space-y-10 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />
              
              <div className="space-y-4 relative z-10">
                <h2 className="text-6xl md:text-7xl font-black tracking-tighter">Empowering the <br /> modern engineer.</h2>
                <p className="text-xl opacity-80 max-w-xl mx-auto">Join thousands of software engineers who use our intelligence to negotiate their true market worth.</p>
              </div>
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative z-10">
                <Link href="/salaries" className="w-full md:w-auto px-12 py-6 bg-white text-gray-900 font-black rounded-2xl hover:scale-105 transition-transform shadow-xl">
                  Explore Market Benchmarks
                </Link>
                <div className="flex items-center space-x-3 text-sm font-black opacity-60">
                   <MessageSquare className="w-5 h-5" />
                   <span className="uppercase tracking-widest">Community-Driven</span>
                </div>
              </div>
          </div>
        </section>
      </main>

      <footer className="py-20 border-t border-gray-100 dark:border-gray-900/50 bg-gray-50/30 dark:bg-white/[0.02]">
        <div className="container mx-auto px-4 text-center space-y-10">
          <div className="flex flex-col items-center space-y-4">
             <div className="w-12 h-12 bg-blue-600 rounded-[1.25rem] flex items-center justify-center shadow-xl shadow-blue-500/20">
                <BarChart3 className="w-7 h-7 text-white" />
             </div>
             <p className="text-3xl font-black tracking-tighter">Comp<span className="text-blue-600">Intel</span></p>
          </div>
          
          <div className="flex justify-center space-x-12 text-xs font-black uppercase tracking-[0.2em] text-gray-500">
            <Link href="/salaries" className="hover:text-blue-600 transition-colors">Explorer</Link>
            <Link href="/compare" className="hover:text-blue-600 transition-colors">Compare Engine</Link>
            <Link href="#" className="hover:text-blue-600 transition-colors">Level Mapping</Link>
          </div>
          
          <div className="space-y-2">
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em]">The Gold Standard for Tech Levels</p>
            <p className="text-gray-300 dark:text-gray-700 text-[10px] font-medium italic">© 2026 Compensation Intelligence. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
