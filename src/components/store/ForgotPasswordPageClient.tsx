'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, KeyRound, Loader2, MailCheck, RotateCcw } from 'lucide-react';

interface ForgotPasswordPageClientProps {
  primaryColor: string;
}

export default function ForgotPasswordPageClient({ primaryColor }: ForgotPasswordPageClientProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [previewResetUrl, setPreviewResetUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('가입하신 이메일 주소를 입력해주세요.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/customer-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'forgot-password',
          email: email.trim().toLowerCase(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || '요청 처리 중 오류가 발생했습니다.');
        return;
      }
      setSubmittedEmail(email.trim().toLowerCase());
      setMessage(data.message || '비밀번호 재설정 안내 메일이 발송되었습니다.');
      setPreviewResetUrl(data.previewResetUrl || null);
    } catch {
      setError('요청 처리 중 네트워크 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">
      <div className="flex flex-col items-center text-center">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md"
          style={{ backgroundColor: primaryColor }}
        >
          <KeyRound className="h-6 w-6" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">비밀번호 찾기</h1>
        <p className="mt-1.5 text-sm text-slate-600">
          가입하신 이메일 주소를 입력하시면 비밀번호 재설정 링크를 보내드립니다.
        </p>
      </div>

      {submittedEmail ? (
        <div className="mt-6 space-y-5 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-indigo-100 bg-indigo-50">
            <MailCheck className="h-7 w-7 text-indigo-600" />
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-extrabold text-slate-900">안내가 접수되었습니다</h2>
            <div className="inline-block rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-sm font-bold text-indigo-700">
              {submittedEmail}
            </div>
            <p className="text-xs text-slate-600">{message}</p>
          </div>

          {previewResetUrl && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-left">
              <p className="text-[11px] font-bold text-amber-900">
                체험 모드 안내: 메일 키 미연결 상태이므로 아래 링크로 바로 테스트하실 수 있습니다.
              </p>
              <a
                href={previewResetUrl}
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-700"
              >
                <ExternalLink className="h-3.5 w-3.5" />새 비밀번호 설정 링크 바로 열기
              </a>
            </div>
          )}

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => {
                setSubmittedEmail(null);
                setPreviewResetUrl(null);
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" />
              다른 이메일로 다시 보내기
            </button>
            <Link
              href="/login"
              className="block w-full rounded-xl px-4 py-3 text-sm font-bold text-white transition hover:opacity-95"
              style={{ backgroundColor: primaryColor }}
            >
              로그인 화면으로 돌아가기
            </Link>
          </div>
        </div>
      ) : (
        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="page-forgot-email" className="block text-sm font-medium text-slate-700">
              이메일
            </label>
            <input
              id="page-forgot-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="가입하신 이메일 주소를 입력하세요"
              className="mt-1 block w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm font-medium text-rose-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white transition hover:opacity-95 disabled:opacity-50"
            style={{ backgroundColor: primaryColor }}
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : '비밀번호 재설정 링크 받기'}
          </button>

          <div className="text-center">
            <Link
              href="/login"
              className="text-sm font-semibold hover:underline"
              style={{ color: primaryColor }}
            >
              로그인 화면으로 돌아가기
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}
