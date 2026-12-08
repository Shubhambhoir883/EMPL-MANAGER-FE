'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Pencil,
  Plus,
  Search,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { DeleteConfirmModal } from '@/components/DeleteConfirmModal';
import { DashboardTableSkeleton } from '@/components/EmployeeSkeletons';
import { useAuth } from '@/context/AuthContext';
import { getApiErrorMessage } from '@/lib/api';
import {
  COMMON_DEPARTMENTS,
  deleteEmployee,
  fetchEmployees,
  formatCurrency,
  formatDate,
} from '@/lib/employees';
import type { Employee, EmployeeStatus } from '@/types/employee';

const PAGE_LIMIT = 10;

export default function DashboardPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);

  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [status, setStatus] = useState<EmployeeStatus | ''>('');

  const [isFetching, setIsFetching] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(
    null,
  );
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (!user) return;
    let active = true;

    fetchEmployees({
      page,
      limit: PAGE_LIMIT,
      search: debouncedSearch,
      department,
      status,
    })
      .then((res) => {
        if (!active) return;
        setEmployees(res.data);
        setTotal(res.total);
        setTotalPages(Math.max(1, res.totalPages));
        setFetchError(null);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setFetchError(getApiErrorMessage(error, 'Failed to load employees'));
      })
      .finally(() => {
        if (active) {
          setIsFetching(false);
        }
      });

    return () => {
      active = false;
    };
  }, [user, page, debouncedSearch, department, status, refreshKey]);

  const hasFilters = Boolean(debouncedSearch || department || status);

  const handleDepartmentChange = (value: string) => {
    setIsFetching(true);
    setDepartment(value);
    setPage(1);
  };

  const handleStatusChange = (value: EmployeeStatus | '') => {
    setIsFetching(true);
    setStatus(value);
    setPage(1);
  };

  const handleResetFilters = () => {
    setIsFetching(true);
    setSearchInput('');
    setDebouncedSearch('');
    setDepartment('');
    setStatus('');
    setPage(1);
  };

  const handleDeleteEmployee = async () => {
    if (!employeeToDelete || isDeleting) return;

    setIsDeleting(true);
    try {
      await deleteEmployee(employeeToDelete._id);

      const nextTotal = Math.max(0, total - 1);
      const nextTotalPages = Math.max(1, Math.ceil(nextTotal / PAGE_LIMIT));
      setEmployeeToDelete(null);
      toast.success('Employee deleted successfully');
      setIsFetching(true);
      const nextPage = Math.min(page, nextTotalPages);
      if (nextPage === page) setRefreshKey((current) => current + 1);
      else setPage(nextPage);
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Failed to delete employee'));
    } finally {
      setIsDeleting(false);
    }
  };

  if (authLoading || !user) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="h-40 animate-pulse rounded-2xl bg-slate-200" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Employees</h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage your team directory ({total}{' '}
            {total === 1 ? 'employee' : 'employees'})
          </p>
        </div>
        <Link
          href="/employees/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" />
          <span>Add Employee</span>
        </Link>
      </div>

      {/* Search & Filters */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="grid gap-3 sm:grid-cols-12">
          <div className="relative sm:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => {
                setIsFetching(true);
                setSearchInput(e.target.value);
              }}
              placeholder="Search name, email, or designation..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="sm:col-span-4">
            <input
              type="text"
              list="filter-department-options"
              value={department}
              onChange={(e) => handleDepartmentChange(e.target.value)}
              placeholder="Filter by department..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            />
            <datalist id="filter-department-options">
              {COMMON_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept} />
              ))}
            </datalist>
          </div>

          <div className="flex gap-2 sm:col-span-3">
            <select
              value={status}
              onChange={(e) =>
                handleStatusChange(e.target.value as EmployeeStatus | '')
              }
              aria-label="Filter by status"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            {hasFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                title="Clear filters"
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        {fetchError ? (
          <div className="p-8 text-center">
            <p className="text-sm font-medium text-red-600">{fetchError}</p>
          </div>
        ) : isFetching ? (
          <DashboardTableSkeleton />
        ) : employees.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
              <Users className="h-6 w-6" />
            </div>
            <h2 className="text-base font-semibold text-slate-900">
              {hasFilters
                ? 'No matching employees found'
                : 'No employees yet, add your first'}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {hasFilters
                ? 'Try adjusting your search or filter criteria.'
                : 'Get started by adding your first team member.'}
            </p>
            <div className="mt-5">
              {hasFilters ? (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Clear Filters
                </button>
              ) : (
                <Link
                  href="/employees/new"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Employee</span>
                </Link>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-3.5">Employee</th>
                    <th className="px-5 py-3.5">Role & Dept</th>
                    <th className="px-5 py-3.5">Phone</th>
                    <th className="px-5 py-3.5">Salary</th>
                    <th className="px-5 py-3.5">Joined</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {employees.map((employee) => (
                    <tr
                      key={employee._id}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4">
                        <Link
                          href={`/employees/${employee._id}`}
                          className="font-semibold text-slate-900 hover:text-indigo-600"
                        >
                          {employee.firstName} {employee.lastName}
                        </Link>
                        <div className="text-xs text-slate-500">
                          {employee.email}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-medium text-slate-800">
                          {employee.designation}
                        </div>
                        <div className="text-xs text-slate-500">
                          {employee.department}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {employee.phone}
                      </td>
                      <td className="px-5 py-4 font-medium text-slate-800">
                        {formatCurrency(employee.salary)}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {formatDate(employee.joiningDate)}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                            employee.status === 'active'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {employee.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/employees/${employee._id}`}
                            title="View employee"
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>View</span>
                          </Link>
                          <Link
                            href={`/employees/${employee._id}/edit`}
                            title="Edit employee"
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-indigo-600 transition-colors hover:bg-indigo-50"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => setEmployeeToDelete(employee)}
                            aria-label={`Delete ${employee.firstName} ${employee.lastName}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-slate-200 md:hidden">
              {employees.map((employee) => (
                <article key={employee._id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <Link
                        href={`/employees/${employee._id}`}
                        className="block truncate text-sm font-semibold text-slate-900 hover:text-indigo-600"
                      >
                        {employee.firstName} {employee.lastName}
                      </Link>
                      <p className="truncate text-xs text-slate-500">
                        {employee.email}
                      </p>
                    </div>
                    <span
                      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${
                        employee.status === 'active'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {employee.status}
                    </span>
                  </div>

                  <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
                    <div className="min-w-0">
                      <dt className="text-slate-500">Role & department</dt>
                      <dd className="truncate font-medium text-slate-800">
                        {employee.designation} · {employee.department}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Phone</dt>
                      <dd className="truncate font-medium text-slate-800">
                        {employee.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Salary</dt>
                      <dd className="font-medium text-slate-800">
                        {formatCurrency(employee.salary)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Joined</dt>
                      <dd className="font-medium text-slate-800">
                        {formatDate(employee.joiningDate)}
                      </dd>
                    </div>
                  </dl>

                  <div className="grid grid-cols-3 gap-2">
                    <Link
                      href={`/employees/${employee._id}`}
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 px-2 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View</span>
                    </Link>
                    <Link
                      href={`/employees/${employee._id}/edit`}
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 px-2 py-2 text-xs font-medium text-indigo-600 hover:bg-indigo-50"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Edit</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => setEmployeeToDelete(employee)}
                      aria-label={`Delete ${employee.firstName} ${employee.lastName}`}
                      className="inline-flex items-center justify-center gap-1 rounded-lg border border-red-200 px-2 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/50 px-5 py-3.5 sm:flex-row">
              <p className="text-xs text-slate-600">
                Page <span className="font-semibold">{page}</span> of{' '}
                <span className="font-semibold">{totalPages}</span> ({total}{' '}
                total)
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => {
                    setIsFetching(true);
                    setPage((prev) => Math.max(1, prev - 1));
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => {
                    setIsFetching(true);
                    setPage((prev) => Math.min(totalPages, prev + 1));
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      <DeleteConfirmModal
        isOpen={employeeToDelete !== null}
        itemName={
          employeeToDelete
            ? `${employeeToDelete.firstName} ${employeeToDelete.lastName}`
            : ''
        }
        isDeleting={isDeleting}
        onCancel={() => setEmployeeToDelete(null)}
        onConfirm={() => void handleDeleteEmployee()}
      />
    </div>
  );
}
