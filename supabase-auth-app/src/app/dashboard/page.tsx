import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import ProfileForm from '@/components/ProfileForm';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const userName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Supabase User';
  const userEmail = user.email || 'No email registered';

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      {/* Dashboard Header */}
      <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 mb-2">
            Provider: Supabase Auth
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Protected Dashboard</h1>
          <p className="text-sm text-slate-500">Welcome back to your Supabase authenticated session</p>
        </div>

        <form action="/auth/signout" method="post">
          <button
            formAction={async () => {
              'use server';
              const serverSupabase = await createClient();
              await serverSupabase.auth.signOut();
              redirect('/');
            }}
            className="bg-red-50 hover:bg-red-100 text-red-700 font-medium px-4 py-2 rounded-md border border-red-200 text-sm transition-colors"
          >
            Logout
          </button>
        </form>
      </div>

      {/* User Details Card */}
      <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-800 border-b pb-2">Authenticated User Information</h2>
        <div className="grid sm:grid-cols-3 gap-4 text-sm">
          <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
            <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">User Name</span>
            <span className="font-semibold text-slate-900">{userName}</span>
          </div>
          <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
            <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">User Email</span>
            <span className="font-semibold text-slate-900">{userEmail}</span>
          </div>
          <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
            <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Auth Provider</span>
            <span className="font-semibold text-emerald-600">Supabase Auth</span>
          </div>
        </div>
      </div>

      {/* Profile Form (Zod Practice) */}
      <div className="flex justify-center">
        <ProfileForm />
      </div>
    </div>
  );
}
