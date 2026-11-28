'use client';

import React from 'react';

interface ProgressRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  valueText: string;
  label: string;
  sublabel?: string;
  accentColor?: string;
}

/**
 * Компактное SVG-кольцо прогресса с поддержкой tabular-nums для Bento-метрик.
 */
export function ProgressRing({
  percent,
  size = 52,
  strokeWidth = 5,
  valueText,
  label,
  sublabel,
  accentColor = '#C81E3A',
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="flex items-center gap-3">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          aria-hidden="true"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-slate-200"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={accentColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-[stroke-dashoffset] duration-500 ease-out"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[11px] font-extrabold text-slate-900 tabular-nums">
          {Math.round(clamped)}%
        </span>
      </div>

      <div className="min-w-0">
        <span className="text-[11px] font-semibold text-slate-500 block truncate">
          {label}
        </span>
        <span className="text-sm sm:text-base font-extrabold text-slate-900 block tabular-nums">
          {valueText}
        </span>
        {sublabel && (
          <span className="text-[11px] font-medium text-slate-500 block truncate">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}
