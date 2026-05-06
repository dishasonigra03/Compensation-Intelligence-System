'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/company/${query.trim().toLowerCase()}`);
    }
  };

  return (
    <form 
      onSubmit={handleSearch}
      className="relative max-w-2xl mx-auto group"
    >
      <div className="absolute inset-0 bg-blue-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />
      <div className="relative flex items-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-500 transition-all">
        <div className="pl-4 pr-2 text-gray-400">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          placeholder="Search for a company (e.g. Google, Meta, Amazon)..."
          className="flex-grow bg-transparent border-none outline-none text-lg py-2 placeholder:text-gray-400 font-medium"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-bold transition-all"
        >
          Search
        </button>
      </div>
    </form>
  );
}
