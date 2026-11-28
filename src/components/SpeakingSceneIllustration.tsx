'use client';

import React from 'react';
import { SpeakingSceneId } from '@/types/exam';

interface SpeakingSceneIllustrationProps {
  sceneId: SpeakingSceneId;
}

/**
 * Офлайн-безопасные SVG-иллюстрации сцен для устного задания B1 (Zadanie 1: Opis ilustracji).
 */
export function SpeakingSceneIllustration({ sceneId }: SpeakingSceneIllustrationProps) {
  if (sceneId === 'cafe') {
    return (
      <svg
        viewBox="0 0 640 320"
        className="w-full rounded-xl border border-amber-200 bg-gradient-to-b from-amber-50 to-orange-50"
        role="img"
        aria-label="Сцена в кофейне: двое людей за столиком с ноутбуком и чашками кофе, на фоне стойка бариста и большое окно"
      >
        {/* Window on the left */}
        <rect x="28" y="28" width="170" height="145" rx="8" fill="#dbeafe" stroke="#94a3b8" strokeWidth="3" />
        <line x1="113" y1="28" x2="113" y2="173" stroke="#94a3b8" strokeWidth="2.5" />
        <line x1="28" y1="100" x2="198" y2="100" stroke="#94a3b8" strokeWidth="2.5" />
        <circle cx="160" cy="60" r="18" fill="#fde047" />
        <rect x="44" y="132" width="136" height="40" fill="#cbd5e1" opacity="0.6" />

        {/* Barista counter on the right */}
        <rect x="390" y="95" width="220" height="125" rx="6" fill="#78350f" />
        <rect x="390" y="88" width="220" height="12" rx="4" fill="#b45309" />
        {/* Espresso machine */}
        <rect x="425" y="42" width="68" height="46" rx="6" fill="#475569" />
        <rect x="435" y="54" width="48" height="16" rx="2" fill="#e2e8f0" />
        {/* Menu board */}
        <rect x="420" y="18" width="160" height="20" rx="4" fill="#1e293b" />
        <text x="500" y="32" textAnchor="middle" fill="#fef3c7" fontSize="11" fontWeight="bold">
          KAWIARNIA • KAWA
        </text>
        {/* Barista */}
        <circle cx="545" cy="56" r="14" fill="#fed7aa" />
        <path d="M525 88 C525 70 565 70 565 88 Z" fill="#10b981" />

        {/* Foreground table */}
        <ellipse cx="235" cy="242" rx="115" ry="22" fill="#d97706" />
        <rect x="228" y="248" width="14" height="58" fill="#92400e" />
        <rect x="195" y="300" width="80" height="8" rx="4" fill="#78350f" />

        {/* Person Left (with laptop) */}
        <circle cx="145" cy="146" r="20" fill="#fdba74" />
        <path d="M112 225 C112 175 178 175 178 225 Z" fill="#2563eb" />
        {/* Laptop */}
        <polygon points="168,200 208,200 218,232 162,232" fill="#334155" />
        <rect x="165" y="232" width="56" height="6" rx="2" fill="#64748b" />

        {/* Person Right (drinking coffee) */}
        <circle cx="322" cy="144" r="20" fill="#fed7aa" />
        <path d="M288 225 C288 175 356 175 356 225 Z" fill="#dc2626" />

        {/* Coffee cups & steam */}
        <rect x="242" y="220" width="18" height="16" rx="3" fill="#ffffff" stroke="#cbd5e1" />
        <rect x="275" y="220" width="18" height="16" rx="3" fill="#ffffff" stroke="#cbd5e1" />
        <path d="M250 215 Q247 207 252 200" fill="none" stroke="#9ca3af" strokeWidth="2" />
        <path d="M284 215 Q281 207 286 200" fill="none" stroke="#9ca3af" strokeWidth="2" />
      </svg>
    );
  }

  if (sceneId === 'station') {
    return (
      <svg
        viewBox="0 0 640 320"
        className="w-full rounded-xl border border-sky-200 bg-gradient-to-b from-sky-50 to-slate-100"
        role="img"
        aria-label="Перрон железнодорожного вокзала: поезд PKP, табло с временем, часы и пассажиры с чемоданами"
      >
        {/* Station roof & clock */}
        <polygon points="10,55 320,10 630,55" fill="#334155" opacity="0.16" />
        <circle cx="320" cy="56" r="24" fill="#ffffff" stroke="#1e293b" strokeWidth="3" />
        <line x1="320" y1="56" x2="320" y2="40" stroke="#1e293b" strokeWidth="2.5" />
        <line x1="320" y1="56" x2="334" y2="62" stroke="#dc2626" strokeWidth="2" />

        {/* Departure board */}
        <rect x="415" y="34" width="175" height="46" rx="6" fill="#0f172a" />
        <text x="502" y="54" textAnchor="middle" fill="#facc15" fontSize="11" fontWeight="bold">
          PERON 3 • WARSZAWA
        </text>
        <text x="502" y="70" textAnchor="middle" fill="#e2e8f0" fontSize="10">
          ODJAZD 14:25 • PKP IC
        </text>

        {/* Train */}
        <rect x="20" y="108" width="335" height="122" rx="16" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
        <rect x="20" y="176" width="335" height="22" fill="#dc2626" />
        <rect x="44" y="128" width="54" height="36" rx="5" fill="#0284c7" />
        <rect x="114" y="128" width="54" height="36" rx="5" fill="#bae6fd" />
        <rect x="184" y="128" width="54" height="36" rx="5" fill="#bae6fd" />
        <rect x="254" y="128" width="54" height="36" rx="5" fill="#bae6fd" />

        {/* Platform */}
        <rect x="0" y="232" width="640" height="88" fill="#cbd5e1" />
        <rect x="0" y="236" width="640" height="6" fill="#facc15" />

        {/* Passenger 1 with suitcase */}
        <circle cx="420" cy="148" r="18" fill="#fed7aa" />
        <rect x="400" y="168" width="40" height="64" rx="10" fill="#1d4ed8" />
        <rect x="446" y="196" width="32" height="44" rx="5" fill="#b91c1c" />
        <line x1="462" y1="176" x2="462" y2="196" stroke="#334155" strokeWidth="3" />

        {/* Passenger 2 with backpack */}
        <circle cx="525" cy="152" r="17" fill="#fdba74" />
        <rect x="507" y="171" width="36" height="60" rx="10" fill="#059669" />
        <rect x="541" y="177" width="16" height="34" rx="5" fill="#065f46" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 320"
      className="w-full rounded-xl border border-emerald-200 bg-gradient-to-b from-emerald-50 to-slate-50"
      role="img"
      aria-label="Регистратура поликлиники NFZ"
    >
      <rect x="40" y="36" width="560" height="248" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
      <rect x="240" y="60" width="160" height="28" rx="6" fill="#059669" />
      <text x="320" y="79" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">
        REJESTRACJA NFZ
      </text>
      <circle cx="320" cy="142" r="22" fill="#fed7aa" />
      <rect x="292" y="166" width="56" height="60" rx="10" fill="#0284c7" />
      <rect x="140" y="216" width="360" height="50" rx="8" fill="#e2e8f0" />
    </svg>
  );
}
