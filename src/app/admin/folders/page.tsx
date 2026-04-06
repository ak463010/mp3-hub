import { prisma } from '@/lib/prisma';
import { createFolder, deleteFolder } from './actions';
import { FolderIcon, MusicIcon, PlusIcon, TrashIcon, CheckIcon } from '@/components/Icons';

export default async function FoldersPage() {
  const folders = await prisma.folder.findMany({ 
    include: { _count: { select: { songs: true } } },
    orderBy: { createdAt: 'desc' } 
  });

  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="inline-flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-secondary mb-4">
            Library Architecture
          </div>
          <h1 className="text-4xl font-heading text-primary dark:text-white tracking-tight flex items-center gap-4">
            <div className="bg-secondary p-2 rounded-2xl shadow-lg shadow-secondary/20">
              <FolderIcon className="w-8 h-8 text-white" />
            </div>
            Categories
          </h1>
          <p className="text-slate-500 font-medium mt-2">Map out your directory structure and musical genres.</p>
        </div>
      </header>
      
      <section className="glass-card bg-slate-100 dark:bg-white/5 p-10 rounded-[3rem] border border-slate-200 dark:border-white/5 shadow-xl max-w-3xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-cta rounded-lg flex items-center justify-center text-primary">
            <PlusIcon className="w-5 h-5" />
          </div>
          <h2 className="text-2xl font-heading text-primary dark:text-white">Build New Category</h2>
        </div>
        
        <form action={createFolder} className="space-y-8">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Namespace</label>
            <input 
              name="name" 
              type="text" 
              required 
              placeholder="e.g. Synthwave Classics"
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 p-4 rounded-2xl text-lg font-heading focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-standard shadow-sm" 
            />
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Curator's Note (Optional)</label>
            <textarea 
              name="description" 
              rows={2}
              placeholder="Briefly describe the sonic palette of this folder..."
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 p-4 rounded-2xl text-sm font-medium outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-standard shadow-sm resize-none" 
            />
          </div>
          <button type="submit" className="bg-primary dark:bg-secondary hover:bg-slate-900 dark:hover:bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 dark:shadow-secondary/20 transition-standard active:scale-[0.98] flex items-center gap-2">
            <CheckIcon className="w-5 h-5" />
            Initialize Folder
          </button>
        </form>
      </section>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {folders.map(folder => (
          <div key={folder.id} className="group relative overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 p-8 rounded-[2.5rem] flex flex-col justify-between shadow-sm hover:shadow-2xl hover:border-secondary transition-standard">
            <div className="mb-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-secondary group-hover:text-white transition-standard">
                  <FolderIcon className="w-6 h-6" />
                </div>
                <div className="bg-secondary/10 text-secondary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  {folder._count.songs} Tracks
                </div>
              </div>
              <h3 className="font-heading text-2xl text-primary dark:text-white group-hover:text-secondary transition-standard mb-3 break-words">{folder.name}</h3>
              <p className="text-slate-500 text-sm font-medium line-clamp-2 leading-relaxed italic">
                {folder.description || 'No specialized description provided.'}
              </p>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-white/5">
              <div className="flex items-center gap-2">
                <MusicIcon className="w-4 h-4 text-slate-300" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Registry: {new Date(folder.createdAt).toLocaleDateString()}</span>
              </div>
              
              <form action={deleteFolder} className="shrink-0">
                <input type="hidden" name="id" value={folder.id} />
                <button type="submit" className="p-3 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white rounded-xl transition-standard group/del">
                  <TrashIcon className="w-5 h-5 group-hover/del:scale-110 transition-standard" />
                </button>
              </form>
            </div>

            {/* Decorative element */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-full blur-3xl -mr-12 -mt-12 group-hover:bg-secondary/10 transition-standard"></div>
          </div>
        ))}
        
        {folders.length === 0 && (
          <div className="col-span-full py-32 text-center glass-card rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-white/5">
            <div className="w-20 h-20 bg-slate-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
              <FolderIcon className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-heading text-primary dark:text-white mb-2">No Categories Identified</h3>
            <p className="text-slate-500 font-medium max-w-xs mx-auto">Your portal architecture is currently flat. Create a folder to start organizing.</p>
          </div>
        )}
      </div>
    </div>
  );
}
