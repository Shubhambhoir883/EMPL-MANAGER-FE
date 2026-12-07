import type { Metadata } from 'next';
import { Suspense, type ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';
import { Navbar } from '@/components/Navbar';
import { AuthProvider } from '@/context/AuthContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'Employee Management System',
  description:
    'Multi-tenant Employee Management application built with Next.js and NestJS.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <AuthProvider>
          <Suspense
            fallback={<div className="h-16 border-b border-slate-200 bg-white" />}
          >
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Toaster position="top-right" />
        </AuthProvider>
      </body>
    </html>
  );
}
