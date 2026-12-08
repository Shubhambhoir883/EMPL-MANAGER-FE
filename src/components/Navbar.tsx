'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, LogOut, Plus, Users } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export function Navbar() {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href={user ? '/dashboard' : '/'}
          className="flex items-center gap-1.5 text-sm font-semibold tracking-tight text-slate-900 sm:gap-2.5 sm:text-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm sm:h-9 sm:w-9">
            <Users className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <span>Employee Manager</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-3">
          {isLoading ? (
            <div className="h-9 w-28 animate-pulse rounded-lg bg-slate-200" />
          ) : user ? (
            <>
              <Link
                href="/dashboard"
                aria-label="Dashboard"
                className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-medium transition-colors sm:px-3 ${
                  pathname === '/dashboard'
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <LayoutDashboard className="h-4 w-4 sm:hidden" />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
              <Link
                href="/employees/new"
                className={`hidden items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors sm:inline-flex ${
                  pathname === '/employees/new'
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Plus className="h-4 w-4" />
                <span>Add Employee</span>
              </Link>
              <div className="hidden items-center gap-2 border-l border-slate-200 pl-3 sm:flex">
                <span className="text-sm font-medium text-slate-700">
                  {user.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => void logout()}
                aria-label="Logout"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-red-600 sm:px-3"
              >
                <LogOut className="h-4 w-4 sm:hidden" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  pathname === '/login'
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
