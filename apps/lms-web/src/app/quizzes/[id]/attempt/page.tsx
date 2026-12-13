'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, CheckCircle2, Circle, Clock, Flag, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { DEMO_QUIZ_QUESTIONS } from '@/data/demo-milestone3';
import { useI18n } from '@/lib/i18n-context';

export default function TimedQuizAttemptPage() {
  const { dict } = useI18n();
  const router = useRouter();
  const [currentIdx, setCurrentIdx] = useState(3);
  const [answers, setAnswers] = useState<Record<string, string>>({
    'q-1': 'A',
    'q-2': 'B',
    'q-3': 'C',
    'q-4': 'B',
  });
  const [flagged, setFlagged] = useState<Set<number>>(new Set([5, 10]));
  const [secondsLeft, setSecondsLeft] = useState(24 * 60 + 18);
  const [tabSwitches, setTabSwitches] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) setTabSwitches((c) => c + 1);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const q = DEMO_QUIZ_QUESTIONS[currentIdx];
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const toggleFlag = () => {
    setFlagged((prev) => {
      const next = new Set(prev);
      if (next.has(currentIdx)) next.delete(currentIdx);
      else next.add(currentIdx);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <header className="min-h-16 bg-surface border-b border-border px-4 lg:px-6 py-2 flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-semibold text-ink">MATH-101 • Midterm Quiz 2</span>
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 text-green-700 dark:text-green-400 font-medium">
            <CheckCircle2 className="h-4 w-4" /> {dict.lms.allAnswersSaved}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-subtle px-3 py-1 text-ink">
            <ShieldAlert className="h-3.5 w-3.5" /> {dict.lms.proctorCheck}: {tabSwitches} {dict.lms.switchesLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-50 dark:bg-amber-500/15 px-3 py-1 font-mono font-semibold text-amber-800 dark:text-amber-300">
            <Clock className="h-3.5 w-3.5" /> {mins}:{secs} {dict.lms.remainingLabel}
          </span>
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 rounded-xl border border-border bg-surface p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-sm font-semibold text-ink">
                {dict.lms.questionLabel} {q.number} {dict.lms.ofLabel} {DEMO_QUIZ_QUESTIONS.length} • {q.marks}{' '}
                {dict.lms.marksLabel}
              </span>
              <span className="rounded-full bg-subtle px-2.5 py-0.5 text-xs text-muted dark:text-slate-200">
                {dict.lms.mcqSingleChoice}
              </span>
            </div>
            <Button type="button" variant="secondary" className="min-h-[36px] text-xs" onClick={toggleFlag}>
              <Flag className="h-3.5 w-3.5" />
              <span>{flagged.has(currentIdx) ? dict.lms.flagged : dict.lms.flagQuestion}</span>
            </Button>
          </div>

          <p className="text-lg font-medium text-ink">{q.prompt}</p>

          <div className="space-y-3">
            {q.options.map((opt) => {
              const selected = answers[q.id] === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                  className={`w-full min-h-[48px] rounded-lg border px-4 py-3 text-start text-sm flex items-center gap-3 transition-colors ${
                    selected
                      ? 'border-primary bg-primary/10 text-ink font-medium'
                      : 'border-border bg-canvas text-ink hover:bg-subtle/40'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${
                      selected ? 'border-primary bg-primary text-white' : 'border-border text-muted'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span>{opt.text}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <Button
              type="button"
              variant="secondary"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            >
              {dict.lms.previous}
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={currentIdx === DEMO_QUIZ_QUESTIONS.length - 1}
              onClick={() => setCurrentIdx((i) => Math.min(DEMO_QUIZ_QUESTIONS.length - 1, i + 1))}
            >
              {dict.lms.nextQuestion}
            </Button>
          </div>
        </div>

        <aside className="lg:col-span-4 rounded-xl border border-border bg-surface p-6 space-y-5">
          <h2 className="text-base font-semibold text-ink">{dict.lms.questionNavigator}</h2>

          <div className="grid grid-cols-5 gap-2">
            {DEMO_QUIZ_QUESTIONS.map((item, idx) => {
              const isCurrent = idx === currentIdx;
              const isFlagged = flagged.has(idx);
              const isAnswered = Boolean(answers[item.id]);
              const stateText = isFlagged
                ? dict.lms.flagged
                : isAnswered
                  ? dict.lms.answered
                  : dict.lms.unanswered;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`${dict.lms.questionLabel} ${item.number}: ${stateText}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-11 rounded-lg border px-1.5 text-xs font-semibold flex items-center justify-center gap-1 transition-colors ${
                    isCurrent
                      ? 'border-2 border-primary bg-primary text-white ring-2 ring-primary/30'
                      : isFlagged
                        ? 'border-amber-500/60 bg-amber-500/15 text-amber-800 dark:text-amber-300'
                        : isAnswered
                          ? 'border-green-600/40 bg-green-500/15 text-green-800 dark:text-green-300'
                          : 'border-border bg-canvas text-muted'
                  }`}
                >
                  <span>{item.number}</span>
                  {isFlagged ? (
                    <Flag className="h-3 w-3 shrink-0" aria-hidden="true" data-icon="flag" />
                  ) : isAnswered ? (
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" data-icon="check" />
                  ) : (
                    <Circle className="h-3 w-3 shrink-0 opacity-60" aria-hidden="true" data-icon="circle" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-border pt-4 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-green-700 dark:text-green-400" aria-hidden="true" />
              <span>{dict.lms.answered}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Flag className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
              <span>{dict.lms.flagged}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Circle className="h-3 w-3 text-muted" aria-hidden="true" />
              <span>{dict.lms.unanswered}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-sm bg-primary inline-block" aria-hidden="true" />
              <span>{dict.lms.currentQuestion}</span>
            </span>
          </div>

          {submitted ? (
            <div className="rounded-lg bg-green-50 dark:bg-green-500/15 p-3 text-xs text-green-700 dark:text-green-300 space-y-2">
              <p>{dict.lms.examSubmittedMsg}</p>
            </div>
          ) : null}

          <Button
            type="button"
            fullWidth
            onClick={() => {
              setSubmitted(true);
              setTimeout(() => router.push('/student'), 800);
            }}
          >
            {dict.lms.submitExam}
          </Button>
        </aside>
      </main>
    </div>
  );
}
