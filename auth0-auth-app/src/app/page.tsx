export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <a
        href="/auth/login"
        className="rounded-lg bg-blue-600 px-5 py-3 text-white"
      >
        Login with Auth0
      </a>
    </main>
  );
}