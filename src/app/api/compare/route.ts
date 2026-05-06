import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id1 = searchParams.get('id1');
  const id2 = searchParams.get('id2');

  if (!id1 || !id2) {
    return NextResponse.json({ error: 'Missing salary IDs' }, { status: 400 });
  }

  try {
    const [res1, res2] = await Promise.all([
      supabase.from('Salary').select('*').eq('id', id1).single(),
      supabase.from('Salary').select('*').eq('id', id2).single(),
    ]);

    if (res1.error || res2.error) throw res1.error || res2.error;

    const salary1 = res1.data;
    const salary2 = res2.data;

    if (!salary1 || !salary2) {
      return NextResponse.json({ error: 'One or both salaries not found' }, { status: 404 });
    }

    const comparison = {
      salary1: {
        company: salary1.company,
        role: salary1.role,
        level: salary1.level,
        base: salary1.base_salary,
        bonus: salary1.bonus,
        stock: salary1.stock,
        total: salary1.total_compensation,
      },
      salary2: {
        company: salary2.company,
        role: salary2.role,
        level: salary2.level,
        base: salary2.base_salary,
        bonus: salary2.bonus,
        stock: salary2.stock,
        total: salary2.total_compensation,
      },
      difference: {
        base: salary1.base_salary - salary2.base_salary,
        bonus: salary1.bonus - salary2.bonus,
        stock: salary1.stock - salary2.stock,
        total: salary1.total_compensation - salary2.total_compensation,
        level: salary1.level === salary2.level ? 'Same Level' : `${salary1.level} vs ${salary2.level}`,
      },
    };

    return NextResponse.json(comparison);
  } catch (error) {
    console.error('Compare API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
