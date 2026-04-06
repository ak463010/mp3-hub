import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MusicIcon, DownloadIcon, ChevronLeftIcon, PlayIcon, UserIcon } from '@/components/Icons';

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
    <div className="min-h-screen bg-background text-foreground selection:bg-secondary selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card mx-4 mt-4 rounded-2xl border border-white/10 shadow-2xl">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-secondary p-2 rounded-xl group-hover:rotate-12 transition-standard">
              <MusicIcon className="text-white w-6 h-6" />
            </div>
            <span className="font-heading text-2xl tracking-tighter text-primary dark:text-white">Mp3Hub</span>
          </Link>
          <div className="hidden md:flex gap-8 items-center font-medium">
            <Link href="/" className="hover:text-secondary transition-standard">Discover</Link>
            <Link href="/#categories" className="hover:text-secondary transition-standard">Categories</Link>
            <Link href="/#news" className="hover:text-secondary transition-standard">News</Link>
          </div>
          <div className="flex gap-3 items-center">
            <Link href="/admin" className="p-2 hover:bg-white/10 rounded-full transition-standard text-slate-500 hover:text-primary dark:hover:text-white">
              <UserIcon />
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20 max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-slate-500 hover:text-secondary transition-standard text-sm font-bold uppercase tracking-widest gap-2">
            <ChevronLeftIcon className="w-5 h-5" />
            Back to Discovery
          </Link>
        </div>

        <header className="relative overflow-hidden rounded-[3rem] bg-slate-100 dark:bg-white/5 p-12 mb-12 border border-slate-200 dark:border-white/5">
          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="flex items-start gap-6">
              <div className="w-24 h-24 bg-secondary rounded-[2rem] flex items-center justify-center text-white shadow-2xl shadow-secondary/20">
                <MusicIcon className="w-12 h-12" />
              </div>
              <div>
                <div className="inline-block bg-secondary/10 text-secondary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
                  Genre / Category
                </div>
                <h1 className="text-5xl font-heading text-primary dark:text-white mb-4">
                  {folder.name}
                </h1>
                {folder.description && (
                  <p className="max-w-2xl text-slate-500 leading-relaxed italic">
                    "{folder.description}"
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-4 text-slate-400 font-bold uppercase tracking-widest text-xs">
              <span className="text-primary dark:text-white">{folder.songs.length}</span> Tracks
            </div>
          </div>

          {/* Decorative element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
        </header>

        <section>
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-heading text-primary dark:text-white mb-2">Tracklist</h2>
              <p className="text-slate-500">Listen and download tracks from this collection.</p>
            </div>
          </div>
          
          <div className="grid gap-4">
            {folder.songs.map(song => (
              <div key={song.id} className="group glass-card p-4 rounded-2xl border border-slate-200 dark:border-white/5 hover:border-secondary transition-standard">
                <div className="flex flex-col md:flex-row md:items-center gap-6">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden shadow-lg group-hover:scale-105 transition-standard">
                      {song.coverPath ? (
                        <img src={song.coverPath} alt={song.title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                          <MusicIcon className="w-6 h-6 text-slate-400" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-standard">
                        <PlayIcon className="text-white w-6 h-6 fill-white" />
                      </div>
                    </div>
                    
                    <div className="min-w-0">
                      <h3 className="font-bold text-xl truncate group-hover:text-secondary transition-standard">{song.title}</h3>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-sm text-slate-500 font-medium truncate">
                          {song.artist || 'Unknown Artist'}
                          {song.album && <span className="mx-1">•</span>}
                          {song.album}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-1 items-center gap-4">
                    <audio 
                      controls 
                      src={song.filePath} 
                      className="w-full h-8 custom-audio-player opacity-60 hover:opacity-100 transition-standard" 
                    />
                  </div>

                  <div className="flex items-center justify-end shrink-0">
                    <a 
                      href={song.filePath} 
                      download 
                      className="p-4 bg-slate-100 dark:bg-white/5 hover:bg-cta hover:text-primary rounded-xl transition-standard group/btn"
                    >
                      <DownloadIcon className="w-6 h-6 group-hover/btn:scale-110 transition-standard" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
            {folder.songs.length === 0 && (
              <div className="py-24 text-center glass-card rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-white/5">
                <div className="w-20 h-20 bg-slate-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
                  <MusicIcon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-heading text-primary dark:text-white mb-2">Empty Collection</h3>
                <p className="text-slate-500 max-w-xs mx-auto">This genre hasn't received any tracks yet. Check back soon!</p>
                <Link href="/" className="mt-8 inline-block bg-secondary text-white font-bold px-8 py-3 rounded-2xl transition-standard hover:shadow-xl shadow-secondary/20">
                  Discover Others
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="py-20 border-t border-slate-200 dark:border-white/5 mt-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-secondary p-2 rounded-xl">
              <MusicIcon className="text-white w-5 h-5" />
            </div>
            <span className="font-heading text-xl text-primary dark:text-white">Mp3Hub</span>
          </div>
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Mp3Hub. Pure audio experience.
          </p>
        </div>
      </footer>
    </div>
  );
}
