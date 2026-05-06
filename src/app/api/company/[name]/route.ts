import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  const companyName = (await params).name.toLowerCase();

  try {
    const { data: salaries, error } = await supabase
      .from('Salary')
      .select('*')
      .eq('company', companyName);

    if (error) throw error;

    if (!salaries || salaries.length === 0) {
      return NextResponse.json({ error: 'Company not found' }, { status: 404 });
    }

    // Sort to calculate percentiles
    const sortedSalaries = [...salaries].sort((a, b) => a.total_compensation - b.total_compensation);
    const count = sortedSalaries.length;

    const getPercentile = (p: number) => {
      const idx = Math.floor((p / 100) * count);
      return sortedSalaries[idx]?.total_compensation || 0;
    };

    // Level distribution
    const levels: Record<string, number> = {};
    salaries.forEach(s => {
      levels[s.level] = (levels[s.level] || 0) + 1;
    });

    const stats = {
      name: companyName,
      count,
      median: getPercentile(50),
      p25: getPercentile(25),
      p75: getPercentile(75),
      p90: getPercentile(90),
      levels: Object.entries(levels).map(([level, count]) => ({ level, count })),
      recent: salaries.slice(0, 5),
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error('Company API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
