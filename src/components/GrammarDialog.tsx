'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { X, ShieldAlert, CheckCircle2, Sparkles, HelpCircle, Hash, BookOpen, Layers, Users, Compass, Clock } from 'lucide-react';
import { getLoadedModuleById, loadModuleById } from '@/content/modules/loader';
import { getModuleSummaryById } from '@/content/modules/manifest';
import { CourseModule } from '@/types/curriculum';
import { useAppStore } from '@/store/useAppStore';
import { CaseWheelDiagram } from '@/components/CaseWheelDiagram';

interface GrammarDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Модальное окно справочника грамматики, падежей, вопросительных слов, числительных,
 * множественного числа («Правило 10 Е»), местоимений в 5 родах и «Клиники типичных ошибок белоруса» (Error Clinic).
 * Использует нативный <dialog closedby="any"> с fallback-обработчиком клика по backdrop.
 */
export function GrammarDialog({ isOpen, onClose }: GrammarDialogProps) {
  const { selectedModuleId } = useAppStore();
  const moduleSummary = getModuleSummaryById(selectedModuleId);
  const [activeModule, setActiveModule] = useState<CourseModule | null>(
    () => getLoadedModuleById(selectedModuleId) ?? null
  );

  useEffect(() => {
    let active = true;
    const cached = getLoadedModuleById(selectedModuleId);
    if (cached) {
      setActiveModule(cached);
      return;
    }
    void loadModuleById(selectedModuleId).then((mod) => {
      if (active) setActiveModule(mod);
    });
    return () => {
      active = false;
    };
  }, [selectedModuleId]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [cheatTab, setCheatTab] = useState<
    | 'verbs_clinic'
    | 'case_wheels'
    | 'aspect_register'
    | 'cases_questions'
    | 'numerals'
    | 'plural_10e'
    | 'pronouns_5g'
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
      className="mt-auto mb-0 w-full max-w-none rounded-t-3xl rounded-b-none max-h-[90dvh] sm:m-auto sm:w-[calc(100%-2rem)] sm:max-w-3xl sm:rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-xs"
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
            Глаголы и ловушки Модуля {moduleSummary.releaseNumber}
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

          <button
            type="button"
            onClick={() => setCheatTab('pronouns_5g')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
              cheatTab === 'pronouns_5g'
                ? 'bg-red-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            Местоимения: 5 родов (ten/ci)
          </button>

          <button
            type="button"
            onClick={() => setCheatTab('case_wheels')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
              cheatTab === 'case_wheels'
                ? 'bg-red-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            Колёса падежей
          </button>

          <button
            type="button"
            onClick={() => setCheatTab('aspect_register')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
              cheatTab === 'aspect_register'
                ? 'bg-red-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Вид, 3 времени и Pan/Pani
          </button>
        </div>
      </div>

      <div className="max-h-[75dvh] space-y-6 overflow-y-auto p-4 sm:p-6 pb-safe">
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
                      <th className="sticky left-0 z-10 bg-slate-900 px-3 py-2.5">Лицо / Местоимение</th>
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
                      <td className="sticky left-0 z-10 bg-white px-3 py-2 font-bold text-slate-800">ja</td>
                      <td className="px-3 py-2 font-bold text-red-700">-ę</td>
                      <td className="px-3 py-2 font-bold text-indigo-700">-ę</td>
                      <td className="px-3 py-2 font-bold text-emerald-700">-m</td>
                      <td className="px-3 py-2 font-bold text-amber-800">-m</td>
                      <td className="px-3 py-2 font-semibold text-slate-900">jestem, -m</td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <td className="sticky left-0 z-10 bg-slate-50 px-3 py-2 font-bold text-slate-800">ty</td>
                      <td className="px-3 py-2 font-bold text-red-700">-esz</td>
                      <td className="px-3 py-2 font-bold text-indigo-700">-isz, -ysz</td>
                      <td className="px-3 py-2 font-bold text-emerald-700">-asz</td>
                      <td className="px-3 py-2 font-bold text-amber-800">-esz</td>
                      <td className="px-3 py-2 font-semibold text-slate-900">jesteś, -esz, -asz</td>
                    </tr>
                    <tr className="bg-amber-50/60">
                      <td className="sticky left-0 z-10 bg-amber-50 px-3 py-2 font-bold text-amber-950">
                        on, ona, ono, pan, pani
                      </td>
                      <td className="px-3 py-2 font-bold text-red-700">-e</td>
                      <td className="px-3 py-2 font-bold text-indigo-700">-i, -y</td>
                      <td className="px-3 py-2 font-bold text-emerald-700">-a</td>
                      <td className="px-3 py-2 font-bold text-amber-800">-e</td>
                      <td className="px-3 py-2 font-bold text-slate-900">jest, -e, -a</td>
                    </tr>
                    <tr>
                      <td className="sticky left-0 z-10 bg-white px-3 py-2 font-bold text-slate-800">my</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-my</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-my</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-my</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-my</td>
                      <td className="px-3 py-2 font-semibold text-slate-900">jesteśmy, -my</td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <td className="sticky left-0 z-10 bg-slate-50 px-3 py-2 font-bold text-slate-800">wy</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-cie</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-cie</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-cie</td>
                      <td className="px-3 py-2 font-semibold text-slate-800">-cie</td>
                      <td className="px-3 py-2 font-semibold text-slate-900">jesteście, -cie</td>
                    </tr>
                    <tr className="bg-amber-50/60">
                      <td className="sticky left-0 z-10 bg-amber-50 px-3 py-2 font-bold text-amber-950">
                        oni, one, panowie, panie, państwo
                      </td>
                      <td className="px-3 py-2 font-bold text-red-700">-ą</td>
                      <td className="px-3 py-2 font-bold text-indigo-700">-ą</td>
                      <td className="px-3 py-2 font-bold text-emerald-700">-ą</td>
                      <td className="px-3 py-2 font-bold text-amber-800">-ą</td>
                      <td className="px-3 py-2 font-bold text-slate-900">są, -ą</td>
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
                      <strong>-ą</strong> (-j- перед <strong>-ą</strong> пишется только там, где оно есть в основе:{' '}
                      <em>czytają, pracują, rozumieją</em>; но <em>piszą, mówią, robią, wiedzą</em>).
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
                      <th className="sticky left-0 z-10 bg-slate-50 px-3 py-2.5">Лицо</th>
                      <th className="px-3 py-2.5">I спр.: PRACOWAĆ (-ę/-esz)</th>
                      <th className="px-3 py-2.5">II спр.: MÓWIĆ (-ę/-isz)</th>
                      <th className="px-3 py-2.5">III спр.: MIESZKAĆ (-m/-asz)</th>
                      <th className="px-3 py-2.5">IV спр.: ROZUMIEĆ (-m/-esz)</th>
                      <th className="px-3 py-2.5">Неправ.: BYĆ / WIEDZIEĆ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="sticky left-0 z-10 bg-white px-3 py-2 font-medium text-slate-700">1 л. (ja)</td>
                      <td className="px-3 py-2">pracuj<strong>ę</strong></td>
                      <td className="px-3 py-2">mówi<strong>ę</strong></td>
                      <td className="px-3 py-2">mieszka<strong>m</strong></td>
                      <td className="px-3 py-2">rozumie<strong>m</strong></td>
                      <td className="px-3 py-2 font-semibold text-red-700">jestem / wiem</td>
                    </tr>
                    <tr>
                      <td className="sticky left-0 z-10 bg-white px-3 py-2 font-medium text-slate-700">2 л. (ty — другу)</td>
                      <td className="px-3 py-2">pracuj<strong>esz</strong></td>
                      <td className="px-3 py-2">mów<strong>isz</strong></td>
                      <td className="px-3 py-2">mieszka<strong>sz</strong></td>
                      <td className="px-3 py-2">rozumie<strong>sz</strong></td>
                      <td className="px-3 py-2 font-semibold text-red-700">jesteś / wiesz</td>
                    </tr>
                    <tr className="bg-amber-50/60">
                      <td className="sticky left-0 z-10 bg-amber-50 px-3 py-2 font-bold text-amber-900">
                        3 л. (on/ona / Pan/Pani)
                      </td>
                      <td className="px-3 py-2 font-bold text-slate-900">pracuj<strong>e</strong></td>
                      <td className="px-3 py-2 font-bold text-slate-900">mów<strong>i</strong></td>
                      <td className="px-3 py-2 font-bold text-slate-900">mieszka</td>
                      <td className="px-3 py-2 font-bold text-slate-900">rozumie</td>
                      <td className="px-3 py-2 font-bold text-red-700">jest / wie</td>
                    </tr>
                    <tr>
                      <td className="sticky left-0 z-10 bg-white px-3 py-2 font-medium text-slate-700">1 л. мн. (my)</td>
                      <td className="px-3 py-2">pracuje<strong>my</strong></td>
                      <td className="px-3 py-2">mówi<strong>my</strong></td>
                      <td className="px-3 py-2">mieszka<strong>my</strong></td>
                      <td className="px-3 py-2">rozumie<strong>my</strong></td>
                      <td className="px-3 py-2 font-semibold text-red-700">jesteśmy / wiemy</td>
                    </tr>
                    <tr>
                      <td className="sticky left-0 z-10 bg-white px-3 py-2 font-medium text-slate-700">2 л. мн. (wy — друзьям)</td>
                      <td className="px-3 py-2">pracuje<strong>cie</strong></td>
                      <td className="px-3 py-2">mówi<strong>cie</strong></td>
                      <td className="px-3 py-2">mieszka<strong>cie</strong></td>
                      <td className="px-3 py-2">rozumie<strong>cie</strong></td>
                      <td className="px-3 py-2 font-semibold text-red-700">jesteście / wiecie</td>
                    </tr>
                    <tr className="bg-amber-50/60">
                      <td className="sticky left-0 z-10 bg-amber-50 px-3 py-2 font-bold text-amber-900">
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
              <details className="rounded-xl border border-indigo-200 bg-indigo-50/70 text-xs text-indigo-950">
                <summary className="cursor-pointer select-none p-3.5 font-bold hover:bg-indigo-100/60 rounded-xl">
                  💡 Забегая вперёд (B1+): семья глагола „wiedzieć”, прошедшее время, приставки и идиомы
                </summary>
                <div className="px-3.5 pb-3.5 space-y-2">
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
                  <div className="rounded-lg border border-indigo-200 bg-white/80 p-2.5 space-y-1">
                    <p className="font-bold text-indigo-900">
                      ⏳ Czas przeszły (прошедшее время) глагола „wiedzieć” (чередование a → e в męskoosobowy):
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] sm:text-xs">
                      <div>
                        <span className="font-semibold text-slate-700">Ед. ч.:</span>{' '}
                        ja <strong>wiedziałem / wiedziałam</strong>, ty <strong>wiedziałeś / wiedziałaś</strong>,{' '}
                        on (pan) <strong>wiedział</strong> • ona (pani) <strong>wiedziała</strong> • ono{' '}
                        <strong>wiedziało</strong>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-700">Мн. ч.:</span>{' '}
                        my <strong>wiedzieliśmy / wiedziałyśmy</strong>, wy{' '}
                        <strong>wiedzieliście / wiedziałyście</strong>, oni (panowie, państwo){' '}
                        <strong>wiedzieli</strong> • one (panie) <strong>wiedziały</strong>
                      </div>
                    </div>
                  </div>
                  <p>
                    • <strong>Идиомы уровня B1/B2:</strong> <em>wiedzieć z góry</em> (знать заранее),{' '}
                    <em>to się wie</em> (само собой разумеется), <em>powiedzmy</em> (скажем),{' '}
                    <em>że tak powiem</em> (так сказать), <em>nie jest powiedziane</em> (не факт / неизвестно),{' '}
                    <em>wiedzieć, skąd wiatr wieje</em> (чуять, откуда ветер дует).
                  </p>
                </div>
              </details>
            </section>

            <section className="space-y-3">
              <h3 className="text-sm font-semibold tracking-wider text-slate-500 uppercase">
                Клиника типичных ошибок Модуля {moduleSummary.releaseNumber} (Pułapki Językowe)
              </h3>
              <div className="space-y-3">
                {!activeModule ? (
                  <p className="text-xs text-slate-500">Загрузка примеров модуля...</p>
                ) : activeModule.errorClinic.map((item, idx) => (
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
              <p className="text-xs text-slate-600">
                Мужско-личные формы вопросов <strong>jacy, którzy, czyi</strong> (для группы с мужчинами) собраны во вкладке{' '}
                <strong>«Местоимения: 5 родов»</strong>.
              </p>
            </section>

            <section className="space-y-3">
              <h3 className="text-sm font-semibold tracking-wider text-slate-500 uppercase">
                Польские имена и неочевидные уменьшительные (для общения и Wołacz)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3.5 text-rose-950 space-y-1.5">
                  <p className="font-bold text-rose-900">👩 Женские имена:</p>
                  <p>
                    <strong>Aleksandra → Ola</strong> • <strong>Joanna → Asia</strong> •{' '}
                    <strong>Małgorzata → Gosia</strong> • <strong>Katarzyna → Kasia</strong> •{' '}
                    <strong>Barbara → Basia</strong> • <strong>Zofia → Zosia</strong> •{' '}
                    <strong>Magdalena → Magda</strong>
                  </p>
                </div>
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5 text-indigo-950 space-y-1.5">
                  <p className="font-bold text-indigo-900">👨 Мужские имена:</p>
                  <p>
                    <strong>Jakub → Kuba</strong> • <strong>Wojciech → Wojtek</strong> •{' '}
                    <strong>Krzysztof → Krzysiek</strong> • <strong>Aleksander → Olek</strong> •{' '}
                    <strong>Jan → Janek / Jaś</strong> • <strong>Stanisław → Staszek</strong> •{' '}
                    <strong>Grzegorz → Grzesiek</strong>
                  </p>
                </div>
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
                    <strong>Цены, предметы и ловушка «21, 31, 101, 121»:</strong> 1{' '}
                    <em>złoty / grosz / kurtka / okno</em> (ТОЛЬКО для единицы!) • 2, 3, 4 (22–24, 32–34, 102–104){' '}
                    <em>złote / grosze / kurtki / okna</em> • <strong>5–21</strong> (включая 12–14 и ВСЕ составные числа на{' '}
                    <strong>jeden</strong>: 21, 31, 101, 121!) требуют Р.п. мн.ч.:{' '}
                    <strong>dwadzieścia jeden złotych / groszy / kurtek / okien</strong>,{' '}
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
                      <th className="px-3 py-2">złoty / grosz / dom (м.р.)</th>
                      <th className="px-3 py-2">kurtka / książka (ж.р.)</th>
                      <th className="px-3 py-2">okno (ср.р.)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-3 py-1.5 font-bold">Только 1</td>
                      <td className="px-3 py-1.5">jeden złoty / grosz / dom</td>
                      <td className="px-3 py-1.5">jedna kurtka / książka</td>
                      <td className="px-3 py-1.5">jedno okno</td>
                    </tr>
                    <tr className="bg-emerald-50/50">
                      <td className="px-3 py-1.5 font-bold text-emerald-900">2–4, 22–24, 32–34, 102–104</td>
                      <td className="px-3 py-1.5 font-semibold">dwa złote / grosze / domy</td>
                      <td className="px-3 py-1.5 font-semibold">dwie kurtki / książki</td>
                      <td className="px-3 py-1.5 font-semibold">dwa okna</td>
                    </tr>
                    <tr className="bg-red-50/50">
                      <td className="px-3 py-1.5 font-bold text-red-800">5–21, 25–31, 100, 101, 121</td>
                      <td className="px-3 py-1.5 font-bold text-red-700">pięć / 21 złotych / groszy / domów</td>
                      <td className="px-3 py-1.5 font-bold text-red-700">pięć / 21 kurtek, książek</td>
                      <td className="px-3 py-1.5 font-bold text-red-700">pięć / 21 okien</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-600">
                Примечание: для лично-мужской формы (dwóch/trzech/pięciu panów) правило «2–4» в таком виде не действует.
              </p>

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
                      <td className="px-3 py-1.5">dziewiątka / dziesiątka (разг. <strong>dycha</strong> = 10 zł)</td>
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
                      <td className="px-3 py-1.5">setka (разг. <strong>stówka</strong> = 100 zł)</td>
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
                    <tr className="bg-slate-50/70">
                      <td className="px-3 py-1.5 font-bold">2000–9000</td>
                      <td className="px-3 py-1.5">dwa–cztery tysiące, pięć–dziewięć tysięcy</td>
                      <td className="px-3 py-1.5">
                        dwutysięczny, trzytysięczny, czterotysięczny, pięciotysięczny, sześciotysięczny, siedmiotysięczny, ośmiotysięczny, dziewięciotysięczny
                      </td>
                      <td className="px-3 py-1.5">—</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-1.5 font-bold">10 000 / 100 000</td>
                      <td className="px-3 py-1.5">dziesięć tysięcy / sto tysięcy</td>
                      <td className="px-3 py-1.5">dziesięciotysięczny / stutysięczny</td>
                      <td className="px-3 py-1.5 text-xs text-slate-600">
                        примеры: 156 (sto pięćdziesiąt sześć), 1989, 2015
                      </td>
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
                      <td className="px-3 py-1.5">
                        liść → liście, garść → garście / garści, dłoń → dłonie, koń → konie, baśń → baśni / baśnie, dzień → dni / dnie (с числами только: dwa/pięć dni!), wieś → wsi / wsie
                      </td>
                    </tr>
                    <tr className="bg-amber-50/50">
                      <td className="px-3 py-1.5 font-bold text-red-700">10</td>
                      <td className="px-3 py-1.5 font-bold text-red-700">Беглая -e- и особые на -e</td>
                      <td className="px-3 py-1.5 font-medium">
                        tydzień → <strong>tygodnie</strong>, ręka → <strong>ręce</strong>, gołąb →{' '}
                        <strong>gołębie</strong>, łokieć → <strong>łokcie</strong>, paznokieć →{' '}
                        <strong>paznokcie</strong>, pieniądz → <strong>pieniądze</strong>, mebel →{' '}
                        <strong>meble</strong>, widelec → <strong>widelce</strong>, dworzec → <strong>dworce</strong>,{' '}
                        palec → <strong>palce</strong>, kwadrans → <strong>kwadranse</strong>, marchew →{' '}
                        <strong>marchwie</strong>, szansa → <strong>szanse</strong>, awans / bilans / seans →{' '}
                        <strong>-e / -y</strong>, złoty → <strong>złote</strong>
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
                  <strong>pieśń → pieśni</strong> (песни), <strong>gęś → gęsi</strong> (гуси)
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
                  <strong>kibice</strong>, złodziej → <strong>złodzieje</strong>, nauczyciel →{' '}
                  <strong>nauczyciele</strong>, obywatel → <strong>obywatele</strong>, przyjaciel →{' '}
                  <strong>przyjaciele</strong>, cieśla → <strong>cieśle</strong>, lekarz →{' '}
                  <strong>lekarze</strong>, dziennikarz → <strong>dziennikarze</strong>, murarz →{' '}
                  <strong>murarze</strong>, żołnierz → <strong>żołnierze</strong>, koszykarz →{' '}
                  <strong>koszykarze</strong>, gracz → <strong>gracze</strong>, słuchacz →{' '}
                  <strong>słuchacze</strong>, listonosz → <strong>listonosze</strong>, gość →{' '}
                  <strong>goście</strong>, przechodzień → <strong>przechodnie</strong>.
                </p>
                <p>
                  • <strong>Почётное окончание -owie:</strong> ojciec → <strong>ojcowie</strong>, uczeń →{' '}
                  <strong>uczniowie</strong>, konsul → <strong>konsulowie</strong>, pan →{' '}
                  <strong>panowie</strong>, stróż → <strong>stróże / stróżowie</strong>.
                </p>
              </div>
            </section>
          </>
        )}

        {/* ВКЛАДКА 5: МЕСТОИМЕНИЯ И ОПРЕДЕЛИТЕЛИ В 5 ФОРМАХ РОДА И ЧИСЛА */}
        {cheatTab === 'pronouns_5g' && (
          <>
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold tracking-wider text-slate-500 uppercase">
                  Местоимения и определители: 5 форм рода и числа
                </h3>
                <span className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700 border border-red-200">
                  5 rodzajów i liczb
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Во множественном числе польского языка два рода:{' '}
                <strong>niemęskoosobowy (one)</strong> — женщины, дети, животные, предметы; и{' '}
                <strong>męskoosobowy (oni)</strong> — группа людей, в которой есть хотя бы один мужчина
                (меняет окончания и согласные в основе: <em>te panie</em>, но <em>ci panowie</em>).
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-900 text-xs font-semibold text-white uppercase">
                    <tr>
                      <th className="px-2.5 py-2">#</th>
                      <th className="px-2.5 py-2">М.р. (męski)</th>
                      <th className="px-2.5 py-2">Ж.р. (żeński)</th>
                      <th className="px-2.5 py-2">Ср.р. (nijaki)</th>
                      <th className="px-2.5 py-2">Мн.ч. не-муж.-личн. (one)</th>
                      <th className="px-2.5 py-2 text-amber-300">Мн.ч. муж.-личн. (oni)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">1</td>
                      <td className="px-2.5 py-1.5">cały</td>
                      <td className="px-2.5 py-1.5">cała</td>
                      <td className="px-2.5 py-1.5">całe</td>
                      <td className="px-2.5 py-1.5">całe</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">cali</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">2</td>
                      <td className="px-2.5 py-1.5">czyj</td>
                      <td className="px-2.5 py-1.5">czyja</td>
                      <td className="px-2.5 py-1.5">czyje</td>
                      <td className="px-2.5 py-1.5">czyje</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">czyi</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">3</td>
                      <td className="px-2.5 py-1.5">czyjś</td>
                      <td className="px-2.5 py-1.5">czyjaś</td>
                      <td className="px-2.5 py-1.5">czyjeś</td>
                      <td className="px-2.5 py-1.5">czyjeś</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">czyiś</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">4</td>
                      <td className="px-2.5 py-1.5">inny</td>
                      <td className="px-2.5 py-1.5">inna</td>
                      <td className="px-2.5 py-1.5">inne</td>
                      <td className="px-2.5 py-1.5">inne</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">inni</td>
                    </tr>
                    <tr className="bg-amber-50/50">
                      <td className="px-2.5 py-1.5 font-bold">5</td>
                      <td className="px-2.5 py-1.5">jaki</td>
                      <td className="px-2.5 py-1.5">jaka</td>
                      <td className="px-2.5 py-1.5">jakie</td>
                      <td className="px-2.5 py-1.5">jakie</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">jacy</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">6</td>
                      <td className="px-2.5 py-1.5">jakiś</td>
                      <td className="px-2.5 py-1.5">jakaś</td>
                      <td className="px-2.5 py-1.5">jakieś</td>
                      <td className="px-2.5 py-1.5">jakieś</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">jacyś</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">7</td>
                      <td className="px-2.5 py-1.5">jeden</td>
                      <td className="px-2.5 py-1.5">jedna</td>
                      <td className="px-2.5 py-1.5">jedno</td>
                      <td className="px-2.5 py-1.5">jedne</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">jedni</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">8</td>
                      <td className="px-2.5 py-1.5">jedyny</td>
                      <td className="px-2.5 py-1.5">jedyna</td>
                      <td className="px-2.5 py-1.5">jedyne</td>
                      <td className="px-2.5 py-1.5">jedyne</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">jedyni</td>
                    </tr>
                    <tr className="bg-amber-50/50">
                      <td className="px-2.5 py-1.5 font-bold">9</td>
                      <td className="px-2.5 py-1.5">każdy</td>
                      <td className="px-2.5 py-1.5">każda</td>
                      <td className="px-2.5 py-1.5">każde</td>
                      <td className="px-2.5 py-1.5">wszystkie</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">wszyscy</td>
                    </tr>
                    <tr className="bg-amber-50/50">
                      <td className="px-2.5 py-1.5 font-bold">10</td>
                      <td className="px-2.5 py-1.5">który</td>
                      <td className="px-2.5 py-1.5">która</td>
                      <td className="px-2.5 py-1.5">które</td>
                      <td className="px-2.5 py-1.5">które</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">którzy</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">11</td>
                      <td className="px-2.5 py-1.5">któryś</td>
                      <td className="px-2.5 py-1.5">któraś</td>
                      <td className="px-2.5 py-1.5">któreś</td>
                      <td className="px-2.5 py-1.5">niektóre (редк. niektóreś)</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">niektórzy (редк. niektórzyś)</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">12</td>
                      <td className="px-2.5 py-1.5">mój</td>
                      <td className="px-2.5 py-1.5">moja</td>
                      <td className="px-2.5 py-1.5">moje</td>
                      <td className="px-2.5 py-1.5">moje</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">moi</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">13</td>
                      <td className="px-2.5 py-1.5">nasz</td>
                      <td className="px-2.5 py-1.5">nasza</td>
                      <td className="px-2.5 py-1.5">nasze</td>
                      <td className="px-2.5 py-1.5">nasze</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">nasi</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">14</td>
                      <td className="px-2.5 py-1.5">niejeden</td>
                      <td className="px-2.5 py-1.5">niejedna</td>
                      <td className="px-2.5 py-1.5">niejedno</td>
                      <td className="px-2.5 py-1.5">niejedne</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">niejedni</td>
                    </tr>
                    <tr className="bg-amber-50/50">
                      <td className="px-2.5 py-1.5 font-bold">15</td>
                      <td className="px-2.5 py-1.5">on</td>
                      <td className="px-2.5 py-1.5">ona</td>
                      <td className="px-2.5 py-1.5">ono</td>
                      <td className="px-2.5 py-1.5">one</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">oni</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">16</td>
                      <td className="px-2.5 py-1.5">ów (тот, оный)</td>
                      <td className="px-2.5 py-1.5">owa</td>
                      <td className="px-2.5 py-1.5">owo</td>
                      <td className="px-2.5 py-1.5">owe</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">owi</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">17</td>
                      <td className="px-2.5 py-1.5">pewien</td>
                      <td className="px-2.5 py-1.5">pewna</td>
                      <td className="px-2.5 py-1.5">pewne</td>
                      <td className="px-2.5 py-1.5">pewne</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">pewni</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">18</td>
                      <td className="px-2.5 py-1.5">sam</td>
                      <td className="px-2.5 py-1.5">sama</td>
                      <td className="px-2.5 py-1.5">samo</td>
                      <td className="px-2.5 py-1.5">same</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">sami</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">19</td>
                      <td className="px-2.5 py-1.5">swój</td>
                      <td className="px-2.5 py-1.5">swoja</td>
                      <td className="px-2.5 py-1.5">swoje</td>
                      <td className="px-2.5 py-1.5">swoje</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">swoi</td>
                    </tr>
                    <tr className="bg-amber-50/50">
                      <td className="px-2.5 py-1.5 font-bold">20</td>
                      <td className="px-2.5 py-1.5">taki</td>
                      <td className="px-2.5 py-1.5">taka</td>
                      <td className="px-2.5 py-1.5">takie</td>
                      <td className="px-2.5 py-1.5">takie</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">tacy</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">21</td>
                      <td className="px-2.5 py-1.5">taki sam</td>
                      <td className="px-2.5 py-1.5">taka sama</td>
                      <td className="px-2.5 py-1.5">takie samo</td>
                      <td className="px-2.5 py-1.5">takie same</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">tacy sami</td>
                    </tr>
                    <tr className="bg-amber-50/50">
                      <td className="px-2.5 py-1.5 font-bold">22</td>
                      <td className="px-2.5 py-1.5">tamten</td>
                      <td className="px-2.5 py-1.5">tamta</td>
                      <td className="px-2.5 py-1.5">tamto</td>
                      <td className="px-2.5 py-1.5">tamte</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">tamci</td>
                    </tr>
                    <tr className="bg-amber-50/50">
                      <td className="px-2.5 py-1.5 font-bold">23</td>
                      <td className="px-2.5 py-1.5">ten</td>
                      <td className="px-2.5 py-1.5">ta</td>
                      <td className="px-2.5 py-1.5">to</td>
                      <td className="px-2.5 py-1.5">te</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">ci</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">24</td>
                      <td className="px-2.5 py-1.5">ten sam</td>
                      <td className="px-2.5 py-1.5">ta sama</td>
                      <td className="px-2.5 py-1.5">to samo</td>
                      <td className="px-2.5 py-1.5">te same</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">ci sami</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">25</td>
                      <td className="px-2.5 py-1.5">twój</td>
                      <td className="px-2.5 py-1.5">twoja</td>
                      <td className="px-2.5 py-1.5">twoje</td>
                      <td className="px-2.5 py-1.5">twoje</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">twoi</td>
                    </tr>
                    <tr>
                      <td className="px-2.5 py-1.5 font-bold">26</td>
                      <td className="px-2.5 py-1.5">wasz</td>
                      <td className="px-2.5 py-1.5">wasza</td>
                      <td className="px-2.5 py-1.5">wasze</td>
                      <td className="px-2.5 py-1.5">wasze</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">wasi</td>
                    </tr>
                    <tr className="bg-amber-50/50">
                      <td className="px-2.5 py-1.5 font-bold">27</td>
                      <td className="px-2.5 py-1.5">wszystek (chleb)</td>
                      <td className="px-2.5 py-1.5">wszystka (woda)</td>
                      <td className="px-2.5 py-1.5">wszystko (wino)</td>
                      <td className="px-2.5 py-1.5">wszystkie (panie)</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">wszyscy (panowie)</td>
                    </tr>
                    <tr className="bg-amber-50/50">
                      <td className="px-2.5 py-1.5 font-bold">28</td>
                      <td className="px-2.5 py-1.5">żaden</td>
                      <td className="px-2.5 py-1.5">żadna</td>
                      <td className="px-2.5 py-1.5">żadne</td>
                      <td className="px-2.5 py-1.5">żadne</td>
                      <td className="px-2.5 py-1.5 font-bold text-red-700">żadni</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950 space-y-1.5">
                <p className="font-bold">
                  🔑 Закономерные чередования в мужско-личной форме (męskoosobowy):
                </p>
                <p>
                  • <strong>k → c:</strong> <em>jaki → jacy, taki → tacy</em> •{' '}
                  <strong>t → ci:</strong> <em>ten → ci, tamten → tamci</em> •{' '}
                  <strong>r → rz:</strong> <em>który → którzy</em> •{' '}
                  <strong>sz → si:</strong> <em>nasz → nasi, wasz → wasi</em> •{' '}
                  <strong>n → ni:</strong> <em>inny → inni, żaden → żadni</em>.
                </p>
                <p>
                  • В современном польском вместо редких форм <em>niektóreś / niektórzyś</em> почти всегда употребляются{' '}
                  <strong>niektóre</strong> (для <em>one</em>) и <strong>niektórzy</strong> (для <em>oni</em>).
                </p>
              </div>
            </section>
          </>
        )}

        {/* ВКЛАДКА 6: КОЛЁСА ПАДЕЖЕЙ */}
        {cheatTab === 'case_wheels' && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold tracking-wider text-slate-500 uppercase">
                Визуальная карта окончаний: 6 падежей (ед. и мн. число)
              </h3>
              <span className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700 border border-red-200">
                Колесо падежей
              </span>
            </div>

            <CaseWheelDiagram />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 text-indigo-950 space-y-1">
                <p className="font-bold">🎯 Золотая подсказка для женского рода: C = Mc</p>
                <p className="leading-relaxed">
                  Формы Дательного (<strong>komu? czemu?</strong>) и Предложного (<strong>o kim? o czym?</strong>)
                  падежей для существительных и прилагательных женского рода в единственном числе <strong>полностью совпадают</strong>:
                  <em> dobrej kobiecie — o dobrej kobiecie, nowej Polsce — w nowej Polsce</em>.
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-emerald-950 space-y-1">
                <p className="font-bold">📦 Dopełniacz множественного числа (-ów / -y / -i / -∅)</p>
                <p className="leading-relaxed">
                  <strong>-ów</strong> — твёрдый м.р. (<em>panów, rachunków, liczników</em>) •{' '}
                  <strong>-y / -i</strong> — мягкий м.р. и шипящие (<em>lekarzy, kluczy, pokoi, gości</em>) •{' '}
                  <strong>-∅ (нулевое)</strong> — ж.р. и ср.р. (<em>kobiet, osób, mieszkań, okien, zdań</em>).
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ВКЛАДКА 7: ВИД ГЛАГОЛА, 3 ВРЕМЕНИ И РЕГИСТР PAN/PANI */}
        {cheatTab === 'aspect_register' && (
          <div className="space-y-6">
            {/* 1. Сводная таблица 3 времён и вида */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold tracking-wider text-slate-500 uppercase">
                  1. Три времени и вид глагола (Aspekt niedokonany vs dokonany)
                </h3>
                <span className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700 border border-red-200">
                  czytać / przeczytać
                </span>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-900 text-xs font-semibold text-white uppercase">
                    <tr>
                      <th className="px-3 py-2.5">Время</th>
                      <th className="px-3 py-2.5">Niedokonany (процесс: czytać)</th>
                      <th className="px-3 py-2.5">Dokonany (результат: przeczytać)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-3 py-2 font-bold text-slate-800">Czas teraźniejszy (Настоящее)</td>
                      <td className="px-3 py-2 font-semibold text-indigo-700">czytam, czytasz, czytają</td>
                      <td className="px-3 py-2 text-slate-500 italic">— нет (сов. вид не бывает в настоящем)</td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <td className="px-3 py-2 font-bold text-slate-800">Czas przeszły (Прошедшее)</td>
                      <td className="px-3 py-2 font-semibold text-indigo-700">czytałem / czytałam, czytaliśmy</td>
                      <td className="px-3 py-2 font-semibold text-emerald-700">przeczytałem / przeczytałam, przeczytaliśmy</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold text-slate-800">Czas przyszły (Будущее)</td>
                      <td className="px-3 py-2">
                        <span className="font-semibold text-indigo-700">będę czytać</span>{' '}
                        <span className="text-slate-500">ИЛИ</span>{' '}
                        <span className="font-semibold text-indigo-700">będę czytał(-ła)</span>
                        <span className="block text-[11px] text-slate-500">обе формы 100% правильны!</span>
                      </td>
                      <td className="px-3 py-2">
                        <span className="font-semibold text-emerald-700">przeczytam, przeczytasz, przeczytają</span>
                        <span className="block text-[11px] text-rose-700 font-semibold">
                          Никогда не говорите «będę przeczytać»!
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3 space-y-1">
                  <p className="font-bold text-indigo-950">⏱️ Маркеры процесса (Niedokonany)</p>
                  <p className="text-indigo-900">
                    <em>Jak długo? Jak często? codziennie, zawsze, często, zwykle, cały dzień, teraz</em>
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 space-y-1">
                  <p className="font-bold text-emerald-950">✅ Маркеры результата (Dokonany)</p>
                  <p className="text-emerald-900">
                    <em>już, w końcu, wreszcie, nagle, raz, za chwilę, od razu</em>
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs text-slate-800">
                <p className="font-bold mb-1.5">10 главных видовых пар уровня A2:</p>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                  {[
                    'robić → zrobić',
                    'pisać → napisać',
                    'czytać → przeczytać',
                    'brać → wziąć',
                    'kupować → kupić',
                    'uczyć się → nauczyć się',
                    'oglądać → obejrzeć',
                    'odpoczywać → odpocząć',
                    'iść → pójść',
                    'pomagać → pomóc',
                  ].map((pair) => (
                    <span
                      key={pair}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-1 font-medium text-center"
                    >
                      {pair}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* 2. Матрица Formalnie vs Nieformalnie */}
            <section className="space-y-2.5">
              <h3 className="text-sm font-semibold tracking-wider text-slate-500 uppercase">
                2. Регистр: Formalnie (Pan/Pani/Państwo) vs Nieformalnie (ty/wy)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-900 text-white uppercase">
                    <tr>
                      <th className="px-3 py-2">Кому</th>
                      <th className="px-3 py-2">Настоящее</th>
                      <th className="px-3 py-2">Прошедшее</th>
                      <th className="px-3 py-2">Будущее</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-3 py-2 font-bold">ty (на «ты»)</td>
                      <td className="px-3 py-2">Czytasz?</td>
                      <td className="px-3 py-2">Czytałeś / Czytałaś?</td>
                      <td className="px-3 py-2">Będziesz czytać / czytał(-ła)?</td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <td className="px-3 py-2 font-bold text-red-700">Pan / Pani (1 чел. вежл.)</td>
                      <td className="px-3 py-2">Czyta Pan / Pani?</td>
                      <td className="px-3 py-2">Czytał Pan / Czytała Pani?</td>
                      <td className="px-3 py-2">Będzie Pan czytał / Pani czytała?</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold">wy (друзья / дети)</td>
                      <td className="px-3 py-2">Czytacie?</td>
                      <td className="px-3 py-2">Czytaliście / Czytałyście?</td>
                      <td className="px-3 py-2">Będziecie czytać / czytali(-ły)?</td>
                    </tr>
                    <tr className="bg-slate-50/70">
                      <td className="px-3 py-2 font-bold text-red-700">Panowie / Państwo</td>
                      <td className="px-3 py-2">Czytają Panowie / Państwo?</td>
                      <td className="px-3 py-2 font-semibold">Czytali Panowie / Państwo?</td>
                      <td className="px-3 py-2 font-semibold">Będą Państwo czytali / czytać?</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 font-bold text-rose-700">Panie (только женщины)</td>
                      <td className="px-3 py-2">Czytają Panie?</td>
                      <td className="px-3 py-2 font-semibold">Czytały Panie?</td>
                      <td className="px-3 py-2 font-semibold">Będą Panie czytały / czytać?</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 3. Возраст, temu vs za и двойное отрицание */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">
                  3. Возраст и время: <span className="text-red-700">ile lat? / temu / za</span>
                </h4>
                <ul className="space-y-1.5 text-slate-700 leading-relaxed">
                  <li>
                    <strong>Возраст (1 / 2–4 / 5–21):</strong> <em>1 rok • 2, 3, 4 lata • 5–21 lat</em>{' '}
                    (<em>Mam 24 lata</em>, <em>Mam 36 lat</em>).
                  </li>
                  <li>
                    <strong>temu (назад, ПОСЛЕ срока):</strong>{' '}
                    <em>minutę / 2 minuty / 5 minut temu; godzinę / 2 godziny / 5 godzin temu; tydzień / 2 tygodnie / 5 tygodni temu; miesiąc / 2 miesiące / 5 miesięcy temu; rok / 2 lata / 5 lat temu</em>.
                  </li>
                  <li>
                    <strong>za + Biernik (через, ДО срока):</strong>{' '}
                    <em>za minutę, za godzinę, za tydzień, za miesiąc, za dwa lata</em>.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5 space-y-2">
                <h4 className="font-bold text-rose-950 text-sm">
                  4. Отрицание: <span className="text-red-700">nikt / nic + nie + Dopełniacz</span>
                </h4>
                <p className="text-slate-700 leading-relaxed">
                  В польском языке <strong>двойное отрицание обязательно</strong>, а прямое дополнение уходит в{' '}
                  <strong>Dopełniacz</strong>:
                </p>
                <ul className="space-y-1 text-slate-800">
                  <li>
                    • <em>Kto napisał raport?</em> → <strong>Nikt nie napisał raportu.</strong>
                  </li>
                  <li>
                    • <em>Co kupiłeś w sklepie?</em> → <strong>Nic nie kupiłem.</strong>
                  </li>
                  <li>
                    • <em>Czy ktoś ma czas?</em> → <strong>Nikt nie ma czasu.</strong>
                  </li>
                </ul>
              </div>
            </section>
          </div>
        )}
      </div>
    </dialog>
  );
}
