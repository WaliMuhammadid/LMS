'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Building2, CreditCard, Lock, Smartphone, Upload } from 'lucide-react';
import { formatPaisaAsPkr } from '@lms/shared';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import {
  BILLING_API_URL,
  IS_SANDBOX_ENV,
  type BankChallanSettingDto,
  useSite,
} from '@/lib/site-context';

function CheckoutContent() {
  const { locale } = useSite();
  const isUr = locale === 'ur';
  const router = useRouter();
  const params = useSearchParams();

  const subscriptionId = params.get('subscriptionId') ?? '';
  const paymentId = params.get('paymentId') ?? '';
  const referenceNo = params.get('ref') ?? 'PAY-PENDING';
  const amountPaisa = Number(params.get('amount') ?? 0);

  const [method, setMethod] = useState<'PAYFAST' | 'JAZZCASH' | 'EASYPAISA' | 'BANK_CHALLAN'>(
    'BANK_CHALLAN',
  );
  const [bankDetails, setBankDetails] = useState<BankChallanSettingDto | null>(null);
  const [challanRefNo, setChallanRefNo] = useState('');
  const [challanProofUrl, setChallanProofUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${BILLING_API_URL}/api/v1/settings/bank-challan`)
      .then((r) => r.json())
      .then((json: { data?: BankChallanSettingDto }) => {
        if (json.data) setBankDetails(json.data);
      })
      .catch(() => undefined);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (method === 'BANK_CHALLAN') {
      if (challanRefNo.trim().length < 3 || challanProofUrl.trim().length < 5) {
        setError('Please enter your transaction reference and upload or paste your challan slip.');
        return;
      }
      setSubmitting(true);
      try {
        const res = await fetch(`${BILLING_API_URL}/api/v1/checkout/${subscriptionId}/challan`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            paymentId,
            challanRefNo: challanRefNo.trim(),
            challanProofUrl: challanProofUrl.trim(),
          }),
        });
        if (!res.ok) {
          setError('Could not submit payment proof.');
          return;
        }
        router.push(`/checkout/status?subscriptionId=${subscriptionId}`);
      } catch {
        setError('Unable to reach Billing API.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    router.push(`/checkout/status?subscriptionId=${subscriptionId}&gateway=${method}`);
  };

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold text-ink">
          {isUr ? 'ادائیگی مکمل کریں' : 'Complete Your Subscription'}
        </h1>
        {IS_SANDBOX_ENV && (
          <span className="rounded-full border border-amber-300 bg-amber-50 dark:bg-amber-950/40 px-3 py-1 text-xs font-medium text-amber-800 dark:text-amber-300">
            Sandbox Mode
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {error && (
            <div className="rounded-lg border border-rose-300 bg-rose-50 dark:bg-rose-950/30 px-4 py-3 text-sm text-rose-800 dark:text-rose-200">
              {error}
            </div>
          )}

          {[
            { id: 'PAYFAST' as const, label: 'PayFast (Cards / Raast / Bank)', icon: CreditCard, note: 'Provisions automatically upon verified webhook' },
            { id: 'JAZZCASH' as const, label: 'JazzCash Mobile Wallet', icon: Smartphone, note: 'Provisions automatically upon verified webhook' },
            { id: 'EASYPAISA' as const, label: 'EasyPaisa Mobile Wallet', icon: Smartphone, note: 'Provisions automatically upon verified webhook' },
            { id: 'BANK_CHALLAN' as const, label: 'Bank Challan / Wire Transfer Upload', icon: Building2, note: 'Pending verification until approved by super-admin' },
          ].map((opt) => {
            const Icon = opt.icon;
            const selected = method === opt.id;
            return (
              <label
                key={opt.id}
                className={`block cursor-pointer rounded-xl border p-4 transition-colors ${
                  selected ? 'border-primary bg-primary/5' : 'border-border bg-surface hover:bg-subtle/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={selected}
                    onChange={() => setMethod(opt.id)}
                    className="h-4 w-4 accent-primary"
                  />
                  <Icon className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-semibold text-ink">{opt.label}</p>
                    <p className="text-xs text-muted">{opt.note}</p>
                  </div>
                </div>

                {selected && opt.id === 'BANK_CHALLAN' && (
                  <div className="mt-4 space-y-4 border-t border-border pt-4">
                    <div className="rounded-lg border border-border bg-canvas p-3 text-xs space-y-1">
                      <p className="font-semibold text-ink">
                        Payment Reference: <span dir="ltr">{referenceNo}</span>
                      </p>
                      {bankDetails ? (
                        <>
                          <p className="text-muted">Bank: {bankDetails.bankName} (Branch {bankDetails.branchCode})</p>
                          <p className="text-muted">Account Title: {bankDetails.accountTitle}</p>
                          <p className="font-mono text-ink">IBAN: {bankDetails.iban}</p>
                        </>
                      ) : (
                        <p className="text-muted">Loading bank account details from platform settings...</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted mb-1">
                        Transaction Reference / Challan No.
                      </label>
                      <input
                        required
                        value={challanRefNo}
                        onChange={(e) => setChallanRefNo(e.target.value)}
                        placeholder="e.g. TXN-98234109"
                        className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted mb-1">
                        Challan Receipt Slip URL / Upload Reference
                      </label>
                      <div className="flex items-center gap-2">
                        <Upload className="h-4 w-4 text-muted shrink-0" />
                        <input
                          required
                          value={challanProofUrl}
                          onChange={(e) => setChallanProofUrl(e.target.value)}
                          placeholder="https://uploads.example.com/challan-receipt.png"
                          className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </label>
            );
          })}
        </div>

        <aside className="space-y-4 rounded-2xl border border-border bg-surface p-6 lg:col-span-5 h-fit">
          <h2 className="text-lg font-semibold text-ink">Order Summary</h2>
          <div className="space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Reference No</span>
              <span className="font-mono text-ink">{referenceNo}</span>
            </div>
            <div className="flex justify-between font-semibold text-base pt-2 border-t border-border">
              <span className="text-ink">Total Due</span>
              <span className="text-ink tabular-nums">
                {amountPaisa > 0 ? formatPaisaAsPkr(amountPaisa) : 'From Plan'}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="min-h-[44px] w-full rounded-lg bg-primary px-6 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-60"
          >
            {method === 'BANK_CHALLAN'
              ? isUr
                ? 'ادائیگی کا ثبوت جمع کرائیں'
                : 'Submit Payment Proof'
              : isUr
                ? 'ادائیگی کریں اور پورٹل فعال کریں'
                : 'Pay & Activate Portal'}
          </button>

          <p className="flex items-center gap-1.5 text-xs text-muted">
            <Lock className="h-3.5 w-3.5 shrink-0" />
            <span>
              {method === 'BANK_CHALLAN'
                ? 'Status stays Pending Verification until approved by Super Admin.'
                : 'Provisioning runs automatically after verified payment webhook.'}
            </span>
          </p>
        </aside>
      </form>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader hidePrimaryCta />
      <Suspense fallback={<div className="p-12 text-center text-sm text-muted">Loading...</div>}>
        <CheckoutContent />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
