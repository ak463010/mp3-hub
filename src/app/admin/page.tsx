import Link from 'next/link';
import { MusicIcon, FolderIcon, DownloadIcon } from '@/components/Icons';
import { prisma } from '@/lib/prisma';

export default async function AdminDashboard() {
  const [songCount, folderCount, updateCount] = await Promise.all([
    prisma.song.count(),
    prisma.folder.count(),
    prisma.update.count(),
  ]);

  const stats = [
    { label: 'Total Tracks', value: songCount, icon: MusicIcon, color: 'indigo' },
    { label: 'Categories', value: folderCount, icon: FolderIcon, color: 'amber' },
    { label: 'Site Updates', value: updateCount, icon: DownloadIcon, color: 'emerald' },
  ];

  const cards = [
    { title: 'Folders', description: 'Manage categories and directory structures.', icon: FolderIcon, href: '/admin/folders', color: 'indigo' },
    { title: 'Songs', description: 'Upload multiple MP3 tracks with drag & drop.', icon: MusicIcon, href: '/admin/songs', color: 'amber' },
    { title: 'Updates', description: 'Post news and site announcements.', icon: DownloadIcon, href: '/admin/updates', color: 'emerald' },
  ];

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">System Overview</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Manage your WAP MP3 portal content and system settings.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl bg-${stat.color}-100 dark:bg-${stat.color}-900/30 text-${stat.color}-600 flex items-center justify-center`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-black text-slate-800 dark:text-white">{stat.value}</p>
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
              className="group p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl shadow-sm hover:shadow-xl hover:border-indigo-500 dark:hover:border-indigo-400 transition-all hover:-translate-y-1"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-${card.color}-100 dark:bg-${card.color}-900/30 text-${card.color}-600 dark:text-${card.color}-400 group-hover:scale-110 transition-transform`}>
                <Icon className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 transition-colors">{card.title}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                {card.description}
              </p>
              <div className="mt-6 flex items-center text-xs font-bold text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                Manage Section &rarr;
              </div>
            </Link>
          );
        })}
      </div>

      <section className="bg-indigo-600 rounded-3xl p-8 text-white shadow-lg shadow-indigo-500/20 relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="font-bold text-xl mb-2 flex items-center gap-2">
            Pro Tip: Bulk Management
          </h3>
          <p className="text-indigo-100 text-sm max-w-2xl leading-relaxed">
            You can now drag and drop hundreds of files at once in the Songs section. Our system will automatically extract covers, titles, and artist info from each file while you wait.
          </p>
          <Link href="/admin/songs" className="inline-block mt-6 bg-white text-indigo-600 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors">
            Try Multi-Upload Now
          </Link>
        </div>
        <MusicIcon className="absolute -right-10 -bottom-10 w-64 h-64 text-white/10 rotate-12" />
      </section>
    </div>
  );
}
