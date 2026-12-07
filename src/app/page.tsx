'use client';

import Link from 'next/link';
import { ArrowRight, ShieldCheck, Users } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function HomePage() {
  const { user, isLoading } = useAuth();

  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-20 text-center sm:px-6">
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-medium text-indigo-700">
        <ShieldCheck className="h-4 w-4" />
        <span>Per-Account Isolated Workspace</span>
      </div>

      <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        Manage your team in one clean, secure workspace
      </h1>

      <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
        Add, search, filter, and organize your employee directory with role-safe
        account isolation powered by NestJS, MongoDB, and Next.js.
      </p>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        {isLoading ? (
          <div className="h-11 w-44 animate-pulse rounded-xl bg-slate-200" />
        ) : user ? (
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
          >
            <span>Go to Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
            >
              <span>Create Account</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50"
            >
              <span>Sign In</span>
            </Link>
          </>
        )}
      </div>

      <div className="mt-16 grid w-full max-w-3xl gap-5 text-left sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="text-sm font-semibold text-slate-900">
            httpOnly Cookie Auth
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            JWT sessions stored securely in httpOnly cookies with automatic
            route protection.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Users className="h-5 w-5" />
          </div>
          <h2 className="text-sm font-semibold text-slate-900">
            Owner-Scoped Data
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Every account manages only its own employee directory with strict
            backend scoping.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <ArrowRight className="h-5 w-5" />
          </div>
          <h2 className="text-sm font-semibold text-slate-900">
            Fast Search & Filter
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Quickly locate team members by name, email, department, or status.
          </p>
        </div>
      </div>
    </div>
  );
}
