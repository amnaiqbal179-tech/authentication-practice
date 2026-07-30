import Link from 'next/link';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

export default async function HomePage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center">
      <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-200 text-purple-800 px-3 py-1 rounded-full text-xs font-semibold mb-6">
        Project 4 &bull; Auth.js / NextAuth.js
      </div>
      
      <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
        Next.js Authentication with <span className="text-purple-600">Auth.js / NextAuth</span>
      </h1>
      
      <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
        This application demonstrates OAuth authentication (GitHub / Google) with Auth.js, automatic account creation on first login, 
        JWT session handling, protected server routes, and client-side Zod form validation.
      </p>

      <div className="flex items-center justify-center gap-4">
        {session ? (
          <Link
            href="/dashboard"
            className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg shadow-md transition-colors"
          >
            Go to Protected Dashboard
          </Link>
        ) : (
          <>
            <Link
              href="/login"
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium px-6 py-3 rounded-lg shadow-md transition-colors"
            >
              Sign In with OAuth
            </Link>
            <Link
              href="/signup"
              className="bg-white hover:bg-slate-100 text-slate-700 font-medium px-6 py-3 rounded-lg border border-slate-300 transition-colors"
            >
              Learn about First-Login Account Creation
            </Link>
          </>
        )}
      </div>

      <div className="mt-16 grid sm:grid-cols-3 gap-6 text-left max-w-3xl mx-auto">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-1">OAuth Provider Integration</h3>
          <p className="text-sm text-slate-500">
            One-click sign in supporting GitHub &amp; Google OAuth providers.
          </p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-1">Auto User Account Creation</h3>
          <p className="text-sm text-slate-500">
            First successful login automatically provisions user session without extra forms.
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
