'use client';

import React, { useEffect, useRef } from 'react';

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

export const POLISH_ALT_SHORTCUTS: Record<string, string> = {
  KeyA: 'ą',
  KeyC: 'ć',
  KeyE: 'ę',
  KeyL: 'ł',
  KeyN: 'ń',
  KeyO: 'ó',
  KeyS: 'ś',
  KeyX: 'ź',
  KeyZ: 'ż',
};

/**
 * Определяет польскую диакритическую букву для комбинации Alt + клавиша (Shift для заглавной).
 * Не перехватывает AltGr (ctrlKey && altKey), используемый в системной польской раскладке.
 */
export function resolvePolishAltShortcut(e: {
  altKey: boolean;
  ctrlKey: boolean;
  metaKey: boolean;
  shiftKey: boolean;
  code: string;
}): string | null {
  if (!e.altKey || e.ctrlKey || e.metaKey) return null;
  const baseChar = POLISH_ALT_SHORTCUTS[e.code];
  if (!baseChar) return null;
  return e.shiftKey ? baseChar.toUpperCase() : baseChar;
}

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
  buttonClassName = 'h-10 min-w-10 sm:h-8 sm:w-8 rounded-lg border border-slate-300 bg-slate-50 text-base sm:text-sm font-semibold text-slate-800 hover:bg-red-50 hover:border-red-400 active:scale-95 touch-manipulation',
}: PolishDiacriticBarProps) {
  const onInsertRef = useRef(onInsert);
  useEffect(() => {
    onInsertRef.current = onInsert;
  }, [onInsert]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const char = resolvePolishAltShortcut(e);
      if (!char) return;

      const active = document.activeElement;
      const isEditableInput =
        active instanceof HTMLInputElement &&
        !active.readOnly &&
        !active.disabled;
      const isEditableTextarea =
        active instanceof HTMLTextAreaElement &&
        !active.readOnly &&
        !active.disabled;

      if (!isEditableInput && !isEditableTextarea) return;

      e.preventDefault();
      onInsertRef.current(char);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      <span
        className="text-xs text-slate-500 mr-1"
        title="Быстрый ввод с клавиатуры: Alt + a (ą), c (ć), e (ę), l (ł), n (ń), o (ó), s (ś), x (ź), z (ż)"
      >
        Польские буквы:
      </span>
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
