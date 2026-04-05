'use server'

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { writeFile, unlink } from 'fs/promises';
import { join } from 'path';
import * as mm from 'music-metadata';
import crypto from 'crypto';

export async function uploadSong(formData: FormData) {
  const file = formData.get('file') as File;
  const folderId = formData.get('folderId') as string;

  if (!file || file.size === 0) throw new Error('File is required');

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // Generate unique filename
  const originalName = file.name;
  const ext = originalName.substring(originalName.lastIndexOf('.'));
  const uniqueName = crypto.randomUUID() + ext;
  const uploadDir = join(process.cwd(), 'public', 'uploads');
  const filePath = join(uploadDir, uniqueName);

  // Write file to disk
  await writeFile(filePath, buffer);

  // Parse metadata
  let title = originalName;
  let artist = null;
  let album = null;
  let duration = null;

  try {
    const metadata = await mm.parseBuffer(buffer, file.type || 'audio/mpeg');
    if (metadata.common.title) title = metadata.common.title;
    artist = metadata.common.artist || null;
    album = metadata.common.album || null;
    duration = metadata.format.duration || null;
  } catch (error) {
    console.error('Metadata parsing error:', error);
  }

  // Save to database
  await prisma.song.create({
    data: {
      title,
      artist,
      album,
      duration,
      filePath: `/uploads/${uniqueName}`,
      folderId: folderId ? parseInt(folderId) : null,
    },
  });

  revalidatePath('/admin/songs');
}

export async function deleteSong(formData: FormData) {
  const id = parseInt(formData.get('id') as string);
  const song = await prisma.song.findUnique({ where: { id } });
  
  if (song) {
    // Delete from DB
    await prisma.song.delete({ where: { id } });
    
    // Attempt to delete file from disk (ignoring errors if file missing)
    try {
      await unlink(join(process.cwd(), 'public', song.filePath));
    } catch (e) {
      console.error('File delete error:', e);
    }
  }
  
  revalidatePath('/admin/songs');
}
