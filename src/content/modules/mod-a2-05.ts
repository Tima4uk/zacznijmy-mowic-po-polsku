import { CourseModule } from '@/types/curriculum';

export const MODULE_A2_05: CourseModule = {
  id: 'mod-a2-05',
  releaseNumber: 11,
  level: 'A2',
  titlePl: 'Bank, reklamacje i Stopniowanie przymiotników',
  titleRu: 'Банк, возврат товара, рекламации и Степени сравнения',
  subtitleRu:
    'Сравниваем тарифы в банках и подаём рекламацию (rękojmia / zwrot pieniędzy): осваиваем степени сравнения прилагательных и наречий (tani → tańszy → najtańszy; dobry → lepszy; dobrze → lepiej), союзы niż / od + Dopełniacz и Biernik мужско-личного рода (znam dobrych doradców).',
  estimatedHours: 4.5,
  learningGoalsRu: [
    'Образовывать сравнительную и превосходную степень прилагательных (-szy / -ejszy, opisowe bardziej/najbardziej) и знать главные исключения: dobry→lepszy, zły→gorszy, duży→większy, mały→mniejszy, drogi→droższy, tani→tańszy.',
    'Строить сравнения двумя способами: «lepszy niż tamten» (И. п.) и «lepszy od tamtego» (Dopełniacz), а также усиливать сравнение словом znacznie / o wiele / dużo (dużo tańszy!).',
    'Образовывать степени сравнения наречий (dobrze→lepiej, źle→gorzej, dużo→więcej, mało→mniej, szybko→szybciej, tanio→taniej) и ставить мужско-личные объекты в Biernik = Dopełniacz (Widzę naszych klientów).',
    'Уверенно обсуждать банковские условия (konto, przelew, prowizja, BLIK) и требовать возврат/замену бракованного товара по чеку (paragon, reklamacja, rękojmia).',
  ],
  lessons: [
    // =========================================================================
    // УРОК 11.1: Степени сравнения прилагательных (Stopniowanie przymiotników)
    // =========================================================================
    {
      id: 'les-a2-05-1',
      number: '11.1',
      titlePl: 'Tańszy, lepszy czy najbardziej korzystny? Stopniowanie przymiotników',
      titleRu: 'Степени сравнения прилагательных: суффиксы, исключения и konstrukcji niż / od',
      estimatedMinutes: 11,
      objectivesRu: [
        'Освоить регулярное образование (-szy / -ejszy + naj-): nowy → nowszy → najnowszy, tani → tańszy → najtańszy, ważny → ważniejszy → najważniejszy',
        'Выучить 6 обязательных исключений: dobry (lepszy), zły (gorszy), duży (większy), mały (mniejszy), długi (dłuższy), drogi (droższy)',
        'Сравнивать предложения банков через «niż» (+ Mianownik) или «od» (+ Dopełniacz): Ta oferta jest lepsza niż tamta / od tamtej',
      ],
      theory: {
        title: 'Как сравнивать качество, цену и условия по-польски',
        summaryRu:
          'По-польски НЕЛЬЗЯ сказать «bardziej dobry» или «więcej tani»! Большинство коротких прилагательных меняются суффиксом -szy / -ejszy (и приставкой naj- для превосходной степени), 6 частых слов имеют особый корень (dobry→lepszy), а длинные или заимствованные слова используют описательную форму z «bardziej / najbardziej» (bardziej korzystny, najbardziej popularny).',
        keyRules: [
          {
            ruleTitle: '1. Три способа образования степеней сравнения',
            explanationRu:
              '• Простой (-szy / -ejszy): szybki → szybszy → najszybszy; prosty → prostszy; tani → tańszy (с ń!); łatwy → łatwiejszy; ładny → ładniejszy.\n• Исключения (заучить наизусть!): dobry → lepszy → najlepszy; zły → gorszy → najgorszy; duży → większy → największy; mały → mniejszy → najmniejszy; długi → dłuższy; drogi → droższy; lekki → lżejszy.\n• Описательный (длинные/заимств. слова): korzystny → bardziej korzystny → najbardziej korzystny; nowoczesny → bardziej nowoczesny.',
            wrongExample: 'Ten bank jest bardziej dobry i więcej tani niż tamten.',
            correctExample: 'Ten bank jest lepszy i znacznie tańszy niż tamten (или od tamtego).',
            translationRu: 'Этот банк лучше и значительно дешевле, чем тот.',
          },
          {
            ruleTitle: '2. Союзы «niż» (чем) и «od» (от/кого)',
            explanationRu:
              '• niż + падеж сравниваемого слова (обычно Mianownik): Nowy telefon jest droższy niż stary.\n• od + Dopełniacz: Nowy telefon jest droższy od starego.\n• Усиление («намного лучше / дешевле»): znacznie / o wiele / dużo + сравнительная степень (o wiele lepszy, dużo tańszy — НИКОГДА «bardziej lepszy»!).',
            wrongExample: 'Ta karta jest bardzo lepsza od druga karta.',
            correctExample: 'Ta karta jest o wiele (или znacznie) lepsza od drugiej karty.',
            translationRu: 'Эта карта намного лучше другой карты.',
          },
        ],
        table: {
          headers: ['Stopień równy (какой?)', 'Stopień wyższy (какой -ее?)', 'Stopień najwyższy (самый...)'],
          rows: [
            ['dobry (хороший)', 'lepszy', 'najlepszy'],
            ['zły (плохой)', 'gorszy', 'najgorszy'],
            ['duży (большой)', 'większy', 'największy'],
            ['mały (маленький)', 'mniejszy', 'najmniejszy'],
            ['tani (дешёвый)', 'tańszy (!)', 'najtańszy'],
            ['drogi (дорогой)', 'droższy (!)', 'najdroższy'],
            ['szybki / prosty', 'szybszy / prostszy', 'najszybszy / najprostszy'],
            ['korzystny (выгодный)', 'bardziej korzystny', 'najbardziej korzystny'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a2-05-1-1',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Вы выбираете тариф в банке. Выберите единственно грамотное сравнение двух предложений:',
          grammarTag: 'Stopniowanie: lepszy + tańszy niż',
          explanationRu:
            'dobry → lepszy (никогда «bardziej dobry»!), tani → tańszy (с ń!), сравнение = niż тамта.',
          options: [
            {
              id: 'opt-1',
              text: 'Ta druga oferta jest o wiele lepsza i tańsza niż pierwsza.',
              isCorrect: true,
              feedbackRu: 'Верно! Идеальная комбинация: «o wiele lepsza i tańsza niż...».',
            },
            {
              id: 'opt-2',
              text: 'Ta druga oferta jest bardziej dobra i więcej tania niż pierwsza.',
              isCorrect: false,
              feedbackRu: '«Dobry» имеет исключение «lepszy», а «tani» — «tańszy» (никогда «więcej tania»!).',
            },
            {
              id: 'opt-3',
              text: 'Ta druga oferta jest bardzo lepsza od pierwsza.',
              isCorrect: false,
              feedbackRu: 'После «od» нужен Dopełniacz («od pierwszej»), и со сравнением не ставят «bardzo» (нужно o wiele / znacznie / dużo).',
            },
          ],
        },
        {
          id: 'ex-a2-05-1-2',
          type: 'matching_pairs',
          skill: 'vocabulary',
          difficulty: 1,
          promptRu: 'Соедините базовое прилагательное с его сравнительной степенью (высшей):',
          leftColumnLabel: 'Базовая форма',
          rightColumnLabel: 'Сравнительная степень',
          grammarTag: 'Wyjątki stopniowania: dobry, zły, duży, drogi',
          explanationRu:
            'dobry → lepszy, zły → gorszy, duży → większy, drogi → droższy.',
          pairs: [
            { id: 'p1', leftText: 'dobry (хороший)', rightText: 'lepszy' },
            { id: 'p2', leftText: 'zły (плохой)', rightText: 'gorszy' },
            { id: 'p3', leftText: 'duży (большой)', rightText: 'większy' },
            { id: 'p4', leftText: 'drogi (дорогой)', rightText: 'droższy' },
          ],
        },
        {
          id: 'ex-a2-05-1-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Поставьте прилагательные в превосходную («самый...») или сравнительную степень:',
          sentenceTemplate:
            'Szukam {{0}} (tani — ж.р., самый дешёвый!) oferty na telefon, bo mój obecny abonament jest {{1}} (drogi — м.р., дороже) niż oferta konkurencji.',
          grammarTag: 'najtańszej (D.) + droższy niż',
          explanationRu:
            'szukam чего? (Dopełniacz ж.р.) → najtańszej (naj + tańsza + -ej); abonament (м.р.) → droższy.',
          blanks: [
            { acceptedAnswers: ['najtańszej'], baseWordHint: 'tani (самый, ж.р. Род. п.)' },
            { acceptedAnswers: ['droższy'], baseWordHint: 'drogi (дороже, м.р.)' },
          ],
        },
        {
          id: 'ex-a2-05-1-4',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите ошибку после предлога «od» в сравнении товаров и исправьте падеж:',
          words: ['Nowe', 'konto', 'internetowe', 'jest', 'znacznie', 'szybsze', 'od', 'tradycyjny', 'przelew', 'w', 'oddziale.'],
          errorWordIndex: 7,
          acceptedCorrections: ['tradycyjnego'],
          errorHintRu:
            'После предлога «od» при сравнении ВСЕГДА ставится Dopełniacz: od tradycyjnego przelewu!',
          grammarTag: 'Stopniowanie: od + Dopełniacz',
          explanationRu:
            'od кого/чего? → od tradycyjnego przelewu (или niż tradycyjny przelew).',
        },
        {
          id: 'ex-a2-05-1-5',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите фразу в магазине: «У вас есть более дешёвая модель, но с большей памятью?».',
          targetSentences: ['Czy mają Państwo tańszy model, ale z większą pamięcią?'],
          tokens: [
            'Czy',
            'mają',
            'Państwo',
            'tańszy',
            'model,',
            'ale',
            'z',
            'większą',
            'pamięcią?',
            'taniszy',
            'dużą',
          ],
          grammarTag: 'tańszy model + z większą pamięcią',
          explanationRu:
            'tańszy model (м.р. Вин. п. неживой) + z większą pamięcią (z + Narzędnik ж.р.).',
        },
        {
          id: 'ex-a2-05-1-6',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите: «Это самое выгодное (najbardziej korzystny) банковское предложение на рынке».',
          acceptedAnswers: [
            'To jest najbardziej korzystna oferta bankowa na rynku.',
            'To najbardziej korzystna oferta bankowa na rynku.',
            'To jest najkorzystniejsza oferta bankowa na rynku.',
          ],
          hintTokens: [
            'To jest',
            'najbardziej korzystna',
            'oferta bankowa',
            'na rynku.',
          ],
          grammarTag: 'najbardziej korzystna oferta na rynku',
          explanationRu:
            'Слово korzystna женского рода (oferta), поэтому najbardziej korzystna (или краткое najkorzystniejsza) + na rynku (Miejscownik).',
        },
      ],
    },

    // =========================================================================
    // УРОК 11.2: Наречия (lepiej, więcej, taniej) и Biernik мужско-личного рода
    // =========================================================================
    {
      id: 'les-a2-05-2',
      number: '11.2',
      titlePl: 'Lepiej, szybciej, taniej i Biernik męskoosobowy (znam dobrych doradców)',
      titleRu: 'Сравнение наречий (lepiej, więcej) и Винительный падеж муж.-лич. рода',
      estimatedMinutes: 11,
      objectivesRu: [
        'Образовывать сравнительную и превосходную степень наречий (-ej / -iej: szybko → szybciej, tanio → taniej, drogo → drożej) и исключения (dobrze → lepiej, źle → gorzej, dużo → więcej, mało → mniej)',
        'Понимать правило Biernik множественного числа: для мужчин (męskoosobowy) Biernik = Dopełniacz! (Znam dobrych doradców, Widzę naszych klientów)',
        'Спрягать глагол PŁACIĆ (платить) во всех лицах настоящего времени (płacę, płacisz, płacą — не płacęm!)',
      ],
      theory: {
        title: 'Наречия в сравнении и Biernik мужско-личного рода',
        summaryRu:
          '1) Сравнительная степень наречий в польском почти всегда заканчивается на -ej / -iej (szybko → szybciej, tanio → taniej, łatwo → łatwiej), а 4 слова имеют другие корни: dobrze→lepiej, źle→gorzej, dużo→więcej, mało→mniej.\n2) Винительный падеж (Biernik: kogo? co?) во множественном числе работает по правилу одушевлённости людей: для НЕмужско-личного рода Biernik = Mianownik (kupuję nowe karty), а для МУЖСКО-ЛИЧНОГО рода Biernik = Dopełniacz (znam dobrych doradców, widzę naszych sąsiadów)!',
        keyRules: [
          {
            ruleTitle: '1. Наречия (как? lepiej, taniej, szybciej, więcej)',
            explanationRu:
              '• dobrze → lepiej → najlepiej (Ten telefon działa lepiej niż stary.)\n• źle → gorzej → najgorzej (Słuchawki grają coraz gorzej.)\n• dużo → więcej → najwięcej (W tym banku płacisz więcej za przelew.)\n• mało → mniej → najmniej (Teraz wydaję znacznie mniej.)\n• tanio → taniej, drogo → drożej, szybko → szybciej (BLIK-iem zapłacisz najszybciej!).',
            wrongExample: 'W internecie można kupić te słuchawki więcej tanio.',
            correctExample: 'W internecie można kupić te słuchawki znacznie taniej.',
            translationRu: 'В интернете можно купить эти наушники значительно дешевле.',
          },
          {
            ruleTitle: '2. Biernik множественного числа: Kogo widzę? (m.os. = Dopełniacz)',
            explanationRu:
              '• Люди (мужчины / смешанная группа) = окончания как в Dopełniacz (-ych/-ich + -ów/-y/-i): Znam miłych doradców. Szanuję swoich klientów. Spotkałem polskich kolegów.\n• Женщины / дети / вещи = как Mianownik: Widzę moje córki. Kupuję nowe słuchawki.',
            wrongExample: 'Znam ci dobrzy doradcy z naszego oddziału banku.',
            correctExample: 'Znam tych dobrych doradców z naszego oddziału banku.',
            translationRu: 'Я знаю этих хороших консультантов из нашего отделения банка.',
          },
        ],
        table: {
          headers: ['Лицо', 'PŁACIĆ (платить)', 'Наречие: База → Сравнит. → Превосх.'],
          rows: [
            ['ja', 'płacę', 'dobrze → lepiej → najlepiej'],
            ['ty', 'płacisz', 'źle → gorzej → najgorzej'],
            ['on / ona / Pan / Pani', 'płaci', 'dużo → więcej → najwięcej'],
            ['my', 'płacimy', 'mało → mniej → najmniej'],
            ['wy', 'płacicie', 'tanio → taniej → najtaniej'],
            ['oni / one / Państwo', 'płacą', 'szybko → szybciej → najszybciej'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a2-05-2-1',
          type: 'conjugation_matrix',
          skill: 'grammar',
          difficulty: 1,
          promptRu: 'Заполните матрицу спряжения глагола PŁACIĆ (платить — II спряжение, чередование ć/c!):',
          verbInfinitivePl: 'PŁACIĆ',
          verbTranslationRu: 'платить',
          conjugationGroup: 'II спряжение (-ę/-isz, ć → c в 1 л. ед. ч. и 3 л. мн. ч.)',
          grammarTag: 'Koniugacja: płacić (płacę, płacisz, płacą)',
          explanationRu:
            'ja płacę, ty płacisz, on/ona płaci, my płacimy, wy płacicie, oni/Państwo płacą.',
          cells: [
            { personLabel: 'ja', acceptedAnswers: ['płacę'], endingHint: '-cę' },
            { personLabel: 'ty', prefilledValue: 'płacisz', endingHint: '-cisz' },
            { personLabel: 'on / ona / Pan / Pani', acceptedAnswers: ['płaci'], endingHint: '-ci' },
            { personLabel: 'my', acceptedAnswers: ['płacimy'], endingHint: '-cimy' },
            { personLabel: 'wy', acceptedAnswers: ['płacicie'], endingHint: '-cicie' },
            { personLabel: 'oni / one / Państwo', acceptedAnswers: ['płacą'], endingHint: '-cą' },
          ],
        },
        {
          id: 'ex-a2-05-2-2',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Выберите верное предложение со сравнительным наречием («дешевле и быстрее»):',
          grammarTag: 'Stopniowanie przysłówków: taniej i szybciej',
          explanationRu:
            'Как? → taniej (от tanio) i szybciej (от szybko), а «mniej» означает «меньше (платить комиссии)».',
          options: [
            {
              id: 'opt-1',
              text: 'Przelew w aplikacji działa szybciej, a za zakupy w sieci płacisz taniej.',
              isCorrect: true,
              feedbackRu: 'Отлично! Оба наречия («szybciej» и «taniej») образованы точно.',
            },
            {
              id: 'opt-2',
              text: 'Przelew w aplikacji działa szybciejszy, a za zakupy płacisz tańszy.',
              isCorrect: false,
              feedbackRu: 'Вы использовали прилагательные (szybszy/tańszy — какой?), а здесь на вопрос «как?» нужны наречия (szybciej/taniej)!',
            },
            {
              id: 'opt-3',
              text: 'Przelew w aplikacji działa bardziej szybko, a płacisz mniej drogo.',
              isCorrect: false,
              feedbackRu: 'Для коротких наречий в польском всегда используется суффиксная форма: szybciej, taniej.',
            },
          ],
        },
        {
          id: 'ex-a2-05-2-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Поставьте мужско-личный объект в Biernik (= Dopełniacz!) и наречие в сравнительную степень:',
          sentenceTemplate:
            'Nasz bank ceni swoich {{0}} (stały — м.-л. мн. ч.) {{1}} (klient — м.-л. мн. ч.), dlatego obsługuje ich jeszcze {{2}} (dobrze — лучше).',
          grammarTag: 'Biernik m.os.: swoich stałych klientów + lepiej',
          explanationRu:
            'ceni kogo? (Biernik m.os. = Dopełniacz!) → stałych klientów; obsługuje jak? → lepiej.',
          blanks: [
            { acceptedAnswers: ['stałych'], baseWordHint: 'stały (кого? мн. ч.)' },
            { acceptedAnswers: ['klientów'], baseWordHint: 'klient (кого? мн. ч.)' },
            { acceptedAnswers: ['lepiej'], baseWordHint: 'dobrze (лучше)' },
          ],
        },
        {
          id: 'ex-a2-05-2-4',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите ошибку в падеже мужско-личного дополнения («встретили новых коллег») и исправьте её:',
          words: ['Wczoraj', 'w', 'banku', 'spotkaliśmy', 'nasi', 'nowi', 'doradcy', 'od', 'kredytów', 'hipotecznych.'],
          errorWordIndex: 6,
          acceptedCorrections: ['doradców'],
          errorHintRu:
            '«Spotkać kogo?»: для мужчин (doradcy) Biernik равен Dopełniacz! (полностью: naszych nowych doradców).',
          grammarTag: 'Biernik m.os. = Dopełniacz (doradców)',
          explanationRu:
            'Правильная форма: naszych nowych doradców (после глагола spotkać нельзя оставлять Mianownik «doradcy»).',
        },
        {
          id: 'ex-a2-05-2-5',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите фразу о тарифе: «Если будешь платить картой, то заплатишь меньше комиссии».',
          targetSentences: ['Jeżeli będziesz płacić kartą, to zapłacisz mniej prowizji.'],
          tokens: [
            'Jeżeli',
            'będziesz',
            'płacić',
            'kartą,',
            'to',
            'zapłacisz',
            'mniej',
            'prowizji.',
            'mało',
            'kartę,',
          ],
          grammarTag: 'płacić kartą + mniej prowizji (Dopełniacz)',
          explanationRu:
            'платить чем? = kartą (Narzędnik); меньше чего? = mniej prowizji (Dopełniacz).',
        },
        {
          id: 'ex-a2-05-2-6',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите: «Мой новый ноутбук работает быстрее, и я знаю нескольких хороших специалистов по ремонту».',
          acceptedAnswers: [
            'Mój nowy laptop działa szybciej i znam kilku dobrych specjalistów od napraw.',
            'Mój nowy laptop działa szybciej, a ja znam kilku dobrych specjalistów od napraw.',
            'Mój nowy laptop pracuje szybciej i znam kilku dobrych specjalistów.',
            'Mój nowy laptop działa szybciej i znam kilku dobrych fachowców.',
          ],
          hintTokens: [
            'Mój nowy laptop',
            'działa szybciej',
            'i znam',
            'kilku dobrych specjalistów.',
          ],
          grammarTag: 'działa szybciej + znam kilku dobrych specjalistów',
          explanationRu:
            'работает быстрее (о технике) = działa szybciej; знаю нескольких хороших специалистов = znam kilku dobrych specjalistów / fachowców.',
        },
      ],
    },

    // =========================================================================
    // УРОК 11.3: Банк, BLIK и подача рекламации / возврат товара (Живой диалог)
    // =========================================================================
    {
      id: 'les-a2-05-3',
      number: '11.3',
      titlePl: 'W sklepie i w banku: reklamacja, rękojmia i zwrot pieniędzy',
      titleRu: 'В магазине и банке: рекламация, гарантия (rękojmia) и возврат денег',
      estimatedMinutes: 13,
      objectivesRu: [
        'Различать возврат исправного товара (zwrot towaru — в интернет-магазинах по закону Польши 14 дней) и рекламацию брака (reklamacja z tytułu rękojmi / gwarancji — 2 года)',
        'Уверенно просить возврат денег на карту или BLIK по чеку (paragon) или фактуре',
        'Понимать на слух условия банковского обслуживания (konto za 0 zł, prowizja, przelew ekspresowy)',
      ],
      theory: {
        title: 'Права потребителя и банковские термины в Польше (2026)',
        summaryRu:
          'В Польше покупателя очень хорошо защищает закон: при покупке онлайн вы имеете право вернуть товар без объяснения причин в течение 14 dni (zwrot). Если же покупка сломалась в течение 2 лет (даже в обычном магазине!), вы подаёте reklamację z tytułu rękojmi (претензия продавцу — он отвечает в течение 14 dni!) — достаточно показать paragon (чек) или potwierdzenie płatności kartą.',
        keyRules: [
          {
            ruleTitle: 'Главные фразы в банке и отделе обслуживания (BOK / Obsługa Klienta)',
            explanationRu:
              '• Chcę złożyć reklamację — ten produkt przestał działać. — Хочу подать рекламацию — этот товар перестал работать.\n• Mam paragon i potwierdzenie płatności z aplikacji bankowej. — У меня есть чек и подтверждение оплаты из банковского приложения.\n• Proszę o zwrot pieniędzy na kartę albo wymianę na nowy egzemplarz. — Прошу возврат денег на карту или замену на новый экземпляр.\n• Ile wynosi prowizja za przelew zagraniczny? — Сколько составляет комиссия за международный перевод?',
            correctExample: 'Chcę złożyć reklamację na podstawie paragonu i proszę o zwrot pieniędzy.',
            translationRu: 'Я хочу подать рекламацию на основании чека и прошу возврат денег.',
          },
        ],
      },
      dialogue: {
        title: 'Подача рекламации в магазине электроники',
        contextRu: 'Павел приносит сломанные беспроводные наушники в punkt obsługi klienta (BOK) с чеком.',
        lines: [
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Dzień dobry! Kupiłem u Państwa te słuchawki trzy miesiące temu, ale lewa słuchawka już nie działa. Chcę złożyć reklamację.',
            ru: 'Добрый день! Я купил у вас эти наушники три месяца назад, но левый наушник уже не работает. Хочу подать рекламацию.',
            audioUrl: '/audio/mod-a2-05/dlg-1.mp3',
            grammarNote: 'u Państwa (у вашей фирмы); złożyć reklamację (подать претензию)',
          },
          {
            speaker: 'Doradca',
            role: 'npc',
            pl: 'Dzień dobry! Oczywiście, proszę pokazać paragon albo fakturę. Czy woli Pan naprawę, wymianę na nowe czy zwrot pieniędzy?',
            ru: 'Добрый день! Конечно, покажите, пожалуйста, чек или фактуру. Вы предпочитаете ремонт, замену на новые или возврат денег?',
            audioUrl: '/audio/mod-a2-05/dlg-2.mp3',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Oto paragon w aplikacji. Wolałbym zwrot pieniędzy, bo planuję kupić droższy, ale lepszy model.',
            ru: 'Вот чек в приложении. Я бы предпочёл возврат денег, потому что планирую купить модель подороже, но получше.',
            audioUrl: '/audio/mod-a2-05/dlg-3.mp3',
          },
          {
            speaker: 'Doradca',
            role: 'npc',
            pl: 'Rozumiem. Zgłosimy reklamację z tytułu rękojmi. Odpowiedź wyślemy Panu SMS-em najpóźniej za czternaście dni.',
            ru: 'Понимаю. Оформим рекламацию по гарантии продавца (rękojmia). Ответ отправим вам по SMS не позднее чем через 14 дней.',
            audioUrl: '/audio/mod-a2-05/dlg-4.mp3',
            grammarNote: 'najpóźniej za czternaście dni (наречие najpóźniej в превосходной степени!)',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Świetnie. Czy w razie zwrotu pieniądze wrócą bezpośrednio na moje konto bankowe?',
            ru: 'Отлично. В случае возврата деньги вернутся напрямую на мой банковский счёт?',
            audioUrl: '/audio/mod-a2-05/dlg-5.mp3',
          },
          {
            speaker: 'Doradca',
            role: 'npc',
            pl: 'Tak, przelew na kartę, którą Pan płacił, przyjdzie jeszcze szybciej niż gotówka — zwykle w trzy dni robocze bez żadnej prowizji.',
            ru: 'Да, перевод на карту, которой вы платили, придёт ещё быстрее наличных — обычно за три рабочих дня без всякой комиссии.',
            audioUrl: '/audio/mod-a2-05/dlg-6.mp3',
          },
        ],
      },
      exercises: [
        {
          id: 'ex-a2-05-3-1',
          type: 'multiple_choice',
          skill: 'listening',
          difficulty: 1,
          promptRu:
            'Прослушайте объявление банковского консультанта о двух счетах и отметьте верный факт:',
          audioUrl: '/audio/mod-a2-05/ex-bank-reklamacja.mp3',
          audioTranscriptPl:
            'Konto Młodych jest tańsze niż Konto Standard, bo nie płacisz żadnej prowizji za zwykłe przelewy ani za wypłaty z bankomatów BLIK-iem.',
          grammarTag: 'Rozumienie ze słuchu: bank, prowizja, przelewy, BLIK',
          explanationRu:
            'Консультант сказал, что Konto Młodych дешевле («tańsze niż Konto Standard»), так как нет комиссии за переводы и снятие через BLIK.',
          options: [
            {
              id: 'opt-1',
              text: 'Konto Młodych дешевле, потому что там 0 комиссии за обычные переводы и снятие через BLIK.',
              isCorrect: true,
              feedbackRu: 'Точно! Вы уловили сравнение и условия без комиссии.',
            },
            {
              id: 'opt-2',
              text: 'Konto Standard выгоднее, потому что в Konto Młodych берут большую комиссию за BLIK.',
              isCorrect: false,
              feedbackRu: 'Наоборот: в Konto Młodych не платят prowizji ни за переводы, ни за BLIK.',
            },
            {
              id: 'opt-3',
              text: 'Оба счёта одинаковые по цене и не поддерживают переводы.',
              isCorrect: false,
              feedbackRu: 'Однозначно сказано «Konto Młodych jest tańsze niż Konto Standard».',
            },
          ],
        },
        {
          id: 'ex-a2-05-3-2',
          type: 'multiple_choice',
          skill: 'reading',
          difficulty: 1,
          promptRu:
            'На основе диалога в магазине: почему Павел просит именно возврат денег вместо ремонта?',
          grammarTag: 'Czytanie ze zrozumieniem: reklamacja i zwrot pieniędzy',
          explanationRu:
            'Павел сказал: «Wolałbym zwrot pieniędzy, bo planuję kupić droższy, ale lepszy model».',
          options: [
            {
              id: 'opt-1',
              text: 'Он хочет купить более дорогую, но более качественную модель.',
              isCorrect: true,
              feedbackRu: 'Верно! Вы точно поняли причину его выбора.',
            },
            {
              id: 'opt-2',
              text: 'Он потерял чек и боится, что за ремонт возьмут комиссию.',
              isCorrect: false,
              feedbackRu: 'Чек у Павла есть («Oto paragon w aplikacji»), а рекламация идёт без комиссии.',
            },
            {
              id: 'opt-3',
              text: 'Он предпочитает получить деньги наличными прямо сейчас.',
              isCorrect: false,
              feedbackRu: 'Он уточнил возврат именно «na moje konto bankowe» (на карту).',
            },
          ],
        },
        {
          id: 'ex-a2-05-3-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu: 'Дополните заявку на рекламацию и банковский перевод:',
          sentenceTemplate:
            'Złożyłem {{0}} (reklamacja — Вин. п.) w sklepie, bo produkt był zepsuty, i czekam teraz na {{1}} (zwrot — Вин. п.) pieniędzy na moje {{2}} (konto) bankowe.',
          grammarTag: 'złożyć reklamację + zwrot pieniędzy na konto',
          explanationRu:
            'złożyć co? → reklamację; czekać na co? → zwrot (pieniędzy); na moje konto.',
          blanks: [
            { acceptedAnswers: ['reklamację'], baseWordHint: 'reklamacja (Вин. п.)' },
            { acceptedAnswers: ['zwrot'], baseWordHint: 'возврат' },
            { acceptedAnswers: ['konto'], baseWordHint: 'счёт (ср. р.)' },
          ],
        },
        {
          id: 'ex-a2-05-3-4',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите вежливую просьбу на кассе: «У меня есть чек и я прошу возврат денег на карту».',
          targetSentences: ['Mam paragon i proszę o zwrot pieniędzy na kartę.'],
          tokens: [
            'Mam',
            'paragon',
            'i',
            'proszę',
            'o',
            'zwrot',
            'pieniędzy',
            'na',
            'kartę.',
            'pieniądze',
            'za',
          ],
          grammarTag: 'proszę o zwrot pieniędzy na kartę',
          explanationRu:
            '«возврат денег» = zwrot czego? (Dopełniacz: pieniędzy) + na kartę (куда? Biernik).',
        },
        {
          id: 'ex-a2-05-3-5',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите: «В этом банке международный перевод дешевле и проходит (idzie / dochodzi) быстрее, чем в старом банке».',
          acceptedAnswers: [
            'W tym banku przelew zagraniczny jest tańszy i idzie szybciej niż w starym banku.',
            'W tym banku przelew zagraniczny jest tańszy i dochodzi szybciej niż w starym banku.',
            'W tym banku przelew międzynarodowy jest tańszy i idzie szybciej niż w starym banku.',
          ],
          hintTokens: [
            'W tym banku',
            'przelew zagraniczny jest tańszy',
            'i idzie szybciej',
            'niż w starym banku.',
          ],
          grammarTag: 'przelew jest tańszy + idzie szybciej niż w starym banku',
          explanationRu:
            'przelew zagraniczny (м.р.) jest tańszy + idzie szybciej niż w starym banku.',
        },
      ],
    },
  ],

  // ===========================================================================
  // СЛОВАРЬ МОДУЛЯ 11 (12 карточек SRS)
  // ===========================================================================
  vocabulary: [
    {
      id: 'voc-a2-05-konto',
      pl: 'konto bankowe',
      ru: 'банковский счёт',
      pronunciationHint: 'конто банковэ',
      audioUrl: '/audio/mod-a2-05/voc-konto.mp3',
      partOfSpeech: 'noun',
      gender: 'n',
      governmentHint: 'otworzyć konto w banku; przelać pieniądze na konto',
      examples: [
        {
          pl: 'Otworzyłem darmowe konto bankowe przez internet w pięć minut.',
          ru: 'Я открыл бесплатный банковский счёт через интернет за пять минут.',
        },
      ],
      srsPromptSentence: 'Proszę wysłać zwrot pieniędzy bezpośrednio na moje {{0}} bankowe.',
      srsAcceptedAnswers: ['konto'],
      srsBaseHint: 'банковский счёт (ср. р.)',
    },
    {
      id: 'voc-a2-05-przelew',
      pl: 'przelew',
      ru: 'банковский перевод',
      pronunciationHint: 'пшэлев',
      audioUrl: '/audio/mod-a2-05/voc-przelew.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'zrobić przelew na telefon / na konto; przelew natychmiastowy',
      examples: [
        {
          pl: 'Zaraz zrobię przelew BLIK-iem na Twój numer telefonu.',
          ru: 'Сейчас сделаю перевод по BLIK на твой номер телефона.',
        },
      ],
      srsPromptSentence: 'Zwykły {{0}} w złotówkach dochodzi zazwyczaj następnego dnia roboczego.',
      srsAcceptedAnswers: ['przelew'],
      srsBaseHint: 'банковский перевод',
    },
    {
      id: 'voc-a2-05-prowizja',
      pl: 'prowizja',
      ru: 'банковская комиссия (сбор)',
      pronunciationHint: 'провизья',
      audioUrl: '/audio/mod-a2-05/voc-prowizja.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      falseFriendWarning:
        'Ложная ассоциация с «провизия (еда)»! По-польски «prowizja» = комиссия банка/агента (еда = jedzenie / żywność)!',
      examples: [
        {
          pl: 'Ten bank pobiera wysoką prowizję za wypłatę gotówki z obcego bankomatu.',
          ru: 'Этот банк берёт высокую комиссию за снятие наличных в чужом банкомате.',
        },
      ],
      srsPromptSentence: 'Płacę czynsz bez żadnej {{0}}, bo mój bank ma darmowe przelewy.',
      srsAcceptedAnswers: ['prowizji'],
      srsBaseHint: 'prowizja (после bez — Род. п.)',
    },
    {
      id: 'voc-a2-05-paragon',
      pl: 'paragon / faktura',
      ru: 'кассовый чек / счёт-фактура',
      pronunciationHint: 'парагон / фактура',
      audioUrl: '/audio/mod-a2-05/voc-paragon.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'poprosić o paragon; zachować paragon do reklamacji',
      examples: [
        {
          pl: 'Zawsze warto zachować paragon na wypadek reklamacji.',
          ru: 'Всегда стоит сохранить чек на случай рекламации.',
        },
      ],
      srsPromptSentence: 'Aby zwrócić towar w sklepie, potrzebujesz {{0}} albo potwierdzenia z banku.',
      srsAcceptedAnswers: ['paragonu', 'faktury'],
      srsBaseHint: 'paragon / faktura (после potrzebujesz — Род. п.)',
    },
    {
      id: 'voc-a2-05-reklamacja',
      pl: 'reklamacja',
      ru: 'рекламация / претензия по браку товара',
      pronunciationHint: 'рэкламацья',
      audioUrl: '/audio/mod-a2-05/voc-reklamacja.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'złożyć reklamację (подать претензию); uznać reklamację (удовлетворить)',
      examples: [
        {
          pl: 'Sklep ma czternaście dni na odpowiedź na moją reklamację.',
          ru: 'У магазина есть 14 дней на ответ по моей рекламации.',
        },
      ],
      srsPromptSentence: 'Kupiłem zepsuty zegarek i muszę dzisiaj złożyć {{0}}.',
      srsAcceptedAnswers: ['reklamację'],
      srsBaseHint: 'reklamacja (Вин. п.)',
    },
    {
      id: 'voc-a2-05-rekojmia',
      pl: 'rękojmia / gwarancja',
      ru: 'ответственность продавца по закону (2 года) / гарантия',
      pronunciationHint: 'рэнкоймя / гваранцья',
      audioUrl: '/audio/mod-a2-05/voc-rekojmia.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'z tytułu rękojmi (по законной гарантии продавца)',
      examples: [
        {
          pl: 'W Polsce rękojmia na nowe produkty trwa przez dwa lata.',
          ru: 'В Польше законная гарантия продавца (rękojmia) на новые товары длится два года.',
        },
      ],
      srsPromptSentence: 'Składam reklamację z tytułu {{0}} i proszę o wymianę produktu.',
      srsAcceptedAnswers: ['rękojmi', 'gwarancji'],
      srsBaseHint: 'rękojmia / gwarancja (Род. п.)',
    },
    {
      id: 'voc-a2-05-zwrot',
      pl: 'zwrot pieniędzy',
      ru: 'возврат денег',
      pronunciationHint: 'зврот пенэндзы',
      audioUrl: '/audio/mod-a2-05/voc-zwrot.mp3',
      partOfSpeech: 'phrase',
      governmentHint: 'prosić o zwrot pieniędzy na kartę / na konto',
      examples: [
        {
          pl: 'Zwrot pieniędzy za zakupy online przyszedł w dwa dni.',
          ru: 'Возврат денег за онлайн-покупки пришёл за два дня.',
        },
      ],
      srsPromptSentence: 'Nie chcę naprawy sprzętu — proszę o {{0}} na moje konto.',
      srsAcceptedAnswers: ['zwrot pieniędzy'],
      srsBaseHint: 'возврат денег',
    },
    {
      id: 'voc-a2-05-doradca',
      pl: 'doradca',
      ru: 'консультант / советник (в банке, налоговой)',
      pronunciationHint: 'дорадца',
      audioUrl: '/audio/mod-a2-05/voc-doradca.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'м.р. на -a! D. мн. ч. и Вин. мн. ч. м.-л.: doradców',
      examples: [
        {
          pl: 'Nasz doradca bankowy zaproponował nam tańszy kredyt.',
          ru: 'Наш банковский консультант предложил нам более дешёвый кредит.',
        },
      ],
      srsPromptSentence: 'W tym oddziale znam już dwóch świetnych {{0}} bankowych.',
      srsAcceptedAnswers: ['doradców'],
      srsBaseHint: 'doradca (два ... — Род. п. мн. ч.)',
    },
    {
      id: 'voc-a2-05-korzystny',
      pl: 'korzystny (bardziej korzystny)',
      ru: 'выгодный / благоприятный',
      pronunciationHint: 'кожыстны',
      audioUrl: '/audio/mod-a2-05/voc-korzystny.mp3',
      partOfSpeech: 'adj',
      governmentHint: 'bardziej korzystny / najkorzystniejszy kurs walut',
      examples: [
        {
          pl: 'Wymiana euro w kantorze internetowym jest znacznie bardziej korzystna.',
          ru: 'Обмен евро в онлайн-обменнике значительно выгоднее.',
        },
      ],
      srsPromptSentence: 'Wybrałem ten bank, ponieważ ma najbardziej {{0}} warunki dla firm.',
      srsAcceptedAnswers: ['korzystne'],
      srsBaseHint: 'korzystny (warunki — мн. ч.)',
    },
    {
      id: 'voc-a2-05-tanszy',
      pl: 'tańszy / droższy',
      ru: 'дешевле (более дешёвый) / дороже (более дорогой)',
      pronunciationHint: 'таньшы / дрожшы',
      audioUrl: '/audio/mod-a2-05/voc-tanszy.mp3',
      partOfSpeech: 'adj',
      governmentHint: 'tani → tańszy (с ń!); drogi → droższy (с rz/ż!)',
      examples: [
        {
          pl: 'Ten bilet jest tańszy niż bilet kupiony w pociągu.',
          ru: 'Этот билет дешевле, чем билет, купленный в поезде.',
        },
      ],
      srsPromptSentence: 'Ten abonament kosztuje tylko dwadzieścia złotych i jest dużo {{0}} od mojego.',
      srsAcceptedAnswers: ['tańszy'],
      srsBaseHint: 'tani (более дешёвый — м.р.)',
    },
    {
      id: 'voc-a2-05-lepszy',
      pl: 'lepszy / gorszy',
      ru: 'лучший (лучше) / худший (хуже)',
      pronunciationHint: 'лэпшы / горшы',
      audioUrl: '/audio/mod-a2-05/voc-lepszy.mp3',
      partOfSpeech: 'adj',
      governmentHint: 'dobry → lepszy → najlepszy; zły → gorszy → najgorszy',
      examples: [
        {
          pl: 'Nowa aplikacja bankowa jest o wiele lepsza niż stara wersja.',
          ru: 'Новое банковское приложение намного лучше старой версии.',
        },
      ],
      srsPromptSentence: 'Pani Zofio, czy może mi Pani polecić {{0}} ofertę niż ta podstawowa?',
      srsAcceptedAnswers: ['lepszą'],
      srsBaseHint: 'dobry (лучше — ж.р. Вин. п.)',
    },
    {
      id: 'voc-a2-05-niz',
      pl: 'niż / od',
      ru: 'чем (для сравнения)',
      pronunciationHint: 'ниж / од',
      audioUrl: '/audio/mod-a2-05/voc-niz.mp3',
      partOfSpeech: 'phrase',
      governmentHint: 'lepszy niż tamten (И.п.) ИЛИ lepszy od tamtego (Dopełniacz)',
      examples: [
        {
          pl: 'Płatność BLIK-iem jest szybsza niż tradycyjny przelew.',
          ru: 'Оплата через BLIK быстрее, чем обычный перевод.',
        },
      ],
      srsPromptSentence: 'Mój nowy telefon działa dwa razy szybciej {{0}} stary.',
      srsAcceptedAnswers: ['niż', 'od starego'],
      srsBaseHint: 'чем (союз сравнения)',
    },
  ],

  // ===========================================================================
  // КВЕСТ МОДУЛЯ 11
  // ===========================================================================
  quest: {
    id: 'quest-a2-05',
    title: 'Миссия 11: Выбор банковского счёта и возврат брака по рекламации',
    descriptionRu:
      'Сравните два банковских тарифа с консультантом (tańszy, lepszy, bez prowizji), а затем подайте рекламацию в магазине, потребовав zwrot pieniędzy na konto.',
    locationName: 'Oddział Banku i Punkt Obsługi Klienta',
    completionTitleRu: 'Финансовые и потребительские права защищены!',
    completionMessageRu:
      'Вы отлично сравнили условия через -szy / bardziej / lepiej и уверенно оформили рекламацию на польском.',
    steps: [
      {
        id: 'qstep-a2-05-1',
        stepTitle: 'Этап 1: Сравнение банковских предложений',
        situationRu: 'Консультант предлагает два счёта. Уточните, какой из них выгоднее и быстрее.',
        npcSpeaker: 'Pan Piotr (Doradca)',
        npcLinePl: 'Mamy Konto Zwykłe i Konto Premium. Czym dokładnie jest Pan zainteresowany?',
        npcAudioUrl: '/audio/mod-a2-05/quest-npc-1.mp3',
        exercise: {
          id: 'ex-a2-05-q1',
          type: 'multiple_choice',
          skill: 'speaking',
          difficulty: 1,
          promptRu: 'Выберите точный и грамотный вопрос консультанту:',
          grammarTag: 'bardziej korzystne + mniejsza prowizja',
          explanationRu:
            '«bardziej korzystne» (более выгодное), «mniejsza prowizja» (меньшая комиссия) и «tańszy przelew».',
          options: [
            {
              id: 'opt-1',
              text: 'Które konto jest bardziej korzystne i ma mniejszą prowizję za przelewy zagraniczne?',
              isCorrect: true,
              feedbackRu: 'Идеально! Точные степени сравнения «bardziej korzystne» и «mniejszą prowizję».',
            },
            {
              id: 'opt-2',
              text: 'Które konto jest bardziej lepsze i ma więcej małą prowizję?',
              isCorrect: false,
              feedbackRu: 'Ошибки: нельзя «bardziej lepsze» и «więcej małą» (нужно «mniejszą»).',
            },
            {
              id: 'opt-3',
              text: 'Czy to konto jest najtaniej niż tamto i bez prowizji za jedzenie?',
              isCorrect: false,
              feedbackRu: 'Осторожно: «prowizja» — это комиссия, а «taniej» — наречие, здесь нужно прилагательное «tańsze».',
            },
          ],
        },
      },
      {
        id: 'qstep-a2-05-2',
        stepTitle: 'Этап 2: Оформление рекламации',
        situationRu: 'Вы возвращаете неисправный роутер по чеку и просите возврат денег на счёт.',
        npcSpeaker: 'Pani Zofia (BOK)',
        npcLinePl: 'Widzę usterkę. Czy ma Pan paragon i w jaki sposób chce Pan załatwić reklamację?',
        npcAudioUrl: '/audio/mod-a2-05/quest-npc-2.mp3',
        exercise: {
          id: 'ex-a2-05-q2',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu: 'Ответьте сотруднику отдела обслуживания:',
          sentenceTemplate:
            'Tak, mam {{0}} (paragon — Вин. п.). Proszę o {{1}} (zwrot) pieniędzy na kartę, bo chcę kupić lepszy model.',
          grammarTag: 'mam paragon + proszę o zwrot pieniędzy',
          explanationRu:
            'mam co? → paragon; proszę o co? → zwrot pieniędzy.',
          blanks: [
            { acceptedAnswers: ['paragon'], baseWordHint: 'чек' },
            { acceptedAnswers: ['zwrot'], baseWordHint: 'возврат' },
          ],
        },
      },
      {
        id: 'qstep-a2-05-3',
        stepTitle: 'Этап 3: Отзыв о работе специалистов',
        situationRu: 'Отметьте в опросе, что знаете лучших консультантов банка.',
        exercise: {
          id: 'ex-a2-05-q3',
          type: 'word_bank',
          skill: 'writing',
          difficulty: 2,
          promptRu:
            'Соберите фразу: «В этом отделении мы знаем самых лучших банковских консультантов».',
          targetSentences: ['W tym oddziale znamy najlepszych doradców bankowych.'],
          tokens: [
            'W',
            'tym',
            'oddziale',
            'znamy',
            'najlepszych',
            'doradców',
            'bankowych.',
            'najlepsi',
            'doradcy',
          ],
          grammarTag: 'Biernik m.os.: najlepszych doradców bankowych',
          explanationRu:
            'znamy kogo? (Biernik m.os. = Dopełniacz): najlepszych doradców bankowych.',
        },
      },
    ],
  },

  // ===========================================================================
  // ИТОГОВЫЙ ТЕСТ МОДУЛЯ 11
  // ===========================================================================
  finalTest: {
    id: 'test-a2-05',
    passingScorePercent: 80,
    exercises: [
      {
        id: 'test-a2-05-1',
        type: 'multiple_choice',
        skill: 'listening',
        difficulty: 2,
        promptRu:
          'Прослушайте ответ службы поддержки магазина и выберите верное утверждение:',
        audioUrl: '/audio/mod-a2-05/ex-a2-05-test-audio.mp3',
        audioTranscriptPl:
          'Uznaliśmy Pana reklamację. Zwrot pieniędzy wyślemy szybciej niż zwykle — jeszcze dzisiaj przelewem na konto bankowe bez żadnej prowizji.',
        grammarTag: 'Test A2.5: rozumienie ze słuchu (reklamacja, szybciej, przelewem)',
        explanationRu:
          'Рекламация одобрена («Uznaliśmy Pana reklamację»), деньги вернут ещё сегодня переводом на счёт без комиссии.',
        options: [
          {
            id: 'opt-1',
            text: 'Рекламацию приняли: деньги отправят сегодня переводом на счёт без комиссии.',
            isCorrect: true,
            feedbackRu: 'Верно! Вы точно поняли ответ поддержки.',
          },
          {
            id: 'opt-2',
            text: 'В возврате отказали, так как срок гарантии уже закончился.',
            isCorrect: false,
            feedbackRu: 'Сказано: «Uznaliśmy Pana reklamację» (мы удовлетворили вашу претензию).',
          },
        ],
      },
      {
        id: 'test-a2-05-2',
        type: 'cloze_input',
        skill: 'grammar',
        difficulty: 2,
        promptRu: 'Образуйте сравнительную и превосходную степень:',
        sentenceTemplate:
          'Ten telefon jest {{0}} (drogi — дороже) niż tamten, ale robi {{1}} (najlepszy — лучшие) zdjęcia i działa znacznie {{2}} (szybko — быстрее).',
        grammarTag: 'Test A2.5: droższy, najlepsze, szybciej',
        explanationRu:
          'drogi → droższy; najlepsze (zdjęcia — ср. мн. ч.); szybko → szybciej.',
        blanks: [
          { acceptedAnswers: ['droższy'], baseWordHint: 'drogi (дороже)' },
          { acceptedAnswers: ['najlepsze'], baseWordHint: 'dobry (zdjęcia — самые лучшие)' },
          { acceptedAnswers: ['szybciej'], baseWordHint: 'szybko (быстрее)' },
        ],
      },
      {
        id: 'test-a2-05-3',
        type: 'error_detector',
        skill: 'grammar',
        difficulty: 2,
        promptRu: 'Найдите запрещённую конструкцию сравнения и напишите правильное одно слово:',
        words: ['Moim', 'zdaniem', 'nowa', 'aplikacja', 'jest', 'bardziej', 'dobra', 'niż', 'stara', 'strona.'],
        errorWordIndex: 5,
        acceptedCorrections: ['lepsza'],
        errorHintRu:
          'От «dobra» сравнительная степень образуется от корня lepszy → «lepsza» (нельзя говорить «bardziej dobra» — здесь ошибка начинается с «bardziej»)!',
        grammarTag: 'Test A2.5: lepsza zamiast bardziej dobra',
        explanationRu:
          'Правильно: «nowa aplikacja jest lepsza niż stara strona».',
      },
      {
        id: 'test-a2-05-4',
        type: 'multiple_choice',
        skill: 'vocabulary',
        difficulty: 1,
        promptRu: 'Что означает польское слово «prowizja» в договоре банка?',
        grammarTag: 'Test A2.5: prowizja = комиссия',
        explanationRu:
          '«Prowizja» в польском означает комиссию (плату банку или посреднику за операцию).',
        options: [
          {
            id: 'opt-1',
            text: 'Комиссия (плата за перевод или услугу)',
            isCorrect: true,
            feedbackRu: 'Верно! Не путаем с русским словом «провизия».',
          },
          {
            id: 'opt-2',
            text: 'Запас продуктов или продовольствие',
            isCorrect: false,
            feedbackRu: 'Ложный друг переводчика! Еда по-польски = jedzenie / żywność.',
          },
        ],
      },
      {
        id: 'test-a2-05-5',
        type: 'word_bank',
        skill: 'speaking',
        difficulty: 2,
        promptRu:
          'Соберите фразу: «Сегодня я заплачу картой, потому что это быстрее наличных».',
        targetSentences: ['Dzisiaj zapłacę kartą, bo to jest szybsze od gotówki.'],
        tokens: [
          'Dzisiaj',
          'zapłacę',
          'kartą,',
          'bo',
          'to',
          'jest',
          'szybsze',
          'od',
          'gotówki.',
          'gotówkę.',
          'szybciej',
        ],
        grammarTag: 'Test A2.5: zapłacę kartą + szybsze od gotówki',
        explanationRu:
          'to jest szybsze (ср. род прилагательного) od czego? → od gotówki (Dopełniacz).',
      },
      {
        id: 'test-a2-05-6',
        type: 'free_translation',
        skill: 'writing',
        difficulty: 3,
        promptRu:
          'Переведите: «Наш новый тариф намного выгоднее (korzystniejszy) и дешевле, чем старый».',
        acceptedAnswers: [
          'Nasza nowa taryfa jest o wiele korzystniejsza i tańsza niż stara.',
          'Nasza nowa taryfa jest znacznie korzystniejsza i tańsza niż stara.',
          'Nasza nowa taryfa jest dużo korzystniejsza i tańsza niż stara.',
          'Nasza nowa taryfa jest o wiele bardziej korzystna i tańsza niż stara.',
        ],
        hintTokens: [
          'Nasza nowa taryfa jest',
          'o wiele / znacznie',
          'korzystniejsza i tańsza',
          'niż stara.',
        ],
        grammarTag: 'Test A2.5: znacznie korzystniejsza i tańsza niż stara',
        explanationRu:
          '«намного» = o wiele / znacznie / dużo (НИКОГДА bardzo!), taryfa (ж.р.) → korzystniejsza i tańsza niż stara.',
      },
    ],
  },

  errorClinic: [
    {
      tag: 'ERR_VERB_GOV',
      title: 'Нельзя говорить «bardziej dobry» или «bardzo lepszy»',
      wrongPl: 'Ten telefon jest bardziej dobry i bardzo tańszy od tamtej oferty.',
      correctPl: 'Ten telefon jest o wiele lepszy i znacznie tańszy od tamtej oferty.',
      explanationRu:
        'Для dobry/zły/duży/mały есть корни-исключения (lepszy, gorszy, większy, mniejszy). Усиливать сравнение словом «bardzo» нельзя — используйте «o wiele / znacznie / dużo».',
    },
    {
      tag: 'ERR_GENITIVE_NEGATION',
      title: 'Падеж после предлога сравнения «od» vs союза «niż»',
      wrongPl: 'Konto internetowe jest szybsze od tradycyjny przelew.',
      correctPl: 'Konto internetowe jest szybsze od tradycyjnego przelewu (или niż tradycyjny przelew).',
      explanationRu:
        'После «od» всегда ставится Родительный падеж (Dopełniacz: od czego?), а «niż» просто повторяет падеж сравниваемого слова.',
    },
    {
      tag: 'ERR_MESKOOSOBOWY',
      title: 'Biernik мужско-личного рода (Znam dobrych doradców)',
      wrongPl: 'Znam tych dobrzy doradcy i nowi klienci banku.',
      correctPl: 'Znam tych dobrych doradców i nowych klientów banku.',
      explanationRu:
        'Когда мужско-личное существительное является прямым объектом (кого? Biernik), оно совпадает с Dopełniacz: znam dobrych doradców, widzę naszych kolegów.',
    },
    {
      tag: 'ERR_FALSE_FRIEND',
      title: 'Ложный друг «prowizja» (комиссия, а не еда)',
      wrongPl: 'Kupiliśmy w sklepie prowizję na drogę i zapłaciliśmy w banku.',
      correctPl: 'Kupiliśmy w sklepie jedzenie na drogę, a przelew w banku zrobiliśmy bez prowizji.',
      explanationRu:
        'Слово «prowizja» означает исключительно финансовую комиссию/вознаграждение (в банке, у риелтора). Продукты в дорогу — jedzenie / prowiant.',
    },
  ],
};
