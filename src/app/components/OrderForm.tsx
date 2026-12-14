"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { CheckCircle2, Copy, Landmark, MessageSquare, Minus, Phone, Plus, Send } from "lucide-react";
import { trackMetaEvent } from "@/lib/meta-pixel";
import { BANK_ACCOUNT, ORDER_PRODUCT, SITE } from "@/lib/site";

type FormState = {
  name: string;
  phone: string;
  address: string;
};

const initial: FormState = {
  name: "",
  phone: "",
  address: "",
};

function formatWon(n: number) {
  return n.toLocaleString("ko-KR");
}

function BankTransferNotice({ depositAmount }: { depositAmount?: number }) {
  const [copied, setCopied] = useState(false);

  async function copyAccount() {
    try {
      await navigator.clipboard.writeText(BANK_ACCOUNT.accountNumberDigits);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-[var(--orange)] bg-gradient-to-br from-[#fff4eb] to-white shadow-[0_12px_32px_rgba(255,107,0,0.12)]">
      <div className="flex items-center gap-2 bg-[var(--orange)] px-4 py-2.5 text-sm font-extrabold text-white">
        <Landmark size={18} />
        계좌이체 결제 안내
        <span className="ml-auto rounded-md bg-white/20 px-2 py-0.5 text-xs">현재 계좌결제만 가능</span>
      </div>
      <div className="space-y-4 p-4 md:p-5">
        <p className="text-sm font-semibold leading-relaxed text-[var(--navy)] md:text-[0.95rem]">
          주문 신청 후 아래 계좌로{" "}
          {depositAmount != null && depositAmount > 0 ? (
            <strong className="text-[var(--orange)]">{formatWon(depositAmount)}원</strong>
          ) : (
            "주문 금액"
          )}
          을 입금해 주세요.
        </p>

        <dl className="rounded-xl border border-[var(--line)] bg-white p-4 text-[var(--navy)]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--line)] pb-3">
            <dt className="text-xs font-bold text-[var(--muted)]">은행</dt>
            <dd className="text-base font-extrabold">{BANK_ACCOUNT.bankName}</dd>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] py-3">
            <dt className="text-xs font-bold text-[var(--muted)]">계좌번호</dt>
            <dd className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight md:text-xl">
                {BANK_ACCOUNT.accountNumber}
              </span>
              <button
                type="button"
                onClick={copyAccount}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--line)] bg-[var(--orange-soft)] px-2 py-1 text-xs font-bold text-[var(--orange)] hover:bg-white"
              >
                <Copy size={14} />
                {copied ? "복사됨" : "복사"}
              </button>
            </dd>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 pt-3">
            <dt className="text-xs font-bold text-[var(--muted)]">예금주</dt>
            <dd className="text-base font-extrabold">{BANK_ACCOUNT.holder}</dd>
          </div>
        </dl>

        <div className="flex gap-3 rounded-xl border border-[var(--green)]/30 bg-[#e8f5f0] px-4 py-3.5">
          <MessageSquare className="mt-0.5 shrink-0 text-[var(--green)]" size={20} />
          <p className="text-sm font-semibold leading-relaxed text-[var(--navy)]">
            입금 후{" "}
            <a href={SITE.phoneTel} className="font-extrabold text-[var(--green)] underline-offset-2 hover:underline">
              {SITE.phoneDisplay}
            </a>
            로 입금 확인 문자를 남겨 주시면 <strong>빠르게 확인·발송</strong> 처리해 드립니다.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function OrderForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [boxCount, setBoxCount] = useState(1);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const purchaseTrackedRef = useRef(false);

  const totalAmount = boxCount * ORDER_PRODUCT.unitPrice;

  useEffect(() => {
    if (!done || purchaseTrackedRef.current) return;
    purchaseTrackedRef.current = true;
    trackMetaEvent("Purchase", {
      value: boxCount * ORDER_PRODUCT.unitPrice,
      currency: "KRW",
    });
  }, [done, boxCount]);

  function changeBoxes(delta: number) {
    setBoxCount((n) => Math.max(1, Math.min(99, n + delta)));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim()) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          address: form.address,
          product: ORDER_PRODUCT.id,
          quantity: String(boxCount),
          totalAmount,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "주문 접수에 실패했습니다.");
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "주문 접수에 실패했습니다.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <section id="order" className="section bg-white/70">
        <div className="container">
          <div className="mx-auto max-w-lg rounded-3xl border border-[var(--line)] bg-white p-8 text-center shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
            <CheckCircle2 className="mx-auto text-[var(--green)]" size={48} />
            <h2 className="mt-4 text-2xl font-extrabold text-[var(--navy)]">주문이 접수되었습니다</h2>
            <p className="mt-3 text-[var(--muted)]">
              아래 계좌로 입금해 주시면 순서대로 발송합니다.
            </p>
            <div className="mt-6 text-left">
              <BankTransferNotice depositAmount={totalAmount} />
            </div>
            <a href={SITE.phoneTel} className="btn-primary mt-6 inline-flex">
              <Phone size={18} />
              {SITE.phoneDisplay} 전화하기
            </a>
            <button
              type="button"
              className="mt-4 block w-full text-sm font-semibold text-[var(--muted)] underline"
              onClick={() => {
                setDone(false);
                setForm(initial);
                setBoxCount(1);
                purchaseTrackedRef.current = false;
              }}
            >
              다시 작성하기
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="order" className="section bg-white/70">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold tracking-wide text-[var(--orange)]">ORDER</p>
          <h2 className="mt-2 text-2xl font-extrabold text-[var(--navy)] md:text-4xl">
            간편 주문 신청
          </h2>
          <p className="mt-4 text-[var(--muted)]">
            이름·연락처·주소를 남기신 뒤 <strong className="text-[var(--navy)]">계좌이체</strong>로
            결제해 주세요.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-xl">
          <BankTransferNotice depositAmount={totalAmount} />
        </div>

        <form
          onSubmit={onSubmit}
          className="mx-auto mt-6 max-w-xl rounded-3xl border border-[var(--line)] bg-white p-5 shadow-[0_16px_40px_rgba(15,23,42,0.06)] md:p-8"
        >
          <div className="field">
            <label htmlFor="name">이름</label>
            <input
              id="name"
              required
              placeholder="홍길동"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="phone">연락처</label>
            <input
              id="phone"
              required
              type="tel"
              inputMode="tel"
              placeholder="010-0000-0000"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="address">배송 주소</label>
            <textarea
              id="address"
              required
              rows={3}
              placeholder="받으실 주소를 입력해 주세요"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </div>

          <div className="field">
            <span className="mb-1.5 block text-sm font-semibold text-[var(--navy)]">상품 · 수량</span>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--orange-soft)]/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-base font-extrabold text-[var(--navy)]">{ORDER_PRODUCT.name}</p>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--orange)]">
                    박스당 {formatWon(ORDER_PRODUCT.unitPrice)}원
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="박스 수 줄이기"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-white text-[var(--navy)] transition hover:border-[var(--orange)] disabled:cursor-not-allowed disabled:opacity-40"
                    onClick={() => changeBoxes(-1)}
                    disabled={boxCount <= 1}
                  >
                    <Minus size={18} />
                  </button>
                  <span className="min-w-[3.5rem] text-center text-lg font-extrabold text-[var(--navy)]">
                    {boxCount}박스
                  </span>
                  <button
                    type="button"
                    aria-label="박스 수 늘리기"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-white text-[var(--navy)] transition hover:border-[var(--orange)] disabled:cursor-not-allowed disabled:opacity-40"
                    onClick={() => changeBoxes(1)}
                    disabled={boxCount >= 99}
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>
              <p className="mt-4 border-t border-[var(--line)] pt-3 text-right text-sm text-[var(--muted)]">
                합계{" "}
                <strong className="text-lg text-[var(--navy)]">{formatWon(totalAmount)}원</strong>
              </p>
            </div>
          </div>

          {error && <p className="mb-3 text-sm text-red-700">{error}</p>}

          <button type="submit" className="btn-primary mt-2 w-full" disabled={submitting}>
            <Send size={18} />
            {submitting ? "접수 중…" : "주문 신청하기"}
          </button>

          <p className="mt-4 text-center text-xs text-[var(--muted)]">
            입금 후 {SITE.phoneDisplay} 로 문자 주시면 빠르게 확인·발송됩니다.
          </p>
        </form>
      </div>
    </section>
  );
}