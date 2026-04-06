import { prisma } from '@/lib/prisma';
import { createUpdate, deleteUpdate } from './actions';
import { DownloadIcon } from '@/components/Icons';

function NewsIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
      <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
      <path d="M18 14h-8" />
      <path d="M15 18h-5" />
      <path d="M10 6h8v4h-8V6Z" />
    </svg>
  );
}

export default async function UpdatesPage() {
  const updates = await prisma.update.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div className="space-y-10">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight flex items-center gap-3">
            <div className="bg-emerald-100 dark:bg-emerald-900/30 p-2 rounded-2xl text-emerald-600">
              <NewsIcon />
            </div>
            Site Updates
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Post news, maintenance notices, and announcements.</p>
        </div>
      </header>
      
      <section className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-700 max-w-2xl shadow-sm">
        <h2 className="text-xl font-bold mb-6 text-slate-800 dark:text-slate-100">Post New Update</h2>
        <form action={createUpdate} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2 px-1">Headline</label>
            <input 
              name="title" 
              type="text" 
              required 
              placeholder="e.g. Server Maintenance or New Tracks Added!"
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3.5 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 transition-all shadow-sm" 
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2 px-1">Content</label>
            <textarea 
              name="content" 
              required 
              rows={4}
              placeholder="Write your announcement here..."
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3.5 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 transition-all shadow-sm" 
            />
          </div>
          <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3.5 rounded-2xl font-bold shadow-lg shadow-emerald-500/20 transition-all active:scale-[0.98]">
            Publish Update
          </button>
        </form>
      </section>

      <div className="space-y-6">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 px-1">History</h2>
        {updates.map(update => (
          <div key={update.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-[2rem] flex justify-between items-start shadow-sm hover:shadow-md transition-all">
            <div className="flex-1 pr-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  {update.createdAt.toLocaleString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
              <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100 mb-3">{update.title}</h3>
              <p className="whitespace-pre-wrap text-slate-600 dark:text-slate-400 text-sm leading-relaxed border-l-2 border-slate-100 dark:border-slate-800 pl-6">
                {update.content}
              </p>
            </div>
            <form action={deleteUpdate} className="shrink-0">
              <input type="hidden" name="id" value={update.id} />
              <button type="submit" className="text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 p-3 rounded-2xl transition-all border border-transparent hover:border-rose-100 dark:hover:border-rose-800/50">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </form>
          </div>
        ))}
        {updates.length === 0 && (
          <div className="py-24 text-center bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800 text-slate-400">
            <NewsIcon />
            <div className="mt-4">
              <p className="font-bold text-lg">No updates posted yet</p>
              <p className="text-sm mt-1">Keep your users informed by posting your first update.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
