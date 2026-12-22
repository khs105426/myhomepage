import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface AuthPageShellProps {
  brandName: string;
  slogan?: string;
  primaryColor: string;
  children: React.ReactNode;
}

export default function AuthPageShell({
  brandName,
  slogan,
  primaryColor,
  children,
}: AuthPageShellProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold text-white shadow-xs"
              style={{ backgroundColor: primaryColor }}
            >
              {brandName.slice(0, 1)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-extrabold text-slate-900">{brandName}</p>
              {slogan && <p className="truncate text-[11px] text-slate-500">{slogan}</p>}
            </div>
          </Link>

          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            쇼핑몰 홈
          </Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
