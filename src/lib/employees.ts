import { z } from 'zod';
import { api } from '@/lib/api';
import type {
  Employee,
  EmployeeQueryParams,
  PaginatedEmployeesResponse,
} from '@/types/employee';

export const COMMON_DEPARTMENTS = [
  'Engineering',
  'Product',
  'Design',
  'Human Resources',
  'Marketing',
  'Sales',
  'Finance',
  'Operations',
] as const;

export const employeeSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required'),
  lastName: z.string().trim().min(1, 'Last name is required'),
  email: z.string().trim().email('Please enter a valid employee email'),
  phone: z.string().trim().min(1, 'Phone number is required'),
  department: z.string().trim().min(1, 'Department is required'),
  designation: z.string().trim().min(1, 'Designation is required'),
  salary: z
    .number({ error: 'Salary must be a valid number' })
    .finite('Salary must be a valid number')
    .min(0, 'Salary cannot be negative'),
  joiningDate: z.string().min(1, 'Joining date is required'),
  status: z.enum(['active', 'inactive']),
});

export type EmployeeFormValues = z.infer<typeof employeeSchema>;

export async function fetchEmployees(
  params: EmployeeQueryParams = {},
): Promise<PaginatedEmployeesResponse> {
  const cleanParams: Record<string, string | number> = {};
  if (params.page) cleanParams.page = params.page;
  if (params.limit) cleanParams.limit = params.limit;
  if (params.search?.trim()) cleanParams.search = params.search.trim();
  if (params.department?.trim()) {
    cleanParams.department = params.department.trim();
  }
  if (params.status) cleanParams.status = params.status;

  const response = await api.get<PaginatedEmployeesResponse>('/employees', {
    params: cleanParams,
  });
  return response.data;
}

export async function fetchEmployeeById(id: string): Promise<Employee> {
  const response = await api.get<Employee>(`/employees/${id}`);
  return response.data;
}

export async function createEmployee(
  data: EmployeeFormValues,
): Promise<Employee> {
  const response = await api.post<Employee>('/employees', data);
  return response.data;
}

export async function updateEmployee(
  id: string,
  data: Partial<EmployeeFormValues>,
): Promise<Employee> {
  const response = await api.patch<Employee>(`/employees/${id}`, data);
  return response.data;
}

export async function deleteEmployee(id: string): Promise<{ message: string }> {
  const response = await api.delete<{ message: string }>(`/employees/${id}`);
  return response.data;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function toDateInputValue(dateString?: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().split('T')[0];
}
