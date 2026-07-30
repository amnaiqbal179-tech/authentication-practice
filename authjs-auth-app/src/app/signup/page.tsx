'use client';

import { signIn } from 'next-auth/react';
import Link from 'next/link';

export default function SignUpPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] py-12 px-4">
      <div className="bg-white rounded-xl shadow-md border border-slate-200 p-8 max-w-md w-full text-center">
        <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
          OAuth First Login Account Creation
        </span>
        <h1 className="text-2xl font-bold text-slate-800 mt-2 mb-2">No Separate Signup Form Required</h1>
        <p className="text-sm text-slate-600 mb-6 leading-relaxed">
          In OAuth authentication with Auth.js, a separate signup form is not required because your account and session are automatically created during your first successful login.
        </p>

        <div className="space-y-3">
          <button
            onClick={() => signIn('github', { callbackUrl: '/dashboard' })}
            className="w-full flex items-center justify-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-medium py-2.5 px-4 rounded-md text-sm transition-colors shadow-sm"
          >
            Sign Up with GitHub
          </button>

          <button
            onClick={() => signIn('google', { callbackUrl: '/dashboard' })}
            className="w-full flex items-center justify-center gap-3 bg-white hover:bg-slate-50 text-slate-700 font-medium py-2.5 px-4 rounded-md text-sm border border-slate-300 transition-colors shadow-sm"
          >
            Sign Up with Google
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Already registered?{' '}
          <Link href="/login" className="text-purple-600 hover:underline font-semibold">
            Go to Login
          </Link>
        </p>
      </div>
    </div>
  );
}