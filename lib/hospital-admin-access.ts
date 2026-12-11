import type { SupabaseClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

export async function requireHospitalAdmin(
  request: Request,
  supabase: SupabaseClient,
  hospitalId: string,
) {
  const token = request.headers.get('authorization')?.match(/^Bearer\s+(\S+)$/i)?.[1];
  if (!token) {
    return NextResponse.json({ error: 'Não autenticado.' }, { status: 401 });
  }

  const { data: { user }, error: authError } = await supabase.auth.getUser(token);
  if (authError || !user) {
    return NextResponse.json({ error: 'Sessão inválida.' }, { status: 401 });
  }

  const { data: membership, error: membershipError } = await supabase
    .from('hospital_users')
    .select('role, is_admin')
    .eq('user_id', user.id)
    .eq('hospital_id', hospitalId)
    .maybeSingle();

  if (membershipError) {
    console.error('Erro ao verificar permissão administrativa do hospital:', membershipError);
    return NextResponse.json({ error: 'Não foi possível verificar sua permissão.' }, { status: 500 });
  }

  if (membership?.is_admin !== true && membership?.role !== 'admin') {
    return NextResponse.json({ error: 'Sem permissão para esta operação no hospital.' }, { status: 403 });
  }

  return null;
}
