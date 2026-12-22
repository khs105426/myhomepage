'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, CheckCircle2, Eye, EyeOff, Loader2 } from 'lucide-react';
import { CustomerProfile } from '@/types/store';
import WheelDatePicker from '@/components/WheelDatePicker';
import { validatePassword } from '@/lib/password-policy';
import { formatPhoneNumber, validatePhoneNumber } from '@/lib/validation';
import {
  PasswordMatchIndicator,
  PasswordRulesIndicator,
} from '@/components/PasswordRequirementsChecklist';

interface SignupPageClientProps {
  brandName: string;
  primaryColor: string;
}

export default function SignupPageClient({ brandName, primaryColor }: SignupPageClientProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('1985-01-01');
  const [gender, setGender] = useState<'male' | 'female' | ''>('');

  const [termsConsent, setTermsConsent] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [doneInfo, setDoneInfo] = useState<{
    message: string;
    points: number;
    stamps: number;
    coupons: string[];
  } | null>(null);

  const passwordMismatch = confirmPassword.length > 0 && password !== confirmPassword;
  const passwordInvalid = password.length > 0 && !validatePassword(password);
  const phoneInvalid = phone.length > 0 && !validatePhoneNumber(phone);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('올바른 이메일 주소를 입력해주세요.');
      return;
    }
    if (!validatePassword(password)) {
      setError('비밀번호는 영문, 숫자, 특수문자를 포함하여 8자 이상이어야 합니다.');
      return;
    }
    if (password !== confirmPassword) {
      setError('비밀번호가 일치하지 않습니다.');
      return;
    }
    if (!name.trim()) {
      setError('이름을 입력해주세요.');
      return;
    }
    if (!validatePhoneNumber(phone)) {
      setError('올바른 전화번호 형식이 아닙니다. (예: 010-1234-5678)');
      return;
    }
    if (!termsConsent || !privacyConsent) {
      setError('필수 약관(이용약관 및 개인정보 수집·이용)에 동의해주세요.');
      return;
    }

    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/customer-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'register',
          email: email.trim().toLowerCase(),
          password,
          name: name.trim(),
          phone: phone.trim(),
          birth_date: birthDate || null,
          gender,
          marketing_consent: marketingConsent,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || '회원가입 처리에 실패했습니다.');
        return;
      }

      try {
        const prevRaw = localStorage.getItem('gadoory_checkout_customer_v1');
        const prev = prevRaw ? JSON.parse(prevRaw) : {};
        localStorage.setItem(
          'gadoory_checkout_customer_v1',
          JSON.stringify({ ...prev, name: name.trim(), phone: phone.trim() })
        );
      } catch {
        // ignore storage failure
      }

      const cust = (data.customer || {}) as CustomerProfile;
      setDoneInfo({
        message: data.message || '회원가입이 완료되었습니다!',
        points: Number(cust.points ?? 1000),
        stamps: Number(cust.stamps ?? 1),
        coupons:
          Array.isArray(cust.coupons) && cust.coupons.length > 0
            ? cust.coupons
            : ['WELCOME3000'],
      });
    } catch {
      setError('네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  if (doneInfo) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl">
        <div
          className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-white"
          style={{ backgroundColor: primaryColor }}
        >
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">회원가입 완료</h1>
        <p className="mt-2 text-sm text-slate-600">{doneInfo.message}</p>

        <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-left">
          <p className="text-xs font-extrabold text-amber-950">신규 가입 즉시 지급된 혜택</p>
          <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-white px-3 py-2">
              <span className="text-[11px] text-slate-500">보유 포인트</span>
              <p className="font-extrabold text-amber-700">
                {doneInfo.points.toLocaleString()}P
              </p>
            </div>
            <div className="rounded-xl bg-white px-3 py-2">
              <span className="text-[11px] text-slate-500">적립 스탬프</span>
              <p className="font-extrabold text-violet-700">{doneInfo.stamps}/10개</p>
            </div>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-amber-900">사용 가능 쿠폰:</span>
            {doneInfo.coupons.map((code) => (
              <span
                key={code}
                className="rounded-md bg-amber-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white"
              >
                {code}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <Link
            href="/"
            className="w-full rounded-xl py-3.5 text-sm font-bold text-white transition hover:opacity-95"
            style={{ backgroundColor: primaryColor }}
          >
            쇼핑 계속하기
          </Link>
          <Link
            href="/account"
            className="w-full rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            내 혜택 · 주문내역 보기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl sm:p-9">
      <div className="flex flex-col items-center text-center">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-2xl text-lg font-extrabold text-white shadow-md"
          style={{ backgroundColor: primaryColor }}
        >
          {brandName.slice(0, 1)}
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900">회원가입</h1>
        <p className="mt-1.5 text-sm text-slate-600">
          {brandName} 회원이 되어 포인트·스탬프·쿠폰 혜택을 받아보세요.
        </p>
      </div>

      <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div>
            <label htmlFor="page-reg-email" className="block text-sm font-medium text-slate-700">
              이메일 <span className="text-rose-500">*</span>
            </label>
            <input
              id="page-reg-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="mt-1 block w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
            />
          </div>

          <div>
            <label htmlFor="page-reg-pwd" className="block text-sm font-medium text-slate-700">
              비밀번호 <span className="text-rose-500">*</span>
            </label>
            <div className="relative mt-1">
              <input
                id="page-reg-pwd"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={`block w-full rounded-xl border px-3.5 py-3 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200 ${
                  passwordInvalid ? 'border-rose-400 bg-rose-50' : 'border-slate-300'
                }`}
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
            <PasswordRulesIndicator password={password} />
          </div>

          <div>
            <label
              htmlFor="page-reg-pwd-confirm"
              className="block text-sm font-medium text-slate-700"
            >
              비밀번호 확인 <span className="text-rose-500">*</span>
            </label>
            <div className="relative mt-1">
              <input
                id="page-reg-pwd-confirm"
                type={showConfirm ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className={`block w-full rounded-xl border px-3.5 py-3 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200 ${
                  passwordMismatch ? 'border-rose-400 bg-rose-50' : 'border-slate-300'
                }`}
              />
              <button
                type="button"
                tabIndex={-1}
                onClick={() => setShowConfirm((v) => !v)}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
                aria-label={showConfirm ? '비밀번호 확인 숨기기' : '비밀번호 확인 보기'}
              >
                {showConfirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            <PasswordMatchIndicator password={password} passwordConfirm={confirmPassword} />
          </div>

          <div className="border-t border-slate-100 pt-4 space-y-4">
            <h2 className="text-sm font-bold text-slate-900">고객 정보 입력</h2>

            <div>
              <label htmlFor="page-reg-name" className="block text-sm font-medium text-slate-700">
                이름 <span className="text-rose-500">*</span>
              </label>
              <input
                id="page-reg-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="홍길동"
                className="mt-1 block w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
              />
            </div>

            <div>
              <label htmlFor="page-reg-phone" className="block text-sm font-medium text-slate-700">
                핸드폰 번호 <span className="text-rose-500">*</span>
              </label>
              <input
                id="page-reg-phone"
                type="tel"
                required
                maxLength={13}
                value={phone}
                onChange={(e) => setPhone(formatPhoneNumber(e.target.value))}
                placeholder="010-1234-5678"
                className={`mt-1 block w-full rounded-xl border px-3.5 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200 ${
                  phoneInvalid ? 'border-rose-400 bg-rose-50' : 'border-slate-300'
                }`}
              />
              {phoneInvalid && (
                <p className="mt-1 text-xs font-medium text-rose-500">
                  올바른 전화번호 형식이 아닙니다.
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <Calendar className="h-4 w-4" style={{ color: primaryColor }} />
                생년월일
              </label>
              <p className="mb-3 text-xs text-slate-500">
                ▲ ▼ 버튼을 눌러 날짜를 선택하세요. 길게 누르면 빠르게 이동합니다.
              </p>
              <WheelDatePicker
                name="birth_date"
                defaultValue="1985-01-01"
                onChange={setBirthDate}
              />
            </div>

            <div>
              <label htmlFor="page-reg-gender" className="block text-sm font-medium text-slate-700">
                성별
              </label>
              <select
                id="page-reg-gender"
                value={gender}
                onChange={(e) =>
                  setGender(
                    e.target.value === 'male' || e.target.value === 'female' ? e.target.value : ''
                  )
                }
                className="mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
              >
                <option value="">성별을 선택해주세요</option>
                <option value="male">남성</option>
                <option value="female">여성</option>
              </select>
            </div>

            <div className="space-y-3 border-t border-slate-100 pt-4">
              <h3 className="text-sm font-bold text-slate-900">약관 동의</h3>
              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
                <input
                  type="checkbox"
                  required
                  checked={termsConsent}
                  onChange={(e) => setTermsConsent(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300"
                  style={{ accentColor: primaryColor }}
                />
                [필수] 이용약관 동의
              </label>
              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
                <input
                  type="checkbox"
                  required
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300"
                  style={{ accentColor: primaryColor }}
                />
                [필수] 개인정보 수집 및 이용 동의
              </label>
              <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={marketingConsent}
                  onChange={(e) => setMarketingConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300"
                  style={{ accentColor: primaryColor }}
                />
                <span>
                  [선택] 마케팅 정보 수신 동의
                  <span className="mt-0.5 block text-xs text-slate-500">
                    새로운 상품과 단골 할인쿠폰·이벤트 소식을 안내해 드립니다.
                  </span>
                </span>
              </label>
            </div>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-center text-sm font-medium text-rose-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={
            loading ||
            passwordMismatch ||
            passwordInvalid ||
            phoneInvalid ||
            !phone ||
            !termsConsent ||
            !privacyConsent
          }
          className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
          style={{ backgroundColor: primaryColor }}
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading ? '가입 처리 중...' : '회원가입 완료하기'}
        </button>
      </form>

      <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-600">
        이미 계정이 있으신가요?{' '}
        <Link href="/login" className="font-bold hover:underline" style={{ color: primaryColor }}>
          로그인
        </Link>
      </div>
    </div>
  );
}
