import Link from 'next/link';
import { logout } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { MusicIcon } from '@/components/Icons';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  async function handleLogout() {
    'use server';
    await logout();
    redirect('/admin/login');
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100">
      <nav className="bg-indigo-800 dark:bg-indigo-950 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="font-bold text-lg flex items-center gap-2">
              <div className="bg-white/10 p-1.5 rounded-lg">
                <MusicIcon className="w-5 h-5" />
              </div>
              <span>Admin Panel</span>
            </Link>
            <div className="hidden md:flex items-center gap-4 text-sm font-medium">
              <Link href="/admin/folders" className="hover:text-indigo-200 transition-colors">Folders</Link>
              <Link href="/admin/songs" className="hover:text-indigo-200 transition-colors">Songs</Link>
              <Link href="/admin/updates" className="hover:text-indigo-200 transition-colors">Updates</Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-colors font-medium">Public Site</Link>
            <form action={handleLogout}>
              <button type="submit" className="bg-rose-600 hover:bg-rose-700 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-sm active:scale-95">
                Logout
              </button>
            </form>
          </div>
        </div>
      </nav>
      
      {/* Mobile Nav */}
      <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-2 flex gap-4 overflow-x-auto text-xs font-bold uppercase tracking-wider text-slate-500">
        <Link href="/admin/folders" className="shrink-0 hover:text-indigo-600">Folders</Link>
        <Link href="/admin/songs" className="shrink-0 hover:text-indigo-600">Songs</Link>
        <Link href="/admin/updates" className="shrink-0 hover:text-indigo-600">Updates</Link>
      </div>

      <main className="max-w-6xl mx-auto p-4 sm:p-6 mt-2">
        <div className="bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 rounded-2xl p-6 min-h-[70vh]">
          {children}
        </div>
      </main>

      <footer className="py-8 text-center text-slate-400 text-[10px] uppercase tracking-widest font-mono">
        Admin Console v1.0 • &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
