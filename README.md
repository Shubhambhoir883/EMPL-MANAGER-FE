# Employee Manager — Frontend (Next.js)

Web UI for the multi-tenant employee directory. You can register or log in, then add, search, filter, paginate, edit, and delete the employees in your account.

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · Tailwind CSS 4 · axios · react-hook-form + zod · react-hot-toast · lucide-react

This app needs the API from the sibling repo [`EMPL-MANAGER-BE`](../EMPL-MANAGER-BE).

---

## Quick start

```bash
# 1. Start the backend first (in ../EMPL-MANAGER-BE):
#    npm install && cp .env.example .env && npm run seed && npm run start:dev

# 2. Install dependencies
npm install

# 3. Create your env file
cp .env.example .env.local   # PowerShell: Copy-Item .env.example .env.local

# 4. Start the dev server
npm run dev
```

Open http://localhost:3000 and sign in with a demo account. Run `npm run seed` in the backend first to create them.

| Email               | Password      | Data                           |
| ------------------- | ------------- | ------------------------------ |
| `demo@example.com`  | `password123` | 40 employees, 8 departments    |
| `demo2@example.com` | `password123` | 5 employees (isolation check)  |

## Environment variables

| Variable              | Default                 | Purpose                                                       |
| --------------------- | ----------------------- | ------------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:5000` | Base URL of the NestJS API. Inlined into the client at build time. |

Because `NEXT_PUBLIC_*` variables are inlined when the app is built, you must rebuild after changing this value for `npm run build` / `npm start`.

The backend's `FRONTEND_URL` must match the origin this app is served from, such as `http://localhost:3000`. Otherwise CORS will block credentialed requests.

## Scripts

| Command         | What it does                                      |
| --------------- | ------------------------------------------------- |
| `npm run dev`   | Dev server on http://localhost:3000               |
| `npm run build` | Production build                                  |
| `npm start`     | Serve the production build                        |
| `npm run lint`  | ESLint                                            |

`postinstall` runs `scripts/patch-cmd-shims.mjs`, which fixes the Windows `.cmd` shims in `node_modules/.bin` so they work when the project path contains `&`.

---

## Routes

| Route                  | Access    | Description                                                    |
| ---------------------- | --------- | -------------------------------------------------------------- |
| `/`                    | public    | Landing page; links to dashboard if logged in                  |
| `/login`               | guest     | Login form; honours `?redirect=/path` after success            |
| `/register`            | guest     | Registration form (name, email, password, confirm)             |
| `/dashboard`           | protected | Employee table: debounced search, department & status filters, pagination (10/page), delete with confirm |
| `/employees/new`       | protected | Create employee                                                |
| `/employees/[id]`      | protected | Employee details                                               |
| `/employees/[id]/edit` | protected | Edit employee                                                   |

## Architecture

```
src/
├── proxy.ts                 # Route guard (Next 16 "proxy", formerly middleware)
├── app/                     # App Router pages (see Routes)
│   └── layout.tsx           # AuthProvider + Navbar + Toaster
├── context/AuthContext.tsx  # Current user state, refresh, logout
├── lib/
│   ├── api.ts               # Shared axios instance (withCredentials) + error-message helper
│   ├── auth.ts              # zod schemas + /auth calls
│   └── employees.ts         # zod schema, /employees calls, formatters, department list
├── components/              # Navbar, EmployeeForm, DeleteConfirmModal, skeletons
└── types/                   # Shared TS types mirroring the API responses
```

### How auth works

1. When you log in or register, the request goes to the API. The API sets an **httpOnly** `access_token` cookie, and page JavaScript never reads or stores the token. The response's `user` object is placed in `AuthContext`.
2. Every API call goes through the shared axios instance with `withCredentials: true`, so the browser attaches the cookie automatically.
3. Two layers protect routes:
   - **`src/proxy.ts`** runs on the server before a page renders. It only checks whether an `access_token` cookie exists. Without one, it redirects `/dashboard` and `/employees/*` to `/login?redirect=…`. With one, it redirects `/login` and `/register` to `/dashboard`.
   - **`AuthContext`** calls `GET /auth/me` on load. This is the real validation step. Protected pages send the user to `/login` if `/auth/me` fails, for example because the token expired.
4. Logout calls `POST /auth/logout`. The API clears the cookie, and the context resets and navigates to `/login`.

> The proxy can only see the cookie when the API and frontend share a host. Cookies are host-scoped, not port-scoped, so `localhost:3000` and `localhost:5000` work. In production, put both on the same site (for example `app.example.com` and `api.example.com` with an appropriate cookie domain) or route API calls through a Next.js rewrite.

### Data flow

- Forms use `react-hook-form` with zod schemas (`lib/auth.ts`, `lib/employees.ts`) that mirror the backend's class-validator rules. Errors appear inline before any request is made.
- When the API returns an error, `getApiErrorMessage()` turns the backend's `{ message: string | string[] }` body into a readable string for toasts and form banners.
- The dashboard sends `page`, `limit`, `search`, `department`, and `status` as query params to `GET /employees`. Filtering and pagination happen on the server. Search input is debounced.
- The department dropdown uses `COMMON_DEPARTMENTS` in `lib/employees.ts`. The backend seed script uses the same eight department names.

See the backend README for the full API reference.
