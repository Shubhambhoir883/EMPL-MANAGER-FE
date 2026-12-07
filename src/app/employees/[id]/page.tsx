'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Briefcase,
  Building2,
  Calendar,
  DollarSign,
  Mail,
  Pencil,
  Phone,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getApiErrorMessage } from '@/lib/api';
import {
  fetchEmployeeById,
  formatCurrency,
  formatDate,
} from '@/lib/employees';
import type { Employee } from '@/types/employee';

function EmployeeDetailsContent() {
  const { id } = useParams<{ id: string }>();
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();

  const [employee, setEmployee] = useState<Employee | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (!user || !id) return;
    let active = true;

    fetchEmployeeById(id)
      .then((data) => {
        if (active) {
          setEmployee(data);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(getApiErrorMessage(err, 'Employee not found'));
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [user, id]);

  if (authLoading || !user || isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
      </div>
    );
  }

  if (error || !employee) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
          <h1 className="text-lg font-semibold text-slate-900">
            Unable to load employee
          </h1>
          <p className="mt-1 text-sm text-red-600">
            {error || 'Employee not found'}
          </p>
          <Link
            href="/dashboard"
            className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Employees</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <Link
        href="/dashboard"
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Employees</span>
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-900">
                {employee.firstName} {employee.lastName}
              </h1>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                  employee.status === 'active'
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {employee.status}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {employee.designation} · {employee.department}
            </p>
          </div>

          <Link
            href={`/employees/${employee._id}/edit`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
          >
            <Pencil className="h-4 w-4" />
            <span>Edit Employee</span>
          </Link>
        </div>

        <dl className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-500">
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-slate-900">
              {employee.email}
            </dd>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-500">
              <Phone className="h-3.5 w-3.5" />
              <span>Phone</span>
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-slate-900">
              {employee.phone}
            </dd>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-500">
              <Building2 className="h-3.5 w-3.5" />
              <span>Department</span>
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-slate-900">
              {employee.department}
            </dd>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-500">
              <Briefcase className="h-3.5 w-3.5" />
              <span>Designation</span>
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-slate-900">
              {employee.designation}
            </dd>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-500">
              <DollarSign className="h-3.5 w-3.5" />
              <span>Annual Salary</span>
            </dt>
            <dd className="mt-1.5 text-sm font-semibold text-slate-900">
              {formatCurrency(employee.salary)}
            </dd>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-500">
              <Calendar className="h-3.5 w-3.5" />
              <span>Joining Date</span>
            </dt>
            <dd className="mt-1.5 text-sm font-medium text-slate-900">
              {formatDate(employee.joiningDate)}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500">
          <span>Created: {formatDate(employee.createdAt)}</span>
          <span>Last updated: {formatDate(employee.updatedAt)}</span>
        </div>
      </div>
    </div>
  );
}

export default function EmployeeDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      }
    >
      <EmployeeDetailsContent />
    </Suspense>
  );
}
