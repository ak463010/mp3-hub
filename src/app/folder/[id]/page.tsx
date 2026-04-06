import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MusicIcon, DownloadIcon, ChevronLeftIcon } from '@/components/Icons';

export default async function FolderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const folder = await prisma.folder.findUnique({
    where: { id: parseInt(id) },
    include: {
      songs: {
        orderBy: { createdAt: 'desc' }
      }
    }
  });

  if (!folder) notFound();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Navbar */}
      <nav className="bg-indigo-700 dark:bg-indigo-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
          <Link href="/" className="font-bold text-xl flex items-center gap-2">
            <MusicIcon />
            <span>MP3 Portal</span>
          </Link>
          <div className="flex gap-4 items-center text-sm font-medium">
            <Link href="/" className="hover:text-indigo-200 transition-colors">Home</Link>
            <Link href="/admin" className="bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition-colors">Admin</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        <div className="mb-2">
          <Link href="/" className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:underline text-sm font-medium gap-1">
            <ChevronLeftIcon />
            Back to Home
          </Link>
        </div>

        <header className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/50 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <MusicIcon className="w-6 h-6" />
            </div>
            {folder.name}
          </h1>
          {folder.description && (
            <p className="mt-3 text-slate-600 dark:text-slate-400 leading-relaxed italic border-l-4 border-indigo-200 dark:border-indigo-800 pl-4">
              {folder.description}
            </p>
          )}
        </header>

        <section>
          <div className="flex items-center gap-2 mb-4 px-1">
            <span className="w-1.5 h-6 bg-amber-500 rounded-full"></span>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider text-sm">Songs in this category</h2>
          </div>
          
          <div className="space-y-4">
            {folder.songs.map(song => (
              <div key={song.id} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md group">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    {/* Cover Art */}
                    <div className="w-16 h-16 shrink-0 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                      {song.coverPath ? (
                        <img src={song.coverPath} alt={song.title} className="w-full h-full object-cover" />
                      ) : (
                        <MusicIcon className="w-6 h-6 text-slate-400" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{song.title}</h3>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium line-clamp-1">
                          {song.artist || 'Unknown Artist'}
                          {song.album && <span className="mx-1">•</span>}
                          {song.album}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <a 
                      href={song.filePath} 
                      download 
                      className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold transition-all shadow-sm active:scale-95"
                    >
                      <DownloadIcon />
                      Download
                    </a>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <audio 
                    controls 
                    src={song.filePath} 
                    className="w-full h-10 custom-audio-player" 
                  />
                </div>
              </div>
            ))}
            {folder.songs.length === 0 && (
              <div className="py-12 text-center bg-white dark:bg-slate-900/50 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 text-slate-400">
                <MusicIcon />
                <p className="mt-2 text-sm font-medium">No songs in this folder yet.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="mt-12 py-8 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 text-center">
        <p className="text-slate-500 dark:text-slate-400 text-xs">
          &copy; {new Date().getFullYear()} MP3 Portal • All rights reserved
        </p>
      </footer>
    </div>
  );
}
