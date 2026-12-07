'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { ArrowLeft, Pencil } from 'lucide-react';
import { EmployeeForm } from '@/components/EmployeeForm';
import { useAuth } from '@/context/AuthContext';
import { getApiErrorMessage } from '@/lib/api';
import {
  fetchEmployeeById,
  updateEmployee,
  type EmployeeFormValues,
} from '@/lib/employees';
import type { Employee } from '@/types/employee';

function EditEmployeeContent() {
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

  const handleUpdate = async (values: EmployeeFormValues) => {
    try {
      await updateEmployee(id, values);
      toast.success('Employee updated successfully');
      router.push(`/employees/${id}`);
      router.refresh();
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Failed to update employee'));
      throw error;
    }
  };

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
            Unable to edit employee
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
        href={`/employees/${id}`}
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Employee Details</span>
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="mb-6 flex items-center gap-3 border-b border-slate-200 pb-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Pencil className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Edit Employee
            </h1>
            <p className="text-sm text-slate-600">
              Update details for {employee.firstName} {employee.lastName}
            </p>
          </div>
        </div>

        <EmployeeForm
          initialData={employee}
          onSubmit={handleUpdate}
          submitLabel="Save Changes"
          cancelHref={`/employees/${id}`}
        />
      </div>
    </div>
  );
}

export default function EditEmployeePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <div className="h-64 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      }
    >
      <EditEmployeeContent />
    </Suspense>
  );
}
