'use client';

import React, { useRef } from 'react';

interface OtpBoxesProps {
  value: string;
  onChange: (next: string) => void;
  length?: number;
}

export function OtpBoxes({ value, onChange, length = 6 }: OtpBoxesProps) {
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const digits = Array.from({ length }, (_, idx) => value[idx] ?? '');

  const handleDigitChange = (idx: number, raw: string) => {
    const clean = raw.replace(/\D/g, '');
    if (!clean) {
      const nextArr = [...digits];
      nextArr[idx] = '';
      onChange(nextArr.join(''));
      return;
    }

    if (clean.length > 1) {
      const sliced = clean.slice(0, length);
      onChange(sliced);
      const focusIdx = Math.min(sliced.length, length - 1);
      inputsRef.current[focusIdx]?.focus();
      return;
    }

    const nextArr = [...digits];
    nextArr[idx] = clean;
    onChange(nextArr.join(''));
    if (idx < length - 1) {
      inputsRef.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      inputsRef.current[idx - 1]?.focus();
    }
  };

  return (
    <div dir="ltr" className="flex items-center justify-center gap-2.5">
      {digits.map((digit, idx) => (
        <input
          key={idx}
          ref={(el) => {
            inputsRef.current[idx] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={length}
          aria-label={`Digit ${idx + 1}`}
          value={digit}
          onChange={(e) => handleDigitChange(idx, e.target.value)}
          onKeyDown={(e) => handleKeyDown(idx, e)}
          className="h-[52px] w-12 rounded-lg border border-border bg-surface text-center font-mono text-lg font-semibold text-ink focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
        />
      ))}
    </div>
  );
}
