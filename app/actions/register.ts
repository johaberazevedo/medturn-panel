'use server';

import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { revalidatePath } from 'next/cache';

async function findRegisteredUser(email: string) {
  const { data: profile, error: profileError } = await supabaseAdmin
    .from('users')
    .select('id')
    .eq('email', email)
    .maybeSingle();

  if (profileError) throw profileError;
  if (!profile) return null;

  const { data: { user }, error } = await supabaseAdmin.auth.admin.getUserById(profile.id);
  if (error) throw error;
  return user?.email?.toLowerCase() === email ? user : null;
}

export async function registerUser(formData: FormData, accessToken: string) {
  if (typeof accessToken !== 'string' || !accessToken.trim()) {
    return { error: 'Sua sessão expirou. Entre novamente para cadastrar um médico.' };
  }

  const rawEmail = formData.get('email');
  const password = formData.get('password');
  const rawFullName = formData.get('fullName');
  const rawHospitalId = formData.get('hospitalId');
  const email = typeof rawEmail === 'string' ? rawEmail.trim().toLowerCase() : '';
  const fullName = typeof rawFullName === 'string' ? rawFullName.trim() : '';
  const hospitalId = typeof rawHospitalId === 'string' ? rawHospitalId.trim() : '';

  if (!email || typeof password !== 'string' || !password || !fullName || !hospitalId) {
    return { error: 'Preencha todos os campos obrigatórios.' };
  }

  try {
    const { data: { user: requester }, error: sessionError } =
      await supabaseAdmin.auth.getUser(accessToken);
    if (sessionError || !requester) {
      return { error: 'Sua sessão expirou. Entre novamente para cadastrar um médico.' };
    }

    const { data: membership, error: membershipError } = await supabaseAdmin
      .from('hospital_users')
      .select('role')
      .eq('user_id', requester.id)
      .eq('hospital_id', hospitalId)
      .maybeSingle();

    if (membershipError) {
      return { error: 'Não foi possível verificar sua permissão neste hospital.' };
    }
    if (membership?.role !== 'admin') {
      return { error: 'Sem permissão para cadastrar médicos neste hospital.' };
    }

    const { data, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName },
    });

    let user = data.user;
    if (createError) {
      const message = createError.message.toLowerCase();
      if (createError.code !== 'email_exists' && createError.code !== 'user_already_exists'
        && !message.includes('already been registered') && !message.includes('already registered')) {
        throw createError;
      }
      user = await findRegisteredUser(email);
      if (!user) {
        return { error: 'A conta já existe no Auth. Confira o e-mail no perfil antes de vincular o médico.' };
      }
    }
    if (!user || user.email?.toLowerCase() !== email) {
      return { error: 'Não foi possível confirmar a conta para vincular o médico.' };
    }

    if (!createError) {
      // A trigger já cria o perfil na transação do Auth. Complete somente o e-mail vazio.
      const { data: updated, error: updateError } = await supabaseAdmin
        .from('users')
        .update({ email })
        .eq('id', user.id)
        .or('email.is.null,email.eq.""')
        .select('id');
      if (updateError) {
        return { error: 'A conta foi criada, mas não foi possível preencher o e-mail no perfil. Confira o cadastro antes de vincular o médico.' };
      }

      if (!updated?.length) {
        const { data: profile, error: profileError } = await supabaseAdmin
          .from('users')
          .select('email')
          .eq('id', user.id)
          .maybeSingle();
        if (profileError || profile?.email !== email) {
          return { error: 'A conta foi criada, mas o e-mail do perfil precisa ser conferido antes de vincular o médico.' };
        }
      }
    }

    const { error: linkError } = await supabaseAdmin.from('hospital_users').upsert({
      hospital_id: hospitalId,
      user_id: user.id,
      role: 'doctor',
      is_admin: false,
    }, { onConflict: 'hospital_id,user_id', ignoreDuplicates: true });
    if (linkError?.code === 'P3102' || linkError?.code === 'P3103') {
      const status = createError
        ? 'O profissional não foi vinculado.'
        : 'A conta foi criada, mas o profissional não foi vinculado.';
      const guidance = linkError.code === 'P3102'
        ? 'Esta unidade atingiu o limite de profissionais contratados. Solicite uma ampliação ao MedTurn e tente novamente com o mesmo e-mail quando houver vaga.'
        : 'Entre em contato com o suporte do MedTurn antes de tentar novamente com o mesmo e-mail.';
      return { error: `${status} ${guidance}` };
    }
    if (linkError) throw linkError;

    revalidatePath('/medicos');
    return { success: true };
  } catch {
    return { error: 'Não foi possível concluir o cadastro. Tente novamente com o mesmo e-mail.' };
  }
}
