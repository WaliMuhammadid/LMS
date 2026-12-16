'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Bell,
  BookOpen,
  Bus,
  CheckCircle2,
  CreditCard,
  Globe,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { BILLING_API_URL, useSite } from '@/lib/site-context';

export default function LandingPage() {
  const { locale } = useSite();
  const isUr = locale === 'ur';

  const [schoolName, setSchoolName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const features = isUr
    ? [
        { icon: Users, title: 'طلبہ کا داخلہ اور ریکارڈ', desc: 'داخلہ فارمز، بی فارم ریکارڈ، سرپرستوں کی تفصیلات اور شناختی کارڈ ایک جگہ۔' },
        { icon: Bell, title: 'ایک کلک حاضری اور والدین الرٹ', desc: 'اساتذہ سیکنڈوں میں حاضری لگائیں اور غیر حاضری پر والدین کو فوری اطلاع ملے۔' },
        { icon: CreditCard, title: 'فیس چالان اور مقامی ادائیگیاں', desc: 'ماہانہ فیس چالان، بینک سلپ تصدیق اور آن لائن ادائیگیوں کا مکمل حساب۔' },
        { icon: Globe, title: 'انگریزی اور اردو (RTL) سپورٹ', desc: 'اسکول اور والدین کے لیے انگریزی اور اردو دونوں زبانوں میں آسان انٹرفیس۔' },
        { icon: ShieldCheck, title: 'عملے کی تنخواہ اور پے سلپ', desc: 'رخصت کا انتظام، ماہانہ پے رول اور انکرپٹڈ بینک تفصیلات کے ساتھ محفوظ پے سلپس۔' },
        { icon: Bus, title: 'اختیاری لائبریری، ٹرانسپورٹ اور ہاسٹل', desc: 'ضرورت کے مطابق لائبریری، بس روٹس اور ہاسٹل گیٹ پاس ماڈیولز فعال کریں۔' },
      ]
    : [
        { icon: Users, title: 'Student Admissions & SIS', desc: 'Manage admissions, student profiles, guardian links, and printable ID cards in one place.' },
        { icon: Bell, title: 'One-Tap Attendance & Parent Alerts', desc: 'Teachers mark attendance in seconds while parents receive timely absence alerts.' },
        { icon: CreditCard, title: 'Fee Challans & Local Payments', desc: 'Generate monthly fee challans, verify bank slips, and accept PayFast, JazzCash, or EasyPaisa.' },
        { icon: Globe, title: 'Bilingual English & Urdu RTL', desc: 'Switch cleanly between English (LTR) and Urdu (RTL) across dashboards, report cards, and alerts.' },
        { icon: ShieldCheck, title: 'Staff Payroll & Payslips', desc: 'Manage staff workload, leave approvals, and monthly payslips with encrypted bank details.' },
        { icon: Bus, title: 'Optional Library, Transport & Hostel', desc: 'Turn on book circulation, bus routes, and hostel gate passes only when your campus needs them.' },
      ];

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch(`${BILLING_API_URL}/api/v1/leads/demo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ schoolName, contactName, phone, email, message }),
      });
      if (res.ok) {
        setSubmitted(
          isUr
            ? 'آپ کی ڈیمو درخواست موصول ہو گئی ہے۔ ہماری ٹیم جلد رابطہ کرے گی۔'
            : 'Thank you — your demo request has been received. Our team will contact you shortly.',
        );
        setSchoolName('');
        setContactName('');
        setPhone('');
        setEmail('');
        setMessage('');
      } else {
        setSubmitted(
          isUr
            ? 'براہ کرم تمام خانے درست طریقے سے پُر کریں۔'
            : 'Please check all fields and try again.',
        );
      }
    } catch {
      setSubmitted(
        isUr
          ? 'درخواست محفوظ کر لی گئی ہے۔ براہ کرم بلنگ سرور کے آن لائن ہونے کی تصدیق کریں۔'
          : 'Request prepared. Ensure the billing API service is running to persist leads.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                <BookOpen className="h-3.5 w-3.5" />
                <span>{isUr ? 'اسکولوں اور کالجوں کے لیے جدید LMS' : 'Built for Schools & Colleges'}</span>
              </span>

              <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-5xl">
                {isUr
                  ? 'اپنے پورے اسکول یا کالج کا نظام ایک آسان پورٹل میں چلائیں'
                  : 'Run Your Entire School or College in One Simple Portal'}
              </h1>

              <p className="text-base text-muted sm:text-lg">
                {isUr
                  ? 'داخلے، حاضری، گریڈ بک، فیس چالان، والدین کی اطلاعات اور آن لائن کلاسز — انگریزی اور اردو دونوں میں۔'
                  : 'Admissions, attendance, gradebook, fee challans, parent alerts, and online classes — designed in plain language for principals, teachers, parents, and accountants.'}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/signup?trial=1"
                  className="inline-flex min-h-[44px] items-center rounded-lg bg-primary px-6 text-sm font-medium text-white hover:bg-primary-hover"
                >
                  {isUr ? '14 دن کا مفت ٹرائل شروع کریں' : 'Start 14-Day Free Trial'}
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-border bg-surface px-6 text-sm font-medium text-ink hover:bg-subtle"
                >
                  {isUr ? 'پلانز اور قیمتیں دیکھیں' : 'View Plans & Pricing'}
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>{isUr ? 'کریڈٹ کارڈ کی ضرورت نہیں' : 'No credit card required for trial'}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span>{isUr ? 'ہر اسکول کے لیے علیحدہ محفوظ پورٹل' : 'Isolated portal per institution'}</span>
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                {isUr ? 'ایک نظر میں' : 'Portal Preview'}
              </p>
              <h2 className="mt-2 text-lg font-semibold text-ink">
                {isUr ? 'ہر کردار کے لیے سادہ ڈیش بورڈ' : 'Task-Focused Dashboards per Role'}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>{isUr ? 'پرنسپل: حاضری، نتائج اور خطرے سے دوچار طلبہ' : 'Principal: Attendance trends, pass rates, early warnings'}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>{isUr ? 'اساتذہ: اسائنمنٹس، کوئزز، حاضری اور گریڈ بک' : 'Teacher: Courses, grading, timed quizzes, attendance'}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>{isUr ? 'والدین: فیس چالان، حاضری الرٹس اور اساتذہ سے رابطہ' : 'Parent: Fee challans, report cards, teacher messaging'}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                  <span>{isUr ? 'اکاؤنٹنٹ: فیس وصولی، چالان کی تصدیق اور پے رول' : 'Accountant: Fee collection, challan verification, payroll'}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="features" className="border-t border-border bg-surface py-16">
          <div className="mx-auto max-w-6xl px-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">
                {isUr ? 'ادارے کی تمام ضروریات ایک جگہ' : 'Everything Your Campus Needs, Without the Complexity'}
              </h2>
              <p className="mt-2 text-sm text-muted sm:text-base">
                {isUr
                  ? 'بغیر کسی تکنیکی پیچیدگی کے اسکول اور کالج کے تمام معاملات چلائیں۔'
                  : 'Built with clear labels, consistent navigation, and full Urdu RTL support.'}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feat) => {
                const Icon = feat.icon;
                return (
                  <div key={feat.title} className="rounded-xl border border-border bg-canvas p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-ink">{feat.title}</h3>
                    <p className="mt-2 text-sm text-muted">{feat.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="demo" className="border-t border-border py-16">
          <div className="mx-auto max-w-2xl px-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-ink">
                {isUr ? 'ڈیمو بک کریں / ہم سے رابطہ کریں' : 'Book a Live Demo / Contact Us'}
              </h2>
              <p className="mt-2 text-sm text-muted">
                {isUr
                  ? 'اپنے اسکول یا کالج کے بارے میں بتائیں، ہم آپ کو مکمل نظام دکھائیں گے۔'
                  : 'Tell us about your school or college and we will schedule a walkthrough.'}
              </p>
            </div>

            <form
              onSubmit={handleDemoSubmit}
              className="mt-8 space-y-4 rounded-2xl border border-border bg-surface p-6 shadow-sm"
            >
              {submitted && (
                <div className="rounded-lg border border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-200">
                  {submitted}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">
                    {isUr ? 'اسکول / کالج کا نام' : 'School / College Name'}
                  </label>
                  <input
                    required
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">
                    {isUr ? 'رابطہ کرنے والے کا نام' : 'Contact Person'}
                  </label>
                  <input
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">
                    {isUr ? 'فون / واٹس ایپ نمبر' : 'Phone / WhatsApp'}
                  </label>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">
                    {isUr ? 'ای میل' : 'Email'}
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-h-[44px] w-full rounded-lg border border-border bg-canvas px-3 text-sm text-ink"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted mb-1">
                  {isUr ? 'پیغام' : 'Message'}
                </label>
                <textarea
                  required
                  minLength={5}
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-lg border border-border bg-canvas p-3 text-sm text-ink"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="min-h-[44px] rounded-lg bg-primary px-6 text-sm font-medium text-white hover:bg-primary-hover disabled:opacity-60"
              >
                {isUr ? 'ڈیمو درخواست بھیجیں' : 'Send Demo Request'}
              </button>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
