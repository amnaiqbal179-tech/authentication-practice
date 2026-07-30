import { SignUp } from "@clerk/nextjs";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex justify-center items-center p-4 relative overflow-hidden">
      <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <SignUp />
    </div>
  );
}