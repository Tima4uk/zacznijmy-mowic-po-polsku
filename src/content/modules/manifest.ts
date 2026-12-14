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
  {
    id: 'mod-a2-01',
    releaseNumber: 7,
    level: 'A2',
    titlePl: 'Plany i rezultaty: Aspekt czasownika i Czas przyszły',
    titleRu: 'Планы и результат: Вид глагола и Будущее время',
    subtitleRu:
      'Переходим на уровень A2: учимся различать процесс и результат (aspekt niedokonany vs dokonany), строить простое и составное будущее время (zrobię vs będę robić / będę robił), использовать „za + czas”, условное „Jeżeli..., to...”, регистр Formalnie/Nieformalnie и двойное отрицание „nikt nie + Dopełniacz”.',
    learningGoalsRu: [
      'Точно выбирать вид глагола по маркерам ситуации: процесс/привычка (Jak długo? Jak często? codziennie) → niedokonany vs завершённый результат (już, w końcu, wreszcie, raz) → dokonany.',
      'Свободно использовать обе формы будущего времени: составную для процесса (będę robić / będę robił(-ła)) и простую для результата (zrobię, wezmę, pójdę, pojadę) — никогда не смешивая «będę + сов. вид».',
      'Планировать сроки на неделю через «za + Biernik» (za godzinę, za dwa dni, za tydzień) и условия «Jeżeli..., to...».',
      'Соблюдать вежливое согласование во множественном числе (Państwo będą, Panie będą) и правильно строить отрицание «nikt nie + Dopełniacz» (Nikt nie napisał raportu).',
    ],
    lessons: [
      {
        id: 'les-a2-01-1',
        number: '7.1',
        titlePl: 'Robić czy zrobić? Aspekt niedokonany i dokonany w praktyce',
        titleRu: 'Процесс или результат? Несовершенный и совершенный вид в польском языке',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a2-01-2',
        number: '7.2',
        titlePl: 'Będę robić czy zrobię? Czas przyszły, „za tydzień” i „nikt nie + Dopełniacz”',
        titleRu: 'Будущее время (простое и составное), сроки через «za» и отрицание с «nikt»',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a2-01-3',
        number: '7.3',
        titlePl: 'Plan tygodnia: spotkanie na Teams i technik od internetu',
        titleRu: 'План на неделю: созвон в команде и визит мастера по интернету',
        estimatedMinutes: 13,
        exerciseCount: 5,
      },
    ],
    vocabIds: [
      'voc-a2-01-zrobic',
      'voc-a2-01-wziac',
      'voc-a2-01-przeczytac',
      'voc-a2-01-nauczyc-sie',
      'voc-a2-01-odpoczac',
      'voc-a2-01-obejrzec',
      'voc-a2-01-zostac',
      'voc-a2-01-za',
      'voc-a2-01-w-koncu',
      'voc-a2-01-jezeli',
      'voc-a2-01-nikt',
      'voc-a2-01-spotkanie',
    ],
    quest: {
      id: 'quest-a2-01',
      title: 'Миссия 7: Согласование дедлайна и перенос встречи с HR/коллегой',
      descriptionRu:
        'Вы договариваетесь о графике на следующую неделю: уточните, что ещё в процессе (będę robić), когда будет результат (zrobię za dwa dni) и вежливо согласуйте время в форме Państwo.',
    },
    finalTest: {
      id: 'test-a2-01',
      passingScorePercent: 80,
      exerciseCount: 6,
    },
  },
  {
    id: 'mod-a2-02',
    releaseNumber: 8,
    level: 'A2',
    titlePl: 'U lekarza, NFZ, e-recepta i Celownik',
    titleRu: 'Врач, поликлиника NFZ, аптека и Дательный падеж (Celownik)',
    subtitleRu:
      'Учимся записываться к семейному врачу (POZ NFZ), описывать симптомы (Boli mnie głowa vs Bolą mnie zęby), получать e-recepta и больничный L4, осваиваем Дательный падеж (Celownik: C = Mc для женского рода, panu/ojcu/bratu, -om во множественном числе, mi vs mnie) и вежливые просьбы.',
    learningGoalsRu: [
      'Безошибочно образовывать Celownik (komu? czemu?) в единственном и множественном числе: м.р. -owi и короткие исключения -u (panu, ojcu, bratu, psu), ж.р. по формуле C = Mc (kobiecie, Polsce, Pani), ср.р. -u (dziecku), мн.ч. -om (lekarzom, dzieciom).',
      'Различать короткие безударные и полные формы местоимений: mi / ci / mu (Pomóż mi!) vs mnie / tobie / jemu (Boli mnie głowa / Tobie dziękuję).',
      'Употреблять глаголы с Celownik (pomóc, podziękować, podobać się, przyglądać się, życzyć) и двойное управление (dać / podać / pożyczyć komu? C + co? B).',
      'Уверенно общаться в польской поликлинике NFZ и аптеке: жаловаться на симптомы (gorączka, ból gardła), различать boli (ед.ч.) и bolą (мн.ч.), просить e-recepta и zwolnienie L4.',
    ],
    lessons: [
      {
        id: 'les-a2-02-1',
        number: '8.1',
        titlePl: 'Komu? Czemu? Celownik (panu, bratu, kobiecie — formuła C = Mc) i zaimki',
        titleRu: 'Дательный падеж (Celownik): правило C = Mc, исключения на -u и местоимения mi/mnie',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a2-02-2',
        number: '8.2',
        titlePl: 'Boli mnie głowa, bolą mnie zęby: czuć się, pomóc i czasownik musieć',
        titleRu: 'Симптомы (boli / bolą), глаголы с Celownik, czuć się и долженствование musieć',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a2-02-3',
        number: '8.3',
        titlePl: 'W przychodni POZ (NFZ): objawy, e-recepta i zwolnienie L4',
        titleRu: 'На приёме у семейного врача (NFZ): симптомы, e-recepta и больничный L4',
        estimatedMinutes: 13,
        exerciseCount: 5,
      },
    ],
    vocabIds: [
      'voc-a2-02-lekarz',
      'voc-a2-02-przychodnia',
      'voc-a2-02-e-recepta',
      'voc-a2-02-zwolnienie',
      'voc-a2-02-bolec',
      'voc-a2-02-goraczka',
      'voc-a2-02-gardlo',
      'voc-a2-02-pomoc',
      'voc-a2-02-podziekowac',
      'voc-a2-02-pozyczyc',
      'voc-a2-02-czuc-sie',
      'voc-a2-02-skierowanie',
    ],
    quest: {
      id: 'quest-a2-02',
      title: 'Миссия 8: Приём в поликлинике NFZ — симптомы, e-recepta и L4',
      descriptionRu:
        'Вы заболели и пришли к семейному врачу в przychodnia POZ. Опишите симптомы (boli/bolą), вежливо попросите рецепт и поблагодарите персонал в правильном Celownik.',
    },
    finalTest: {
      id: 'test-a2-02',
      passingScorePercent: 80,
      exerciseCount: 6,
    },
  },
  {
    id: 'mod-a2-03',
    releaseNumber: 9,
    level: 'A2',
    titlePl: 'Wynajem mieszkania, czynsz, awarie i czasowniki ruchu',
    titleRu: 'Аренда жилья, коммуналка, поломки, глаголы движения и Dopełniacz мн. ч.',
    subtitleRu:
      'Разбираем польскую аренду (umowa najmu, czynsz, kaucja, liczniki), учимся звонить арендодателю в вежливом Wołacz (Panie Marku!) при поломке (awaria pralki), уверенно разделяем глаголы движения (iść/chodzić, jechać/jeździć + wejść/wyjść/przyjść) и осваиваем Dopełniacz множественного числа (-ów / -y / -i / -∅).',
    learningGoalsRu: [
      'Чётко различать однонаправленные (iść, jechać — сейчас в одну сторону) и разнонаправленные/регулярные глаголы движения (chodzić, jeździć — туда-обратно, обычно, пешком vs транспортом).',
      'Свободно использовать приставочные пары движения (wchodzić/wejść, wychodzić/wyjść, przychodzić/przyjść, przeprowadzić się) и их сложные формы прошедшего времени (wszedłem/weszłam, wyszedłem/wyszłam).',
      'Образовывать Dopełniacz множественного числа (-ów, -y/-i, нулевое окончание -∅: mieszkań, okien, osób, pokoi, kluczy, rachunków) после числительных 5+, słów dużo/mało/kilka, упаковок (kawałek, paczka) и отрицания nie ma.',
      'Вежливо обращаться к владельцу квартиры и специалистам в звательном падеже Wołacz (Panie Marku, Pani Anno) и договариваться о ремонте и показаниях счётчиков.',
    ],
    lessons: [
      {
        id: 'les-a2-03-1',
        number: '9.1',
        titlePl: 'Iść czy chodzić? Wejść, wyjść, przeprowadzić się i Wołacz (Panie Marku!)',
        titleRu: 'Глаголы движения (iść/chodzić, jechać/jeździć, wejść/wyjść) и звательный падеж Wołacz',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a2-03-2',
        number: '9.2',
        titlePl: 'Dopełniacz liczby mnogiej: dużo mieszkań, pięć pokoi i kawałek chleba',
        titleRu: 'Родительный падеж мн. ч. (-ów / -y / -i / -∅), счёт и упаковки (dużo, kilka, kawałek)',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a2-03-3',
        number: '9.3',
        titlePl: 'Telefon do właściciela: awaria pralki, liczniki i czynsz',
        titleRu: 'Звонок арендодателю: поломка стиральной машины, счётчики и czynsz',
        estimatedMinutes: 13,
        exerciseCount: 5,
      },
    ],
    vocabIds: [
      'voc-a2-03-czynsz',
      'voc-a2-03-kaucja',
      'voc-a2-03-licznik',
      'voc-a2-03-awaria',
      'voc-a2-03-pralka',
      'voc-a2-03-fachowiec',
      'voc-a2-03-chodzic',
      'voc-a2-03-jezdzic',
      'voc-a2-03-wejsc',
      'voc-a2-03-wyjsc',
      'voc-a2-03-kawalek',
      'voc-a2-03-kilka',
    ],
    quest: {
      id: 'quest-a2-03',
      title: 'Миссия 9: Договор аренды (umowa najmu) и вызов мастера при поломке',
      descriptionRu:
        'Вы снимаете квартиру в Польше. Поговорите с владельцем (Wołacz: Panie Marku!), разберитесь в количестве комнат/счётчиков (Dopełniacz мн. ч.) и организуйте визит мастера.',
    },
    finalTest: {
      id: 'test-a2-03',
      passingScorePercent: 80,
      exerciseCount: 6,
    },
  },
  {
    id: 'mod-a2-04',
    releaseNumber: 10,
    level: 'A2',
    titlePl: 'Dzieci, szkoła, Librus i Rodzaj męskoosobowy',
    titleRu: 'Дети, школа, электронный дневник и Мужско-личный род',
    subtitleRu:
      'Учимся общаться со школой в Польше: электронный дневник Librus, справки (usprawiedliwienie), родительское собрание (wywiadówka) и главная грамматическая категория польского множественного числа — rodzaj męskoosobowy (ci dobrzy nauczyciele byli vs te dobre nauczycielki / dzieci były).',
    learningGoalsRu: [
      'Чётко различать rodzaj męskoosobowy (группы с хотя бы одним мужчиной: ci dobrzy lekarze, polscy nauczyciele, nasi uczniowie) и niemęskoosobowy (женщины, дети, предметы: te dobre lekarki, polskie szkoły, moje dzieci).',
      'Образовывать чередования согласных в мужско-личных формах прилагательных и существительных: k→c (polski→polscy), g→dz (drogi→drodzy), t→ci (zajęty→zajęci), d→dzi (młody→młodzi), r→rz (dobry→dobrzy), ł→l (wesoły→weseli), -k/-ec/-a → -y/-i.',
      'Безошибочно согласовывать глаголы в прошедшем/будущем времени (-li vs -ły) и числительные для мужчин (dwaj/dwóch, trzej/trzech, pięciu uczniów).',
      'Свободно ориентироваться в польской школе: писать usprawiedliwienie в Librus, обсуждать oceny, sprawdziany и zajęcia dodatkowe с классным руководителем (wychowawca).',
    ],
    lessons: [
      {
        id: 'les-a2-04-1',
        number: '10.1',
        titlePl: 'Ci dobrzy nauczyciele vs Te dobre szkoły: rodzaj męskoosobowy',
        titleRu: 'Мужско-личный род (męskoosobowy) в существительных и прилагательных',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a2-04-2',
        number: '10.2',
        titlePl: 'Uczniowie zdali, dzieci zdały: czasowniki i liczebniki męskoosobowe',
        titleRu: 'Согласование глаголов (-li vs -ły) и мужско-личные числительные (dwaj / dwóch)',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a2-04-3',
        number: '10.3',
        titlePl: 'Rozmowa z wychowawcą: Librus, usprawiedliwienie i zajęcia dodatkowe',
        titleRu: 'Беседа с классным руководителем: Librus, справки и кружки',
        estimatedMinutes: 13,
        exerciseCount: 5,
      },
    ],
    vocabIds: [
      'voc-a2-04-wychowawca',
      'voc-a2-04-wywiadowka',
      'voc-a2-04-librus',
      'voc-a2-04-usprawiedliwienie',
      'voc-a2-04-ocena',
      'voc-a2-04-sprawdzian',
      'voc-a2-04-uczniowie',
      'voc-a2-04-nauczyciele',
      'voc-a2-04-koledzy',
      'voc-a2-04-rodzice',
      'voc-a2-04-zdac',
      'voc-a2-04-zajecia',
    ],
    quest: {
      id: 'quest-a2-04',
      title: 'Миссия 10: Диалог в Librus и родительское собрание (Wywiadówka)',
      descriptionRu:
        'Ваш ребёнок пропустил два дня школы по болезни. Напишите usprawiedliwienie в Librus, обсудите оценки всего класса с классным руководителем и запишите детей на кружок.',
    },
    finalTest: {
      id: 'test-a2-04',
      passingScorePercent: 80,
      exerciseCount: 6,
    },
  },
  {
    id: 'mod-a2-05',
    releaseNumber: 11,
    level: 'A2',
    titlePl: 'Bank, reklamacje i Stopniowanie przymiotników',
    titleRu: 'Банк, возврат товара, рекламации и Степени сравнения',
    subtitleRu:
      'Сравниваем тарифы в банках и подаём рекламацию (rękojmia / zwrot pieniędzy): осваиваем степени сравнения прилагательных и наречий (tani → tańszy → najtańszy; dobry → lepszy; dobrze → lepiej), союзы niż / od + Dopełniacz и Biernik мужско-личного рода (znam dobrych doradców).',
    learningGoalsRu: [
      'Образовывать сравнительную и превосходную степень прилагательных (-szy / -ejszy, opisowe bardziej/najbardziej) и знать главные исключения: dobry→lepszy, zły→gorszy, duży→większy, mały→mniejszy, drogi→droższy, tani→tańszy.',
      'Строить сравнения двумя способами: «lepszy niż tamten» (И. п.) и «lepszy od tamtego» (Dopełniacz), а также усиливать сравнение словом znacznie / o wiele / dużo (dużo tańszy!).',
      'Образовывать степени сравнения наречий (dobrze→lepiej, źle→gorzej, dużo→więcej, mało→mniej, szybko→szybciej, tanio→taniej) и ставить мужско-личные объекты в Biernik = Dopełniacz (Widzę naszych klientów).',
      'Уверенно обсуждать банковские условия (konto, przelew, prowizja, BLIK) и требовать возврат/замену бракованного товара по чеку (paragon, reklamacja, rękojmia).',
    ],
    lessons: [
      {
        id: 'les-a2-05-1',
        number: '11.1',
        titlePl: 'Tańszy, lepszy czy najbardziej korzystny? Stopniowanie przymiotników',
        titleRu: 'Степени сравнения прилагательных: суффиксы, исключения и konstrukcji niż / od',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a2-05-2',
        number: '11.2',
        titlePl: 'Lepiej, szybciej, taniej i Biernik męskoosobowy (znam dobrych doradców)',
        titleRu: 'Сравнение наречий (lepiej, więcej) и Винительный падеж муж.-лич. рода',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a2-05-3',
        number: '11.3',
        titlePl: 'W sklepie i w banku: reklamacja, rękojmia i zwrot pieniędzy',
        titleRu: 'В магазине и банке: рекламация, гарантия (rękojmia) и возврат денег',
        estimatedMinutes: 13,
        exerciseCount: 5,
      },
    ],
    vocabIds: [
      'voc-a2-05-konto',
      'voc-a2-05-przelew',
      'voc-a2-05-prowizja',
      'voc-a2-05-paragon',
      'voc-a2-05-reklamacja',
      'voc-a2-05-rekojmia',
      'voc-a2-05-zwrot',
      'voc-a2-05-doradca',
      'voc-a2-05-korzystny',
      'voc-a2-05-tanszy',
      'voc-a2-05-lepszy',
      'voc-a2-05-niz',
    ],
    quest: {
      id: 'quest-a2-05',
      title: 'Миссия 11: Выбор банковского счёта и возврат брака по рекламации',
      descriptionRu:
        'Сравните два банковских тарифа с консультантом (tańszy, lepszy, bez prowizji), а затем подайте рекламацию в магазине, потребовав zwrot pieniędzy na konto.',
    },
    finalTest: {
      id: 'test-a2-05',
      passingScorePercent: 80,
      exerciseCount: 6,
    },
  },
  {
    id: 'mod-a2-06',
    releaseNumber: 12,
    level: 'A2',
    titlePl: 'Podróże po Polsce, tradycje i Egzamin A2',
    titleRu: 'Путешествия по Польше, праздники и Рубежный экзамен A2',
    subtitleRu:
      'Финишный модуль уровня A2: учимся связывать сложные мысли (ponieważ, dlatego że, chociaż, żeby + инфинитив, zanim), планируем поездки по Польше (Gdańsk, Kraków, Tatry), поздравляем поляков с праздниками (Wigilia, Wielkanoc, Majówka) и сдаём итоговый 8-задачный срез уровня A2.',
    learningGoalsRu: [
      'Строить сложные предложения причины (bo / ponieważ / dlatego że — без ошибки «dlatego, bo»!), цели (żeby + инфинитив при одном субъекте), времени (kiedy, zanim, po tym jak) и уступки (chociaż / mimo że).',
      'Систематизировать все 7 падежей и предлоги маршрута/праздников на реальных кейсах путешествий по Польше (над море — nad morze / nad morzem, в горы — w góry / w górach, на Мазуры — na Mazury).',
      'Знать главные польские традиции, выходные (Majówka, Wigilia, Boże Narodzenie, Wielkanoc) и естественные формулы поздравлений (Wszystkiego najlepszego!, Wesołych Świąt!, Wesołego Alleluja!).',
      'Сдать итоговый комплексный экзамен уровня A2 (аспект, будущее время, Celownik, Dopełniacz мн. ч., мужско-личный род, степени сравнения и сложный синтаксис).',
    ],
    lessons: [
      {
        id: 'les-a2-06-1',
        number: '12.1',
        titlePl: 'Ponieważ, chociaż, zanim i żeby: budowanie dłuższych zdań',
        titleRu: 'Сложные предложения: ponieważ, chociaż, zanim и żeby + инфинитив',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a2-06-2',
        number: '12.2',
        titlePl: 'Góry, morze, Mazury i polskie święta: powtórzenie 7 przypadków',
        titleRu: 'Горы, море, Мазуры и польские праздники: систематизация всех 7 падежей',
        estimatedMinutes: 11,
        exerciseCount: 6,
      },
      {
        id: 'les-a2-06-3',
        number: '12.3',
        titlePl: 'Rezerwacja noclegu na Majówkę i plany na długi weekend',
        titleRu: 'Бронирование ночлега на майские праздники (Majówka) и маршруты',
        estimatedMinutes: 13,
        exerciseCount: 5,
      },
    ],
    vocabIds: [
      'voc-a2-06-rezerwacja',
      'voc-a2-06-nocleg',
      'voc-a2-06-zwiedzac',
      'voc-a2-06-polecac',
      'voc-a2-06-pamiatka',
      'voc-a2-06-majowka',
      'voc-a2-06-wigilia',
      'voc-a2-06-wielkanoc',
      'voc-a2-06-zyczenia',
      'voc-a2-06-poniewaz',
      'voc-a2-06-chociaz',
      'voc-a2-06-zeby',
    ],
    quest: {
      id: 'quest-a2-06',
      title: 'Миссия 12: Выходные в Закопане и поздравление польской семьи',
      descriptionRu:
        'Забронируйте жильё на Majówkę, объясните планы поездки с союзами (ponieważ, chociaż, żeby) и красиво поздравьте хозяев с наступающими праздниками.',
    },
    finalTest: {
      id: 'test-a2-06',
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
