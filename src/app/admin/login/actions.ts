'use server'

import { login } from '@/lib/auth';
import { redirect } from 'next/navigation';

export async function handleLogin(formData: FormData) {
  const password = formData.get('password') as string;
  const success = await login(password);

  if (success) {
    redirect('/admin');
  } else {
    redirect('/admin/login?error=Invalid password');
  }
}
