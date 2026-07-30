"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const profileSchema = z.object({
  fullName: z.string().min(3, "Full name must contain at least 3 characters."),
  phoneNumber: z.string().min(10, "Phone number must contain at least 10 characters."),
  jobTitle: z.string().min(1, "Job title is required."),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfileForm() {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
  });

  const onSubmit = (data: ProfileFormValues) => {
    setSuccessMsg(`Profile validated: ${data.fullName} (${data.jobTitle})`);
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-2xl">
      <div className="border-b border-slate-800/80 pb-4 mb-6">
        <h3 className="text-xl font-semibold text-slate-100">
          Zod Profile Validation
        </h3>
        <p className="text-sm text-slate-400 mt-1">
          Test client-side form validation using Zod and React Hook Form.
        </p>
      </div>

      {successMsg && (
        <div className="p-4 mb-6 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-sm font-medium flex items-center space-x-2">
          <span>✓</span>
          <span>{successMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-1 tracking-wider">
            Full Name
          </label>
          <input
            {...register("fullName")}
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
            placeholder="John Doe"
          />
          {errors.fullName && (
            <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1">
              • {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-1 tracking-wider">
            Phone Number
          </label>
          <input
            {...register("phoneNumber")}
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
            placeholder="03001234567"
          />
          {errors.phoneNumber && (
            <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1">
              • {errors.phoneNumber.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-400 mb-1 tracking-wider">
            Job Title
          </label>
          <input
            {...register("jobTitle")}
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm"
            placeholder="Full Stack Developer"
          />
          {errors.jobTitle && (
            <p className="text-rose-400 text-xs mt-1.5 flex items-center gap-1">
              • {errors.jobTitle.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-medium py-2.5 px-4 rounded-xl shadow-lg shadow-indigo-500/25 transition-all text-sm active:scale-[0.99]"
        >
          Submit Form
        </button>
      </form>
    </div>
  );
}