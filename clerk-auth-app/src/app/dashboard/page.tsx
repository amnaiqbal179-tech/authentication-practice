import { currentUser } from "@clerk/nextjs/server";
import { SignOutButton } from "@clerk/nextjs";
import ProfileForm from "@/components/ProfileForm";
import Navbar from "@/components/Navbar";

export default async function DashboardPage() {
  const user = await currentUser();
  const primaryEmail = user?.emailAddresses[0]?.emailAddress;
  const fullName = `${user?.firstName || ""} ${user?.lastName || ""}`.trim() || "User";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-100 via-slate-300 to-slate-400 bg-clip-text text-transparent">
              User Dashboard
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Protected page using Clerk authentication session.
            </p>
          </div>
          <span className="self-start md:self-auto px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
            Provider: Clerk Auth
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User Details Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>

              <div className="flex items-center space-x-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl font-bold text-white shadow-lg shadow-indigo-500/30">
                  {fullName.charAt(0) || "U"}
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-100">{fullName}</h2>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{primaryEmail}</p>
                </div>
              </div>

              <div className="space-y-3 border-t border-slate-800/80 pt-4 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Status</span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Authenticated
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Provider</span>
                  <span className="text-slate-200 font-medium">Clerk</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80">
                <SignOutButton>
                  <button className="w-full bg-slate-800/80 hover:bg-rose-500/10 hover:border-rose-500/30 hover:text-rose-400 border border-slate-700/60 text-slate-300 font-medium py-2 px-4 rounded-xl transition-all text-sm">
                    Logout Session
                  </button>
                </SignOutButton>
              </div>
            </div>
          </div>

          {/* Form Section */}
          <div className="lg:col-span-2">
            <ProfileForm />
          </div>
        </div>
      </main>
    </div>
  );
}