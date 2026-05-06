interface StatCardProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon?: React.ReactNode;
}

export default function StatCard({ label, value, subValue, icon }: StatCardProps) {
  return (
    <div className="p-6 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">{label}</span>
        {icon && <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">{icon}</div>}
      </div>
      <div className="flex flex-col">
        <span className="text-3xl font-black text-gray-900 dark:text-gray-100">{value}</span>
        {subValue && <span className="text-sm text-gray-500 mt-1">{subValue}</span>}
      </div>
    </div>
  );
}
