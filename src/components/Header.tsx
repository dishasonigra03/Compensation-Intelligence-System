'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Plus, BarChart3, Users, Zap } from 'lucide-react';
import AddSalaryModal from './AddSalaryModal';

export default function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-black tracking-tighter">
            Comp<span className="text-blue-600">Intel</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Link href="/salaries" className="nav-link flex items-center space-x-2">
            <Users className="w-4 h-4" />
            <span>Salaries</span>
          </Link>
          <Link href="/compare" className="nav-link flex items-center space-x-2">
            <Zap className="w-4 h-4" />
            <span>Compare</span>
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="premium-button flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Salary</span>
          </button>
        </div>
      </div>

      <AddSalaryModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </header>
  );
}
