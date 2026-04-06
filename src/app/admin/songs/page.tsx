import { prisma } from '@/lib/prisma';
import { deleteSong } from './actions';
import { MusicIcon, DownloadIcon, TrashIcon, PlayIcon } from '@/components/Icons';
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
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-secondary mb-4">
            Asset Management
          </div>
          <h1 className="text-4xl font-heading text-primary dark:text-white tracking-tight flex items-center gap-4">
            <div className="bg-secondary p-2 rounded-2xl shadow-lg shadow-secondary/20">
              <MusicIcon className="w-8 h-8 text-white" />
            </div>
            Track Library
          </h1>
          <p className="text-slate-500 font-medium mt-2">Upload and manage your high-fidelity MP3 collection.</p>
        </div>
      </header>
      
      <section>
        <MultiFileUpload folders={folders} />
      </section>

      <div className="space-y-6">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Synchronized Assets ({songs.length})</h2>
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-secondary rounded-full"></div>
            <div className="w-1 h-1 bg-secondary rounded-full"></div>
            <div className="w-1 h-1 bg-secondary rounded-full"></div>
          </div>
        </div>
        
        <div className="grid gap-4">
          {songs.map(song => (
            <div key={song.id} className="group glass-card bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 p-4 rounded-3xl flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shadow-sm hover:shadow-2xl hover:border-secondary transition-standard">
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="relative w-16 h-16 shrink-0 rounded-2xl overflow-hidden shadow-lg group-hover:scale-105 transition-standard">
                  {song.coverPath ? (
                    <img src={song.coverPath} alt={song.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400">
                      <MusicIcon className="w-6 h-6" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-standard">
                    <PlayIcon className="text-white w-6 h-6 fill-white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-xl text-primary dark:text-white truncate group-hover:text-secondary transition-standard">{song.title}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <p className="text-sm text-slate-500 font-medium truncate">
                      {song.artist || 'Unknown Artist'}
                    </p>
                    <span className="text-[10px] font-bold uppercase tracking-widest bg-slate-100 dark:bg-white/5 text-slate-500 px-2 py-0.5 rounded-md">
                      {song.folder?.name || 'General'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-6 w-full lg:w-auto justify-between lg:justify-end border-t lg:border-t-0 pt-4 lg:pt-0">
                <audio controls src={song.filePath} className="h-8 flex-1 lg:flex-none lg:w-48 custom-audio-player opacity-60 hover:opacity-100 transition-standard" />
                <form action={deleteSong} className="shrink-0">
                  <input type="hidden" name="id" value={song.id} />
                  <button type="submit" className="p-3 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white rounded-xl transition-standard group/del">
                    <TrashIcon className="w-5 h-5 group-hover/del:scale-110 transition-standard" />
                  </button>
                </form>
              </div>
            </div>
          ))}
          
          {songs.length === 0 && (
            <div className="py-32 text-center glass-card rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-white/5">
              <div className="w-20 h-20 bg-slate-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                <MusicIcon className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-heading text-primary dark:text-white mb-2">Library Empty</h3>
              <p className="text-slate-500 font-medium max-w-xs mx-auto">No tracks have been synchronized. Use the uploader above to begin.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
