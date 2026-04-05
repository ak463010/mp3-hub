'use server'

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createFolder(formData: FormData) {
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;

  if (!name) throw new Error('Name is required');

  await prisma.folder.create({
    data: { name, description },
  });

  revalidatePath('/admin/folders');
}

export async function deleteFolder(formData: FormData) {
  const id = parseInt(formData.get('id') as string);
  await prisma.folder.delete({ where: { id } });
  revalidatePath('/admin/folders');
}
