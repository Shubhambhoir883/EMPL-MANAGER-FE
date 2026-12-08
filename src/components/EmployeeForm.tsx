'use client';

import { useState } from 'react';
import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { AlertCircle, Loader2, Save } from 'lucide-react';
import { getApiErrorMessage } from '@/lib/api';
import {
  COMMON_DEPARTMENTS,
  employeeSchema,
  toDateInputValue,
  type EmployeeFormValues,
} from '@/lib/employees';
import type { Employee } from '@/types/employee';

interface EmployeeFormProps {
  initialData?: Employee;
  onSubmit: (values: EmployeeFormValues) => Promise<void>;
  submitLabel: string;
  cancelHref: string;
}

export function EmployeeForm({
  initialData,
  onSubmit,
  submitLabel,
  cancelHref,
}: EmployeeFormProps) {
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      firstName: initialData?.firstName ?? '',
      lastName: initialData?.lastName ?? '',
      email: initialData?.email ?? '',
      phone: initialData?.phone ?? '',
      department: initialData?.department ?? '',
      designation: initialData?.designation ?? '',
      salary: initialData?.salary ?? 0,
      joiningDate: toDateInputValue(initialData?.joiningDate),
      status: initialData?.status ?? 'active',
    },
  });

  const handleFormSubmit = async (values: EmployeeFormValues) => {
    setServerError(null);
    try {
      await onSubmit(values);
    } catch (error) {
      setServerError(getApiErrorMessage(error, 'Failed to save employee'));
    }
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-6"
      noValidate
    >
      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="firstName"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            First Name
          </label>
          <input
            id="firstName"
            type="text"
            placeholder="Alice"
            {...register('firstName')}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          {errors.firstName && (
            <p className="mt-1 text-xs text-red-600">
              {errors.firstName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="lastName"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Last Name
          </label>
          <input
            id="lastName"
            type="text"
            placeholder="Smith"
            {...register('lastName')}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          {errors.lastName && (
            <p className="mt-1 text-xs text-red-600">
              {errors.lastName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="alice.smith@company.com"
            {...register('email')}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Phone Number
          </label>
          <input
            id="phone"
            type="text"
            placeholder="+1-555-0199"
            {...register('phone')}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="department"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Department
          </label>
          <input
            id="department"
            type="text"
            list="department-options"
            placeholder="Engineering"
            {...register('department')}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          <datalist id="department-options">
            {COMMON_DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept} />
            ))}
          </datalist>
          {errors.department && (
            <p className="mt-1 text-xs text-red-600">
              {errors.department.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="designation"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Designation
          </label>
          <input
            id="designation"
            type="text"
            placeholder="Software Engineer"
            {...register('designation')}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          {errors.designation && (
            <p className="mt-1 text-xs text-red-600">
              {errors.designation.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="salary"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Annual Salary (USD)
          </label>
          <input
            id="salary"
            type="number"
            min="0"
            step="100"
            placeholder="85000"
            {...register('salary', { valueAsNumber: true })}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          {errors.salary && (
            <p className="mt-1 text-xs text-red-600">{errors.salary.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="joiningDate"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Joining Date
          </label>
          <input
            id="joiningDate"
            type="date"
            {...register('joiningDate')}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
          />
          {errors.joiningDate && (
            <p className="mt-1 text-xs text-red-600">
              {errors.joiningDate.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="status"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Status
          </label>
          <select
            id="status"
            {...register('status')}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 sm:max-w-xs"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          {errors.status && (
            <p className="mt-1 text-xs text-red-600">{errors.status.message}</p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
        <Link
          href={cancelHref}
          className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              <span>{submitLabel}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
