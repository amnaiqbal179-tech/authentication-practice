import { auth0 } from "@/lib/auth0";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth0.getSession();

  if (!session) {
    redirect("/auth/login");
  }

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="rounded-xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold">Dashboard</h1>

        <p className="mt-4">
          Welcome {session.user.name}
        </p>

        <p>{session.user.email}</p>

        <a
          href="/auth/logout"
          className="mt-6 inline-block rounded-lg bg-red-600 px-5 py-3 text-white"
        >
          Logout
        </a>
      </div>
    </main>
  );
}