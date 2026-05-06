import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    const { data: allSalaries, error } = await supabase
      .from('Salary')
      .select('company');

    if (error) throw error;

    const totalEntries = allSalaries.length;
    const companyCount = new Set(allSalaries.map(s => s.company)).size;

    return NextResponse.json({
      totalEntries,
      companyCount,
    });
  } catch (error) {
    console.error('Stats API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
