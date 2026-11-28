'use client';

import React from 'react';

export const POLISH_DIACRITIC_KEYS = [
  'ą',
  'ć',
  'ę',
  'ł',
  'ń',
  'ó',
  'ś',
  'ź',
  'ż',
] as const;

/**
 * Вставляет текст в текущую позицию курсора (selectionStart..selectionEnd)
 * и восстанавливает фокус + позицию каретки, не сбивая набор в середине слова.
 */
export function insertTextAtCursor(
  el: HTMLInputElement | HTMLTextAreaElement | null,
  currentValue: string,
  textToInsert: string,
  onChange: (next: string) => void
): void {
  if (!el) {
    onChange(currentValue + textToInsert);
    return;
  }

  const start = el.selectionStart ?? currentValue.length;
  const end = el.selectionEnd ?? start;
  const nextValue =
    currentValue.slice(0, start) + textToInsert + currentValue.slice(end);
  const nextCursor = start + textToInsert.length;

  onChange(nextValue);

  requestAnimationFrame(() => {
    if (document.contains(el)) {
      el.focus();
      try {
        el.setSelectionRange(nextCursor, nextCursor);
      } catch {
        // Some input types do not support selection range
      }
    }
  });
}

interface PolishDiacriticBarProps {
  onInsert: (char: string) => void;
  className?: string;
  buttonClassName?: string;
}

export function PolishDiacriticBar({
  onInsert,
  className = '',
  buttonClassName = 'h-8 w-8 rounded-lg border border-slate-300 bg-slate-50 text-sm font-semibold text-slate-800 hover:bg-red-50 hover:border-red-400 active:scale-95',
}: PolishDiacriticBarProps) {
  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      <span className="text-xs text-slate-500 mr-1">Польские буквы:</span>
      {POLISH_DIACRITIC_KEYS.map((ch) => (
        <button
          key={ch}
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onInsert(ch)}
          aria-label={`Вставить польскую букву ${ch}`}
          className={buttonClassName}
        >
          {ch}
        </button>
      ))}
    </div>
  );
}
