import Link from 'next/link';
import { logout } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { MusicIcon, FolderIcon, NewspaperIcon, HomeIcon, SettingsIcon, CheckIcon } from '@/components/Icons';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  async function handleLogout() {
    'use server';
    await logout();
    redirect('/admin/login');
  }

  const navLinks = [
    { href: '/admin/folders', label: 'Folders', icon: FolderIcon },
    { href: '/admin/songs', label: 'Songs', icon: MusicIcon },
    { href: '/admin/updates', label: 'Updates', icon: NewspaperIcon },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-body selection:bg-secondary selection:text-white">
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-card mx-4 mt-4 rounded-2xl border border-white/10 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/admin" className="flex items-center gap-2 group">
              <div className="bg-primary p-2 rounded-xl group-hover:rotate-12 transition-standard">
                <SettingsIcon className="text-secondary w-5 h-5" />
              </div>
              <span className="font-heading text-xl tracking-tighter text-primary dark:text-white">AdminHub</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-2">
              {navLinks.map((link) => (
                <Link 
                  key={link.href}
                  href={link.href} 
                  className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 transition-standard text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-secondary"
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              href="/" 
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 rounded-xl transition-standard text-[10px] font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400"
            >
              <HomeIcon className="w-3.5 h-3.5" />
              Public Site
            </Link>
            <form action={handleLogout}>
              <button 
                type="submit" 
                className="bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-standard shadow-sm active:scale-95"
              >
                Logout
              </button>
            </form>
          </div>
        </div>
      </nav>
      
      {/* Mobile Nav */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-50 glass-card rounded-2xl border border-white/10 shadow-2xl p-2 flex justify-around">
        {navLinks.map((link) => (
          <Link 
            key={link.href}
            href={link.href} 
            className="p-3 rounded-xl hover:bg-secondary/10 text-slate-500 hover:text-secondary transition-standard"
          >
            <link.icon className="w-6 h-6" />
          </Link>
        ))}
        <Link 
          href="/admin" 
          className="p-3 rounded-xl hover:bg-secondary/10 text-slate-500 hover:text-secondary transition-standard"
        >
          <SettingsIcon className="w-6 h-6" />
        </Link>
      </div>

      <main className="pt-32 pb-32 max-w-7xl mx-auto px-6">
        <div className="glass-card border border-slate-200 dark:border-white/5 rounded-[3rem] p-8 md:p-12 min-h-[60vh] shadow-xl">
          {children}
        </div>
      </main>

      <footer className="pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-slate-100 dark:bg-white/5 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-400 border border-slate-200 dark:border-white/5">
          <CheckIcon className="w-3 h-3 text-cta" />
          Admin System Secure & Online
        </div>
        <p className="mt-4 text-slate-500 text-[10px] uppercase tracking-widest font-mono">
          Mp3Hub Management &copy; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
