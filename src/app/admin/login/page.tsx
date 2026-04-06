'use client'

import { handleLogin } from './actions';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import Link from 'next/link';
import { MusicIcon, ChevronLeftIcon } from '@/components/Icons';

function LoginForm() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  return (
    <div className="flex items-center justify-center min-h-screen bg-background text-foreground selection:bg-secondary selection:text-white p-6">
      <div className="relative w-full max-w-md">
        {/* Decorative background */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-cta/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative glass-card p-10 rounded-[3rem] border border-slate-200 dark:border-white/5 shadow-2xl overflow-hidden">
          <div className="flex flex-col items-center mb-10 text-center">
            <div className="w-20 h-20 bg-primary dark:bg-white/5 rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-primary/10">
              <MusicIcon className="w-10 h-10 text-secondary" />
            </div>
            <h1 className="text-4xl font-heading text-primary dark:text-white tracking-tight mb-2">Admin Hub</h1>
            <p className="text-slate-500 font-medium">Manage your music portal ecosystem.</p>
          </div>

          <form action={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Access Token</label>
              <input 
                name="password" 
                type="password" 
                required 
                placeholder="••••••••••••"
                className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 p-4 rounded-2xl focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-standard font-mono" 
                autoFocus
              />
            </div>
            
            {error && (
              <div className="bg-rose-500/10 border border-rose-500/20 p-4 rounded-2xl text-rose-500 text-sm text-center font-bold">
                {error}
              </div>
            )}

            <button 
              type="submit" 
              className="w-full bg-primary hover:bg-slate-900 dark:bg-secondary dark:hover:bg-indigo-600 text-white px-6 py-4 rounded-2xl font-bold shadow-xl shadow-primary/20 dark:shadow-secondary/20 transition-standard active:scale-[0.98]"
            >
              Enter Dashboard
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-slate-200 dark:border-white/5 text-center">
            <Link href="/" className="text-slate-500 hover:text-secondary text-sm font-bold uppercase tracking-widest transition-standard inline-flex items-center gap-2">
              <ChevronLeftIcon className="w-4 h-4" />
              Return to Site
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex items-center gap-3 animate-pulse">
          <div className="w-3 h-3 bg-secondary rounded-full"></div>
          <div className="w-3 h-3 bg-secondary rounded-full delay-75"></div>
          <div className="w-3 h-3 bg-secondary rounded-full delay-150"></div>
        </div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
