import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { MusicIcon, FolderIcon, DownloadIcon, NewspaperIcon, PlayIcon, SearchIcon, UserIcon } from '@/components/Icons';

export default async function Home() {
  const updates = await prisma.update.findMany({ orderBy: { createdAt: 'desc' }, take: 4 });
  const folders = await prisma.folder.findMany({ orderBy: { name: 'asc' } });
  const recentSongs = await prisma.song.findMany({ 
    orderBy: { createdAt: 'desc' }, 
    take: 8,
    include: { folder: true }
  });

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

      <main className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-6 mb-20">
          <div className="relative overflow-hidden rounded-[3rem] bg-primary p-12 md:p-20 text-white shadow-2xl">
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cta opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cta"></span>
                </span>
                Live Music Portal
              </div>
              <h1 className="text-5xl md:text-7xl font-heading mb-6 leading-[1.1]">
                Your Ultimate <span className="text-secondary italic">Music</span> Destination.
              </h1>
              <p className="text-lg text-slate-300 mb-10 max-w-lg leading-relaxed">
                Stream and download high-quality MP3s from our curated collection. No ads, no limits, just pure sound.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="#recent" className="bg-cta hover:bg-emerald-600 text-primary font-bold px-8 py-4 rounded-2xl transition-standard flex items-center gap-2 shadow-lg shadow-cta/20">
                  <PlayIcon />
                  Listen Now
                </Link>
                <Link href="#categories" className="bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-2xl transition-standard backdrop-blur-sm">
                  Browse Genres
                </Link>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-secondary rounded-full blur-[120px]"></div>
              <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-cta rounded-full blur-[100px]"></div>
            </div>
          </div>
        </section>

        {/* Latest Updates Section */}
        {updates.length > 0 && (
          <section id="news" className="max-w-6xl mx-auto px-6 mb-20">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="text-4xl font-heading text-primary dark:text-white mb-2">Inside the Hub</h2>
                <p className="text-slate-500">Stay updated with the latest news and features.</p>
              </div>
              <NewspaperIcon className="text-secondary w-10 h-10 opacity-20" />
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {updates.map(u => (
                <div key={u.id} className="group glass-card p-6 rounded-3xl border border-slate-200 dark:border-white/5 hover:border-secondary transition-standard cursor-pointer">
                  <div className="text-[10px] font-bold text-secondary uppercase tracking-widest mb-4">
                    {u.createdAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-secondary transition-standard">{u.title}</h3>
                  <p className="text-slate-500 text-sm line-clamp-3 leading-relaxed">{u.content}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Categories Section */}
        <section id="categories" className="max-w-6xl mx-auto px-6 mb-20">
          <div className="bg-slate-100 dark:bg-white/5 rounded-[3rem] p-12">
            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 bg-secondary rounded-2xl">
                <FolderIcon className="text-white w-6 h-6" />
              </div>
              <h2 className="text-3xl font-heading text-primary dark:text-white">Explore Genres</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {folders.map(f => (
                <Link 
                  key={f.id} 
                  href={`/folder/${f.id}`}
                  className="group relative overflow-hidden bg-white dark:bg-slate-900 aspect-square rounded-3xl p-6 flex flex-col justify-between hover:shadow-2xl transition-standard border border-transparent hover:border-secondary"
                >
                  <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-secondary group-hover:text-white transition-standard">
                    <MusicIcon className="w-6 h-6" />
                  </div>
                  <span className="font-bold text-lg group-hover:text-secondary transition-standard break-words">
                    {f.name}
                  </span>
                  <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-standard">
                    <PlayIcon className="w-4 h-4 text-secondary" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Uploads Section */}
        <section id="recent" className="max-w-6xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-4xl font-heading text-primary dark:text-white mb-2">New Drops</h2>
              <p className="text-slate-500">The freshest tracks added to our library.</p>
            </div>
            <div className="hidden sm:flex gap-2">
              <div className="w-10 h-1 h-1 bg-secondary rounded-full"></div>
              <div className="w-2 h-1 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
              <div className="w-2 h-1 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
            </div>
          </div>
          
          <div className="grid gap-4">
            {recentSongs.map(song => (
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
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-sm text-slate-500 font-medium truncate">
                          {song.artist || 'Unknown Artist'}
                        </span>
                        {song.folder && (
                          <Link href={`/folder/${song.folderId}`} className="text-[10px] font-bold uppercase tracking-widest bg-secondary/10 text-secondary px-2 py-0.5 rounded-md hover:bg-secondary hover:text-white transition-standard">
                            {song.folder.name}
                          </Link>
                        )}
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
          </div>
        </section>
      </main>

      <footer className="py-20 border-t border-slate-200 dark:border-white/5">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="bg-secondary p-2 rounded-xl">
              <MusicIcon className="text-white w-5 h-5" />
            </div>
            <span className="font-heading text-xl text-primary dark:text-white">Mp3Hub</span>
          </div>
          <div className="flex gap-8 text-sm text-slate-500">
            <Link href="/" className="hover:text-secondary">Home</Link>
            <Link href="/admin" className="hover:text-secondary">Admin</Link>
            <a href="#" className="hover:text-secondary">Terms</a>
            <a href="#" className="hover:text-secondary">Privacy</a>
          </div>
          <p className="text-slate-400 text-sm">
            &copy; {new Date().getFullYear()} Mp3Hub. Built for sound.
          </p>
        </div>
      </footer>
    </div>
  );
}
