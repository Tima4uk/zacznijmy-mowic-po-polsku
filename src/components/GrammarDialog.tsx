'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { X, ShieldAlert, CheckCircle2, Sparkles, HelpCircle, Hash, BookOpen, Layers } from 'lucide-react';
import { getModuleById } from '@/content/modules';
import { useAppStore } from '@/store/useAppStore';

interface GrammarDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Модальное окно справочника грамматики, падежей, вопросительных слов, числительных,
 * множественного числа («Правило 10 Е») и «Клиники типичных ошибок белоруса» (Error Clinic).
 * Использует нативный <dialog closedby="any"> с fallback-обработчиком клика по backdrop.
 */
export function GrammarDialog({ isOpen, onClose }: GrammarDialogProps) {
  const { selectedModuleId } = useAppStore();
  const activeModule = getModuleById(selectedModuleId);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [cheatTab, setCheatTab] = useState<
    'verbs_clinic' | 'cases_questions' | 'numerals' | 'plural_10e'
  >('verbs_clinic');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);

    // Fallback for browsers without native <dialog closedby="any"> support
    const handleBackdropClick = (event: MouseEvent) => {
      if ('closedBy' in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isDialogContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isDialogContent) {
        dialog.close();
      }
    };

    dialog.addEventListener('click', handleBackdropClick);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('click', handleBackdropClick);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as React.DialogHTMLAttributes<HTMLDialogElement>)}
      aria-labelledby={titleId}
      className="m-auto w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-xs"
    >
      <div className="sticky top-0 z-10 border-b border-slate-200 bg-white px-6 pt-4 pb-3 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-red-600" aria-hidden="true" />
            <h2 id={titleId} className="text-base sm:text-lg font-bold text-slate-900">
              Интерактивная шпаргалка курса и Клиника ошибок
            </h2>
          </div>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Закрыть справочник"
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </form>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCheatTab('verbs_clinic')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
              cheatTab === 'verbs_clinic'
                ? 'bg-red-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Глаголы и ловушки Модуля {activeModule.releaseNumber}
          </button>

          <button
            type="button"
            onClick={() => setCheatTab('cases_questions')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
              cheatTab === 'cases_questions'
                ? 'bg-red-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            7 падежей и Вопросительные слова
          </button>

          <button
            type="button"
            onClick={() => setCheatTab('numerals')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
              cheatTab === 'numerals'
                ? 'bg-red-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Hash className="h-3.5 w-3.5" aria-hidden="true" />
            Числительные и правило «2–4 vs 5–21»
          </button>

          <button
            type="button"
            onClick={() => setCheatTab('plural_10e')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
              cheatTab === 'plural_10e'
                ? 'bg-red-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Мн. число: «10 Е» и исключения
          </button>
        </div>
      </div>

      <div className="max-h-[75vh] space-y-6 overflow-y-auto p-6">
        {/* ВКЛАДКА 1: ГЛАГОЛЫ И КЛИНИКА ОШИБОК */}
        {cheatTab === 'verbs_clinic' && (
          <>
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold tracking-wider text-slate-500 uppercase">
                  Система 4 спряжений и неправильных глаголов (13 500 глаголов)
                </h3>
                <span className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700 border border-red-200">
                  Czas teraźniejszy
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                В польском языке около <strong>13 500 глаголов</strong>. Все они делятся на{' '}
                <strong>4 спряжения</strong> и группу <strong>неправильных глаголов (~40)</strong>. Самые простые —
                III и IV спряжения, самое сложное — I спряжение. В I, II и III спряжениях примерно по{' '}
                <strong>4 000+ глаголов (~1/3 в каждом)</strong>, а более 10 глаголов могут спрягаться по двум разным спряжениям.
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-900 text-xs font-semibold text-white uppercase">
                    <tr>
                      <th className="px-3 py-2.5">Лицо / Местоимение</th>
                      <th className="px-3 py-2.5">
                        I спряжение
                        <span className="block text-[10px] font-normal text-slate-300">
                          ~1/3 (~4 000+ гл.)
                        </span>
                      </th>
                      <th className="px-3 py-2.5">
                        II спряжение
                        <span className="block text-[10px] font-normal text-slate-300">
                          ~1/3 (~4 000+ гл.)
                        </span>
                      </th>
                      <th className="px-3 py-2.5">
                        III спряжение
                        <span className="block text-[10px] font-normal text-slate-300">
                          ~1/3 (~4 000+ гл.)
                        </span>
                      </th>
                      <th className="px-3 py-2.5">
                        IV спряжение
                        <span className="block text-[10px] font-normal text-amber-300">
                          7 глаголов (-umieć, śmieć)
                        </span>
                      </th>
                      <th className="px-3 py-2.5">
                        Неправильные
                        <span className="block text-[10px] font-normal text-rose-300">
                          ~40 гл. (być, 13 на -wiedzieć)
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-3 py-2 font-bold text-slate-800">ja</td>
                      <td className="px-3 py-2 font-bold text-red-700">-ę</td>
                      <td className="px-3 py-2 font-bold text-indigo-700">-ę</td>
                      <td className="px-3 py-2 font-bold text-emerald-700">-m</td>
                      <td className="px-3 py-2 font-bold text-amber-800">-m</td>
                      <td className="px-3 py-2 font-semibold text-slate-900">jestem, -m</td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <td className="px-3 py-2 font-bold text-slate-800">ty</td>
                      <td className="px-3 py-2 font-bold text-red-700">-esz</td>
                      <td className="px-3 py-2 font-bold text-indigo-700">-isz, -ysz</td>
                      <td className="px-3 py-2 font-bold text-emerald-700">-asz</td>
                      <td className="px-3 py-2 font-bold text-amber-800">-esz</td>
                      <td className="px-3 py-2 font-semibold text-slate-900">jesteś, -esz, -asz</td>
                    </tr>
                    <tr className="bg-amber-50/60">
                      <td className="px-3 py-2 font-bold text-amber-950">
                        on, ona, ono, pan, pani
                      </td>
                      <td className="px-3 py-2 font-bold text-red-700">-e</td>
                      <td className="px-3 py-2 font-bold text-indigo-700">-i, -y</td>
                      <td className="px-3 py-2 font-bold text-emerald-700">-a</td>
                      <td className="px-3 py-2 font-bold text-amber-800">-e</td>
                      <td className="px-3 py-2 font-bold text-slate-900">jest, -e, -a</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold text-slate-800">my</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-my</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-my</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-my</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-my</td>
                      <td className="px-3 py-2 font-semibold text-slate-900">jesteśmy, -my</td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <td className="px-3 py-2 font-bold text-slate-800">wy</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-cie</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-cie</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-cie</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-cie</td>
                      <td className="px-3 py-2 font-semibold text-slate-900">jesteście, -cie</td>
                    </tr>
                    <tr className="bg-amber-50/60">
                      <td className="px-3 py-2 font-bold text-amber-950">
                        oni, one, panowie, panie, państwo
                      </td>
                      <td className="px-3 py-2 font-bold text-red-700">-ją (-ą)</td>
                      <td className="px-3 py-2 font-bold text-indigo-700">-ją (-ą)</td>
                      <td className="px-3 py-2 font-bold text-emerald-700">-ją</td>
                      <td className="px-3 py-2 font-bold text-amber-800">-ją</td>
                      <td className="px-3 py-2 font-bold text-slate-900">są, -ją (-dzą)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-emerald-950 space-y-1.5">
                  <p className="font-bold">🎯 Универсальные закономерности окончаний:</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>
                      <strong>2 л. ед. ч. (ty):</strong> все глаголы заканчиваются на <strong>-sz</strong> (кроме <em>jesteś</em>).
                    </li>
                    <li>
                      <strong>3 л. ед. ч. (on, ona, pan, pani):</strong> всегда заканчивается на гласную{' '}
                      <strong>-a, -e, -i, -y</strong>. В русском языке на конце всегда «т» (<em>читает, говорит</em>), а в польском буквы «т» на конце НЕТ (кроме <em>jest</em>)!
                    </li>
                    <li>
                      <strong>1 л. мн. ч. (my):</strong> у всех глаголов окончание <strong>-my</strong>.
                    </li>
                    <li>
                      <strong>2 л. мн. ч. (wy):</strong> у всех глаголов окончание <strong>-cie</strong>.
                    </li>
                    <li>
                      <strong>3 л. мн. ч. (oni, one, państwo):</strong> все глаголы оканчиваются на носовую{' '}
                      <strong>-ą</strong> (<strong>-ją / -ą</strong>).
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-amber-950 space-y-1.5">
                  <p className="font-bold">🔍 Особые группы (IV спряжение и неправильные):</p>
                  <ul className="list-disc pl-4 space-y-1">
                    <li>
                      <strong>IV спряжение (всего 7 глаголов!):</strong> 6 из 7 заканчиваются на{' '}
                      <strong>-umieć</strong> (<em>umieć, rozumieć, zrozumieć, porozumieć się</em> и др.), а 7-й глагол —{' '}
                      <strong>śmieć</strong> (сметь → <em>śmiem, śmiesz, śmie, śmiemy, śmiecie, śmieją</em>).
                    </li>
                    <li>
                      <strong>Неправильные глаголы (~40):</strong> 13 из них заканчиваются на{' '}
                      <strong>-wiedzieć</strong> (<em>wiedzieć, powiedzieć, odpowiedzieć...</em>), плюс <em>być, mieć, jeść, dać</em>.
                    </li>
                    <li>
                      <strong>Двойное спряжение (&gt;10 глаголов):</strong> более 10 глаголов могут спрягаться сразу по двум разным спряжениям (например, <em>klaskać → klaszczę / klaskam</em>, <em>gwizdać → gwiżdżę / gwizdam</em>).
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-sm font-semibold tracking-wider text-slate-500 uppercase">
                Примеры спряжения по всем типам (Czas teraźniejszy)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                    <tr>
                      <th className="px-3 py-2.5">Лицо</th>
                      <th className="px-3 py-2.5">I спр.: PRACOWAĆ (-ę/-esz)</th>
                      <th className="px-3 py-2.5">II спр.: MÓWIĆ (-ę/-isz)</th>
                      <th className="px-3 py-2.5">III спр.: MIESZKAĆ (-m/-asz)</th>
                      <th className="px-3 py-2.5">IV спр.: ROZUMIEĆ (-m/-esz)</th>
                      <th className="px-3 py-2.5">Неправ.: BYĆ / WIEDZIEĆ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-3 py-2 font-medium text-slate-700">1 л. (ja)</td>
                      <td className="px-3 py-2">pracuj<strong>ę</strong></td>
                      <td className="px-3 py-2">mówi<strong>ę</strong></td>
                      <td className="px-3 py-2">mieszka<strong>m</strong></td>
                      <td className="px-3 py-2">rozumie<strong>m</strong></td>
                      <td className="px-3 py-2 font-semibold text-red-700">jestem / wiem</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-medium text-slate-700">2 л. (ty — другу)</td>
                      <td className="px-3 py-2">pracuj<strong>esz</strong></td>
                      <td className="px-3 py-2">mów<strong>isz</strong></td>
                      <td className="px-3 py-2">mieszka<strong>sz</strong></td>
                      <td className="px-3 py-2">rozumie<strong>sz</strong></td>
                      <td className="px-3 py-2 font-semibold text-red-700">jesteś / wiesz</td>
                    </tr>
                    <tr className="bg-amber-50/60">
                      <td className="px-3 py-2 font-bold text-amber-900">
                        3 л. (on/ona / Pan/Pani)
                      </td>
                      <td className="px-3 py-2 font-bold text-slate-900">pracuj<strong>e</strong></td>
                      <td className="px-3 py-2 font-bold text-slate-900">mów<strong>i</strong></td>
                      <td className="px-3 py-2 font-bold text-slate-900">mieszka</td>
                      <td className="px-3 py-2 font-bold text-slate-900">rozumie</td>
                      <td className="px-3 py-2 font-bold text-red-700">jest / wie</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-medium text-slate-700">1 л. мн. (my)</td>
                      <td className="px-3 py-2">pracuje<strong>my</strong></td>
                      <td className="px-3 py-2">mówi<strong>my</strong></td>
                      <td className="px-3 py-2">mieszka<strong>my</strong></td>
                      <td className="px-3 py-2">rozumie<strong>my</strong></td>
                      <td className="px-3 py-2 font-semibold text-red-700">jesteśmy / wiemy</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-medium text-slate-700">2 л. мн. (wy — друзьям)</td>
                      <td className="px-3 py-2">pracuje<strong>cie</strong></td>
                      <td className="px-3 py-2">mówi<strong>cie</strong></td>
                      <td className="px-3 py-2">mieszka<strong>cie</strong></td>
                      <td className="px-3 py-2">rozumie<strong>cie</strong></td>
                      <td className="px-3 py-2 font-semibold text-red-700">jesteście / wiecie</td>
                    </tr>
                    <tr className="bg-amber-50/60">
                      <td className="px-3 py-2 font-bold text-amber-900">
                        3 л. мн. (oni/one / Państwo)
                      </td>
                      <td className="px-3 py-2 font-bold text-slate-900">pracu<strong>ją</strong></td>
                      <td className="px-3 py-2 font-bold text-slate-900">mów<strong>ią</strong></td>
                      <td className="px-3 py-2 font-bold text-slate-900">mieszka<strong>ją</strong></td>
                      <td className="px-3 py-2 font-bold text-slate-900">rozumie<strong>ją</strong></td>
                      <td className="px-3 py-2 font-bold text-red-700">są / wiedzą (→ wiedz!)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 text-xs text-indigo-950 space-y-1.5">
                <p className="font-bold">
                  💡 Семья глагола „wiedzieć” (13 неправильных глаголов на -wiedzieć) и повелительное наклонение (3 л. мн.ч. минус «ą»):
                </p>
                <p>
                  • <strong>wiedzieć</strong> (знать) → oni wiedzą → <strong>wiedz!</strong> (знай!) •{' '}
                  <em>o ile wiem</em> (насколько я знаю), <em>chciałbym wiedzieć</em> (я хотел бы знать).
                </p>
                <p>
                  • <strong>powiedzieć</strong> (сказать) → <strong>powiedz!</strong> (скажи!) •{' '}
                  <strong>odpowiedzieć</strong> (ответить) → <strong>odpowiedz!</strong> •{' '}
                  <strong>opowiedzieć</strong> (рассказать) → <strong>opowiedz!</strong> •{' '}
                  <strong>podpowiedzieć</strong> (подсказать) → <strong>podpowiedz!</strong> •{' '}
                  <strong>dowiedzieć się</strong> (узнать) → <strong>dowiedz się!</strong> •{' '}
                  <strong>wypowiedzieć umowę / swoje zdanie</strong> (расторгнуть договор / высказать мнение).
                </p>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-sm font-semibold tracking-wider text-slate-500 uppercase">
                Клиника типичных ошибок Модуля {activeModule.releaseNumber} (Pułapki Językowe)
              </h3>
              <div className="space-y-3">
                {activeModule.errorClinic.map((item, idx) => (
                  <article
                    key={`${item.tag}-${idx}`}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2"
                  >
                    <h4 className="font-semibold text-slate-900">{item.title}</h4>
                    <div className="grid gap-2 sm:grid-cols-2 text-sm">
                      <div className="flex items-start gap-2 rounded-lg bg-red-50 p-2.5 text-red-900 border border-red-200">
                        <ShieldAlert className="h-4 w-4 shrink-0 text-red-600 mt-0.5" aria-hidden="true" />
                        <div>
                          <span className="text-xs font-bold uppercase block text-red-700">
                            Ошибка (Калька):
                          </span>
                          <span className="line-through">{item.wrongPl}</span>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 rounded-lg bg-emerald-50 p-2.5 text-emerald-950 border border-emerald-200">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" aria-hidden="true" />
                        <div>
                          <span className="text-xs font-bold uppercase block text-emerald-700">
                            По-польски правильно:
                          </span>
                          <span className="font-semibold">{item.correctPl}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.explanationRu}</p>
                  </article>
                ))}
              </div>
            </section>
          </>
        )}

        {/* ВКЛАДКА 2: 7 ПАДЕЖЕЙ И ВОПРОСИТЕЛЬНЫЕ СЛОВА */}
        {cheatTab === 'cases_questions' && (
          <>
            <section className="space-y-3">
              <h3 className="text-sm font-semibold tracking-wider text-slate-500 uppercase">
                7 падежей польского языка (Przypadki)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                    <tr>
                      <th className="px-3 py-2">Падеж по-русски</th>
                      <th className="px-3 py-2">По-польски</th>
                      <th className="px-3 py-2">Вопросы</th>
                      <th className="px-3 py-2">Когда используется</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-3 py-2 font-medium">Именительный</td>
                      <td className="px-3 py-2 font-bold text-red-700">Mianownik</td>
                      <td className="px-3 py-2 font-semibold">Kto? Co?</td>
                      <td className="px-3 py-2 text-slate-600">Подлежащее, конструкция To jest...</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-medium">Родительный</td>
                      <td className="px-3 py-2 font-bold text-red-700">Dopełniacz</td>
                      <td className="px-3 py-2 font-semibold">Kogo? Czego?</td>
                      <td className="px-3 py-2 text-slate-600">Отрицание (nie mam), 5+ złotych, szukać, do/z/od</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-medium">Дательный</td>
                      <td className="px-3 py-2 font-bold text-red-700">Celownik</td>
                      <td className="px-3 py-2 font-semibold">Komu? Czemu?</td>
                      <td className="px-3 py-2 text-slate-600">Адресат (pomóc Panu/Pani, dziękuję)</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-medium">Винительный</td>
                      <td className="px-3 py-2 font-bold text-red-700">Biernik</td>
                      <td className="px-3 py-2 font-semibold">Kogo? Co?</td>
                      <td className="px-3 py-2 text-slate-600">Прямое дополнение: mam, kupuję, poproszę kawę</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-medium">Творительный</td>
                      <td className="px-3 py-2 font-bold text-red-700">Narzędnik</td>
                      <td className="px-3 py-2 font-semibold">Kim? Czym?</td>
                      <td className="px-3 py-2 text-slate-600">Профессия (jestem programistą), транспорт (jadę ósemką)</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-medium">Предложный</td>
                      <td className="px-3 py-2 font-bold text-red-700">Miejscownik</td>
                      <td className="px-3 py-2 font-semibold">O kim? O czym? (Gdzie?)</td>
                      <td className="px-3 py-2 text-slate-600">Местонахождение: w Polsce, na drugim piętrze</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-medium">Звательный</td>
                      <td className="px-3 py-2 font-bold text-red-700">Wołacz</td>
                      <td className="px-3 py-2 font-semibold">O! (обращение)</td>
                      <td className="px-3 py-2 text-slate-600">Вежливое обращение по имени: Panie Marku! Pani Anno!</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="space-y-3">
              <h3 className="text-sm font-semibold tracking-wider text-slate-500 uppercase">
                Вопросительные слова (Słowa pytające) и их ловушки
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                    <tr>
                      <th className="px-3 py-2">Вопрос PL</th>
                      <th className="px-3 py-2">Перевод RU</th>
                      <th className="px-3 py-2">Пример и важное правило</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-3 py-2 font-bold text-slate-900">Kiedy?</td>
                      <td className="px-3 py-2">Когда?</td>
                      <td className="px-3 py-2">Kiedy wracasz do domu?</td>
                    </tr>
                    <tr className="bg-amber-50/50">
                      <td className="px-3 py-2 font-bold text-red-700">Gdzie? / Dokąd? / Skąd? / Którędy?</td>
                      <td className="px-3 py-2">Где? / Куда? / Откуда? / Какой дорогой?</td>
                      <td className="px-3 py-2">
                        <strong>Gdzie</strong> mieszkasz? • <strong>Dokąd</strong> idziesz? •{' '}
                        <strong>Skąd</strong> wracasz? • <strong>Którędy</strong> iść na dworzec?
                      </td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold text-slate-900">Ile? / Po ile?</td>
                      <td className="px-3 py-2">Сколько? / По сколько (почём)?</td>
                      <td className="px-3 py-2">
                        <strong>Ile</strong> kosztuje ten długopis? • <strong>Po ile</strong> są te jabłka?
                      </td>
                    </tr>
                    <tr className="bg-amber-50/50">
                      <td className="px-3 py-2 font-bold text-red-700">Dlaczego? (Czemu?) vs Po co?</td>
                      <td className="px-3 py-2">Почему? vs Зачем?</td>
                      <td className="px-3 py-2">
                        <strong>Dlaczego</strong> płaczesz? (причина) • <strong>Po co</strong> on idzie do lasu? (цель)
                      </td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold text-slate-900">Czy?</td>
                      <td className="px-3 py-2">Частица «ли» (в начале вопроса!)</td>
                      <td className="px-3 py-2">
                        <strong>Czy</strong> to jest biblioteka? (Ставится строго в начале общего вопроса Да/Нет)
                      </td>
                    </tr>
                    <tr className="bg-amber-50/50">
                      <td className="px-3 py-2 font-bold text-red-700">Jaki (-a, -ie)? vs Który (-a, -e)?</td>
                      <td className="px-3 py-2">Какой (по качеству)? vs Который (по счёту / из списка)?</td>
                      <td className="px-3 py-2">
                        <strong>Jaka</strong> jest ta koszula? (качество) • <strong>Która</strong> jest godzina?{' '}
                        <strong>Który</strong> samochód jest lepszy?
                      </td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold text-slate-900">Czyj (czyja, czyje)?</td>
                      <td className="px-3 py-2">Чей (чья, чьё)?</td>
                      <td className="px-3 py-2">Czyj dom stoi nad rzeką? Czyje dziecko siedzi na ławce?</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {/* ВКЛАДКА 3: ЧИСЛИТЕЛЬНЫЕ 0 – 1 000 000 */}
        {cheatTab === 'numerals' && (
          <>
            <section className="space-y-3">
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-950 space-y-1">
                <p className="font-bold">
                  📌 Три золотых правила польских числительных + исправление опечаток из распечаток:
                </p>
                <ul className="list-disc pl-4 space-y-1">
                  <li>
                    <strong>Цены, предметы и ловушка «21, 31, 101, 121»:</strong> 1 <em>złoty / kurtka / okno</em>{' '}
                    (ТОЛЬКО для единицы!) • 2, 3, 4 (22–24, 32–34, 102–104) <em>złote / kurtki / okna</em> •{' '}
                    <strong>5–21</strong> (включая 12–14 и ВСЕ составные числа на <strong>jeden</strong>: 21, 31, 101, 121!){' '}
                    требуют Р.п. мн.ч.: <strong>dwadzieścia jeden złotych / kurtek / okien</strong>,{' '}
                    <strong>sto dwadzieścia jeden złotych</strong> (слово <em>jeden</em> в 21+ не меняется по родам!).
                  </li>
                  <li>
                    <strong>Двузначные порядковые (21–99):</strong> ОБА слова порядковые! 21-й ={' '}
                    <strong>dwudziesty pierwszy</strong> (а не «dwadzieścia pierwszy»).
                  </li>
                  <li>
                    <strong>Осторожно с опечатками в старых таблицах:</strong> 80 правильно пишется с буквой{' '}
                    <strong>i</strong> — <strong>osiemdziesiąt</strong> (не «osemdziesiąt»), а «трёхлетие» по-польски —{' '}
                    <strong>trzylecie</strong> (не «trzechlecie»).
                  </li>
                </ul>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                    <tr>
                      <th className="px-3 py-2">Диапазон чисел</th>
                      <th className="px-3 py-2">złoty / dom (м.р.)</th>
                      <th className="px-3 py-2">kurtka / książka (ж.р.)</th>
                      <th className="px-3 py-2">okno (ср.р.)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-3 py-1.5 font-bold">Только 1</td>
                      <td className="px-3 py-1.5">jeden złoty / dom</td>
                      <td className="px-3 py-1.5">jedna kurtka / książka</td>
                      <td className="px-3 py-1.5">jedno okno</td>
                    </tr>
                    <tr className="bg-emerald-50/50">
                      <td className="px-3 py-1.5 font-bold text-emerald-900">2–4, 22–24, 32–34, 102–104</td>
                      <td className="px-3 py-1.5 font-semibold">dwa złote / domy</td>
                      <td className="px-3 py-1.5 font-semibold">dwie kurtki / książki</td>
                      <td className="px-3 py-1.5 font-semibold">dwa okna</td>
                    </tr>
                    <tr className="bg-red-50/50">
                      <td className="px-3 py-1.5 font-bold text-red-800">5–21, 25–31, 100, 101, 121</td>
                      <td className="px-3 py-1.5 font-bold text-red-700">pięć / 21 złotych, domów</td>
                      <td className="px-3 py-1.5 font-bold text-red-700">pięć / 21 kurtek, książek</td>
                      <td className="px-3 py-1.5 font-bold text-red-700">pięć / 21 okien</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                    <tr>
                      <th className="px-3 py-2">#</th>
                      <th className="px-3 py-2">Количественное (Główne)</th>
                      <th className="px-3 py-2">Порядковое (Porządkowe)</th>
                      <th className="px-3 py-2">Существительное ж.р.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-3 py-1.5 font-bold">0</td>
                      <td className="px-3 py-1.5">zero</td>
                      <td className="px-3 py-1.5">zerowy (-a, -e)</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">zerówka (нулевой класс)</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">1</td>
                      <td className="px-3 py-1.5">jeden (jedna, jedno)</td>
                      <td className="px-3 py-1.5">pierwszy (-a, -e)</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">jedynka</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">2</td>
                      <td className="px-3 py-1.5">dwa (dwie)</td>
                      <td className="px-3 py-1.5">drugi (-a, -ie)</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">dwójka (we dwójkę)</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">3</td>
                      <td className="px-3 py-1.5">trzy</td>
                      <td className="px-3 py-1.5">trzeci (-a, -e)</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">trójka</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">4</td>
                      <td className="px-3 py-1.5">cztery</td>
                      <td className="px-3 py-1.5">czwarty (-a, -e)</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">czwórka</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">5</td>
                      <td className="px-3 py-1.5">pięć</td>
                      <td className="px-3 py-1.5">piąty</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">piątka (w piątkę)</td>
                    </tr>
                    <tr className="bg-amber-50/40">
                      <td className="px-3 py-1.5 font-bold">6 / 7 / 8</td>
                      <td className="px-3 py-1.5">sześć / siedem / osiem</td>
                      <td className="px-3 py-1.5 font-bold text-red-700">szósty / siódmy / ósmy (через ó!)</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">szóstka / siódemka / ósemka</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">9 / 10</td>
                      <td className="px-3 py-1.5">dziewięć / dziesięć</td>
                      <td className="px-3 py-1.5">dziewiąty / dziesiąty</td>
                      <td className="px-3 py-1.5">dziewiątka / dziesiątka</td>
                    </tr>
                    <tr className="bg-amber-50/40">
                      <td className="px-3 py-1.5 font-bold">11 / 12</td>
                      <td className="px-3 py-1.5">jedenaście / dwanaście</td>
                      <td className="px-3 py-1.5 font-bold text-red-700">jedenasty / dwunasty (a → u!)</td>
                      <td className="px-3 py-1.5">jedenastka / dwunastka</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">15 / 19</td>
                      <td className="px-3 py-1.5">piętnaście / dziewiętnaście</td>
                      <td className="px-3 py-1.5">piętnasty / dziewiętnasty</td>
                      <td className="px-3 py-1.5">piętnastka / dziewiętnastka</td>
                    </tr>
                    <tr className="bg-amber-50/40">
                      <td className="px-3 py-1.5 font-bold">20 / 21</td>
                      <td className="px-3 py-1.5">dwadzieścia / dwadzieścia jeden</td>
                      <td className="px-3 py-1.5 font-bold text-red-700">dwudziesty / dwudziesty pierwszy</td>
                      <td className="px-3 py-1.5">dwudziestka</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">30 / 40</td>
                      <td className="px-3 py-1.5">trzydzieści / czterdzieści</td>
                      <td className="px-3 py-1.5">trzydziesty / czterdziesty</td>
                      <td className="px-3 py-1.5">trzydziestka / czterdziestka</td>
                    </tr>
                    <tr className="bg-amber-50/40">
                      <td className="px-3 py-1.5 font-bold">50 / 80 / 90</td>
                      <td className="px-3 py-1.5 font-bold text-red-700">pięćdziesiąt / osiemdziesiąt / dziewięćdziesiąt</td>
                      <td className="px-3 py-1.5">pięćdziesiąty / osiemdziesiąty / dziewięćdziesiąty</td>
                      <td className="px-3 py-1.5">pięćdziesiątka / osiemdziesiątka</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">100 / 200</td>
                      <td className="px-3 py-1.5">sto / dwieście</td>
                      <td className="px-3 py-1.5">setny / dwusetny</td>
                      <td className="px-3 py-1.5">setka</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">300 / 400 / 500</td>
                      <td className="px-3 py-1.5">trzysta / czterysta / pięćset</td>
                      <td className="px-3 py-1.5">trzechsetny / czterechsetny / pięćsetny</td>
                      <td className="px-3 py-1.5">—</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">1000 / 1 000 000</td>
                      <td className="px-3 py-1.5">tysiąc (2 tysiące, 5 tysięcy) / milion</td>
                      <td className="px-3 py-1.5">tysięczny / milionowy</td>
                      <td className="px-3 py-1.5">—</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {/* ВКЛАДКА 4: МНОЖЕСТВЕННОЕ ЧИСЛО — ПРАВИЛО «10 Е» И ИСКЛЮЧЕНИЯ */}
        {cheatTab === 'plural_10e' && (
          <>
            <section className="space-y-3">
              <h3 className="text-sm font-semibold tracking-wider text-slate-500 uppercase">
                Женско-вещная форма (niemęskoosobowy): Правило «Десять Е» (-e / -ie)
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Твёрдые существительные м.р. и ж.р. во мн.ч. (2–4) получают <strong>-y</strong> или{' '}
                <strong>-i</strong> (после <em>k, g</em>): <em>dom → domy, kot → koty, bank → banki, kurtka → kurtki</em>,
                а средний род — <strong>-a</strong> (<em>okno → okna, krzesło → krzesła</em>). Но слова на{' '}
                <strong>мягкие и отвердевшие согласные</strong> подчиняются правилу <strong>«Десять Е»</strong> и
                получают окончание <strong>-e (-ie)</strong>:
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                    <tr>
                      <th className="px-3 py-2">#</th>
                      <th className="px-3 py-2">Финаль ед.ч. → мн.ч.</th>
                      <th className="px-3 py-2">Примеры (2–4: Mianownik / Biernik l.mn.)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-3 py-1.5 font-bold">1</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">-c / -ca → -ce</td>
                      <td className="px-3 py-1.5">miesiąc → miesiące, owoc → owoce, plac → place, ulica → ulice, stolica → stolice</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">2</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">-i / -ia → -ie</td>
                      <td className="px-3 py-1.5">pani → panie, gospodyni → gospodynie, kawiarnia → kawiarnie, kuchnia → kuchnie</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">3</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">-j / -ja → -je</td>
                      <td className="px-3 py-1.5">kraj → kraje, pokój → pokoje, tramwaj → tramwaje, stacja → stacje, kolacja → kolacje</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">4</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">-l / -la → -le</td>
                      <td className="px-3 py-1.5">hotel → hotele, cel → cele, koszula → koszule, cebula → cebule, sala → sale</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">5</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">-ż / -ża → -że</td>
                      <td className="px-3 py-1.5">garaż → garaże, nóż → noże, podróż → podróże, plaża → plaże, róża → róże</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">6</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">-cz / -cza → -cze</td>
                      <td className="px-3 py-1.5">klucz → klucze, mecz → mecze, płaszcz → płaszcze, pomarańcza → pomarańcze</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">7</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">-rz / -rza → -rze</td>
                      <td className="px-3 py-1.5">talerz → talerze, cmentarz → cmentarze, twarz → twarze, burza → burze</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">8</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">-sz / -sza → -sze</td>
                      <td className="px-3 py-1.5">grosz → grosze, kosz → kosze, kapelusz → kapelusze</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">9</td>
                      <td className="px-3 py-1.5 font-semibold text-indigo-800">-ć, -ń, -ś, -ź → -cie, -nie</td>
                      <td className="px-3 py-1.5">liść → liście, dłoń → dłonie, koń → konie (но с числами всегда: dwa/pięć dni!)</td>
                    </tr>
                    <tr className="bg-amber-50/50">
                      <td className="px-3 py-1.5 font-bold text-red-700">10</td>
                      <td className="px-3 py-1.5 font-bold text-red-700">Беглая -e- и особые на -e</td>
                      <td className="px-3 py-1.5 font-medium">
                        tydzień → <strong>tygodnie</strong>, ręka → <strong>ręce</strong>, pieniądz →{' '}
                        <strong>pieniądze</strong>, mebel → <strong>meble</strong>, widelec → <strong>widelce</strong>,
                        dworzec → <strong>dworce</strong>, palec → <strong>palce</strong>, szansa →{' '}
                        <strong>szanse</strong>, złoty → <strong>złote</strong>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-red-200 bg-red-50/60 p-3.5 text-xs text-red-950 space-y-1.5">
                <p className="font-bold text-red-800">
                  ⚠️ Исключения ж.р. на согласную (получают -i / -y вместо -e!):
                </p>
                <p>
                  • <strong>rzecz → rzeczy</strong> (вещи), <strong>mysz → myszy</strong> (мыши)
                </p>
                <p>
                  • <strong>myśl → myśli</strong> (мысли), <strong>brew → brwi</strong> (брови),{' '}
                  <strong>pieśń → pieśni</strong> (песни)
                </p>
                <p>
                  • На <strong>-ć / -dź</strong>: <strong>część → części</strong> (части),{' '}
                  <strong>kość → kości</strong> (кости), <strong>miłość → miłości</strong>,{' '}
                  <strong>powieść → powieści</strong>, <strong>nić → nici</strong>,{' '}
                  <strong>odpowiedź → odpowiedzi</strong> (ответы).
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5 text-xs text-emerald-950 space-y-1.5">
                <p className="font-bold text-emerald-900">
                  👥 Лично-мужская форма (męskoosobowy) на -e и -owie:
                </p>
                <p>
                  • <strong>Окончание -e (-ie):</strong> rodzic → <strong>rodzice</strong>, kibic →{' '}
                  <strong>kibice</strong>, nauczyciel → <strong>nauczyciele</strong>, obywatel →{' '}
                  <strong>obywatele</strong>, przyjaciel → <strong>przyjaciele</strong>, lekarz →{' '}
                  <strong>lekarze</strong>, dziennikarz → <strong>dziennikarze</strong>, żołnierz →{' '}
                  <strong>żołnierze</strong>, koszykarz → <strong>koszykarze</strong>, gracz →{' '}
                  <strong>gracze</strong>, listonosz → <strong>listonosze</strong>, gość → <strong>goście</strong>.
                </p>
                <p>
                  • <strong>Почётное окончание -owie:</strong> ojciec → <strong>ojcowie</strong>, uczeń →{' '}
                  <strong>uczniowie</strong>, konsul → <strong>konsulowie</strong>, pan → <strong>panowie</strong>.
                </p>
              </div>
            </section>
          </>
        )}
      </div>
    </dialog>
  );
}
