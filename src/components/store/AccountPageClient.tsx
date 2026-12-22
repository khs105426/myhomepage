'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Calendar,
  Check,
  Coffee,
  Coins,
  Copy,
  Eye,
  EyeOff,
  Gift,
  KeyRound,
  Loader2,
  LogOut,
  ShoppingBag,
  TicketPercent,
} from 'lucide-react';
import { CustomerProfile, OrderRecord } from '@/types/store';
import WheelDatePicker from '@/components/WheelDatePicker';
import { formatPhoneNumber, validatePhoneNumber } from '@/lib/validation';
import { getPasswordRuleChecks, validatePassword } from '@/lib/password-policy';
import {
  PasswordMatchIndicator,
  PasswordRulesIndicator,
} from '@/components/PasswordRequirementsChecklist';

interface CouponDetailItem {
  code: string;
  label: string;
  discount: number;
}

interface AccountPageClientProps {
  primaryColor: string;
}

export default function AccountPageClient({ primaryColor }: AccountPageClientProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [customer, setCustomer] = useState<CustomerProfile | null>(null);
  const [couponDetails, setCouponDetails] = useState<CouponDetailItem[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [tab, setTab] = useState<'benefits' | 'profile'>('benefits');
  const [copiedCode, setCopiedCode] = useState('');

  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editBirthDate, setEditBirthDate] = useState('1985-01-01');
  const [editGender, setEditGender] = useState<'male' | 'female' | ''>('');
  const [editConsent, setEditConsent] = useState(true);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [pwdBusy, setPwdBusy] = useState(false);
  const [pwdStatus, setPwdStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  const [profileBusy, setProfileBusy] = useState(false);
  const [profileStatus, setProfileStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const { allRulesMet } = getPasswordRuleChecks(newPassword);
  const isMatching = newPassword.length > 0 && newPassword === confirmPassword;

  const loadAccount = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/customer-auth', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok || !data?.authenticated || !data?.customer) {
        router.replace('/login');
        return;
      }
      const cust = data.customer as CustomerProfile;
      setCustomer(cust);
      setCouponDetails(Array.isArray(data.couponDetails) ? data.couponDetails : []);
      setOrders(Array.isArray(data.orders) ? data.orders : []);
      setEditName(cust.name || '');
      setEditPhone(cust.phone || '');
      setEditEmail(cust.email || '');
      setEditBirthDate(cust.birth_date || '1985-01-01');
      setEditGender(cust.gender === 'male' || cust.gender === 'female' ? cust.gender : '');
      setEditConsent(cust.marketing_consent !== false);
    } catch {
      router.replace('/login');
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadAccount();
  }, [loadAccount]);

  const handleLogout = async () => {
    try {
      await fetch('/api/customer-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'logout' }),
      });
    } catch {}
    router.push('/');
    router.refresh();
  };

  const handlePasswordOnlyChange = async () => {
    setPwdStatus(null);
    if (!validatePassword(newPassword)) {
      setPwdStatus({
        type: 'error',
        text: '비밀번호는 영문, 숫자, 특수문자를 포함하여 8자 이상이어야 합니다.',
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwdStatus({ type: 'error', text: '새 비밀번호가 일치하지 않습니다.' });
      return;
    }
    setPwdBusy(true);
    try {
      const res = await fetch('/api/customer-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'change-password', newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPwdStatus({ type: 'error', text: data.error || '비밀번호 변경에 실패했습니다.' });
        return;
      }
      setNewPassword('');
      setConfirmPassword('');
      setPwdStatus({
        type: 'success',
        text: data.message || '비밀번호가 성공적으로 변경되었습니다.',
      });
    } catch {
      setPwdStatus({ type: 'error', text: '오류가 발생했습니다. 다시 시도해주세요.' });
    } finally {
      setPwdBusy(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileStatus(null);

    if (editPhone && !validatePhoneNumber(editPhone)) {
      setProfileStatus({
        type: 'error',
        text: '올바른 전화번호 형식이 아닙니다. (예: 010-0000-0000)',
      });
      return;
    }

    if (newPassword) {
      if (!validatePassword(newPassword)) {
        setProfileStatus({
          type: 'error',
          text: '비밀번호는 영문, 숫자, 특수문자를 포함하여 8자 이상이어야 합니다.',
        });
        return;
      }
      if (newPassword !== confirmPassword) {
        setProfileStatus({ type: 'error', text: '새 비밀번호가 일치하지 않습니다.' });
        return;
      }
    }

    setProfileBusy(true);
    try {
      const res = await fetch('/api/customer-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'update-profile',
          name: editName.trim(),
          phone: editPhone.trim(),
          email: editEmail.trim().toLowerCase(),
          birth_date: editBirthDate || null,
          gender: editGender,
          marketing_consent: editConsent,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setProfileStatus({ type: 'error', text: data.error || '수정에 실패했습니다.' });
        return;
      }

      if (newPassword) {
        const pwdRes = await fetch('/api/customer-auth', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'change-password', newPassword }),
        });
        if (!pwdRes.ok) {
          const pwdData = await pwdRes.json().catch(() => ({}));
          setProfileStatus({
            type: 'error',
            text: pwdData.error || '정보는 저장되었으나 비밀번호 변경에 실패했습니다.',
          });
          await loadAccount();
          return;
        }
        setNewPassword('');
        setConfirmPassword('');
      }

      setProfileStatus({ type: 'success', text: '회원정보가 성공적으로 수정되었습니다.' });
      await loadAccount();
    } catch {
      setProfileStatus({ type: 'error', text: '오류가 발생했습니다. 다시 시도해주세요.' });
    } finally {
      setProfileBusy(false);
    }
  };

  if (loading || !customer) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-12 text-slate-500 shadow-sm">
        <Loader2 className="h-7 w-7 animate-spin" />
        <p className="mt-2 text-xs font-semibold">내 계정 정보를 불러오는 중...</p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <span
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-extrabold text-white"
            style={{ backgroundColor: primaryColor }}
          >
            {customer.name.slice(0, 1)}
          </span>
          <div>
            <h1 className="text-lg font-extrabold text-slate-900">{customer.name}님 마이페이지</h1>
            <p className="text-xs text-slate-500">
              {customer.email || customer.phone} · {customer.phone}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 transition hover:bg-rose-50 hover:text-rose-600"
        >
          <LogOut className="h-3.5 w-3.5" />
          로그아웃
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => setTab('benefits')}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
            tab === 'benefits'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Gift className="h-3.5 w-3.5" />내 혜택 · 주문내역
        </button>
        <button
          type="button"
          onClick={() => setTab('profile')}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
            tab === 'profile'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <KeyRound className="h-3.5 w-3.5" />
          정보수정 · 비밀번호
        </button>
      </div>

      {tab === 'benefits' ? (
        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800">
                <Coins className="h-4 w-4 text-amber-600" />
                사용 가능 포인트
              </div>
              <p className="mt-1.5 text-2xl font-extrabold text-amber-950">
                {Number(customer.points || 0).toLocaleString()}P
              </p>
            </div>
            <div className="rounded-2xl border border-violet-200 bg-violet-50/70 p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-violet-800">
                <Coffee className="h-4 w-4 text-violet-600" />
                단골 스탬프
              </div>
              <p className="mt-1.5 text-2xl font-extrabold text-violet-950">
                {Number(customer.stamps || 0)} / 10개
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
              <TicketPercent className="h-4 w-4 text-rose-500" />
              보유 쿠폰 ({couponDetails.length}장)
            </div>
            {couponDetails.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">현재 보유 중인 쿠폰이 없습니다.</p>
            ) : (
              <div className="mt-2.5 space-y-2">
                {couponDetails.map((cp) => (
                  <div
                    key={cp.code}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-900">
                        {cp.label} (-{cp.discount.toLocaleString()}원)
                      </p>
                      <p className="font-mono text-[11px] text-slate-500">{cp.code}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(cp.code).catch(() => {});
                        setCopiedCode(cp.code);
                        setTimeout(() => setCopiedCode(''), 1800);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-50"
                    >
                      {copiedCode === cp.code ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          복사됨
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          복사
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 p-4">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
              <ShoppingBag className="h-4 w-4" style={{ color: primaryColor }} />
              최근 주문 내역 ({orders.length}건)
            </div>
            {orders.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">아직 주문 내역이 없습니다.</p>
            ) : (
              <div className="mt-2.5 max-h-56 space-y-2 overflow-y-auto pr-1">
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="rounded-xl border border-slate-100 bg-slate-50 p-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2 font-bold text-slate-900">
                      <span className="truncate">{ord.product_name}</span>
                      <span className="shrink-0">{ord.amount.toLocaleString()}원</span>
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                      <span>
                        {ord.created_at.slice(0, 10)} · {ord.order_number}
                      </span>
                      <span className="rounded bg-white px-1.5 py-0.5 font-semibold text-slate-700">
                        {ord.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/"
            className="block w-full rounded-xl py-3 text-center text-sm font-bold text-white transition hover:opacity-95"
            style={{ backgroundColor: primaryColor }}
          >
            쇼핑 계속하기
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSaveProfile} className="mt-5 space-y-4">
          {profileStatus && (
            <div
              className={`rounded-xl border p-3 text-xs font-medium ${
                profileStatus.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-rose-200 bg-rose-50 text-rose-800'
              }`}
            >
              {profileStatus.text}
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">이름</label>
            <input
              type="text"
              required
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">연락처</label>
            <input
              type="text"
              maxLength={13}
              value={editPhone}
              onChange={(e) => setEditPhone(formatPhoneNumber(e.target.value))}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700">
              이메일 (비밀번호 찾기용)
            </label>
            <input
              type="email"
              value={editEmail}
              onChange={(e) => setEditEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
            />
          </div>
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Calendar className="h-4 w-4" style={{ color: primaryColor }} />
              생년월일
            </label>
            <WheelDatePicker defaultValue={editBirthDate || '1985-01-01'} onChange={setEditBirthDate} />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-700">성별</label>
            <div className="flex gap-4 text-sm">
              <label className="flex cursor-pointer items-center gap-2 text-slate-700">
                <input
                  type="radio"
                  name="account_gender"
                  checked={editGender === 'male'}
                  onChange={() => setEditGender('male')}
                  style={{ accentColor: primaryColor }}
                />
                남성
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-slate-700">
                <input
                  type="radio"
                  name="account_gender"
                  checked={editGender === 'female'}
                  onChange={() => setEditGender('female')}
                  style={{ accentColor: primaryColor }}
                />
                여성
              </label>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
            <h2 className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
              <KeyRound className="h-4 w-4" style={{ color: primaryColor }} />
              비밀번호 변경 (선택)
            </h2>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">새 비밀번호</label>
              <div className="relative">
                <input
                  type={showNewPwd ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (pwdStatus) setPwdStatus(null);
                  }}
                  placeholder="새 비밀번호를 입력하세요"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 pr-10 text-sm text-slate-900"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setShowNewPwd((v) => !v)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
                >
                  {showNewPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <PasswordRulesIndicator password={newPassword} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                새 비밀번호 확인
              </label>
              <div className="relative">
                <input
                  type={showConfirmPwd ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (pwdStatus) setPwdStatus(null);
                  }}
                  placeholder="새 비밀번호를 한 번 더 입력하세요"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 pr-10 text-sm text-slate-900"
                />
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setShowConfirmPwd((v) => !v)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
                >
                  {showConfirmPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <PasswordMatchIndicator password={newPassword} passwordConfirm={confirmPassword} />
            </div>
            {pwdStatus && (
              <div
                className={`rounded-lg border p-2.5 text-xs font-medium ${
                  pwdStatus.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-rose-200 bg-rose-50 text-rose-800'
                }`}
              >
                {pwdStatus.text}
              </div>
            )}
            <div className="flex justify-end">
              <button
                type="button"
                disabled={pwdBusy || !newPassword || !allRulesMet || !isMatching}
                onClick={handlePasswordOnlyChange}
                className="rounded-lg bg-slate-800 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-slate-900 disabled:opacity-45"
              >
                {pwdBusy ? '변경 중...' : '비밀번호만 변경하기'}
              </button>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-700">
            <input
              type="checkbox"
              checked={editConsent}
              onChange={(e) => setEditConsent(e.target.checked)}
              className="h-4 w-4 rounded"
              style={{ accentColor: primaryColor }}
            />
            [선택] 할인쿠폰 및 마케팅 정보 수신 동의
          </label>

          <button
            type="submit"
            disabled={profileBusy}
            className="w-full rounded-xl py-3 text-sm font-bold text-white transition hover:opacity-95 disabled:opacity-50"
            style={{ backgroundColor: primaryColor }}
          >
            {profileBusy ? '저장 중...' : '회원정보 저장'}
          </button>
        </form>
      )}
    </div>
  );
}
