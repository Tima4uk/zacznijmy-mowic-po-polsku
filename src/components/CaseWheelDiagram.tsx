'use client';

import React, { useState } from 'react';
import { Sparkles, AlertTriangle } from 'lucide-react';

export type CaseId =
  | 'mianownik'
  | 'dopelniacz'
  | 'celownik'
  | 'biernik'
  | 'narzednik'
  | 'miejscownik';

type GenderKey = 'm' | 'n' | 'z';

interface GenderSliceData {
  key: GenderKey;
  labelRu: string;
  labelPl: string;
  sgAdj: string;
  sgNoun: string;
  plSummary: string;
  sgExample: string;
  plExample: string;
  noteRu: string;
}

interface CaseWheelData {
  id: CaseId;
  shortTag: string;
  namePl: string;
  nameRu: string;
  questionPl: string;
  mnemonicRu: string;
  triggersRu: string;
  exceptionsRu?: string;
  genders: Record<GenderKey, GenderSliceData>;
}

const CASE_WHEELS: CaseWheelData[] = [
  {
    id: 'mianownik',
    shortTag: 'M',
    namePl: 'Mianownik',
    nameRu: 'Именительный',
    questionPl: 'kto? co?',
    mnemonicRu: 'Словарная форма: подлежащее и To jest...',
    triggersRu: 'To jest..., kim/co jest (подлежащее), словарные формы',
    exceptionsRu: 'Во мн. ч. męskoosobowy: dobrzy lekarze, młodzi studenci, nowi sąsiedzi.',
    genders: {
      m: {
        key: 'm',
        labelRu: 'Мужской (M)',
        labelPl: 'męski',
        sgAdj: '-y / -i',
        sgNoun: '-∅ / -a',
        plSummary: 'm.os: -i/-y | -i/-owie/-e',
        sgExample: 'dobry lekarz / polski kolega',
        plExample: 'dobrzy lekarze / nowe telefony',
        noteRu: 'Неодушевлённые и женские/средние предметы во мн. ч. берут -e + -y/-i/-e.',
      },
      n: {
        key: 'n',
        labelRu: 'Средний (N)',
        labelPl: 'nijaki',
        sgAdj: '-e / -ie',
        sgNoun: '-o / -e / -ę / -um',
        plSummary: '-e | -a',
        sgExample: 'nowe biuro / małe dziecko',
        plExample: 'nowe biura / duże mieszkania',
        noteRu: 'Слова на -um в ед. ч. не склоняются (muzeum), а во мн. ч. имеют -a (muzea).',
      },
      z: {
        key: 'z',
        labelRu: 'Женский (Ż)',
        labelPl: 'żeński',
        sgAdj: '-a',
        sgNoun: '-a / -i / -∅',
        plSummary: '-e | -y / -i / -e',
        sgExample: 'polska książka / miła pani',
        plExample: 'polskie książki / dobre lekcje',
        noteRu: 'После k/g всегда -ie (polskie); мягкие основы дают -e (lekcje, panie).',
      },
    },
  },
  {
    id: 'dopelniacz',
    shortTag: 'D',
    namePl: 'Dopełniacz',
    nameRu: 'Родительный',
    questionPl: 'kogo? czego?',
    mnemonicRu: 'После NIE — всегда D! (nie mam czasu)',
    triggersRu: 'nie ma / nie mam / brakuje / szukam / potrzebuję / uczę się / do, z, od, bez, dla, blisko, obok, dużo, kilka',
    exceptionsRu: 'М.р. неодуш.: -a (telefon → telefonu? Нет, owoc → owocu, czas → czasu, telefon → telefonu! Малые/конкретные предметы часто -a: chleba, biletu vs bileta — sprawdź!). Мн.ч. -∅: mieszkań, kobiet, osób; -i: pokoi, kluczy.',
    genders: {
      m: {
        key: 'm',
        labelRu: 'Мужской (M)',
        labelPl: 'męski',
        sgAdj: '-ego',
        sgNoun: '-a / -u',
        plSummary: '-ych/-ich | -ów / -y / -i',
        sgExample: 'dobrego lekarza / świeżego chleba / wolnego czasu',
        plExample: 'dobrych lekarzy / pięciu złotych / nowych kluczy',
        noteRu: 'Люди и животные в ед. ч. всегда -a; вещества, абстрактное и многие неживые — -u (czasu, cukru, czynszu).',
      },
      n: {
        key: 'n',
        labelRu: 'Средний (N)',
        labelPl: 'nijaki',
        sgAdj: '-ego',
        sgNoun: '-a',
        plSummary: '-ych/-ich | -∅ (-ń / -ów)',
        sgExample: 'nowego mieszkania / polskiego słowa',
        plExample: 'nowych mieszkań / dużych okien',
        noteRu: 'Во мн. ч. среднего рода чаще всего нулевое окончание (mieszkanie → mieszkań, okno → okien).',
      },
      z: {
        key: 'z',
        labelRu: 'Женский (Ż)',
        labelPl: 'żeński',
        sgAdj: '-ej',
        sgNoun: '-y / -i',
        plSummary: '-ych/-ich | -∅ / -i / -y',
        sgExample: 'czarnej kawy / ważnej lekcji / miłej pani',
        plExample: 'czarnych kaw / polskich książek / dobrych lekcji',
        noteRu: 'После k, g и мягких согласных пишем -i (książki, lekcji, pani); после твёрдых — -y (kawy, pracy).',
      },
    },
  },
  {
    id: 'celownik',
    shortTag: 'C',
    namePl: 'Celownik',
    nameRu: 'Дательный',
    questionPl: 'komu? czemu?',
    mnemonicRu: 'Женский род: C = Mc! (kobiecie, Polsce)',
    triggersRu: 'pomagam, dziękuję, podobam się, daję, podaję, pożyczam, mówię, życzę, przeszkadzam, dzięki, wbrew, przeciwko',
    exceptionsRu: 'Мужские односложные и родственные на -u: panu, ojcu, bratu, synowi (но!), psu, kotu, chłopcu, księdzu, światu.',
    genders: {
      m: {
        key: 'm',
        labelRu: 'Мужской (M)',
        labelPl: 'męski',
        sgAdj: '-emu',
        sgNoun: '-owi / -u',
        plSummary: '-ym/-im | -om',
        sgExample: 'dobremu lekarzowi / miłemu panu / starszemu bratu',
        plExample: 'dobrym lekarzom / nowym sąsiadom',
        noteRu: 'Базовое окончание -owi (sąsiadowi, pracownikowi); короткие исключения — -u (panu, ojcu, bratu, kotu).',
      },
      n: {
        key: 'n',
        labelRu: 'Средний (N)',
        labelPl: 'nijaki',
        sgAdj: '-emu',
        sgNoun: '-u',
        plSummary: '-ym/-im | -om',
        sgExample: 'małemu dziecku / nowemu biuru',
        plExample: 'małym dzieciom / polskim miastom',
        noteRu: 'В среднем роде всегда -emu и -u (dziecku, biuru). Во мн. ч. для ВСЕХ родов — только -om!',
      },
      z: {
        key: 'z',
        labelRu: 'Женский (Ż)',
        labelPl: 'żeński',
        sgAdj: '-ej',
        sgNoun: '-e / -i / -y (как Mc!)',
        plSummary: '-ym/-im | -om',
        sgExample: 'dobrej koleżance / miłej pani / chorej mamie',
        plExample: 'dobrym koleżankom / polskim firmom',
        noteRu: 'Золотая формула C = Mc: те же чередования, что в Предложном падеже (Polska → Polsce, koleżanka → koleżance)!',
      },
    },
  },
  {
    id: 'biernik',
    shortTag: 'B',
    namePl: 'Biernik',
    nameRu: 'Винительный',
    questionPl: 'kogo? co?',
    mnemonicRu: 'Ж.р. -ę/-ą! М.р. живой = D, неживой = M',
    triggersRu: 'mam, widzę, kupuję, lubię, robię, czytam, piszę, biorę, poproszę, przez, na (куда / на срок), o (просить о), w (дни недели)',
    exceptionsRu: 'Внимание на ж.р.: przył. -ą + сущ. -ę (czarną kawę, świeżą bułkę), НО Pani → Panią (Widzę Panią)!',
    genders: {
      m: {
        key: 'm',
        labelRu: 'Мужской (M)',
        labelPl: 'męski',
        sgAdj: 'жив: -ego | нежив: -y/-i',
        sgNoun: 'жив: -a | нежив: -∅',
        plSummary: 'm.os: =D | niem.os: =M',
        sgExample: 'widzę dobrego lekarza / kupuję nowy telefon',
        plExample: 'znam dobrych lekarzy / kupuję nowe bilety',
        noteRu: 'Мужчины и животные (одуш.) берут -ego/-a (widzę brata, psa); предметы — как Mianownik (mam nowy bilet).',
      },
      n: {
        key: 'n',
        labelRu: 'Средний (N)',
        labelPl: 'nijaki',
        sgAdj: '-e / -ie',
        sgNoun: '-o / -e / -ę',
        plSummary: '-e | -a',
        sgExample: 'wynajmuję nowe mieszkanie / piję zimne piwo',
        plExample: 'sprzątam duże okna / oglądam polskie zdjęcia',
        noteRu: 'В среднем роде Biernik ВСЕГДА совпадает с Mianownik (и в ед., и во мн. числе)!',
      },
      z: {
        key: 'z',
        labelRu: 'Женский (Ż)',
        labelPl: 'żeński',
        sgAdj: '-ą',
        sgNoun: '-ę (Pani → Panią)',
        plSummary: '-e | -y / -i / -e',
        sgExample: 'piję czarną kawę / czekam na miłą panią',
        plExample: 'kupuję świeże bułki / czytam polskie książki',
        noteRu: 'Не путайте окончания: прилагательное заканчивается на -ą, а существительное на -ę (długą umowę).',
      },
    },
  },
  {
    id: 'narzednik',
    shortTag: 'N',
    namePl: 'Narzędnik',
    nameRu: 'Творительный',
    questionPl: '(z) kim? (z) czym?',
    mnemonicRu: 'Профессия без предлога: jestem programistą',
    triggersRu: 'jestem / zostałem (профессия/роль), zajmuję się, interesuję się, jadę (транспорт), przed, nad, pod, za, między, z',
    exceptionsRu: 'Неправильные во мн. ч.: dziećmi, ludźmi, braćmi, przyjaciółmi, pieniędzmi.',
    genders: {
      m: {
        key: 'm',
        labelRu: 'Мужской (M)',
        labelPl: 'męski',
        sgAdj: '-ym / -im',
        sgNoun: '-em / -iem',
        plSummary: '-ymi/-imi | -ami (-mi)',
        sgExample: 'dobrym programistą / szybkim pociągiem',
        plExample: 'dobrymi sąsiadami / nowymi ludźmi',
        noteRu: 'Слова вроде dentysta, programista, mężczyzna берут -ą (jestem dobrym programistą), остальные м.р. — -em.',
      },
      n: {
        key: 'n',
        labelRu: 'Средний (N)',
        labelPl: 'nijaki',
        sgAdj: '-ym / -im',
        sgNoun: '-em / -iem',
        plSummary: '-ymi/-imi | -ami',
        sgExample: 'małym dzieckiem / dużym oknem',
        plExample: 'małymi dziećmi / nowymi mieszkaniami',
        noteRu: 'После k/g пишем -im/-iem (polskim słowem, wysokim drzewem).',
      },
      z: {
        key: 'z',
        labelRu: 'Женский (Ż)',
        labelPl: 'żeński',
        sgAdj: '-ą',
        sgNoun: '-ą',
        plSummary: '-ymi/-imi | -ami',
        sgExample: 'dobrą lekarką / gorącą herbatą',
        plExample: 'dobrymi lekarkami / polskimi książkami',
        noteRu: 'Самый ровный падеж для женского рода: и прилагательное, и существительное в ед. ч. имеют -ą!',
      },
    },
  },
  {
    id: 'miejscownik',
    shortTag: 'Mc',
    namePl: 'Miejscownik',
    nameRu: 'Предложный',
    questionPl: 'o kim? o czym? gdzie?',
    mnemonicRu: 'НИКОГДА без предлога! (w, na, o, przy, po)',
    triggersRu: 'w (we), na, o, przy, po — только с предлогом!',
    exceptionsRu: 'Исключения без чередований / особые формы: w domu, w sklepie, na dworze, w panu, o synu.',
    genders: {
      m: {
        key: 'm',
        labelRu: 'Мужской (M)',
        labelPl: 'męski',
        sgAdj: '-ym / -im',
        sgNoun: '-e / -u',
        plSummary: '-ych/-ich | -ach',
        sgExample: 'w nowym sklepie / w dużym banku / w tym domu',
        plExample: 'w nowych sklepach / o polskich lekarzach',
        noteRu: 'После k, g, ch, c и мягких — -u (w banku, w pokoju); после твёрдых — -e с чередованием (sklep → w sklepie).',
      },
      n: {
        key: 'n',
        labelRu: 'Средний (N)',
        labelPl: 'nijaki',
        sgAdj: '-ym / -im',
        sgNoun: '-e / -u',
        plSummary: '-ych/-ich | -ach',
        sgExample: 'w małym mieście / w nowym biurze / w mieszkaniu',
        plExample: 'w polskich miastach / w nowych biurach',
        noteRu: 'Средний род работает точно так же, как мужской: r→rz (biuro→w biurze), st→ści (miasto→w mieście), -ie/-ni→-u (w mieszkaniu).',
      },
      z: {
        key: 'z',
        labelRu: 'Женский (Ż)',
        labelPl: 'żeński',
        sgAdj: '-ej',
        sgNoun: '-e / -i / -y (= Celownik!)',
        plSummary: '-ych/-ich | -ach',
        sgExample: 'w pięknej Polsce / na poczcie / w nowoczesnej aptece',
        plExample: 'w polskich firmach / na nowych lekcjach',
        noteRu: 'Чередования в ж.р.: k→c (apteka→w aptece), g→dz (droga→na drodze), r→rz, t→ci (poczta→na poczcie).',
      },
    },
  },
];

const SECTOR_GEOMETRY: Array<{
  key: GenderKey;
  startDeg: number;
  endDeg: number;
  midDeg: number;
  fillInner: string;
  fillInnerActive: string;
  fillOuter: string;
  stroke: string;
  badge: string;
}> = [
  {
    key: 'm',
    startDeg: -90,
    endDeg: 30,
    midDeg: -30,
    fillInner: '#dbeafe',
    fillInnerActive: '#93c5fd',
    fillOuter: '#eff6ff',
    stroke: '#3b82f6',
    badge: 'M',
  },
  {
    key: 'n',
    startDeg: 30,
    endDeg: 150,
    midDeg: 90,
    fillInner: '#fef3c7',
    fillInnerActive: '#fcd34d',
    fillOuter: '#fffbeb',
    stroke: '#d97706',
    badge: 'N',
  },
  {
    key: 'z',
    startDeg: 150,
    endDeg: 270,
    midDeg: 210,
    fillInner: '#fce7f3',
    fillInnerActive: '#f9a8d4',
    fillOuter: '#fdf2f8',
    stroke: '#db2777',
    badge: 'Ż',
  },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createAnnularSectorPath(
  cx: number,
  cy: number,
  rInner: number,
  rOuter: number,
  startDeg: number,
  endDeg: number
): string {
  const p1 = polarToCartesian(cx, cy, rOuter, startDeg);
  const p2 = polarToCartesian(cx, cy, rOuter, endDeg);
  const p3 = polarToCartesian(cx, cy, rInner, endDeg);
  const p4 = polarToCartesian(cx, cy, rInner, startDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return [
    `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`,
    `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
    `L ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`,
    `A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x.toFixed(1)} ${p4.y.toFixed(1)}`,
    'Z',
  ].join(' ');
}

export function CaseWheelDiagram() {
  const [selectedCaseId, setSelectedCaseId] = useState<CaseId>('celownik');
  const [selectedGender, setSelectedGender] = useState<GenderKey>('m');

  const activeCase =
    CASE_WHEELS.find((c) => c.id === selectedCaseId) ?? CASE_WHEELS[0];
  const activeGender = activeCase.genders[selectedGender];

  return (
    <div className="space-y-4">
      {/* Переключатель 6 падежей */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Выбор падежа">
        {CASE_WHEELS.map((c) => {
          const isActive = c.id === activeCase.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCaseId(c.id)}
              className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition-colors border ${
                isActive
                  ? 'border-red-600 bg-red-600 text-white shadow-2xs'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span className="opacity-75 mr-1">{c.shortTag}:</span>
              {c.namePl}
            </button>
          );
        })}
      </div>

      {/* Интерактивное колесо + карточка выбранного рода */}
      <div className="grid grid-cols-1 md:grid-cols-[310px_1fr] gap-4 items-center">
        <div className="flex flex-col items-center">
          <svg
            viewBox="0 0 360 360"
            className="w-full max-w-[300px] h-auto select-none"
            role="img"
            aria-label={`Колесо падежа ${activeCase.namePl} (${activeCase.nameRu})`}
          >
            {/* Внешнее кольцо — Liczba mnoga */}
            {SECTOR_GEOMETRY.map((sec) => {
              const g = activeCase.genders[sec.key];
              const isSelected = selectedGender === sec.key;
              const pos = polarToCartesian(180, 180, 144, sec.midDeg);
              return (
                <g
                  key={`outer-${sec.key}`}
                  onClick={() => setSelectedGender(sec.key)}
                  className="cursor-pointer"
                >
                  <path
                    d={createAnnularSectorPath(180, 180, 120, 168, sec.startDeg, sec.endDeg)}
                    fill={sec.fillOuter}
                    stroke={isSelected ? sec.stroke : '#cbd5e1'}
                    strokeWidth={isSelected ? 2.5 : 1}
                  />
                  <text
                    x={pos.x}
                    y={pos.y - 5}
                    textAnchor="middle"
                    fill="#475569"
                    fontSize="9"
                    fontWeight="700"
                  >
                    LM ({sec.badge})
                  </text>
                  <text
                    x={pos.x}
                    y={pos.y + 8}
                    textAnchor="middle"
                    fill="#0f172a"
                    fontSize="10.5"
                    fontWeight="800"
                  >
                    {g.plSummary}
                  </text>
                </g>
              );
            })}

            {/* Внутреннее кольцо — Liczba pojedyncza */}
            {SECTOR_GEOMETRY.map((sec) => {
              const g = activeCase.genders[sec.key];
              const isSelected = selectedGender === sec.key;
              const pos = polarToCartesian(180, 180, 88, sec.midDeg);
              return (
                <g
                  key={`inner-${sec.key}`}
                  onClick={() => setSelectedGender(sec.key)}
                  className="cursor-pointer"
                >
                  <path
                    d={createAnnularSectorPath(180, 180, 56, 120, sec.startDeg, sec.endDeg)}
                    fill={isSelected ? sec.fillInnerActive : sec.fillInner}
                    stroke={isSelected ? sec.stroke : '#94a3b8'}
                    strokeWidth={isSelected ? 2.5 : 1}
                  />
                  <text
                    x={pos.x}
                    y={pos.y - 10}
                    textAnchor="middle"
                    fill="#0f172a"
                    fontSize="10"
                    fontWeight="800"
                  >
                    {sec.badge} (ед.ч.)
                  </text>
                  <text
                    x={pos.x}
                    y={pos.y + 4}
                    textAnchor="middle"
                    fill="#1e293b"
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    {g.sgAdj}
                  </text>
                  <text
                    x={pos.x}
                    y={pos.y + 18}
                    textAnchor="middle"
                    fill="#991b1b"
                    fontSize="11.5"
                    fontWeight="800"
                  >
                    {g.sgNoun}
                  </text>
                </g>
              );
            })}

            {/* Центральный круг */}
            <circle
              cx="180"
              cy="180"
              r="53"
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth="3"
            />
            <text
              x="180"
              y="168"
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="13"
              fontWeight="800"
            >
              {activeCase.namePl}
            </text>
            <text
              x="180"
              y="184"
              textAnchor="middle"
              fill="#fca5a5"
              fontSize="11"
              fontWeight="700"
            >
              {activeCase.questionPl}
            </text>
            <text
              x="180"
              y="200"
              textAnchor="middle"
              fill="#cbd5e1"
              fontSize="9.5"
              fontWeight="600"
            >
              {activeCase.nameRu}
            </text>
          </svg>

          <p className="text-[11px] text-slate-500 text-center -mt-1">
            Нажмите на сектор <strong>M</strong>, <strong>N</strong> или <strong>Ż</strong>, чтобы разобрать примеры
          </p>
        </div>

        {/* Детальная карточка выбранного падежа и рода */}
        <div className="space-y-3">
          <div className="rounded-xl border border-red-200 bg-red-50/70 p-3.5 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-900">
                <Sparkles className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                {activeCase.mnemonicRu}
              </span>
              <span className="rounded-lg bg-white px-2 py-0.5 text-[11px] font-bold text-slate-700 border border-red-200">
                {activeCase.shortTag}: {activeCase.questionPl}
              </span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              <strong>Когда включается:</strong> {activeCase.triggersRu}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5 shadow-2xs">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
              <span className="text-xs font-extrabold uppercase tracking-wide text-slate-800">
                {activeGender.labelRu} ({activeGender.labelPl})
              </span>
              <div className="flex gap-1">
                {(['m', 'n', 'z'] as GenderKey[]).map((gk) => (
                  <button
                    key={gk}
                    type="button"
                    onClick={() => setSelectedGender(gk)}
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold transition-colors ${
                      selectedGender === gk
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {gk === 'z' ? 'Ż' : gk.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
                <p className="text-[11px] font-bold text-slate-500 uppercase">
                  Ед. число (L. poj.)
                </p>
                <p className="mt-0.5 font-bold text-slate-900">
                  Прил. <span className="text-indigo-700">{activeGender.sgAdj}</span> + Сущ.{' '}
                  <span className="text-red-700">{activeGender.sgNoun}</span>
                </p>
                <p className="mt-1 text-slate-700 italic">{activeGender.sgExample}</p>
              </div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
                <p className="text-[11px] font-bold text-slate-500 uppercase">
                  Мн. число (L. mn.)
                </p>
                <p className="mt-0.5 font-bold text-slate-900">
                  {activeGender.plSummary}
                </p>
                <p className="mt-1 text-slate-700 italic">{activeGender.plExample}</p>
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">{activeGender.noteRu}</p>
          </div>

          {activeCase.exceptionsRu && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950 flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong>Важные исключения:</strong> {activeCase.exceptionsRu}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
