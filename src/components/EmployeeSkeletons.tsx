export function DashboardTableSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading employees"
      className="animate-pulse"
    >
      {/* Desktop table skeleton */}
      <div className="hidden md:block">
        <div className="border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <div className="grid grid-cols-7 gap-4">
            <div className="h-3 rounded bg-slate-200" />
            <div className="h-3 rounded bg-slate-200" />
            <div className="h-3 rounded bg-slate-200" />
            <div className="h-3 rounded bg-slate-200" />
            <div className="h-3 rounded bg-slate-200" />
            <div className="h-3 rounded bg-slate-200" />
            <div className="ml-auto h-3 w-16 rounded bg-slate-200" />
          </div>
        </div>
        <div className="divide-y divide-slate-200">
          {[1, 2, 3, 4, 5].map((row) => (
            <div
              key={row}
              className="grid grid-cols-7 items-center gap-4 px-5 py-4"
            >
              <div className="space-y-2">
                <div className="h-4 w-28 rounded bg-slate-200" />
                <div className="h-3 w-36 rounded bg-slate-100" />
              </div>
              <div className="space-y-2">
                <div className="h-4 w-24 rounded bg-slate-200" />
                <div className="h-3 w-20 rounded bg-slate-100" />
              </div>
              <div className="h-4 w-24 rounded bg-slate-200" />
              <div className="h-4 w-16 rounded bg-slate-200" />
              <div className="h-4 w-20 rounded bg-slate-200" />
              <div className="h-5 w-16 rounded-full bg-slate-200" />
              <div className="ml-auto flex gap-2">
                <div className="h-7 w-14 rounded-lg bg-slate-200" />
                <div className="h-7 w-14 rounded-lg bg-slate-200" />
                <div className="h-7 w-16 rounded-lg bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile card skeleton */}
      <div className="divide-y divide-slate-200 md:hidden">
        {[1, 2, 3].map((card) => (
          <div key={card} className="space-y-3 p-4">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <div className="h-4 w-32 rounded bg-slate-200" />
                <div className="h-3 w-44 rounded bg-slate-100" />
              </div>
              <div className="h-5 w-16 rounded-full bg-slate-200" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-3.5 w-24 rounded bg-slate-100" />
              <div className="h-3.5 w-20 rounded bg-slate-100" />
            </div>
            <div className="flex gap-2 pt-1">
              <div className="h-8 flex-1 rounded-lg bg-slate-200" />
              <div className="h-8 flex-1 rounded-lg bg-slate-200" />
              <div className="h-8 flex-1 rounded-lg bg-slate-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EmployeeDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading employee details"
      className="mx-auto max-w-3xl px-4 py-8 sm:px-6"
    >
      <div className="mb-5 h-4 w-32 animate-pulse rounded bg-slate-200" />
      <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2.5">
            <div className="h-7 w-48 rounded bg-slate-200" />
            <div className="h-4 w-36 rounded bg-slate-100" />
          </div>
          <div className="flex gap-2">
            <div className="h-10 w-28 rounded-xl bg-slate-200" />
            <div className="h-10 w-24 rounded-xl bg-slate-200" />
          </div>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="rounded-xl border border-slate-100 bg-slate-50/70 p-4"
            >
              <div className="h-3 w-20 rounded bg-slate-200" />
              <div className="mt-2.5 h-4 w-36 rounded bg-slate-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function EmployeeFormSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading employee form"
      className="mx-auto max-w-3xl px-4 py-8 sm:px-6"
    >
      <div className="mb-5 h-4 w-32 animate-pulse rounded bg-slate-200" />
      <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="mb-6 flex items-center gap-3 border-b border-slate-200 pb-5">
          <div className="h-10 w-10 rounded-xl bg-slate-200" />
          <div className="space-y-2">
            <div className="h-5 w-40 rounded bg-slate-200" />
            <div className="h-3.5 w-56 rounded bg-slate-100" />
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((field) => (
            <div key={field} className="space-y-2">
              <div className="h-3.5 w-24 rounded bg-slate-200" />
              <div className="h-10 w-full rounded-xl bg-slate-100" />
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-end gap-3 border-t border-slate-200 pt-5">
          <div className="h-10 w-20 rounded-xl bg-slate-200" />
          <div className="h-10 w-36 rounded-xl bg-slate-200" />
        </div>
      </div>
    </div>
  );
}
