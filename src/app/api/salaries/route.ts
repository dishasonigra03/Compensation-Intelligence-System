import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const company = searchParams.get('company');
  const role = searchParams.get('role');
  const level = searchParams.get('level');

  try {
    let query = supabase
      .from('Salary')
      .select('*')
      .order('total_compensation', { ascending: false });

    if (company) query = query.ilike('company', `%${company}%`);
    if (role) query = query.ilike('role', `%${role}%`);
    if (level) query = query.eq('level', level);

    const { data, error } = await query;

    if (error) throw error;

    return NextResponse.json(data || []);
  } catch (error) {
    console.error('Salaries API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
