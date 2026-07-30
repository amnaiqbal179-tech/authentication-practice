'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <nav className="bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg text-purple-400 flex items-center gap-2">
          <span className="bg-purple-600 text-white px-2 py-1 rounded text-xs">Auth.js</span>
          Auth Practice
        </Link>

        <div className="flex items-center space-x-6">
          <Link href="/" className="text-sm text-slate-300 hover:text-white transition-colors">
            Home
          </Link>
          
          {session && (
            <Link href="/dashboard" className="text-sm text-slate-300 hover:text-white transition-colors">
              Dashboard
            </Link>
          )}

          {status === 'loading' ? (
            <div className="w-16 h-8 bg-slate-800 animate-pulse rounded"></div>
          ) : session?.user ? (
            <div className="flex items-center space-x-4">
              <span className="text-xs text-slate-400 hidden sm:inline-block">
                {session.user.email}
              </span>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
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
                className="text-sm font-medium bg-purple-600 hover:bg-purple-500 text-white px-3.5 py-1.5 rounded-md transition-colors shadow-sm"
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
