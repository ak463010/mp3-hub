import { prisma } from '@/lib/prisma';
import { createFolder, deleteFolder } from './actions';
import { FolderIcon, MusicIcon } from '@/components/Icons';

export default async function FoldersPage() {
  const folders = await prisma.folder.findMany({ 
    include: { _count: { select: { songs: true } } },
    orderBy: { createdAt: 'desc' } 
  });

  return (
    <div className="space-y-10">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight flex items-center gap-3">
            <div className="bg-indigo-100 dark:bg-indigo-900/30 p-2 rounded-2xl text-indigo-600">
              <FolderIcon className="w-8 h-8" />
            </div>
            Categories
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Organize your music library into folders.</p>
        </div>
      </header>
      
      <section className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-[2rem] border border-slate-200 dark:border-slate-700 max-w-2xl shadow-sm">
        <h2 className="text-xl font-bold mb-6 text-slate-800 dark:text-slate-100">Create New Category</h2>
        <form action={createFolder} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2 px-1">Category Name</label>
            <input 
              name="name" 
              type="text" 
              required 
              placeholder="e.g. Pop Hits 2026"
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3.5 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm" 
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2 px-1">Short Description (Optional)</label>
            <textarea 
              name="description" 
              rows={2}
              placeholder="What kind of music is in this folder?"
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3.5 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm" 
            />
          </div>
          <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3.5 rounded-2xl font-bold shadow-lg shadow-indigo-500/20 transition-all active:scale-[0.98]">
            Create Category
          </button>
        </form>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        {folders.map(folder => (
          <div key={folder.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-[2rem] flex justify-between items-start shadow-sm hover:shadow-xl transition-all group">
            <div className="flex-1 min-w-0 pr-4">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100 truncate group-hover:text-indigo-600 transition-colors">{folder.name}</h3>
                <span className="bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-lg text-[10px] font-black text-slate-400 uppercase tracking-tighter shrink-0">
                  {folder._count.songs} Tracks
                </span>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2 italic leading-relaxed">
                {folder.description || 'No description provided.'}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <MusicIcon className="w-3.5 h-3.5 text-slate-300" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Added {new Date(folder.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
            <form action={deleteFolder} className="shrink-0">
              <input type="hidden" name="id" value={folder.id} />
              <button type="submit" className="text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 p-3 rounded-2xl transition-all border border-transparent hover:border-rose-100 dark:hover:border-rose-800/50">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </form>
          </div>
        ))}
        {folders.length === 0 && (
          <div className="col-span-full py-24 text-center bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800 text-slate-400">
            <FolderIcon className="w-16 h-16 mx-auto mb-4 opacity-10" />
            <p className="font-bold text-lg">No categories yet</p>
            <p className="text-sm mt-1">Start by creating your first folder above.</p>
          </div>
        )}
      </div>
    </div>
  );
}
