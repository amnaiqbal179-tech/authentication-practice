import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';

export default async function HomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center">
      <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1 rounded-full text-xs font-semibold mb-6">
        Project 3 &bull; Supabase Auth
      </div>
      
      <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
        Next.js Authentication with <span className="text-emerald-600">Supabase</span>
      </h1>
      
      <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
        This application demonstrates Email &amp; Password signup and login using Supabase Auth, SSR session handling, 
        protected server routes, and client-side Zod form validation.
      </p>

      <div className="flex items-center justify-center gap-4">
        {user ? (
          <Link
            href="/dashboard"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-3 rounded-lg shadow-md transition-colors"
          >
            Go to Protected Dashboard
          </Link>
        ) : (
          <>
            <Link
              href="/login"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-3 rounded-lg shadow-md transition-colors"
            >
              Sign In with Email
            </Link>
            <Link
              href="/signup"
              className="bg-white hover:bg-slate-100 text-slate-700 font-medium px-6 py-3 rounded-lg border border-slate-300 transition-colors"
            >
              Create Account
            </Link>
          </>
        )}
      </div>

      <div className="mt-16 grid sm:grid-cols-3 gap-6 text-left max-w-3xl mx-auto">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-1">Email &amp; Password</h3>
          <p className="text-sm text-slate-500">
            Native Supabase auth methods for signing up and logging in securely.
          </p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-1">SSR Session Cookies</h3>
          <p className="text-sm text-slate-500">
            Built using @supabase/ssr helpers for seamless Next.js App Router support.
          </p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-1">Zod Validation</h3>
          <p className="text-sm text-slate-500">
            Interactive dashboard profile form validated with Zod &amp; React Hook Form.
          </p>
        </div>
      </div>
    </div>
  );
}
