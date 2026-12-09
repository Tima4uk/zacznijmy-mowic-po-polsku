import { CEFRLevel } from '@/types/curriculum';

export interface LessonSummary {
  id: string;
  number: string;
  titlePl: string;
  titleRu: string;
  estimatedMinutes: number;
  exerciseCount: number;
}

export interface ModuleSummary {
  id: string;
  releaseNumber: number;
  level: CEFRLevel;
  titlePl: string;
  titleRu: string;
  subtitleRu: string;
  learningGoalsRu: string[];
  lessons: LessonSummary[];
  vocabIds: string[];
  quest: {
    id: string;
    title: string;
    descriptionRu: string;
  };
  finalTest: {
    id: string;
    passingScorePercent: number;
    exerciseCount: number;
  };
}

export const MODULE_SUMMARIES: ModuleSummary[] = [
  {
    id: 'mod-a0-01',
    releaseNumber: 1,
    level: 'A0',
    titlePl: 'Pierwszy dzień w Polsce: Wymowa, Pan/Pani i dane osobowe',
    titleRu: 'Первый день в Польше: произношение, формула Pan/Pani и визит в ужонд',
    subtitleRu:
      'Снимаем языковой барьер: учимся читать без акцента, избегаем главных калек белоруса и подаём заявление на номер PESEL в Urząd Miasta.',
    learningGoalsRu: [
      'Безошибочно ставить ударение на предпоследний слог и различать твёрдые шипящие (sz, cz, rz/ż) и мягкие среднеязычные (ś, ć, ź, dź).',
      'Обращаться к незнакомым людям в Польше через конструкцию Pan / Pani / Państwo + глагол в 3-м лице (вместо ошибочного «Czy wy mówicie...»).',
      'Спрягать фундаментальные глаголы być (быть), mieć (иметь) и mieszkać (жить) в настоящем времени.',
      'Распознавать 6 опасных «ложных друзей переводчика» (sklep, jutro, tydzień, parter, pierwsze piętro, owoce).',
      'Заполнить анкету на PESEL и пройти диалог у окошка в Urząd Miasta.',
    ],
    lessons: [
      {
        id: 'les-a0-01-1',
        number: '1.1',
        titlePl: 'Kod polskiej wymowy i pułapki słowiańskie',
        titleRu: 'Код польского произношения и главные ловушки белоруса',
        estimatedMinutes: 13,
        exerciseCount: 7,
      },
      {
        id: 'les-a0-01-2',
        number: '1.2',
        titlePl: 'Formuła grzecznościowa Pan / Pani i czasownik BYĆ',
        titleRu: 'Главная ошибка славян: почему нельзя говорить «Wy» незнакомому поляку',
        estimatedMinutes: 13,
        exerciseCount: 7,
      },
      {
        id: 'les-a0-01-3',
        number: '1.3',
        titlePl: 'W Urzędzie Miasta: Wniosek o numer PESEL i dane osobowe',
        titleRu: 'В Urząd Miasta: диалог у окошка и подача заявления на PESEL',
        estimatedMinutes: 16,
        exerciseCount: 7,
      },
    ],
    vocabIds: [
      'voc-a0-01',
      'voc-a0-02',
      'voc-a0-03',
      'voc-a0-04',
      'voc-a0-05',
      'voc-a0-06',
      'voc-a0-07',
      'voc-a0-08',
      'voc-a0-09',
      'voc-a0-10',
      'voc-a0-11',
      'voc-a0-12',
    ],
    quest: {
      id: 'quest-a0-01',
      title: 'Миссия: Получи номер PESEL в Urząd Miasta',
      descriptionRu:
        'Вы пришли в городской ужонд. Пройдите 3 этапа: выберите правильный талон в терминале очереди, ответьте инспектору без ошибок в вежливом регистре Pan/Pani и проверьте бланк перед подписью.',
    },
    finalTest: {
      id: 'test-a0-01',
      passingScorePercent: 80,
      exerciseCount: 6,
    },
  },
  {
    id: 'mod-a1-01',
    releaseNumber: 2,
    level: 'A1',
    titlePl: 'Kim jesteś i skąd pochodzisz? Czas teraźniejszy i Narzędnik',
    titleRu:
      'Кто ты и чем занимаешься? Настоящее время глаголов и Творительный падеж (Narzędnik)',
    subtitleRu:
      'Знакомимся с соседями и коллегами: учимся спрягать глаголы (-am/-asz, -ę/-esz, -ować -> -uję), называть свою профессию и национальность в Narzędnik и избегать ловушек со словами zawód, pensja и dywan.',
    learningGoalsRu: [
      'Свободно спрягать глаголы в настоящем времени по окончаниям (-ę/-esz, -ę/-isz, -m/-asz, -m/-esz), включая важную группу глаголов на -ować (pracować -> pracuję, kupować -> kupuję).',
      'Образовывать Творительный падеж (Narzędnik: kim? czym?) для мужского и женского рода единственного числа.',
      'Понимать разницу между конструкциями «To jest programista» (Mianownik) и «On jest programistą / Jestem Białorusinem» (Narzędnik).',
      'Использовать глаголы с управлением Narzędnik: interesować się (интересоваться чем-л.) и zajmować się (заниматься чем-л.).',
      'Обезвредить ложные друзья второго модуля: zawód (профессия, не завод), pensja (зарплата, не пенсия), dywan (ковёр, не диван).',
    ],
    lessons: [
      {
        id: 'les-a1-01-1',
        number: '2.1',
        titlePl: 'Czas teraźniejszy: koniugacja -am/-asz oraz -ę/-esz (-ować -> -uję)',
        titleRu: 'Настоящее время: как работают польские глаголы и секрет суффикса -ować',
        estimatedMinutes: 26,
        exerciseCount: 16,
      },
      {
        id: 'les-a1-01-2',
        number: '2.2',
        titlePl: 'Narzędnik (Kim jesteś? Czym się zajmujesz?) — Narodowość i zawód',
        titleRu: 'Творительный падеж (Narzędnik): называем национальность, профессию и интересы',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a1-01-3',
        number: '2.3',
        titlePl: 'Na klatce schodowej: rozmowa z sąsiadem, dom i zainteresowania',
        titleRu: 'В подъезде: знакомство с соседом, обустройство квартиры и интересы',
        estimatedMinutes: 16,
        exerciseCount: 7,
      },
    ],
    vocabIds: [
      'voc-a1-01',
      'voc-a1-02',
      'voc-a1-03',
      'voc-a1-04',
      'voc-a1-05',
      'voc-a1-06',
      'voc-a1-07',
      'voc-a1-08',
      'voc-a1-09',
      'voc-a1-10',
      'voc-a1-11',
      'voc-a1-12',
    ],
    quest: {
      id: 'quest-a1-01',
      title: 'Миссия: Знакомство с домоуправлением (Wspólnota Mieszkaniowa) и соседом',
      descriptionRu:
        'Вы въехали в дом. Познакомьтесь с соседкой пани Анной, расскажите, кто вы по профессии, и объясните курьеру мебельного магазина, куда занести диван и ковёр.',
    },
    finalTest: {
      id: 'test-a1-01',
      passingScorePercent: 80,
      exerciseCount: 6,
    },
  },
  {
    id: 'mod-a1-02',
    releaseNumber: 3,
    level: 'A1',
    titlePl: 'Liczebniki, ceny, godziny, Biernik i słowa pytające',
    titleRu: 'Числа, цены, часы, Винительный падеж (Biernik) и вопросительные слова',
    subtitleRu:
      'Учимся называть цены в злотых (1 złoty / 2 złote / 5 złotych), время и даты (dwudziesty pierwszy), использовать слова типа dwójka/ósemka, ставить дополнения в Biernik и точно задавать вопросы (Gdzie / Dokąd / Którędy / Jaki / Który).',
    learningGoalsRu: [
      'Считать от 0 до 1 000 000 без ошибок в написании (dwanaście, piętnaście, czterdzieści, pięćdziesiąt, osiemdziesiąt) и правильно сочетать числа со словом złoty / tysiąc',
      'Образовывать порядковые числительные (pierwszy, drugi, trzeci, dwunasty, dwudziesty pierwszy) для времени на часах, этажей и дат, а также понимать существительные jedynka, dwójka, ósemka, zerówka',
      'Использовать Винительный падеж (Biernik: Kogo? Co?) при заказе в кафе и покупках в магазине (poproszę czarną kawę i świeży chleb)',
      'Различать вопросительные слова Gdzie? (где?) vs Dokąd? (куда?) vs Którędy? (какой дорогой?), Dlaczego? (почему?) vs Po co? (зачем?), Jaki? (какой по качеству?) vs Który? (который по счёту?)',
    ],
    lessons: [
      {
        id: 'les-a1-02-1',
        number: '3.1',
        titlePl: 'Ile to kosztuje? Liczebniki główne, ceny w złotych i Biernik',
        titleRu: 'Сколько это стоит? Количественные числительные, злотые и Винительный падеж (Biernik)',
        estimatedMinutes: 14,
        exerciseCount: 8,
      },
      {
        id: 'les-a1-02-2',
        number: '3.2',
        titlePl: 'Która jest godzina? Liczebniki porządkowe i rzeczowniki (dwójka, ósemka)',
        titleRu: 'Который час? Порядковые числительные, даты и слова dwójka / ósemka',
        estimatedMinutes: 13,
        exerciseCount: 7,
      },
      {
        id: 'les-a1-02-3',
        number: '3.3',
        titlePl: 'Słowa pytające i 7 przypadków: Gdzie, Dokąd, Którędy, Jaki czy Który?',
        titleRu: 'Вопросительные слова и 7 падежей: Gdzie, Dokąd, Którędy, Jaki или Który?',
        estimatedMinutes: 16,
        exerciseCount: 7,
      },
    ],
    vocabIds: [
      'voc-a1-02-kosztowac',
      'voc-a1-02-zloty',
      'voc-a1-02-pietnascie',
      'voc-a1-02-czterdziesci',
      'voc-a1-02-osiemdziesiat',
      'voc-a1-02-dwudziesty-pierwszy',
      'voc-a1-02-osemka',
      'voc-a1-02-dokad',
      'voc-a1-02-ktoredy',
      'voc-a1-02-po-ile',
      'voc-a1-02-ktory',
      'voc-a1-02-czyj',
    ],
    quest: {
      id: 'quest-a1-02',
      title: 'Миссия 3: Утренняя покупка в пекарне и путь на вокзал',
      descriptionRu:
        'Купите завтрак в польской пекарне, проверьте цену в злотых, узнайте у прохожего дорогу на вокзал и время отправления трамвая №8 (ósemka).',
    },
    finalTest: {
      id: 'test-a1-02',
      passingScorePercent: 80,
      exerciseCount: 6,
    },
  },
  {
    id: 'mod-a1-03',
    releaseNumber: 4,
    level: 'A1',
    titlePl: 'Czego nie ma i czego szukasz? Dopełniacz w aptece, sklepie i urzędzie',
    titleRu: 'Чего нет и что вы ищете? Родительный падеж (Dopełniacz) в аптеке, магазине и ужонде',
    subtitleRu:
      'Осваиваем самый частотный падеж польского языка — Dopełniacz (Kogo? Czego?): обязательную замену падежа после отрицания (nie mam czasu, nie piję kawy), глаголы szukać / potrzebować / uczyć się, предлоги do / z / bez / blisko и проверку недостающих документов в ужонде (brakuje podpisu).',
    learningGoalsRu: [
      'Автоматически переключаться с Винительного падежа (Biernik) на Родительный (Dopełniacz) после любого отрицания: Mam kawę i bilet → Nie mam kawy i biletu',
      'Правильно использовать глаголы, управляющие Родительным падежом: szukać (pracy), potrzebować (zaświadczenia), uczyć się (języka polskiego), brakować (podpisu)',
      'Строить фразы с предлогами направления и места do, z, od, bez, obok, blisko (idę do lekarza, wracam z pracy, kawa bez cukru, blisko dworca)',
      'Понимать требования инспектора в ужонде и фармацевта в аптеке, когда чего-то нет в наличии (nie ma tego leku) или не хватает документа (brakuje załącznika)',
    ],
    lessons: [
      {
        id: 'les-a1-03-1',
        number: '4.1',
        titlePl: 'Mam czas, ale nie mam czasu: Dopełniacz po przeczeniu i czasownikach',
        titleRu: 'У меня есть время, но нет времени: Dopełniacz после отрицания и глаголов',
        estimatedMinutes: 13,
        exerciseCount: 7,
      },
      {
        id: 'les-a1-03-2',
        number: '4.2',
        titlePl: 'Do pracy, z urzędu, bez cukru: przyimki z Dopełniaczem i konstrukcja „Nie ma”',
        titleRu: 'На работу, из ужонда, без сахара: предлоги с Dopełniaczem и конструкция «Nie ma»',
        estimatedMinutes: 13,
        exerciseCount: 7,
      },
      {
        id: 'les-a1-03-3',
        number: '4.3',
        titlePl: 'W urzędzie: czego brakuje we wniosku? (Brakuje podpisu i załącznika)',
        titleRu: 'В ужонде: чего не хватает в заявлении? (Brakuje podpisu i załącznika)',
        estimatedMinutes: 16,
        exerciseCount: 7,
      },
    ],
    vocabIds: [
      'voc-a1-03-potrzebowac',
      'voc-a1-03-uczyc-sie',
      'voc-a1-03-brakowac',
      'voc-a1-03-nie-ma',
      'voc-a1-03-czas',
      'voc-a1-03-pomoc',
      'voc-a1-03-bez',
      'voc-a1-03-blisko',
      'voc-a1-03-obok',
      'voc-a1-03-kopia',
      'voc-a1-03-lek',
      'voc-a1-03-duzo',
    ],
    quest: {
      id: 'quest-a1-03',
      title: 'Миссия 4: Донесение документов в ужонд и визит в аптеку',
      descriptionRu:
        'Узнайте у инспектора, какого документа не хватает в вашем деле, сделайте ксерокопию рядом с ужондом и купите лекарство по дороге домой.',
    },
    finalTest: {
      id: 'test-a1-03',
      passingScorePercent: 80,
      exerciseCount: 6,
    },
  },
  {
    id: 'mod-a1-04',
    releaseNumber: 5,
    level: 'A1',
    titlePl: 'Gdzie mieszkasz? Miejscownik, DOKĄD vs GDZIE i komunikacja miejska',
    titleRu: 'Где мы живём и ездим? Предложный падеж (Miejscownik), DOKĄD vs GDZIE и транспорт',
    subtitleRu:
      'Осваиваем Предложный падеж (Miejscownik: o kim? o czym? gdzie?) со всеми чередованиями согласных (Polska → w Polsce, biuro → w biurze), 5-строчную матрицу DOKĄD? vs GDZIE? (do/w, na/na, nad morze/nad morzem, na dworzec, na Białoruś), спряжение jechać и iść и покупку билетов PKP / ZTM.',
    learningGoalsRu: [
      'Безошибочно образовывать Miejscownik с предлогами w, na, o, przy — включая чередования согласных (Polska → w Polsce, miasto → w mieście, biuro → w biurze), исключение w domu и форму we Wrocławiu',
      'Различать направление (DOKĄD?) и местонахождение (GDZIE?) по 5-строчной матрице: do/u, do/w, na/na (включая na dworzec, na pocztę, na Białoruś), w/w и nad + Biernik / nad + Narzędnik',
      'Спрягать глаголы движения jechać (jadę, jedziesz, jadą — не путать с jedzą!) и iść (idę, idziesz, idą) и называть транспорт в Творительном падеже без предлога (jadę pociągiem, tramwajem)',
      'Покупать билет в кассе PKP Intercity (połączenie bezpośrednie, miejsce przy oknie, peron/tor) и пользоваться городским транспортом (skasować bilet w kasowniku)',
    ],
    lessons: [
      {
        id: 'les-a1-04-1',
        number: '5.1',
        titlePl: 'W Polsce, w biurze i w domu: Miejscownik (Gdzie? O kim? O czym?) i wymiany spółgłosek',
        titleRu: 'В Польше, в офисе и дома: Предложный падеж (Miejscownik) и чередования согласных',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a1-04-2',
        number: '5.2',
        titlePl: 'DOKĄD jedziesz i GDZIE jesteś? Przyimki do/w, na/na, nad oraz czasowniki jechać i iść',
        titleRu: 'Куда едешь и где находишься? Матрица DOKĄD? vs GDZIE? и глаголы jechać / iść',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a1-04-3',
        number: '5.3',
        titlePl: 'Na dworcu PKP i w autobusie: zakup biletu, przesiadka i orientacja w mieście',
        titleRu: 'На вокзале PKP и в городском транспорте: покупка билета, пересадка и дорога',
        estimatedMinutes: 16,
        exerciseCount: 7,
      },
    ],
    vocabIds: [
      'voc-a1-04-jechac',
      'voc-a1-04-isc',
      'voc-a1-04-polaczenie',
      'voc-a1-04-przesiadka',
      'voc-a1-04-peron',
      'voc-a1-04-rozklad',
      'voc-a1-04-kasownik',
      'voc-a1-04-ulgowy',
      'voc-a1-04-kierunek',
      'voc-a1-04-rondo',
      'voc-a1-04-poczta',
      'voc-a1-04-biuro',
    ],
    quest: {
      id: 'quest-a1-04',
      title: 'Миссия 5: Вокзал PKP Intercity и поездка на автобусе в аэропорт',
      descriptionRu:
        'Купите билет до Кракова в кассе вокзала, уточните на остановке правила компостирования билета в городском автобусе и расскажите о планах на море.',
    },
    finalTest: {
      id: 'test-a1-04',
      passingScorePercent: 80,
      exerciseCount: 6,
    },
  },
  {
    id: 'mod-a1-05',
    releaseNumber: 6,
    level: 'A1',
    titlePl: 'Co robiłeś wczoraj? Czas przeszły + Egzamin A1',
    titleRu: 'Вчера и раньше: Прошедшее время + Рубежный экзамен A1',
    subtitleRu:
      'Осваиваем польское прошедшее время (Czas przeszły) во всех родах и лицах (-łem/-łam, -liśmy/-łyśmy), правило 3-го слога при ударении, чередования (miałem/mieliśmy, wziąłem/wzięliśmy, poszedłem/poszłam), маркеры времени (... temu, w zeszłym tygodniu) и сдаём итоговый срез уровня A1.',
    learningGoalsRu: [
      'Свободно спрягать польские глаголы в прошедшем времени с личными окончаниями (-łem/-łam, -łeś/-łaś, -liśmy/-łyśmy) — без типичной русской ошибки безличного «ja pracował»',
      'Различать мужско-личный род (oni byli / mieli) и женско-вещный род (one były / miały) во множественном числе, правильно ставить ударение на 3-й слог с конца в формах my/wy',
      'Безошибочно употреблять глаголы с чередованиями и исключения (mieć → miałem/mieliśmy, wziąć → wziąłem/wzięłam, iść → szedłem/szłam, pójść → poszedłem/poszłam, móc → mogłem/mogłam, znaleźć → znalazłem/znalazłam)',
      'Рассказывать о переезде в Польшу с маркерами времени (dwa lata temu — «temu» всегда ПОСЛЕ срока!) и уверенно закрыть рубежный экзамен A1',
    ],
    lessons: [
      {
        id: 'les-a1-05-1',
        number: '6.1',
        titlePl: 'Byłem, byłam, byliśmy: Czas przeszły czasowników regularnych i czasownika BYĆ',
        titleRu: 'Был, была, были: Прошедшее время регулярных глаголов и глагола BYĆ',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a1-05-2',
        number: '6.2',
        titlePl: 'Miałem, szedłem, poszłam: wymiany e↔a, ó↔o i główne wyjątki',
        titleRu: 'Имел, шёл, пошла: чередования и главные исключения прошедшего времени',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a1-05-3',
        number: '6.3',
        titlePl: 'Jak przeprowadziliśmy się do Polski? Dwa lata temu i podsumowanie A1',
        titleRu: 'Как мы переехали в Польшу? Маркеры времени и итоги уровня A1',
        estimatedMinutes: 11,
        exerciseCount: 4,
      },
    ],
    vocabIds: [
      'voc-a1-05-wczoraj',
      'voc-a1-05-temu',
      'voc-a1-05-zeszly',
      'voc-a1-05-przeprowadzic',
      'voc-a1-05-przyjechac',
      'voc-a1-05-wynajac',
      'voc-a1-05-znalezc',
      'voc-a1-05-zaczac',
      'voc-a1-05-wziac',
      'voc-a1-05-moc',
      'voc-a1-05-zapomniec',
      'voc-a1-05-zlozyc',
    ],
    quest: {
      id: 'quest-a1-05',
      title: 'Миссия 6: Рассказ о переезде в Польшу (подготовка к собеседованию A1)',
      descriptionRu:
        'Ответьте на вопросы инспектора и нового знакомого о том, когда вы приехали в Польшу, как нашли жильё и что сделали на прошлой неделе.',
    },
    finalTest: {
      id: 'test-a1-05',
      passingScorePercent: 80,
      exerciseCount: 8,
    },
  },
];

export const TOTAL_MODULE_WORDS = MODULE_SUMMARIES.reduce(
  (acc, m) => acc + m.vocabIds.length,
  0
);

export function getModuleSummaryById(moduleId: string): ModuleSummary {
  return MODULE_SUMMARIES.find((m) => m.id === moduleId) ?? MODULE_SUMMARIES[0];
}
