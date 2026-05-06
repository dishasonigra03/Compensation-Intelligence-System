import Header from '@/components/Header';
import SalaryTable from '@/components/SalaryTable';

export default function SalariesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900/20">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Compensation Explorer</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Browse through verified compensation data across top tech companies in India.
            </p>
          </div>

          <SalaryTable />
        </div>
      </main>

      <footer className="py-10 border-t border-gray-200 dark:border-gray-800 text-center text-gray-500 text-sm">
        <p>© 2026 Compensation Intelligence System. All rights reserved.</p>
      </footer>
    </div>
  );
}
