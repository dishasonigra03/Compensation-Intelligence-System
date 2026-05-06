'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ExternalLink, Zap, Search, SlidersHorizontal, MapPin, Briefcase, ChevronRight } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface Salary {
  id: string;
  company: string;
  role: string;
  level: string;
  location: string;
  experience_years: number;
  total_compensation: number;
  confidence_score: number;
}

export default function SalaryTable() {
  const [salaries, setSalaries] = useState<Salary[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    company: '',
    role: '',
    level: '',
  });
  const [newlyAddedIds, setNewlyAddedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetchSalaries();

    const channel = supabase
      .channel('salary_changes')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'Salary' },
        (payload) => {
          const newSalary = payload.new as Salary;
          setSalaries((current) => [newSalary, ...current]);
          setNewlyAddedIds((prev) => new Set(prev).add(newSalary.id));
          
          // Clear the "NEW" badge after 5 seconds
          setTimeout(() => {
            setNewlyAddedIds((prev) => {
              const next = new Set(prev);
              next.delete(newSalary.id);
              return next;
            });
          }, 5000);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [filters]);

  const fetchSalaries = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (filters.company) queryParams.append('company', filters.company);
      if (filters.role) queryParams.append('role', filters.role);
      if (filters.level) queryParams.append('level', filters.level);

      const res = await fetch(`/api/salaries?${queryParams.toString()}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setSalaries(data);
      } else {
        setSalaries([]);
      }
    } catch (error) {
      console.error('Failed to fetch salaries:', error);
    } finally {
      setLoading(false);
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom duration-700">
      {/* Search & Filter Bar */}
      <div className="glass-card p-6 rounded-[2rem] flex flex-col md:flex-row gap-4 items-center">
        <div className="flex-grow w-full relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search companies or roles..."
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border-none outline-none focus:ring-2 focus:ring-blue-500 font-medium"
            value={filters.company || filters.role}
            onChange={(e) => setFilters({ ...filters, company: e.target.value })}
          />
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <select
            className="px-6 py-3 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border-none outline-none focus:ring-2 focus:ring-blue-500 font-bold text-sm min-w-[140px]"
            value={filters.level}
            onChange={(e) => setFilters({ ...filters, level: e.target.value })}
          >
            <option value="">All Levels</option>
            <option value="L3">L3 (Junior)</option>
            <option value="L4">L4 (Mid)</option>
            <option value="L5">L5 (Senior)</option>
            <option value="L6">L6 (Staff)</option>
          </select>
          <button className="p-3 rounded-2xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <SlidersHorizontal className="w-5 h-5 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="glass-card rounded-[2.5rem] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 dark:bg-gray-800/30">
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Company & Role</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-center">Level</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-center">Experience</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-right">Total Compensation</th>
                <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] text-center">Trust</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-8 py-32 text-center">
                    <div className="flex flex-col items-center space-y-4">
                      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                      <p className="text-sm font-bold text-gray-500">Retrieving Market Data...</p>
                    </div>
                  </td>
                </tr>
              ) : salaries.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-32 text-center">
                    <p className="text-gray-500 font-bold">No results found for your search.</p>
                  </td>
                </tr>
              ) : (
                salaries.map((salary) => (
                  <tr key={salary.id} className="table-row group">
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 font-black text-lg capitalize shadow-sm">
                          {salary.company.charAt(0)}
                        </div>
                        <div className="space-y-1">
                          <Link href={`/company/${salary.company}`} className="font-black text-gray-900 dark:text-gray-100 hover:text-blue-600 transition-colors capitalize flex items-center space-x-1">
                            <span>{salary.company}</span>
                            <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" />
                            {newlyAddedIds.has(salary.id) && (
                              <span className="ml-2 px-2 py-0.5 rounded-md bg-green-500 text-white text-[8px] font-black uppercase tracking-widest animate-pulse">
                                JUST NOW
                              </span>
                            )}
                          </Link>
                          <div className="flex items-center space-x-2 text-xs text-gray-500 font-medium">
                            <Briefcase className="w-3 h-3" />
                            <span>{salary.role}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className="inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-100 dark:border-blue-800/50">
                        {salary.level}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="flex flex-col items-center space-y-1">
                        <span className="text-sm font-black">{salary.experience_years}y</span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Experience</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="space-y-1">
                        <p className="text-lg font-black text-gray-900 dark:text-gray-100">{formatCurrency(salary.total_compensation)}</p>
                        <div className="flex items-center justify-end space-x-1 text-[10px] font-bold text-green-500">
                          <Zap className="w-3 h-3 fill-current" />
                          <span>TOP 10% MARKET</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="w-24 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full mx-auto overflow-hidden">
                        <div 
                          className="h-full bg-blue-600 rounded-full" 
                          style={{ width: `${(salary.confidence_score || 1) * 100}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
