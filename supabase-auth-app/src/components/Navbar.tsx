'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import type { User } from '@supabase/supabase-js';

export default function Navbar() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    async function getUser() {
      const { data } = await supabase.auth.getUser();
      setUser(data.user);
      setLoading(false);
    }
    getUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    router.push('/');
    router.refresh();
  };

  return (
    <nav className="bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg text-emerald-400 flex items-center gap-2">
          <span className="bg-emerald-600 text-white px-2 py-1 rounded text-xs">Supabase</span>
          Auth Practice
        </Link>

        <div className="flex items-center space-x-6">
          <Link href="/" className="text-sm text-slate-300 hover:text-white transition-colors">
            Home
          </Link>
          
          {user && (
            <Link href="/dashboard" className="text-sm text-slate-300 hover:text-white transition-colors">
              Dashboard
            </Link>
          )}

          {loading ? (
            <div className="w-16 h-8 bg-slate-800 animate-pulse rounded"></div>
          ) : user ? (
            <div className="flex items-center space-x-4">
              <span className="text-xs text-slate-400 hidden sm:inline-block">
                {user.email}
              </span>
              <button
                onClick={handleLogout}
                className="text-sm font-medium bg-red-600/80 hover:bg-red-600 text-white px-3 py-1.5 rounded transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-3">
              <Link
                href="/login"
                className="text-sm font-medium text-slate-300 hover:text-white px-3 py-1.5 rounded transition-colors"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="text-sm font-medium bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 rounded-md transition-colors shadow-sm"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
