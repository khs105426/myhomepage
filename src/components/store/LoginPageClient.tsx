'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Loader2, UserCheck } from 'lucide-react';

interface LoginPageClientProps {
  brandName: string;
  primaryColor: string;
}

export default function LoginPageClient({ brandName, primaryColor }: LoginPageClientProps) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/customer-auth', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (d?.authenticated) {
          router.replace('/account');
        }
      })
      .catch(() => {})
      .finally(() => setChecking(false));
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setError('이메일(또는 휴대폰 번호)과 비밀번호를 입력해주세요.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/customer-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'login',
          identifier: identifier.trim(),
          password,
          rememberMe,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || '로그인에 실패했습니다.');
        return;
      }
      router.push('/account');
      router.refresh();
    } catch {
      setError('로그인 요청 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-12 shadow-sm text-slate-500">
        <Loader2 className="h-6 w-6 animate-spin" />
        <p className="mt-2 text-xs font-semibold">로그인 상태를 확인하는 중...</p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">
      <div className="flex flex-col items-center text-center">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md"
          style={{ backgroundColor: primaryColor }}
        >
          <UserCheck className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">로그인</h1>
        <p className="mt-1.5 text-sm text-slate-600">
          {brandName} 주문 조회 및 단골 혜택을 위해 로그인해주세요.
        </p>
      </div>

      <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div>
            <label htmlFor="page-login-id" className="block text-sm font-medium text-slate-700">
              이메일 <span className="text-xs font-normal text-slate-400">(또는 휴대폰 번호)</span>
            </label>
            <input
              id="page-login-id"
              type="text"
              autoComplete="username"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="name@example.com"
              className="mt-1 block w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
            />
          </div>

          <div>
            <label htmlFor="page-login-pwd" className="block text-sm font-medium text-slate-700">
              비밀번호
            </label>
            <div className="relative mt-1">
              <input
                id="page-login-pwd"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="block w-full rounded-xl border border-slate-300 px-3.5 py-3 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
              />
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
                aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-slate-700">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300"
              style={{ accentColor: primaryColor }}
            />
            로그인 유지
          </label>
          <Link
            href="/forgot-password"
            className="font-semibold hover:underline"
            style={{ color: primaryColor }}
          >
            비밀번호를 잊으셨나요?
          </Link>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-center text-sm font-medium text-rose-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95 disabled:opacity-50"
          style={{ backgroundColor: primaryColor }}
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading ? '로그인 중...' : '로그인'}
        </button>
      </form>

      <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
        아직 회원이 아니신가요?{' '}
        <Link href="/signup" className="font-bold hover:underline" style={{ color: primaryColor }}>
          회원가입 (웰컴 혜택 지급)
        </Link>
      </div>
    </div>
  );
}
