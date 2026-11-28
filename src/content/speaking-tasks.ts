import { SpeakingTask } from '@/types/exam';

export const SPEAKING_TASKS: SpeakingTask[] = [
  {
    id: 'spk-dlg-neighbor',
    type: 'dialogue',
    zadanieNumber: 3,
    level: 'A1',
    titleRu: 'Знакомство с соседом на лестничной площадке',
    titlePl: 'Rozmowa z sąsiadem na klatce schodowej',
    prepTimeSec: 30,
    speakTimeSec: 90,
    promptPl:
      'Spotyka Pan/Pani nowego sąsiada na klatce schodowej. Proszę się przywitać, przedstawić, powiedzieć skąd Pan/Pani pochodzi i czym się zajmuje (kim jest z zawodu).',
    promptRu:
      'Вы встретили нового соседа/соседку на лестничной площадке. Поздоровайтесь, представьтесь, скажите, откуда вы, чем занимаетесь (профессия в Narzędnik) и вежливо задайте вопрос собеседнику.',
    bulletPointsPl: [
      'Przywitanie i przedstawienie się (Nazywam się...)',
      'Skąd Pan/Pani jest i gdzie teraz mieszka',
      'Zawód lub zajęcie w Narzędniku (Jestem... / Pracuję jako...)',
      'Grzeczne pytanie do sąsiada (Pan / Pani)',
    ],
    minWords: 22,
    targetWpm: 70,
    checkpoints: [
      {
        id: 'cp-greet',
        labelRu: 'Вежливое приветствие и знакомство',
        patterns: [
          'dzie[ńn] dobry',
          'mi[łl]o mi',
          'nazywam si[ęe]',
          'mam na imi[ęe]',
        ],
        hintPl: 'Dzień dobry! Nazywam się..., bardzo mi miło.',
      },
      {
        id: 'cp-origin',
        labelRu: 'Названо происхождение или место жительства',
        patterns: [
          'jestem z ',
          'pochodz[ęe] z ',
          'mieszkam w ',
          'mieszkam tu',
        ],
        hintPl: 'Jestem z Białorusi i teraz mieszkam w tym budynku.',
      },
      {
        id: 'cp-narzednik',
        labelRu: 'Профессия или роль в Narzędnik (или pracuję w/jako)',
        patterns: [
          'jestem\\s+[a-ząćęłńóśźż]+(?:em|iem|ą)(?=$|[\\s,.!?])',
          'pracuj[ęe]\\s+(?:w|jako|na)\\s+',
        ],
        hintPl: 'Jestem programistą / lekarką / inżynierem (или Pracuję w biurze).',
      },
      {
        id: 'cp-polite-pan',
        labelRu: 'Вежливое обращение на Pan / Pani',
        patterns: [
          '(?:^|\\s)pan(?:a|u|i)?(?=$|[\\s,.!?])',
          'pa[ńn]stwo',
        ],
        hintPl: 'A czym się Pan zajmuje? / Czy dawno Pani tu mieszka?',
      },
    ],
    sampleAnswer: {
      textPl:
        'Dzień dobry! Nazywam się Anna i jestem nową sąsiadką spod dziesiątki. Jestem z Białorusi, ale od roku mieszkam w Warszawie. Z zawodu jestem księgową i pracuję w dużej firmie. Bardzo mi miło! A czy Pan mieszka w tym bloku od dawna?',
      translationRu:
        'Добрый день! Меня зовут Анна, я новая соседка из десятой квартиры. Я из Беларуси, но уже год живу в Варшаве. По профессии я бухгалтер и работаю в крупной компании. Очень приятно! А Вы давно живёте в этом доме?',
    },
  },
  {
    id: 'spk-dlg-doctor',
    type: 'dialogue',
    zadanieNumber: 3,
    level: 'A2',
    titleRu: 'Запись к врачу в регистратуре (NFZ)',
    titlePl: 'Rejestracja do lekarza w przychodni',
    prepTimeSec: 45,
    speakTimeSec: 90,
    promptPl:
      'Źle się Pan/Pani czuje i dzwoni do przychodni, żeby zapisać się na wizytę do lekarza rodzinnego. Proszę opisać objawy, poprosić o termin i zapytać o potrzebne dokumenty.',
    promptRu:
      'Вы плохо себя чувствуете и звоните в поликлинику, чтобы записаться к семейному врачу. Опишите симптомы, попросите ближайший приём и уточните про документы (PESEL).',
    bulletPointsPl: [
      'Powitanie i powód telefonu (Chciałbym / Chciałabym zapisać się...)',
      'Opis dolegliwości (boli mnie..., mam gorączkę / kaszel)',
      'Prośba o termin (czy jest wolny termin dzisiaj / jutro?)',
      'Pytanie o dokumenty (dowód / numer PESEL)',
    ],
    minWords: 28,
    targetWpm: 75,
    checkpoints: [
      {
        id: 'cp-appoint',
        labelRu: 'Просьба о записи на приём к врачу',
        patterns: [
          'zapisa[ćc] si[ęe]',
          'um[óo]wi[ćc] si[ęe]',
          'wizyt[ęey]',
          'do lekarza',
        ],
        hintPl: 'Dzień dobry, chciałbym zapisać się na wizytę do lekarza rodzinnego.',
      },
      {
        id: 'cp-symptoms',
        labelRu: 'Описание симптомов самочувствия',
        patterns: [
          'boli mnie',
          'mam gor[ąa]czk[ęe]',
          'mam kaszel',
          'katar',
          'źle si[ęe] czuj[ęe]',
          'jestem chory',
          'chora',
        ],
        hintPl: 'Od wczoraj źle się czuję, boli mnie gardło i mam gorączkę.',
      },
      {
        id: 'cp-time',
        labelRu: 'Уточнение времени / свободного термина',
        patterns: [
          'wolny termin',
          'dzisiaj',
          'jutro',
          'o kt[óo]rej',
          'godzin',
        ],
        hintPl: 'Czy jest jeszcze wolny termin na dzisiaj lub jutro rano?',
      },
      {
        id: 'cp-docs',
        labelRu: 'Вопрос про документы / PESEL или вежливое Pan/Pani',
        patterns: [
          'pesel',
          'dokument',
          'dow[óo]d',
          'paszport',
          'czy potrzebuj[ęe]',
          'czy mam zabra[ćc]',
        ],
        hintPl: 'Czy wystarczy numer PESEL, czy muszę zabrać dowód osobisty?',
      },
    ],
    sampleAnswer: {
      textPl:
        'Dzień dobry! Chciałbym zapisać się na wizytę do lekarza rodzinnego. Od wczoraj źle się czuję, bardzo boli mnie gardło i mam wysoką gorączkę. Czy Pani ma jeszcze jakiś wolny termin na dzisiaj po południu albo na jutro rano? Mam numer PESEL, proszę jeszcze powiedzieć, czy muszę zabrać ze sobą jakiś dodatkowy dokument.',
      translationRu:
        'Добрый день! Я хотел бы записаться на приём к семейному врачу. Со вчерашнего дня плохо себя чувствую, очень болит горло и высокая температура. Есть ли у Вас свободное время сегодня после обеда или завтра утром? У меня есть PESEL; подскажите ещё, нужно ли брать с собой дополнительный документ.',
    },
  },
  {
    id: 'spk-dlg-return',
    type: 'dialogue',
    zadanieNumber: 3,
    level: 'B1',
    titleRu: 'Возврат товара и рекламация в магазине',
    titlePl: 'Reklamacja lub zwrot towaru w sklepie',
    prepTimeSec: 45,
    speakTimeSec: 120,
    promptPl:
      'Kupił Pan / kupiła Pani słuchawki albo kurtkę, ale po dwóch dniach okazało się, że towar ma wadę. Proszę złożyć reklamację w sklepie i przedstawić swoje oczekiwania.',
    promptRu:
      'Вы купили наушники или куртку, но через два дня обнаружился брак. Объясните ситуацию продавцу, скажите о наличии чека (paragon) и попросите обмен или возврат денег.',
    bulletPointsPl: [
      'Kiedy i co Pan/Pani kupił(a)',
      'Na czym polega problem / wada produktu',
      'Informacja o paragonie lub potwierdzeniu płatności',
      'Prośba o wymianę na nowy towar albo zwrot pieniędzy',
    ],
    minWords: 38,
    targetWpm: 80,
    checkpoints: [
      {
        id: 'cp-defect',
        labelRu: 'Объяснена причина обращения / дефект',
        patterns: [
          'reklamacj',
          'zwrot',
          'nie dzia[łl]a',
          'zepsut',
          'uszkodzon',
          'ma wad[ęe]',
        ],
        hintPl: 'Dzień dobry, chciałbym złożyć reklamację — słuchawki przestały działać.',
      },
      {
        id: 'cp-receipt',
        labelRu: 'Упомянут чек (paragon) или подтверждение покупки',
        patterns: [
          'paragon',
          'faktur',
          'potwierdzeni',
          'kupi[łl][ea]m',
        ],
        hintPl: 'Kupiłem je dwa dni temu w Państwa sklepie i oczywiście mam paragon.',
      },
      {
        id: 'cp-solution',
        labelRu: 'Сформулировано требование (обмен или возврат денег)',
        patterns: [
          'wymian',
          'wymieni[ćc]',
          'zwrot pieni[ęe]dzy',
          'odda[ćc] pieni[ąa]dze',
          'now[ąey]',
        ],
        hintPl: 'Proszę o wymianę na nowy egzemplarz albo o zwrot pieniędzy.',
      },
      {
        id: 'cp-polite',
        labelRu: 'Официальное обращение Pan / Pani / Państwo',
        patterns: [
          '(?:^|\\s)pan(?:a|u|i)?(?=$|[\\s,.!?])',
          'pa[ńn]stw',
          'czy m[óo]g[łl]by',
          'prosz[ęe]',
        ],
        hintPl: 'Czy mógłby Pan sprawdzić ten produkt i powiedzieć, jak wygląda procedura?',
      },
    ],
    sampleAnswer: {
      textPl:
        'Dzień dobry! Dwa dni temu kupiłem w Państwa sklepie te słuchawki, ale niestety jedna słuchawka w ogóle nie działa. Chciałbym złożyć reklamację. Oczywiście mam ze sobą paragon i oryginalne pudełko. Jeśli to możliwe, bardzo proszę o wymianę na nowy, sprawny produkt albo o zwrot pieniędzy na kartę. Czy Pani może mi pomóc z wypełnieniem formularza?',
      translationRu:
        'Добрый день! Два дня назад я купил в вашем магазине эти наушники, но, к сожалению, один наушник вообще не работает. Я хотел бы оформить рекламацию. Конечно, у меня с собой есть чек и оригинальная коробка. Если возможно, очень прошу заменить на новый исправный товар или вернуть деньги на карту. Можете помочь с заполнением бланка?',
    },
  },
  {
    id: 'spk-pic-cafe',
    type: 'picture',
    zadanieNumber: 1,
    level: 'A2',
    sceneId: 'cafe',
    titleRu: 'Задание 1 (B1): Описание картинки — В кофейне',
    titlePl: 'Opis ilustracji: Spotkanie w kawiarni',
    prepTimeSec: 60,
    speakTimeSec: 120,
    promptPl:
      'Proszę opisać ilustrację i odpowiedzieć na pytania egzaminatora. Wykorzystaj zwroty opisujące miejsce i własną opinię.',
    promptRu:
      'Опишите иллюстрацию за 2 минуты и ответьте на вопросы экзаменатора: кто на картинке, что люди делают и почему в Польше популярна работа или встречи в кофейнях.',
    examinerQuestionsPl: [
      '1. Kto znajduje się na zdjęciu i co robią te osoby?',
      '2. Jaka panuje tam atmosfera i dlaczego ludzie lubią spotykać się w kawiarniach?',
      '3. Czy Pan/Pani woli pracować i spotykać się w domu, czy w kawiarni?',
    ],
    minWords: 45,
    targetWpm: 80,
    checkpoints: [
      {
        id: 'cp-intro-pic',
        labelRu: 'Вступление: что изображено на картинке',
        patterns: [
          'na (?:obrazku|zdj[ęe]ciu|ilustracji)\\s+(?:widz[ęe]|wida[ćc]|znajduj)',
          'ilustracja przedstawia',
          'na pierwszym planie',
        ],
        hintPl: 'Na zdjęciu widzę przytulną kawiarnię. Na pierwszym planie siedzą dwie osoby.',
      },
      {
        id: 'cp-actions',
        labelRu: 'Описание людей и их действий',
        patterns: [
          'pij[ąa]\\s+kaw[ęe]',
          'rozmawiaj[ąa]',
          'pracuj[ąea]',
          'siedzi|siedz[ąa]',
          'laptop',
          'kelner|barista',
        ],
        hintPl: 'Jedna osoba pracuje na laptopie, a dwoje znajomych pije kawę i rozmawia.',
      },
      {
        id: 'cp-bg',
        labelRu: 'Локализация в пространстве (в фоне / слева / справа)',
        patterns: [
          'w tle',
          'za nimi',
          'po (?:prawej|lewej) stronie',
          'obok',
          'przy stoliku',
          'za oknem',
        ],
        hintPl: 'W tle widać bar z ekspresem do kawy oraz duże okno z widokiem na ulicę.',
      },
      {
        id: 'cp-opinion',
        labelRu: 'Личное мнение / предположение',
        patterns: [
          'moim zdaniem',
          'wydaje mi si[ęe]',
          'my[śs]l[ęe],? [żz]e',
          'uważam,? [żz]e',
          'wed[łl]ug mnie',
          'chyba',
        ],
        hintPl: 'Moim zdaniem atmosfera jest bardzo miła i spokojna. Wydaje mi się, że to koledzy z pracy.',
      },
    ],
    sampleAnswer: {
      textPl:
        'Na ilustracji widzę nowoczesną i przytulną kawiarnię w mieście. Na pierwszym planie przy stoliku siedzą dwie osoby, które rozmawiają i piją gorącą kawę. Obok na stoliku leży laptop oraz notes. W tle, po prawej stronie, widać bar, gdzie barista przygotowuje napoje, a przez duże okno zagląda słońce. Moim zdaniem atmosfera jest bardzo spokojna i przyjazna. Wydaje mi się, że ludzie często wybierają kawiarnie, ponieważ można tam zmienić otoczenie i przyjemnie połączyć rozmowę z pracą. Osobiście bardzo lubię czasami napić się dobrej kawy poza domem.',
      translationRu:
        'На иллюстрации я вижу современную уютную кофейню в городе. На переднем плане за столиком сидят двое людей, которые разговаривают и пьют горячий кофе. Рядом на столе лежат ноутбук и блокнот. На заднем плане справа видна стойка, где бариста готовит напитки, а в большое окно светит солнце. По моему мнению, атмосфера очень спокойная и дружелюбная. Мне кажется, люди часто выбирают кофейни, потому что там можно сменить обстановку и приятно совместить беседу с работой. Лично я тоже люблю иногда выпить хорошего кофе вне дома.',
    },
  },
  {
    id: 'spk-pic-station',
    type: 'picture',
    zadanieNumber: 1,
    level: 'B1',
    sceneId: 'station',
    titleRu: 'Задание 1 (B1): Описание картинки — На вокзале PKP',
    titlePl: 'Opis ilustracji: Na dworcu kolejowym',
    prepTimeSec: 60,
    speakTimeSec: 120,
    promptPl:
      'Proszę dokładnie opisać sytuację na peronie dworca kolejowego oraz odpowiedzieć na pytania egzaminatora.',
    promptRu:
      'Опишите сцену на железнодорожном перроне (кто куда едет, что вокруг, какая атмосфера) и сравните путешествия на поезде и автомобиле.',
    examinerQuestionsPl: [
      '1. Co dzieje się na peronie i kim mogą być widoczne osoby?',
      '2. Dlaczego podróż pociągiem bywa lepsza niż samochodem?',
      '3. Proszę krótko opowiedzieć o swojej ostatniej podróży w Polsce.',
    ],
    minWords: 50,
    targetWpm: 85,
    checkpoints: [
      {
        id: 'cp-station-intro',
        labelRu: 'Вступление и описание места действия',
        patterns: [
          'na (?:obrazku|zdj[ęe]ciu|ilustracji)\\s+(?:widz[ęe]|wida[ćc])',
          'na pierwszym planie',
          'dworzec|peron',
        ],
        hintPl: 'Na zdjęciu widać peron dworca kolejowego. Na pierwszym planie stoi pociąg.',
      },
      {
        id: 'cp-passengers',
        labelRu: 'Описание пассажиров и деталей (чемодан, часы, табло)',
        patterns: [
          'pociąg',
          'walizk',
          'pasażer',
          'zegar',
          'tablic',
          'plecak',
          'czekaj[ąa]',
        ],
        hintPl: 'Pasażerowie z walizkami czekają na odjazd i patrzą na zegar oraz tablicę.',
      },
      {
        id: 'cp-guess',
        labelRu: 'Предположения (chyba, prawdopodobnie, wygląda na to)',
        patterns: [
          'wydaje mi si[ęe]',
          'prawdopodobnie',
          'chyba',
          'może',
          'wygląda na to',
        ],
        hintPl: 'Prawdopodobnie ci ludzie jadą na weekend albo w podróż służbową.',
      },
      {
        id: 'cp-compare',
        labelRu: 'Аргументация мнения (moim zdaniem, ponieważ, dlatego)',
        patterns: [
          'moim zdaniem',
          'ponieważ',
          'dlatego,? [żz]e',
          'uważam,? [żz]e',
          'komfort|wygodn|kork',
        ],
        hintPl: 'Moim zdaniem pociąg jest bardzo wygodny, ponieważ nie trzeba stać w korkach.',
      },
    ],
    sampleAnswer: {
      textPl:
        'Na ilustracji widzimy peron na dworcu kolejowym. Na pierwszym planie stoi nowoczesny pociąg gotowy do odjazdu, a obok niego pasażerowie z dużymi walizkami. Nad peronem znajduje się zegar oraz tablica z informacją o godzinie przyjazdu. Prawdopodobnie podróżni czekają na znajomych albo zaraz wsiądą do wagonu, żeby wyjechać na urlop czy spotkanie służbowe. Moim zdaniem podróżowanie koleją po Polsce jest coraz wygodniejsze, ponieważ szybkie pociągi nie stoją w korkach, a w trakcie jazdy można spokojnie poczytać książkę lub popracować.',
      translationRu:
        'На иллюстрации мы видим перрон на железнодорожном вокзале. На переднем плане стоит современный поезд, готовый к отправлению, а рядом пассажиры с большими чемоданами. Над перроном висят часы и табло с информацией о времени прибытия. Вероятно, путешественники ждут знакомых или сейчас сядут в вагон, чтобы уехать в отпуск или командировку. По-моему, путешествовать поездом по Польше становится всё удобнее, так как скорые поезда не стоят в пробках, а в пути можно спокойно почитать книгу или поработать.',
    },
  },
  {
    id: 'spk-mono-work',
    type: 'monologue',
    zadanieNumber: 2,
    level: 'B1',
    titleRu: 'Задание 2 (B1): Монолог — Удалённая работа или офис?',
    titlePl: 'Wypowiedź ustna: Praca zdalna czy praca w biurze?',
    prepTimeSec: 90,
    speakTimeSec: 120,
    promptPl:
      'Proszę przygotować krótką wypowiedź na temat: „Praca zdalna czy praca w biurze — co jest lepsze?”. Proszę uwzględnić wszystkie trzy punkty.',
    promptRu:
      'Подготовьте связный монолог на 2 минуты по 3 тезисам экзамена B1: плюсы удалёнки, плюсы офиса (или минусы удалёнки), ваш личный опыт и вывод.',
    bulletPointsPl: [
      '1. Zalety pracy zdalnej (oszczędność czasu, elastyczność)',
      '2. Wady pracy z domu lub zalety biura (kontakt z ludźmi)',
      '3. Pana/Pani doświadczenie i podsumowanie (model hybrydowy)',
    ],
    minWords: 55,
    targetWpm: 90,
    checkpoints: [
      {
        id: 'cp-mono-intro',
        labelRu: 'Вступление в тему монолога',
        patterns: [
          'chcia[łl](?:a)?bym opowiedzie[ćc]',
          'dzisiaj temat',
          'praca zdalna',
          'moim zdaniem temat',
          'coraz wi[ęe]cej os[óo]b',
        ],
        hintPl: 'Dzisiaj chciałbym przedstawić swoją opinię na temat pracy zdalnej i biurowej.',
      },
      {
        id: 'cp-mono-pros',
        labelRu: 'Аргументы «за» (zalety, plusy, oszczędność czasu)',
        patterns: [
          'zalet[ąay]',
          'z jednej strony',
          'po pierwsze',
          'oszcz[ęe]dno[śs][ćc] czasu',
          'nie trzeba dojeżdża[ćc]',
          'elastyczn',
        ],
        hintPl: 'Z jednej strony największą zaletą pracy zdalnej jest oszczędność czasu na dojazdy.',
      },
      {
        id: 'cp-mono-cons',
        labelRu: 'Контраргументы / вторая сторона (z drugiej strony, wady, kontakt)',
        patterns: [
          'z drugiej strony',
          'wad[ąay]',
          'po drugie',
          'jednak',
          'brakuje kontaktu',
          'w biurze',
        ],
        hintPl: 'Z drugiej strony w domu czasem brakuje bezpośredniego kontaktu ze współpracownikami.',
      },
      {
        id: 'cp-mono-summary',
        labelRu: 'Личный вывод / заключение (podsumowując, dlatego uważam)',
        patterns: [
          'podsumowuj[ąa]c',
          'na koniec',
          'dlatego uważam',
          'najlepszym rozwiązaniem',
          'praca hybrydowa',
          'wniosek',
        ],
        hintPl: 'Podsumowując, uważam, że najlepszym rozwiązaniem jest praca hybrydowa.',
      },
    ],
    sampleAnswer: {
      textPl:
        'Dzisiaj chciałbym poruszyć temat pracy zdalnej oraz pracy w biurze. Z jednej strony największą zaletą pracy z domu jest ogromna oszczędność czasu, ponieważ nie trzeba codziennie stać w korkach ani jechać zatłoczonym tramwajem. Dzięki temu mamy więcej energii na rodzinę i odpoczynek. Z drugiej strony praca zdalna ma też wady: po kilku miesiącach brakuje kontaktu z ludźmi, a granica między życiem prywatnym a zawodowym zaczyna się zacierać. W biurze łatwiej szybko rozwiązać problem z zespołem. Podsumowując, z własnego doświadczenia uważam, że najlepszym rozwiązaniem jest praca hybrydowa — na przykład trzy dni w domu i dwa dni w biurze.',
      translationRu:
        'Сегодня я хотел бы затронуть тему удалённой работы и работы в офисе. С одной стороны, главным плюсом работы из дома является огромная экономия времени, ведь не нужно каждый день стоять в пробках или ехать в переполненном трамвае. Благодаря этому остаётся больше энергии на семью и отдых. С другой стороны, у удалёнки есть и минусы: через несколько месяцев не хватает общения с людьми, а граница между личной жизнью и работой стирается. В офисе проще быстро решить задачу с командой. Подводя итог, по своему опыту считаю, что лучшее решение — гибридный формат: например, три дня дома и два дня в офисе.',
    },
  },
];

export function getSpeakingTaskById(taskId: string): SpeakingTask | undefined {
  return SPEAKING_TASKS.find((t) => t.id === taskId);
}
