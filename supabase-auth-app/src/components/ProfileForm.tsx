'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const profileSchema = z.object({
  fullName: z.string().min(3, 'Full name must contain at least 3 characters.'),
  phoneNumber: z.string().min(10, 'Phone number must contain at least 10 characters.'),
  jobTitle: z.string().min(1, 'Job title is required.'),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export default function ProfileForm() {
  const [submittedData, setSubmittedData] = useState<ProfileFormData | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: '',
      phoneNumber: '',
      jobTitle: '',
    },
  });

  const onSubmit = (data: ProfileFormData) => {
    setSubmittedData(data);
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 p-6 max-w-lg w-full">
      <h3 className="text-xl font-bold text-slate-800 mb-1">Zod Profile Validation Practice</h3>
      <p className="text-sm text-slate-500 mb-6">
        Update profile details validated using Zod, React Hook Form, and TypeScript.
      </p>

      {submittedData && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800">
          <div className="flex items-center gap-2 font-semibold mb-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            Profile Form Submitted Successfully!
          </div>
          <div className="text-sm space-y-1 text-slate-700">
            <p><span className="font-medium text-slate-900">Full Name:</span> {submittedData.fullName}</p>
            <p><span className="font-medium text-slate-900">Phone Number:</span> {submittedData.phoneNumber}</p>
            <p><span className="font-medium text-slate-900">Job Title:</span> {submittedData.jobTitle}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 mb-1">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="e.g. Alex Johnson"
            {...register('fullName')}
            className={`w-full px-3 py-2 border rounded-md text-sm outline-none transition-colors ${
              errors.fullName
                ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                : 'border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600 font-medium">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phoneNumber" className="block text-sm font-medium text-slate-700 mb-1">
            Phone Number
          </label>
          <input
            id="phoneNumber"
            type="text"
            placeholder="e.g. +14155552671"
            {...register('phoneNumber')}
            className={`w-full px-3 py-2 border rounded-md text-sm outline-none transition-colors ${
              errors.phoneNumber
                ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                : 'border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100'
            }`}
          />
          {errors.phoneNumber && (
            <p className="mt-1 text-xs text-red-600 font-medium">{errors.phoneNumber.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="jobTitle" className="block text-sm font-medium text-slate-700 mb-1">
            Job Title
          </label>
          <input
            id="jobTitle"
            type="text"
            placeholder="e.g. Full Stack Developer"
            {...register('jobTitle')}
            className={`w-full px-3 py-2 border rounded-md text-sm outline-none transition-colors ${
              errors.jobTitle
                ? 'border-red-500 focus:ring-2 focus:ring-red-200'
                : 'border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100'
            }`}
          />
          {errors.jobTitle && (
            <p className="mt-1 text-xs text-red-600 font-medium">{errors.jobTitle.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-4 rounded-md text-sm transition-colors shadow-sm disabled:opacity-50"
        >
          Submit Profile Details
        </button>
      </form>
    </div>
  );
}
