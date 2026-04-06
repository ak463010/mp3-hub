import { prisma } from '@/lib/prisma';
import { createUpdate, deleteUpdate } from './actions';
import { NewspaperIcon, PlusIcon, TrashIcon, CheckIcon } from '@/components/Icons';

export default async function UpdatesPage() {
  const updates = await prisma.update.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-secondary mb-4">
            Communications Center
          </div>
          <h1 className="text-4xl font-heading text-primary dark:text-white tracking-tight flex items-center gap-4">
            <div className="bg-secondary p-2 rounded-2xl shadow-lg shadow-secondary/20">
              <NewspaperIcon className="w-8 h-8 text-white" />
            </div>
            Site Updates
          </h1>
          <p className="text-slate-500 font-medium mt-2">Publish announcements and synchronize your user base.</p>
        </div>
      </header>
      
      <section className="glass-card bg-slate-100 dark:bg-white/5 p-10 rounded-[3rem] border border-slate-200 dark:border-white/5 shadow-xl max-w-3xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-cta rounded-lg flex items-center justify-center text-primary">
            <PlusIcon className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-heading text-primary dark:text-white">Broadcast New Message</h2>
        </div>

        <form action={createUpdate} className="space-y-8">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Headline</label>
            <input 
              name="title" 
              type="text" 
              required 
              placeholder="e.g. System Upgrade: V2.0 Design is here!"
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 p-4 rounded-2xl text-lg font-heading focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-standard shadow-sm" 
            />
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Content Body</label>
            <textarea 
              name="content" 
              required 
              rows={4}
              placeholder="Detail your announcement here..."
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 p-4 rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-standard shadow-sm resize-none" 
            />
          </div>
          <button type="submit" className="bg-primary dark:bg-secondary hover:bg-slate-900 dark:hover:bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 dark:shadow-secondary/20 transition-standard active:scale-[0.98] flex items-center gap-2">
            <CheckIcon className="w-5 h-5" />
            Dispatch Update
          </button>
        </form>
      </section>

      <div className="space-y-8">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Transmission History</h2>
          <div className="h-px bg-slate-200 dark:bg-white/5 flex-1 mx-4"></div>
        </div>
        
        <div className="grid gap-6">
          {updates.map(update => (
            <div key={update.id} className="group glass-card bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 p-8 rounded-[2.5rem] flex flex-col md:flex-row justify-between items-start gap-8 shadow-sm hover:shadow-2xl hover:border-secondary transition-standard">
              <div className="flex-1 min-w-0 pr-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="relative flex h-2 w-2">
                    <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cta opacity-75"></div>
                    <div className="relative inline-flex rounded-full h-2 w-2 bg-cta"></div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Synchronized {update.createdAt.toLocaleString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                <h3 className="font-heading text-2xl text-primary dark:text-white group-hover:text-secondary transition-standard mb-4 break-words">{update.title}</h3>
                <div className="bg-slate-50 dark:bg-white/5 p-6 rounded-3xl border border-slate-100 dark:border-white/5">
                  <p className="whitespace-pre-wrap text-slate-500 text-sm font-medium leading-relaxed italic">
                    "{update.content}"
                  </p>
                </div>
              </div>
              
              <form action={deleteUpdate} className="shrink-0 self-end md:self-start">
                <input type="hidden" name="id" value={update.id} />
                <button type="submit" className="p-3 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white rounded-xl transition-standard group/del">
                  <TrashIcon className="w-5 h-5 group-hover/del:scale-110 transition-standard" />
                </button>
              </form>
            </div>
          ))}
          
          {updates.length === 0 && (
            <div className="py-32 text-center glass-card rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-white/5">
              <div className="w-20 h-20 bg-slate-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                <NewspaperIcon className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-heading text-primary dark:text-white mb-2">Feed Empty</h3>
              <p className="text-slate-500 font-medium max-w-xs mx-auto">No broadcast history found. Your users are waiting for news.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
