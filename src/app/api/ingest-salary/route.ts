import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabase } from '@/lib/supabase';

// Strict validation based on the Data Contract in the requirements
const salarySchema = z.object({
  company: z.string().min(1).transform(val => val.trim().toLowerCase()),
  role: z.string().min(1),
  level_standardized: z.string().min(1), // Matches prompt requirement
  location: z.string().min(1),
  experience_years: z.number().min(0),
  base_salary: z.number().min(0),
  bonus: z.number().optional().default(0),
  stock: z.number().optional().default(0),
  confidence: z.number().min(0).max(1).default(1), // Matches prompt requirement
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedData = salarySchema.parse(body);

    const total_compensation = 
      validatedData.base_salary + 
      (validatedData.bonus || 0) + 
      (validatedData.stock || 0);

    // Duplicate detection based on core identifying fields
    const { data: existing, error: checkError } = await supabase
      .from('Salary')
      .select('id')
      .eq('company', validatedData.company)
      .eq('role', validatedData.role)
      .eq('level', validatedData.level_standardized)
      .eq('base_salary', validatedData.base_salary)
      .eq('total_compensation', total_compensation)
      .limit(1);

    if (existing && existing.length > 0) {
      return NextResponse.json({ error: 'Duplicate entry detected' }, { status: 400 });
    }

    // Map to DB schema while maintaining prompt contract
    const { data, error } = await supabase
      .from('Salary')
      .insert([{
        id: crypto.randomUUID(),
        company: validatedData.company,
        role: validatedData.role,
        level: validatedData.level_standardized,
        location: validatedData.location,
        experience_years: validatedData.experience_years,
        base_salary: validatedData.base_salary,
        bonus: validatedData.bonus,
        stock: validatedData.stock,
        total_compensation,
        confidence_score: validatedData.confidence,
      }])
      .select()
      .single();

    if (error) {
      console.error('Supabase Insert Error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors }, { status: 400 });
    }
    console.error('Ingest API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
