'use server'

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createUpdate(formData: FormData) {
  const title = formData.get('title') as string;
  const content = formData.get('content') as string;

  if (!title || !content) throw new Error('Title and content are required');

  await prisma.update.create({
    data: { title, content },
  });

  revalidatePath('/admin/updates');
}

export async function deleteUpdate(formData: FormData) {
  const id = parseInt(formData.get('id') as string);
  await prisma.update.delete({ where: { id } });
  revalidatePath('/admin/updates');
}
