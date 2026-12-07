'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { EmployeeForm } from '@/components/EmployeeForm';
import { useAuth } from '@/context/AuthContext';
import { getApiErrorMessage } from '@/lib/api';
import { createEmployee, type EmployeeFormValues } from '@/lib/employees';

export default function NewEmployeePage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace('/login');
    }
  }, [isLoading, user, router]);

  const handleCreate = async (values: EmployeeFormValues) => {
    try {
      await createEmployee(values);
      toast.success('Employee added successfully');
      router.push('/dashboard');
      router.refresh();
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Failed to add employee'));
      throw error;
    }
  };

  if (isLoading || !user) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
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
        <div className="mb-6 flex items-center gap-3 border-b border-slate-200 pb-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <UserPlus className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Add New Employee
            </h1>
            <p className="text-sm text-slate-600">
              Create a new employee record in your workspace
            </p>
          </div>
        </div>

        <EmployeeForm
          onSubmit={handleCreate}
          submitLabel="Create Employee"
          cancelHref="/dashboard"
        />
      </div>
    </div>
  );
}
