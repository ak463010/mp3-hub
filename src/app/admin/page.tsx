import Link from 'next/link';
import { MusicIcon, FolderIcon, DownloadIcon } from '@/components/Icons';

export default function AdminDashboard() {
  const cards = [
    { title: 'Folders', description: 'Manage categories and directory structures.', icon: FolderIcon, href: '/admin/folders', color: 'indigo' },
    { title: 'Songs', description: 'Upload, edit, and remove MP3 tracks.', icon: MusicIcon, href: '/admin/songs', color: 'amber' },
    { title: 'Updates', description: 'Post news and site announcements.', icon: DownloadIcon, href: '/admin/updates', color: 'emerald' },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">Admin Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Welcome back! Choose a module below to start managing your portal.</p>
      </header>

      <div className="grid sm:grid-cols-3 gap-6 mt-8">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link 
              key={card.title} 
              href={card.href}
              className="group p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm hover:shadow-md hover:border-indigo-500 dark:hover:border-indigo-400 transition-all"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-${card.color}-100 dark:bg-${card.color}-900/30 text-${card.color}-600 dark:text-${card.color}-400 group-hover:scale-110 transition-transform`}>
                <Icon className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 transition-colors">{card.title}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                {card.description}
              </p>
            </Link>
          );
        })}
      </div>

      <section className="mt-12 bg-indigo-50 dark:bg-indigo-900/10 rounded-2xl p-8 border border-indigo-100 dark:border-indigo-900/20">
        <h3 className="text-indigo-900 dark:text-indigo-300 font-bold text-lg mb-2 flex items-center gap-2">
          <span className="animate-pulse w-2 h-2 bg-indigo-500 rounded-full"></span>
          Quick Support
        </h3>
        <p className="text-indigo-700/70 dark:text-indigo-400/70 text-sm max-w-2xl">
          If you encounter any issues while managing your content, please ensure your files are in .mp3 format and follow the recommended naming conventions.
        </p>
      </section>
    </div>
  );
}
