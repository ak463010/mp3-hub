import { prisma } from '@/lib/prisma';
import { deleteSong } from './actions';
import { MusicIcon, DownloadIcon } from '@/components/Icons';
import MultiFileUpload from '@/components/MultiFileUpload';

export default async function SongsPage() {
  const songs = await prisma.song.findMany({ 
    include: { folder: true },
    orderBy: { createdAt: 'desc' } 
  });
  const folders = await prisma.folder.findMany({ 
    select: { id: true, name: true },
    orderBy: { name: 'asc' } 
  });

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight flex items-center gap-2">
          <MusicIcon className="w-8 h-8 text-indigo-600" />
          Manage Songs
        </h1>
      </header>
      
      <section>
        <MultiFileUpload folders={folders} />
      </section>

      <div className="grid gap-4">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 px-1">Uploaded Library ({songs.length})</h2>
        {songs.map(song => (
          <div key={song.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div className="w-12 h-12 shrink-0 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                {song.coverPath ? (
                  <img src={song.coverPath} alt={song.title} className="w-full h-full object-cover" />
                ) : (
                  <MusicIcon className="w-5 h-5 text-slate-400" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-slate-800 dark:text-slate-100 truncate group-hover:text-indigo-600 transition-colors">{song.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  {song.artist || 'Unknown Artist'} • {song.folder?.name || 'Uncategorized'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0 mt-1 sm:mt-0">
              <audio controls src={song.filePath} className="h-8 max-w-[150px] sm:max-w-none custom-audio-player" />
              <form action={deleteSong}>
                <input type="hidden" name="id" value={song.id} />
                <button type="submit" className="text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border border-transparent hover:border-rose-200 dark:hover:border-rose-800">
                  Delete
                </button>
              </form>
            </div>
          </div>
        ))}
        {songs.length === 0 && (
          <div className="py-20 text-center bg-slate-50 dark:bg-slate-900/50 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 text-slate-400">
            <MusicIcon className="w-12 h-12 mx-auto mb-2 opacity-20" />
            <p className="font-medium">No songs in the library yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
