import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    // Use Supabase client directly for better compatibility in restricted environments
    const { data: allSalaries, error } = await supabase
      .from('Salary')
      .select('company, total_compensation');

    if (error) throw error;

    const groups: Record<string, { count: number; total: number }> = {};
    
    allSalaries.forEach(s => {
      if (!groups[s.company]) {
        groups[s.company] = { count: 0, total: 0 };
      }
      groups[s.company].count++;
      groups[s.company].total += s.total_compensation;
    });

    const result = Object.entries(groups)
      .map(([name, stats]) => ({
        name,
        count: stats.count,
        avg_tc: stats.total / stats.count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Trending API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
