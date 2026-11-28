import { WritingTask } from '@/types/exam';

export const WRITING_TASKS: WritingTask[] = [
  {
    id: 'wrt-email-landlord',
    formType: 'email',
    level: 'A2',
    titleRu: 'Письмо арендодателю о поломке в квартире',
    titlePl: 'E-mail do właściciela mieszkania (awaria)',
    promptPl:
      'Wynajmuje Pan/Pani mieszkanie. W łazience zepsuła się pralka albo cieknie kran. Proszę napisać krótki e-mail do właściciela (Pana Marka / Pani Anny) z prośbą o pomoc.',
    promptRu:
      'Вы снимаете квартиру. В ванной сломалась стиральная машина или течёт кран. Напишите вежливое короткое письмо хозяину с описанием проблемы и удобным временем визита мастера.',
    requirementsRu: [
      'Вежливое обращение в звательном/официальном стиле (Szanowny Panie / Dzień dobry, Panie Marku)',
      'Описание проблемы (что именно сломалось в квартире)',
      'Просьба о ремонте / визите мастера + удобное время',
      'Вежливое прощание и подпись (Z poważaniem / Pozdrawiam)',
    ],
    minWords: 35,
    maxWords: 90,
    checkpoints: [
      {
        id: 'cp-salutation',
        labelRu: 'Обращение (Szanowny Panie / Dzień dobry...)',
        patterns: [
          'szanown[ya]',
          'dzie[ńn] dobry',
          'witam',
        ],
        hintPl: 'Szanowny Panie Marku, / Dzień dobry, Pani Anno,',
      },
      {
        id: 'cp-problem',
        labelRu: 'Упомянута проблема / поломка',
        patterns: [
          'zepsu[łl]a si[ęe]',
          'nie dzia[łl]a',
          'awaria',
          'problem z ',
          'cieknie',
          'pralk[aąi]',
          'kran',
        ],
        hintPl: 'Piszę, ponieważ od wczoraj nie działa pralka w łazience.',
      },
      {
        id: 'cp-request-time',
        labelRu: 'Просьба о решении и предложение времени',
        patterns: [
          'prosz[ęe] o',
          'czy m[óo]g[łl]by pan',
          'czy mog[łl]aby pani',
          'fachow|hydraulik|serwis|napraw',
          'jutro|po po[łl]udniu|godzin|od ',
        ],
        hintPl: 'Czy mógłby Pan wezwać serwis? Jestem w domu jutro po godzinie 17:00.',
      },
      {
        id: 'cp-signoff',
        labelRu: 'Вежливая концовка письма',
        patterns: [
          'z poważaniem',
          'pozdrawiam',
          'z g[óo]ry dzi[ęe]kuj[ęe]',
        ],
        hintPl: 'Z góry dziękuję za pomoc. Z poważaniem, Tomasz.',
      },
    ],
    sampleAnswer: {
      textPl:
        'Dzień dobry, Panie Marku!\n\nPiszę do Pana w ważnej sprawie dotyczącej wynajmowanego mieszkania przy ulicy Długiej. Niestety dzisiaj rano zepsuła się pralka w łazience i nie odprowadza wody. Czy mógłby Pan skontaktować się z serwisem albo hydraulikiem? W tym tygodniu pracuję z domu, więc mogę przyjąć fachowca codziennie między godziną 10:00 a 16:00.\n\nZ góry dziękuję za szybką pomoc.\nPozdrawiam serdecznie,\nAnna Kowalska',
      translationRu:
        'Добрый день, пан Марек! Пишу Вам по важному делу относительно съёмной квартиры на улице Длугой. К сожалению, сегодня утром в ванной сломалась стиральная машина и не сливает воду. Не могли бы Вы связаться с сервисом или сантехником? На этой неделе я работаю из дома, поэтому могу принять мастера ежедневно с 10:00 до 16:00. Заранее благодарю за быструю помощь. Сердечно приветствую, Анна Ковальска.',
    },
  },
  {
    id: 'wrt-ogloszenie-bike',
    formType: 'ogloszenie',
    level: 'A2',
    titleRu: 'Объявление: продажа велосипеда (Ogłoszenie)',
    titlePl: 'Ogłoszenie: Sprzedam rower miejski',
    promptPl:
      'Chce Pan/Pani sprzedać swój rower w internecie albo na osiedlowej tablicy. Proszę napisać krótkie ogłoszenie: stan techniczny, cena, miasto/dzielnica i kontakt.',
    promptRu:
      'Напишите объявление о продаже городского велосипеда (формат короткой формы B1): заголовок OGŁOSZENIE / SPRZEDAM, описание состояния, цена в zł, район и телефон/контакт.',
    requirementsRu: [
      'Заголовок объявления (Ogłoszenie / Sprzedam...)',
      'Описание предмета и состояния (stan bardzo dobry, mało używany)',
      'Цена (zł / złotych) и место самовывоза (dzielnica / odbiór)',
      'Способ связи (kontakt telefoniczny, wiadomość)',
    ],
    minWords: 28,
    maxWords: 75,
    checkpoints: [
      {
        id: 'cp-title',
        labelRu: 'Ключевое слово объявления (Ogłoszenie / Sprzedam)',
        patterns: ['og[łl]oszenie', 'sprzedam', 'mam do sprzedania'],
        hintPl: 'OGŁOSZENIE: Sprzedam wygodny rower miejski!',
      },
      {
        id: 'cp-state',
        labelRu: 'Описание состояния и деталей',
        patterns: [
          'stan (?:bardzo )?dobry',
          'idealn',
          'ma[łl]o używan',
          'sprawny',
          'koszyk|ko[łl]a|hamulc|kolor',
        ],
        hintPl: 'Rower jest w bardzo dobrym stanie, mało używany, ma koszyk i oświetlenie.',
      },
      {
        id: 'cp-price',
        labelRu: 'Указаны цена (zł/złotych) и район/самовывоз',
        patterns: [
          'cena|kosztuje|\\d+\\s*(?:z[łl]|z[łl]ot)',
          'odbi[óo]r|mokot[óo]w|centrum|warszaw|krak[óo]w|osiedl',
        ],
        hintPl: 'Cena: 650 złotych (do lekkiej negocjacji). Odbiór osobisty na Mokotowie.',
      },
      {
        id: 'cp-contact',
        labelRu: 'Указан контакт для связи',
        patterns: [
          'kontakt',
          'prosz[ęe] dzwoni[ćc]',
          'prosz[ęe] pisa[ćc]',
          'telefon',
          'wiadomo[śs][ćc]',
        ],
        hintPl: 'Zainteresowanych proszę o kontakt telefoniczny lub wiadomość prywatną.',
      },
    ],
    sampleAnswer: {
      textPl:
        'OGŁOSZENIE: Sprzedam rower miejski!\n\nMam do sprzedania wygodny rower miejski w bardzo dobrym stanie technicznym. Rower był używany tylko przez jeden sezon, jest w pełni sprawny i ma praktyczny koszyk na zakupy oraz dzwonek.\n\nCena: 700 złotych (do małej negocjacji). Odbiór osobisty w centrum Wrocławia.\n\nZainteresowanych proszę o kontakt telefoniczny pod numerem 500 600 700 po godzinie 17:00 lub o wiadomość prywatną.',
      translationRu:
        'ОБЪЯВЛЕНИЕ: Продам городской велосипед! Продаю удобный городской велосипед в очень хорошем техническом состоянии. Велосипедом пользовались всего один сезон, он полностью исправен, есть практичная корзина для покупок и звонок. Цена: 700 злотых (возможен небольшой торг). Личный самовывоз в центре Вроцлава. Заинтересованных прошу звонить по номеру 500 600 700 после 17:00 или писать в личные сообщения.',
    },
  },
  {
    id: 'wrt-zaproszenie-party',
    formType: 'zaproszenie',
    level: 'B1',
    titleRu: 'Приглашение на новоселье (Zaproszenie)',
    titlePl: 'Zaproszenie na parapetówkę',
    promptPl:
      'Przeprowadził(a) się Pan/Pani do nowego mieszkania i zaprasza znajomych z kursu języka polskiego na małą parapetówkę w sobotę. Napisz zaproszenie ze wszystkimi potrzebnymi informacjami.',
    promptRu:
      'Вы переехали в новую квартиру и приглашаете друзей с курсов на новоселье (parapetówka) в субботу. Укажите повод, дату/время, адрес, формат встречи и просьбу подтвердить участие.',
    requirementsRu: [
      'Слово-приглашение и обращение (Serdecznie zapraszam / Kochani!)',
      'Повод события (przeprowadzka / parapetówka)',
      'Точные дата, время и адрес',
      'Просьба подтвердить приход (Proszę o potwierdzenie obecności)',
    ],
    minWords: 35,
    maxWords: 85,
    checkpoints: [
      {
        id: 'cp-invite',
        labelRu: 'Приветствие и приглашение (Zapraszam)',
        patterns: ['zapraszam', 'zaproszenie'],
        hintPl: 'Cześć! Serdecznie zapraszam Was na moją parapetówkę!',
      },
      {
        id: 'cp-reason',
        labelRu: 'Указан повод (новоселье / новая квартира)',
        patterns: [
          'parapet[óo]wk',
          'nowe mieszkani',
          'nowego mieszkania',
          'przeprowadz',
        ],
        hintPl: 'W końcu przeprowadziłem się do nowego mieszkania i chcę to świętować.',
      },
      {
        id: 'cp-when-where',
        labelRu: 'Есть время (sobota / godzina) и адрес (ul. / mieszkanie)',
        patterns: [
          'sobot[ęea]|pi[ąa]tek|niedziel',
          'o godzinie|godz\\.?|\\d{1,2}:\\d{2}',
          'ul\\.|ulicy|adres|mieszkani[ea]',
        ],
        hintPl: 'Spotykamy się w tę sobotę o godzinie 18:00 przy ulicy Słonecznej 12/4.',
      },
      {
        id: 'cp-rsvp',
        labelRu: 'Детали программы или просьба подтвердить участие',
        patterns: [
          'potwierdz',
          'dajcie zna[ćc]',
          'będę czeka[ćc]',
          'do zobaczenia',
          'przekąsk|kolacj|tort',
        ],
        hintPl: 'Przygotuję polskie przekąski i dobrą muzykę. Dajcie znać do czwartku, czy przyjdziecie!',
      },
    ],
    sampleAnswer: {
      textPl:
        'Cześć kochani!\n\nSerdecznie zapraszam Was na parapetówkę z okazji przeprowadzki do mojego nowego mieszkania. Impreza odbędzie się w najbliższą sobotę, 15 maja, o godzinie 18:00 przy ulicy Słonecznej 14, mieszkanie 8 (kod do domofonu: 80).\n\nNie musicie nic przynosić — przygotuję ciepłą kolację, przekąski oraz ciasto. Będzie okazja spokojnie porozmawiać po polsku!\n\nProszę o potwierdzenie obecności do czwartku. Do zobaczenia!',
      translationRu:
        'Привет, дорогие! Сердечно приглашаю вас на новоселье по случаю переезда в мою новую квартиру. Вечеринка состоится в ближайшую субботу, 15 мая, в 18:00 по адресу ул. Слонечна 14, квартира 8 (код домофона: 80). Ничего не нужно приносить — я приготовлю тёплый ужин, закуски и торт. Будет повод спокойно пообщаться по-польски! Прошу подтвердить участие до четверга. До встречи!',
    },
  },
  {
    id: 'wrt-email-urzad',
    formType: 'email',
    level: 'B1',
    titleRu: 'Официальный e-mail в ужонд / школу о переносе визита',
    titlePl: 'Oficjalny e-mail w sprawie zmiany terminu wizyty',
    promptPl:
      'Ma Pan/Pani umówioną wizytę w urzędzie (albo egzamin w szkole), ale z ważnego powodu nie może Pan/Pani przyjść. Proszę napisać oficjalny e-mail z prośbą o zmianę terminu.',
    promptRu:
      'На экзамене B1 часто встречается официальное письмо в учреждение. Объясните, на какую дату был визит, укажите причину переноса и вежливо попросите назначить новый срок.',
    requirementsRu: [
      'Официальное обращение (Szanowni Państwo)',
      'Вежливая завязка и ссылка на назначенную дату визита',
      'Уважительная причина переноса (choroba, wyjazd służbowy)',
      'Вежливая просьба о новом сроке и официальная подпись (Z poważaniem)',
    ],
    minWords: 45,
    maxWords: 120,
    checkpoints: [
      {
        id: 'cp-formal-open',
        labelRu: 'Официальное обращение (Szanowni Państwo / Szanowna Pani)',
        patterns: [
          'szanowni pa[ńn]stwo',
          'szanowna pani',
          'szanowny panie',
        ],
        hintPl: 'Szanowni Państwo,',
      },
      {
        id: 'cp-context-date',
        labelRu: 'Указана тема и дата запланированного визита',
        patterns: [
          'wizyt[ęeyay]',
          'termin',
          'rezerwacj',
          'spotkani',
          'zapisan',
        ],
        hintPl: 'Uprzejmie informuję, że na dzień 20 maja miałem umówioną wizytę w sprawie karty pobytu.',
      },
      {
        id: 'cp-reason-change',
        labelRu: 'Причина и просьба о переносе (zmiana / przełożenie terminu)',
        patterns: [
          'niestety',
          'nie mog[ęe]',
          'z powodu|ponieważ',
          'zmian[ęya] terminu',
          'prze[łl]ożeni',
          'nowy termin',
        ],
        hintPl: 'Niestety z powodu nagłej choroby nie będę mógł przyjść. Uprzejmie proszę o zmianę terminu.',
      },
      {
        id: 'cp-formal-close',
        labelRu: 'Вежливое завершение (Z poważaniem / Łączę wyrazy szacunku)',
        patterns: [
          'z poważaniem',
          '[łl][ąa]cz[ęe] wyrazy szacunku',
          'prosz[ęe] o kontakt',
          'dzie[ńn] .*dzi[ęe]kuj[ęe]|z g[óo]ry dzi[ęe]kuj[ęe]',
        ],
        hintPl: 'Przepraszam za utrudnienia i z góry dziękuję za wyrozumiałość. Z poważaniem, Jan Nowak.',
      },
    ],
    sampleAnswer: {
      textPl:
        'Szanowni Państwo,\n\nuprzejmie informuję, że na dzień 18 maja o godzinie 10:30 miałem umówioną wizytę w Państwa urzędzie w sprawie odbioru dokumentów. Niestety z powodu pilnego wyjazdu służbowego nie będę mógł zjawić się osobiście w tym dniu.\n\nBardzo przepraszam za tę sytuację i uprzejmie proszę o zmianę terminu spotkania na przyszły tydzień — najlepiej we wtorek albo w środę po godzinie 12:00. Proszę o potwierdzenie nowej daty drogą mailową.\n\nZ poważaniem,\nPaweł Zieliński',
      translationRu:
        'Уважаемые господа, вежливо сообщаю, что на 18 мая в 10:30 у меня был назначен визит в Вашем учреждении по поводу получения документов. К сожалению, из-за срочной командировки я не смогу явиться лично в этот день. Очень извиняюсь за сложившуюся ситуацию и вежливо прошу перенести срок встречи на следующую неделю — лучше всего во вторник или среду после 12:00. Прошу подтвердить новую дату по электронной почте. С уважением, Павел Зелиньский.',
    },
  },
];

export function getWritingTaskById(taskId: string): WritingTask | undefined {
  return WRITING_TASKS.find((t) => t.id === taskId);
}
