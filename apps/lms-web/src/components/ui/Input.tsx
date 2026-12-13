'use client';

import React, { useId } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  endAdornment?: React.ReactNode;
}

export function Input({ label, error, endAdornment, className = '', id, ...props }: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-medium text-ink text-start">
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          className={`w-full min-h-[44px] rounded-lg border bg-surface px-3.5 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none ${
            endAdornment ? 'pe-11' : ''
          } ${error ? 'border-red-600' : 'border-border'} ${className}`}
          {...props}
        />
        {endAdornment ? (
          <div className="absolute end-2 flex items-center">{endAdornment}</div>
        ) : null}
      </div>
      {error ? (
        <p role="alert" className="text-xs text-red-600 dark:text-red-400 text-start">
          {error}
        </p>
      ) : null}
    </div>
  );
}
