'use server'

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { writeFile, unlink, access } from 'fs/promises';
import { constants } from 'fs';
import { join } from 'path';
import * as mm from 'music-metadata';
import crypto from 'crypto';

async function fileExists(path: string) {
  try {
    await access(path, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

export async function uploadSongs(formData: FormData) {
  const files = formData.getAll('files') as File[];
  const folderId = formData.get('folderId') as string;

  if (!files || files.length === 0 || (files.length === 1 && files[0].size === 0)) {
    throw new Error('No files provided');
  }

  const uploadDir = join(process.cwd(), 'public', 'uploads');

  for (const file of files) {
    if (file.size === 0) continue;

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Parse metadata
    let title = file.name.replace(/\.[^/.]+$/, ""); 
    let artist = null;
    let album = null;
    let duration = null;
    let coverPath = null;
    const shortId = crypto.randomUUID().substring(0, 5);

    try {
      const metadata = await mm.parseBuffer(buffer, file.type || 'audio/mpeg');
      if (metadata.common.title) title = metadata.common.title;
      artist = metadata.common.artist || null;
      album = metadata.common.album || null;
      duration = metadata.format.duration || null;

      // Handle Cover Art
      const picture = metadata.common.picture?.[0];
      if (picture) {
        const coverExt = picture.format.includes('png') ? '.png' : '.jpg';
        const coverName = `cover_${title.replace(/[^a-z0-9]/gi, '_').substring(0, 50)}_${shortId}${coverExt}`;
        const coverFilePath = join(uploadDir, coverName);
        await writeFile(coverFilePath, picture.data);
        coverPath = `/uploads/${coverName}`;
      }
    } catch (error) {
      console.error('Metadata parsing error:', error);
    }

    // Sanitize title for filename
    const safeTitle = title.replace(/[^a-z0-9]/gi, '_').substring(0, 100);
    const ext = file.name.substring(file.name.lastIndexOf('.'));
    
    let finalFileName = `${safeTitle}${ext}`;
    let filePath = join(uploadDir, finalFileName);

    // If file exists, only then add a unique suffix
    if (await fileExists(filePath)) {
      finalFileName = `${safeTitle}_${shortId}${ext}`;
      filePath = join(uploadDir, finalFileName);
    }

    // Write MP3 file to disk
    await writeFile(filePath, buffer);

    // Save to database
    await prisma.song.create({
      data: {
        title,
        artist,
        album,
        duration,
        filePath: `/uploads/${finalFileName}`,
        coverPath,
        folderId: folderId ? parseInt(folderId) : null,
      },
    });
  }

  revalidatePath('/admin/songs');
}

export async function deleteSong(formData: FormData) {
  const id = parseInt(formData.get('id') as string);
  const song = await prisma.song.findUnique({ where: { id } });
  
  if (song) {
    // Delete from DB
    await prisma.song.delete({ where: { id } });
    
    // Attempt to delete files from disk
    try {
      await unlink(join(process.cwd(), 'public', song.filePath));
      if (song.coverPath) {
        await unlink(join(process.cwd(), 'public', song.coverPath));
      }
    } catch (e) {
      console.error('File delete error:', e);
    }
  }
  
  revalidatePath('/admin/songs');
}
