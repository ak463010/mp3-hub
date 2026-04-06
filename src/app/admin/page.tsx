import Link from 'next/link';
import { MusicIcon, FolderIcon, NewspaperIcon, PlayIcon, CheckIcon } from '@/components/Icons';
import { prisma } from '@/lib/prisma';

export default async function AdminDashboard() {
  const [songCount, folderCount, updateCount] = await Promise.all([
    prisma.song.count(),
    prisma.folder.count(),
    prisma.update.count(),
  ]);

  const stats = [
    { label: 'Total Tracks', value: songCount, icon: MusicIcon, color: 'secondary' },
    { label: 'Categories', value: folderCount, icon: FolderIcon, color: 'secondary' },
    { label: 'Site Updates', value: updateCount, icon: NewspaperIcon, color: 'secondary' },
  ];

  const cards = [
    { title: 'Folders', description: 'Manage categories and directory structures.', icon: FolderIcon, href: '/admin/folders' },
    { title: 'Songs', description: 'Upload multiple MP3 tracks with drag & drop.', icon: MusicIcon, href: '/admin/songs' },
    { title: 'Updates', description: 'Post news and site announcements.', icon: NewspaperIcon, href: '/admin/updates' },
  ];

  return (
    <div className="space-y-12">
      <header>
        <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-secondary mb-4">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
          </span>
          System Status: Optimal
        </div>
        <h1 className="text-4xl font-heading text-primary dark:text-white tracking-tight">Console Overview</h1>
        <p className="text-slate-500 font-medium mt-2">Welcome back. Here's what's happening across your music portal.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 p-8 rounded-3xl flex items-center gap-6 group hover:border-secondary transition-standard">
            <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-900 shadow-xl flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-standard">
              <stat.icon className="w-8 h-8" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-3xl font-heading text-primary dark:text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-3 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link 
              key={card.title} 
              href={card.href}
              className="group relative overflow-hidden p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:border-secondary transition-standard"
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-slate-100 dark:bg-white/5 text-slate-400 group-hover:bg-secondary group-hover:text-white transition-standard">
                <Icon className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-heading text-primary dark:text-white group-hover:text-secondary transition-standard">{card.title}</h2>
              <p className="text-sm text-slate-500 mt-3 leading-relaxed">
                {card.description}
              </p>
              <div className="mt-8 flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-standard translate-x-[-10px] group-hover:translate-x-0">
                Configure <PlayIcon className="w-3 h-3" />
              </div>
              
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-secondary/10 transition-standard"></div>
            </Link>
          );
        })}
      </div>

      <section className="relative overflow-hidden rounded-[3rem] bg-primary p-10 md:p-14 text-white shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
              <CheckIcon className="text-cta w-6 h-6" />
            </div>
            <h3 className="font-heading text-2xl">
              Next-Gen Upload System
            </h3>
          </div>
          <p className="text-slate-300 text-lg leading-relaxed mb-10">
            Our multi-upload engine is ready for high-volume intake. Drag hundreds of files to automatically extract high-res covers, metadata, and artist profiles in parallel.
          </p>
          <Link href="/admin/songs" className="inline-flex items-center gap-2 bg-cta hover:bg-emerald-600 text-primary px-8 py-4 rounded-2xl font-bold transition-standard shadow-lg shadow-cta/20">
            <MusicIcon />
            Launch Uploader
          </Link>
        </div>
        
        {/* Abstract background elements */}
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-secondary/20 rounded-full blur-[100px]"></div>
        <div className="absolute top-1/2 right-1/4 w-40 h-40 bg-cta/10 rounded-full blur-[60px]"></div>
      </section>
    </div>
  );
}
