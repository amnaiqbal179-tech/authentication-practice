import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      <Navbar />

      {/* Ambient background lighting */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-indigo-600/20 to-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <main className="flex-1 max-w-5xl mx-auto px-6 flex flex-col justify-center items-center text-center py-20 relative z-10">
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 mb-6">
          Project 1 — Clerk Integration
        </span>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-3xl leading-tight">
          Authentication Provider{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Configuration
          </span>
        </h1>

        <p className="text-slate-400 text-lg max-w-xl mt-6">
          Testing Clerk SDK authentication flow, session management, middleware route protection, and Zod schema validation.
        </p>

        <div className="flex items-center gap-4 mt-8">
          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium shadow-lg shadow-indigo-500/25 transition-all active:scale-[0.98]"
          >
            Go to Protected Dashboard →
          </Link>
          <Link
            href="/login"
            className="px-6 py-3 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 font-medium transition-all"
          >
            Login / Signup
          </Link>
        </div>
      </main>
    </div>
  );
}