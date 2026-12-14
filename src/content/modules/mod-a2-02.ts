import { CourseModule } from '@/types/curriculum';

export const MODULE_A2_02: CourseModule = {
  id: 'mod-a2-02',
  releaseNumber: 8,
  level: 'A2',
  titlePl: 'U lekarza, NFZ, e-recepta i Celownik',
  titleRu: 'Врач, поликлиника NFZ, аптека и Дательный падеж (Celownik)',
  subtitleRu:
    'Учимся записываться к семейному врачу (POZ NFZ), описывать симптомы (Boli mnie głowa vs Bolą mnie zęby), получать e-recepta и больничный L4, осваиваем Дательный падеж (Celownik: C = Mc для женского рода, panu/ojcu/bratu, -om во множественном числе, mi vs mnie) и вежливые просьбы.',
  estimatedHours: 4.5,
  learningGoalsRu: [
    'Безошибочно образовывать Celownik (komu? czemu?) в единственном и множественном числе: м.р. -owi и короткие исключения -u (panu, ojcu, bratu, psu), ж.р. по формуле C = Mc (kobiecie, Polsce, Pani), ср.р. -u (dziecku), мн.ч. -om (lekarzom, dzieciom).',
    'Различать короткие безударные и полные формы местоимений: mi / ci / mu (Pomóż mi!) vs mnie / tobie / jemu (Boli mnie głowa / Tobie dziękuję).',
    'Употреблять глаголы с Celownik (pomóc, podziękować, podobać się, przyglądać się, życzyć) и двойное управление (dać / podać / pożyczyć komu? C + co? B).',
    'Уверенно общаться в польской поликлинике NFZ и аптеке: жаловаться на симптомы (gorączka, ból gardła), различать boli (ед.ч.) и bolą (мн.ч.), просить e-recepta и zwolnienie L4.',
  ],
  lessons: [
    // =========================================================================
    // УРОК 8.1: Celownik (komu? czemu?) — формула C = Mc, -owi/-u, -om и местоимения
    // =========================================================================
    {
      id: 'les-a2-02-1',
      number: '8.1',
      titlePl: 'Komu? Czemu? Celownik (panu, bratu, kobiecie — formuła C = Mc) i zaimki',
      titleRu: 'Дательный падеж (Celownik): правило C = Mc, исключения на -u и местоимения mi/mnie',
      estimatedMinutes: 11,
      objectivesRu: [
        'Запомнить главную подсказку женского рода C = Mc (Celownik равен Miejscownik: dobrej kobiecie, miłej Pani)',
        'Выучить мужские исключения на -u вместо -owi (panu, ojcu, bratu, psu, kotu, chłopcu, księdzu)',
        'Запомнить универсальное окончание множественного числа для ВСЕХ родов: -ym/-im + -om (dobrym lekarzom)',
      ],
      theory: {
        title: 'Дательный падеж (Celownik: Komu? Czemu?)',
        summaryRu:
          'Дательный падеж (Celownik) — самый редкий, но обязательный для вежливости (Dziękuję Panu/Pani!), помощи (Pomogę Ci!) и ощущений (Jest mi zimno). Отличная новость: в женском роде Celownik на 100% совпадает с Miejscownik (C = Mc), а во множественном числе для всех 3 родов всегда пишется -om!',
        keyRules: [
          {
            ruleTitle: '1. Окончания существительных и прилагательных',
            explanationRu:
              '• Мужской род: прилагательное -emu, существительное -owi (dobremu lekarzowi, sąsiadowi). Короткие и родственные слова — ИСКЛЮЧЕНИЯ на -u: panu, ojcu, bratu, psu, kotu, chłopcu, księdzu, światu (но: synowi!).\n• Средний род: -emu + -u (małemu dziecku, nowemu biuru).\n• Женский род (C = Mc!): -ej + -e/-i/-y с теми же чередованиями, что в Miejscownik (dobrej kobiecie, młodej matce, koleżance, Pani!).\n• Множественное число (все роды): -ym/-im + -om (wszystkim pacjentom, lekarzom, dzieciom, kobietom).',
            wrongExample: 'Dziękuję bardzo Panowi za pomoc i mówię mama.',
            correctExample: 'Dziękuję bardzo Panu za pomoc i mówię mamie.',
            translationRu: 'Большое спасибо Вам (Пану) за помощь и говорю маме.',
          },
          {
            ruleTitle: '2. Личные местоимения: короткие (mi, ci, mu) vs полные (mnie, tobie, jemu)',
            explanationRu:
              '• В середине предложения ставим короткую форму: Pomóż mi! Dziękuję ci! Dałem mu dokument. Jest nam miło. (Нельзя начинать фразу с «mi / ci / mu»!)\n• В начале фразы, при логическом ударении и после предлога (dzięki, przeciwko): Mnie to pasuje. Tobie dziękuję szczególnie! Dzięki jemu wszystko się udało.',
            wrongExample: 'Mi dzisiaj jest bardzo zimno, dlatego idę do domu.',
            correctExample: 'Dzisiaj jest mi bardzo zimno (или Mnie jest dzisiaj zimno), dlatego idę do domu.',
            translationRu: 'Мне сегодня очень холодно, поэтому я иду домой.',
          },
        ],
        table: {
          headers: ['Род / Число', 'Прилагательное', 'Существительное', 'Примеры'],
          rows: [
            ['Мужской (M)', '-emu', '-owi (искл. -u)', 'młodemu lekarzowi, Panu, ojcu, bratu'],
            ['Средний (N)', '-emu', '-u', 'małemu dziecku, naszemu miastu'],
            ['Женский (Ż): C = Mc!', '-ej', '-e / -i / -y', 'miłej Pani, dobrej lekarce, żonie'],
            ['Мн. число (все роды)', '-ym / -im', '-om', 'dobrym lekarzom, pacjentom, dzieciom'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a2-02-1-1',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Вы благодарите мужчину (Пана доктора) в поликлинике. Какое обращение правильное?',
          grammarTag: 'Celownik: Pan -> Panu, doktor -> doktorowi',
          explanationRu:
            'Слово Pan в Celownik имеет исключение на -u: «Panu». Слово doktor — стандартное окончание -owi: «doktorowi».',
          options: [
            {
              id: 'opt-1',
              text: 'Bardzo dziękuję Panu doktorowi za szybką pomoc!',
              isCorrect: true,
              feedbackRu: 'Верно! Panu (исключение на -u) и doktorowi (базовое -owi).',
            },
            {
              id: 'opt-2',
              text: 'Bardzo dziękuję Panowi doktoru za szybką pomoc!',
              isCorrect: false,
              feedbackRu: 'Окончания перепутаны местами: Pan берёт -u (Panu), а doktor — -owi (doktorowi).',
            },
            {
              id: 'opt-3',
              text: 'Bardzo dziękuję Pana doktora za szybką pomoc!',
              isCorrect: false,
              feedbackRu: 'После «dziękuję» нужен Celownik (кому?), а не Dopełniacz/Biernik (Pana).',
            },
          ],
        },
        {
          id: 'ex-a2-02-1-2',
          type: 'matching_pairs',
          skill: 'vocabulary',
          difficulty: 1,
          promptRu: 'Соедините форму в Mianownik с правильной формой Celownik (кому?):',
          leftColumnLabel: 'Mianownik (Kto?)',
          rightColumnLabel: 'Celownik (Komu?)',
          grammarTag: 'Celownik: C = Mc i wyjątki -u/-om',
          explanationRu:
            'koleżanka → koleżance (k→c, как в Mc!), brat → bratu (-u), pacjentka → pacjentce, lekarze → lekarzom.',
          pairs: [
            { id: 'p1', leftText: 'koleżanka', rightText: 'koleżance' },
            { id: 'p2', leftText: 'brat', rightText: 'bratu' },
            { id: 'p3', leftText: 'pacjentka', rightText: 'pacjentce' },
            { id: 'p4', leftText: 'lekarze (мн. ч.)', rightText: 'lekarzom' },
          ],
        },
        {
          id: 'ex-a2-02-1-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Поставьте слова в скобках в Celownik (не забудьте формулу C = Mc для женского рода и -u для ojciec):',
          sentenceTemplate:
            'Kupiłem leki mojemu {{0}} (ojciec) i mojej chorej {{1}} (żona).',
          grammarTag: 'Celownik: ojcu + żonie (C = Mc)',
          explanationRu:
            'ojciec → ojcu (исключение на -u, беглое -ie- выпадает); żona → żonie (как w żonie / C = Mc).',
          blanks: [
            { acceptedAnswers: ['ojcu'], baseWordHint: 'ojciec (кому?)' },
            { acceptedAnswers: ['żonie'], baseWordHint: 'żona (кому? C = Mc)' },
          ],
        },
        {
          id: 'ex-a2-02-1-4',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите ошибку в употреблении местоимения в начале предложения и исправьте её:',
          words: ['Mi', 'jest', 'dzisiaj', 'niedobrze', 'i', 'kręci', 'mi', 'się', 'w', 'głowie.'],
          errorWordIndex: 0,
          acceptedCorrections: ['Mnie'],
          errorHintRu:
            'Короткую форму «mi» нельзя ставить в самое начало фразы! В начале предложения и при ударении пишется «Mnie».',
          grammarTag: 'Zaimki w Celowniku: Mnie na początku zdania',
          explanationRu:
            'На первом месте в предложении (и под ударением) всегда используется полная форма «Mnie», а внутри фразы — «mi».',
        },
        {
          id: 'ex-a2-02-1-5',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите вежливую благодарность коллективу: «Большое спасибо всем врачам и медсёстрам!».',
          targetSentences: ['Bardzo dziękuję wszystkim lekarzom i pielęgniarkom!'],
          tokens: [
            'Bardzo',
            'dziękuję',
            'wszystkim',
            'lekarzom',
            'i',
            'pielęgniarkom!',
            'lekarzam',
            'pielęgniarkam',
          ],
          grammarTag: 'Celownik lm.: wszystkim lekarzom i pielęgniarkom',
          explanationRu:
            'В польском языке в Дательном падеже мн. ч. ВСЕГДА -om (lekarzom, pielęgniarkom), а не русское «-ам»!',
        },
        {
          id: 'ex-a2-02-1-6',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите: «Вчера я помог новому соседу, а завтра помогу моей маме».',
          acceptedAnswers: [
            'Wczoraj pomogłem nowemu sąsiadowi, a jutro pomogę mojej mamie.',
            'Wczoraj pomogłam nowemu sąsiadowi, a jutro pomogę mojej mamie.',
            'Wczoraj pomogłem nowemu sąsiadowi, a jutro pomogę mamie.',
          ],
          hintTokens: [
            'Wczoraj pomogłem',
            'nowemu sąsiadowi,',
            'a jutro pomogę',
            'mojej mamie.',
          ],
          grammarTag: 'Celownik: pomóc nowemu sąsiadowi + mojej mamie',
          explanationRu:
            'pomóc + Celownik: nowemu sąsiadowi (-emu + -owi), mojej mamie (-ej + -e по C = Mc).',
        },
      ],
    },

    // =========================================================================
    // УРОК 8.2: Глаголы с Celownik, боли (boli vs bolą), czuć się и musieć
    // =========================================================================
    {
      id: 'les-a2-02-2',
      number: '8.2',
      titlePl: 'Boli mnie głowa, bolą mnie zęby: czuć się, pomóc i czasownik musieć',
      titleRu: 'Симптомы (boli / bolą), глаголы с Celownik, czuć się и долженствование musieć',
      estimatedMinutes: 11,
      objectivesRu: [
        'Различать «Boli mnie...» (1 орган: głowa, gardło, brzuch) и «Bolą mnie...» (мн. ч.: zęby, oczy, uszy, plecy)',
        'Строить двойное управление: dać / podać / pożyczyć / pokazać + Celownik (komu?) + Biernik (co?)',
        'Спрягать «czuć się» (czuję się, czujesz się...) и выбирать вид после «musieć» (muszę brać codziennie vs muszę wziąć teraz)',
      ],
      theory: {
        title: 'Симптомы, управление глаголов и «czuć się»',
        summaryRu:
          'У польских врачей две любимые грамматические конструкции. Первая: глагол boleć согласуется с тем органом, который болит (Boli mnie gardło, НО Bolą mnie plecy/zęby — слово plecy всегда множественного числа!), причём «меня» здесь — Biernik («mnie»). Вторая: глаголы передачи (dać, podać, wystawić, pożyczyć) берут два падежа сразу: КОМУ (Celownik) и ЧТО (Biernik).',
        keyRules: [
          {
            ruleTitle: '1. «Boli mnie...» (ед. ч.) vs «Bolą mnie...» (мн. ч.)',
            explanationRu:
              '• Единственное число → boli mnie: głowa (голова), gardło (горло), ucho (ухо), ząb (зуб), brzuch (живот), ręka (рука).\n• Множественное число → bolą mnie: zęby (зубы), oczy (глаза), uszy (уши), plecy (спина — в польском всегда мн. ч.!), nogi (ноги).\n• Самочувствие: Czuję się dobrze / źle / słabo / lepiej. Jest mi zimno / gorąco / słabo.',
            wrongExample: 'Od wczoraj bardzo boli mnie zęby i plecy.',
            correctExample: 'Od wczoraj bardzo bolą mnie zęby i plecy, ale gardło mnie nie boli.',
            translationRu: 'Со вчерашнего дня у меня сильно болят зубы и спина, но горло не болит.',
          },
          {
            ruleTitle: '2. Двойное управление (C + B) и musieć + niedokonany / dokonany',
            explanationRu:
              '• Komu? (Celownik) + Co? (Biernik): Lekarz wystawił pacjentowi e-receptę. Pielęgniarka podała mi skierowanie. Pożyczyłem koledze termometr.\n• Нравиться: Podoba mi się ta przychodnia (что? — Mianownik! Мне нравится...).\n• musieć + niedokonany (регулярное лечение): Musisz brać ten antybiotyk przez siedem dni.\n• musieć + dokonany (разовое действие): Muszę pójść do lekarza i wziąć L4.',
            wrongExample: 'Lekarz pomógł mnie i podał mi skierowania (без отрицания).',
            correctExample: 'Lekarz pomógł mi i wystawił mi skierowanie na badania.',
            translationRu: 'Врач помог мне и выписал мне направление на анализы.',
          },
        ],
        table: {
          headers: ['Лицо', 'czuć się (чувствовать себя)', 'musieć (должен / нужно)'],
          rows: [
            ['ja', 'czuję się', 'muszę'],
            ['ty', 'czujesz się', 'musisz'],
            ['on / ona / Pan / Pani', 'czuje się', 'musi'],
            ['my', 'czujemy się', 'musimy'],
            ['wy', 'czujecie się', 'musicie'],
            ['oni / one / Państwo', 'czują się', 'muszą'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a2-02-2-1',
          type: 'conjugation_matrix',
          skill: 'grammar',
          difficulty: 1,
          promptRu: 'Заполните матрицу спряжения глагола CZUĆ SIĘ (чувствовать себя, -uję/-ujesz):',
          verbInfinitivePl: 'CZUĆ SIĘ',
          verbTranslationRu: 'чувствовать себя',
          conjugationGroup: 'I спряжение с суффиксом -u- (czuję, czujesz)',
          grammarTag: 'Koniugacja: czuć się (6 osób)',
          explanationRu:
            'ja czuję się, ty czujesz się, on/ona/Pan/Pani czuje się, my czujemy się, wy czujecie się, oni/one/Państwo czują się.',
          cells: [
            { personLabel: 'ja', prefilledValue: 'czuję się', endingHint: '-ję się' },
            { personLabel: 'ty', acceptedAnswers: ['czujesz się'], endingHint: '-jesz się' },
            { personLabel: 'on / ona / Pan / Pani', acceptedAnswers: ['czuje się'], endingHint: '-je się' },
            { personLabel: 'my', acceptedAnswers: ['czujemy się'], endingHint: '-jemy się' },
            { personLabel: 'wy', acceptedAnswers: ['czujecie się'], endingHint: '-jecie się' },
            { personLabel: 'oni / one / Państwo', acceptedAnswers: ['czują się'], endingHint: '-ją się' },
          ],
        },
        {
          id: 'ex-a2-02-2-2',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'У вас болят глаза и спина («oczy i plecy»). Как правильно сказать об этом врачу?',
          grammarTag: 'boli (l.poj.) vs bolą (l.mn. plecy/oczy)',
          explanationRu:
            'Оба слова (oczy и plecy) стоят во множественном числе, поэтому глагол boleć должен иметь форму 3 л. мн. ч. — «bolą mnie».',
          options: [
            {
              id: 'opt-1',
              text: 'Panie Doktorze, od trzech dni bardzo bolą mnie oczy i plecy.',
              isCorrect: true,
              feedbackRu: 'Отлично! «Plecy» в польском всегда множественного числа, поэтому «bolą mnie».',
            },
            {
              id: 'opt-2',
              text: 'Panie Doktorze, od trzech dni bardzo boli mnie oczy i plecy.',
              isCorrect: false,
              feedbackRu: '«Boli» употребляется только для 1 органа (głowa, gardło), а для oczy/plecy/zęby нужно «bolą».',
            },
            {
              id: 'opt-3',
              text: 'Panie Doktorze, od trzech dni bardzo bolę mi oczy i plecy.',
              isCorrect: false,
              feedbackRu: 'Калька! Органы «болят меня» (3 л. bolą + mnie), а не «я болю».',
            },
          ],
        },
        {
          id: 'ex-a2-02-2-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Заполните пропуски (боли в ед./мн. ч. и глагол «нравиться» + Celownik):',
          sentenceTemplate:
            'Dzisiaj {{0}} (boleć — ед. ч.) mnie gardło i {{1}} (boleć — мн. ч.) mnie zęby, ale ta nowa przychodnia bardzo {{2}} (я — короткая форма Celownik) się podoba.',
          grammarTag: 'boli vs bolą + podoba mi się',
          explanationRu:
            'gardło (ед. ч.) → boli; zęby (мн. ч.) → bolą; podoba mi się (короткая форма «mi» в середине фразы).',
          blanks: [
            { acceptedAnswers: ['boli'], baseWordHint: 'boleć (gardło — ед. ч.)' },
            { acceptedAnswers: ['bolą'], baseWordHint: 'boleć (zęby — мн. ч.)' },
            { acceptedAnswers: ['mi'], baseWordHint: 'мне (в середине фразы)' },
          ],
        },
        {
          id: 'ex-a2-02-2-4',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите ошибку в падеже адресата («кому одолжить») и напишите правильную форму:',
          words: ['Czy', 'możesz', 'pożyczyć', 'kolega', 'termometr', 'i', 'syrop', 'na', 'kaszel?'],
          errorWordIndex: 3,
          acceptedCorrections: ['koledze'],
          errorHintRu:
            'pożyczyć komu? (Celownik) co? (Biernik)! kolega (женское склонение на -a, как kobieta/Polska, формула C = Mc: g → dz!) → koledze.',
          grammarTag: 'Celownik podwójny: pożyczyć koledze termometr',
          explanationRu:
            'Существительные мужского рода на -a (kolega, dentysta, mężczyzna) склоняются по женскому типу: koledze, dentyście!',
        },
        {
          id: 'ex-a2-02-2-5',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите рекомендацию врача: «Вы (Пан) должны принимать это лекарство два раза в день».',
          targetSentences: ['Musi Pan brać ten lek dwa razy dziennie.'],
          tokens: [
            'Musi',
            'Pan',
            'brać',
            'ten',
            'lek',
            'dwa',
            'razy',
            'dziennie.',
            'wziąć',
            'Panu',
          ],
          grammarTag: 'musieć + niedokonany (регулярность)',
          explanationRu:
            'Для регулярного приёма лекарства («dwa razy dziennie») после «Musi Pan» ставится несовершенный вид «brać».',
        },
        {
          id: 'ex-a2-02-2-6',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите: «Вчера я чувствовал (или чувствовала) себя плохо, поэтому должен (или должна) пойти к врачу».',
          acceptedAnswers: [
            'Wczoraj czułem się źle, dlatego muszę pójść do lekarza.',
            'Wczoraj czułam się źle, dlatego muszę pójść do lekarza.',
            'Wczoraj czułem się źle, więc muszę pójść do lekarza.',
            'Wczoraj czułam się źle, więc muszę pójść do lekarza.',
          ],
          hintTokens: [
            'Wczoraj',
            'czułem się / czułam się',
            'źle,',
            'dlatego muszę',
            'pójść do lekarza.',
          ],
          grammarTag: 'czułem się źle + muszę pójść do lekarza',
          explanationRu:
            'czuć się в прош. вр. = czułem się / czułam się; «пойти» (разовый визит) = muszę pójść + do lekarza (Dopełniacz).',
        },
      ],
    },

    // =========================================================================
    // УРОК 8.3: Живой диалог в поликлинике NFZ — e-recepta и L4
    // =========================================================================
    {
      id: 'les-a2-02-3',
      number: '8.3',
      titlePl: 'W przychodni POZ (NFZ): objawy, e-recepta i zwolnienie L4',
      titleRu: 'На приёме у семейного врача (NFZ): симптомы, e-recepta и больничный L4',
      estimatedMinutes: 13,
      objectivesRu: [
        'Понимать ключевые медицинские реалии Польши: приходня POZ, 4-значный kod e-recepty (приходит по SMS / в IKP) и elektroniczne zwolnienie L4 (отправляется работодателю автоматически)',
        'Вежливо просить врача выписать рецепт или направление (Czy może mi Pan wystawić e-receptę / skierowanie?)',
        'Воспринимать на слух советы семейного врача по дозировке',
      ],
      theory: {
        title: 'Как устроен приём в польской поликлинике NFZ',
        summaryRu:
          'В Польше по страховке NFZ вы сначала идёте в swoją przychodnię POZ к lekarzowi rodzinnemu. Бумажные рецепты и больничные ушли в прошлое: врач выписывает e-receptę (вам приходит SMS с 4-значным кодом, который в аптеке называют вместе с номером PESEL) и электронное L4 (zwolnienie lekarskie), которое само уходит в ZUS и к вашему работодателю.',
        keyRules: [
          {
            ruleTitle: 'Главные фразы у врача и в аптеке',
            explanationRu:
              '• Co Panu / Pani dolega? — Что вас беспокоит? (обратите внимание на Panu / Pani!)\n• Mam gorączkę (38,5 stopni), katar i boli mnie gardło. — У меня температура, насморк и болит горло.\n• Proszę mi wystawić e-receptę i zwolnienie L4 do piątku. — Выпишите мне, пожалуйста, е-рецепт и больничный L4 до пятницы.\n• Proszę zostać w łóżku i pić dużo wody. — Оставайтесь в постели и пейте много воды.',
            correctExample: 'Dzień dobry, Panie Doktorze! Czy może mi Pan wystawić e-receptę?',
            translationRu: 'Добрый день, господин доктор! Можете ли вы выписать мне е-рецепт?',
          },
        ],
      },
      dialogue: {
        title: 'Визит к семейному врачу в поликлинике NFZ',
        contextRu: 'Пациент Павел пришёл к доктору Новаку с высокой температурой и болью в горле.',
        lines: [
          {
            speaker: 'Doktor Nowak',
            role: 'npc',
            pl: 'Dzień dobry! Proszę usiąść. Co Panu dolega i od kiedy czuje się Pan źle?',
            ru: 'Добрый день! Присаживайтесь. Что вас беспокоит и с каких пор вы плохо себя чувствуете?',
            audioUrl: '/audio/mod-a2-02/dlg-1.mp3',
            grammarNote: 'Co Panu dolega? — управление Celownik (Pan -> Panu)',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Dzień dobry, Panie Doktorze! Od przedwczoraj mam wysoką gorączkę, bardzo boli mnie gardło i bolą mnie też plecy.',
            ru: 'Добрый день, господин доктор! С позавчерашнего дня у меня высокая температура, сильно болит горло и болит ещё спина.',
            audioUrl: '/audio/mod-a2-02/dlg-2.mp3',
            grammarNote: 'boli mnie gardło (ед. ч.) vs bolą mnie plecy (мн. ч.)',
          },
          {
            speaker: 'Doktor Nowak',
            role: 'npc',
            pl: 'To wygląda na infekcję wirusową. Zaraz wystawię Panu e-receptę na leki i zwolnienie L4 do końca tygodnia.',
            ru: 'Это похоже на вирусную инфекцию. Сейчас выпишу вам е-рецепт на лекарства и больничный L4 до конца недели.',
            audioUrl: '/audio/mod-a2-02/dlg-3.mp3',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Bardzo Panu dziękuję! Czy muszę brać te tabletki trzy razy dziennie?',
            ru: 'Большое Вам спасибо! Я должен принимать эти таблетки три раза в день?',
            audioUrl: '/audio/mod-a2-02/dlg-4.mp3',
          },
          {
            speaker: 'Doktor Nowak',
            role: 'npc',
            pl: 'Tak, po jedzeniu. Proszę też dużo odpoczywać i wypić co najmniej dwa litry wody dziennie.',
            ru: 'Да, после еды. Также, пожалуйста, много отдыхайте и выпивайте минимум два литра воды в день.',
            audioUrl: '/audio/mod-a2-02/dlg-5.mp3',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Rozumiem, już dostałem SMS z kodem recepty. Do widzenia!',
            ru: 'Понимаю, я уже получил SMS с кодом рецепта. До свидания!',
            audioUrl: '/audio/mod-a2-02/dlg-6.mp3',
          },
        ],
      },
      exercises: [
        {
          id: 'ex-a2-02-3-1',
          type: 'multiple_choice',
          skill: 'listening',
          difficulty: 1,
          promptRu:
            'Прослушайте сообщение регистратуры приходни POZ и выберите верный ответ:',
          audioUrl: '/audio/mod-a2-02/ex-nfz-wizyta.mp3',
          audioTranscriptPl:
            'Dzień dobry, dzwonię z przychodni POZ. Doktor Nowak wystawił już Pani e-receptę. Kod przyszedł SMS-em, a w aptece proszę podać swój numer PESEL.',
          grammarTag: 'Rozumienie ze słuchu: przychodnia POZ, e-recepta',
          explanationRu:
            'Регистратура сообщила, что доктор Новак już wystawił e-receptę, код пришёл по SMS, а в аптеке нужно назвать PESEL.',
          options: [
            {
              id: 'opt-1',
              text: 'Врач уже выписал е-рецепт; код пришёл по SMS, и в аптеке нужен PESEL.',
              isCorrect: true,
              feedbackRu: 'Верно! Именно так работает польская e-recepta.',
            },
            {
              id: 'opt-2',
              text: 'Врач заболел, поэтому бумажный рецепт нужно забрать завтра.',
              isCorrect: false,
              feedbackRu: 'Неверно: доктор Новак już wystawił e-receptę, идти за бумажкой не нужно.',
            },
            {
              id: 'opt-3',
              text: 'Рецепта нет, нужно позвонить в аптеку и продиктовать адрес.',
              isCorrect: false,
              feedbackRu: 'Наоборот, код już przyszedł SMS-em, а в аптеке нужен PESEL.',
            },
          ],
        },
        {
          id: 'ex-a2-02-3-2',
          type: 'multiple_choice',
          skill: 'reading',
          difficulty: 1,
          promptRu:
            'На основе диалога с доктором Новаком: до какого дня врач выписал больничный L4?',
          grammarTag: 'Czytanie ze zrozumieniem: wizyta NFZ',
          explanationRu:
            'Врач сказал: «wystawię Panu e-receptę na leki i zwolnienie L4 do końca tygodnia».',
          options: [
            {
              id: 'opt-1',
              text: 'До конца недели.',
              isCorrect: true,
              feedbackRu: 'Верно! Do końca tygodnia.',
            },
            {
              id: 'opt-2',
              text: 'Только на один день.',
              isCorrect: false,
              feedbackRu: 'Врач сказал «do końca tygodnia».',
            },
            {
              id: 'opt-3',
              text: 'На две недели вперёд.',
              isCorrect: false,
              feedbackRu: 'Про две недели речи не было.',
            },
          ],
        },
        {
          id: 'ex-a2-02-3-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Дополните диалог у врача правильными формами Celownik:',
          sentenceTemplate:
            '— Co {{0}} (Pani — кому?) dolega?\n— Boli mnie głowa i jest {{1}} (я — короткая форма) bardzo słabo.',
          grammarTag: 'Celownik w gabinecie: Co Pani dolega? Jest mi słabo',
          explanationRu:
            'Pani в Celownik = Pani (C = Mc!); в середине фразы ставим короткое «mi» (jest mi słabo).',
          blanks: [
            { acceptedAnswers: ['Pani', 'pani'], baseWordHint: 'Pani (кому?)' },
            { acceptedAnswers: ['mi'], baseWordHint: 'мне (короткая форма)' },
          ],
        },
        {
          id: 'ex-a2-02-3-4',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите вежливую просьбу к врачу: «Можете ли вы (Пан) выписать мне больничный до пятницы?».',
          targetSentences: ['Czy może mi Pan wystawić zwolnienie L4 do piątku?'],
          tokens: [
            'Czy',
            'może',
            'mi',
            'Pan',
            'wystawić',
            'zwolnienie',
            'L4',
            'do',
            'piątku?',
            'mnie',
            'Panu',
          ],
          grammarTag: 'Prośba do lekarza: Czy może mi Pan wystawić...?',
          explanationRu:
            'Подлежащее — Pan (именительный), адресат «мне» — mi: Czy może mi Pan wystawić zwolnienie L4 do piątku?',
        },
        {
          id: 'ex-a2-02-3-5',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Напишите благодарность женщине-врачу: «Большое спасибо Вам (Пани), мне уже намного лучше!».',
          acceptedAnswers: [
            'Bardzo Pani dziękuję, czuję się już dużo lepiej!',
            'Bardzo Pani dziękuję, jest mi już dużo lepiej!',
            'Dziękuję bardzo Pani, jest mi już dużo lepiej!',
            'Dziękuję Pani bardzo, czuję się już dużo lepiej!',
          ],
          hintTokens: ['Bardzo Pani', 'dziękuję,', 'jest mi / czuję się', 'już dużo lepiej!'],
          grammarTag: 'Podziękowanie w Celowniku + czuję się / jest mi lepiej',
          explanationRu:
            '«Dziękuję Pani» (Celownik от Pani), дальше «jest mi już dużo lepiej» или «czuję się już dużo lepiej».',
        },
      ],
    },
  ],

  // ===========================================================================
  // СЛОВАРЬ МОДУЛЯ 8 (12 карточек SRS)
  // ===========================================================================
  vocabulary: [
    {
      id: 'voc-a2-02-lekarz',
      pl: 'lekarz rodzinny',
      ru: 'семейный врач / терапевт (в POZ)',
      pronunciationHint: 'лэкаж роджинны',
      audioUrl: '/audio/mod-a2-02/voc-lekarz.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'Celownik: lekarzowi rodzinnemu; Dopełniacz: do lekarza',
      examples: [
        {
          pl: 'Muszę zapisać się na wizytę do lekarza rodzinnego.',
          ru: 'Мне нужно записаться на приём к семейному врачу.',
        },
      ],
      srsPromptSentence: 'Dzień dobry, chcę podziękować naszemu {{0}} za pomoc.',
      srsAcceptedAnswers: ['lekarzowi'],
      srsBaseHint: 'lekarz (Дат. п.: кому?)',
    },
    {
      id: 'voc-a2-02-przychodnia',
      pl: 'przychodnia (POZ)',
      ru: 'поликлиника (первичной помощи)',
      pronunciationHint: 'пшыходня',
      audioUrl: '/audio/mod-a2-02/voc-przychodnia.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'w przychodni (Miejscownik), do przychodni (Dopełniacz)',
      examples: [
        {
          pl: 'Nasza przychodnia jest otwarta od ósmej rano.',
          ru: 'Наша поликлиника открыта с восьми утра.',
        },
      ],
      srsPromptSentence: 'Idę teraz do {{0}}, bo mam wysoką gorączkę.',
      srsAcceptedAnswers: ['przychodni'],
      srsBaseHint: 'przychodnia (после предлога do)',
    },
    {
      id: 'voc-a2-02-e-recepta',
      pl: 'e-recepta',
      ru: 'электронный рецепт',
      pronunciationHint: 'э-рэцэпта',
      audioUrl: '/audio/mod-a2-02/voc-e-recepta.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'wystawić e-receptę (выписать е-рецепт — Biernik)',
      examples: [
        {
          pl: 'Lekarz wystawił mi e-receptę i kod przyszedł SMS-em.',
          ru: 'Врач выписал мне е-рецепт, и код пришёл по SMS.',
        },
      ],
      srsPromptSentence: 'Czy może mi Pan wystawić {{0}} na ten lek?',
      srsAcceptedAnswers: ['e-receptę'],
      srsBaseHint: 'e-recepta (Вин. п.)',
    },
    {
      id: 'voc-a2-02-zwolnienie',
      pl: 'zwolnienie lekarskie (L4)',
      ru: 'больничный лист (L4)',
      pronunciationHint: 'звольнене лэкарске (эль чтэры)',
      audioUrl: '/audio/mod-a2-02/voc-zwolnienie.mp3',
      partOfSpeech: 'noun',
      gender: 'n',
      governmentHint: 'być na zwolnieniu (быть на больничном), wystawić L4',
      examples: [
        {
          pl: 'Jestem teraz na zwolnieniu lekarskim do piątku.',
          ru: 'Сейчас я на больничном до пятницы.',
        },
      ],
      srsPromptSentence: 'Doktor powiedział, że wyśle {{0}} elektronicznie do mojego pracodawcy.',
      srsAcceptedAnswers: ['zwolnienie', 'zwolnienie lekarskie'],
      srsBaseHint: 'больничный (ср. р.)',
    },
    {
      id: 'voc-a2-02-bolec',
      pl: 'boleć (boli / bolą)',
      ru: 'болеть (болит / болят)',
      pronunciationHint: 'болеч (боли / болён)',
      audioUrl: '/audio/mod-a2-02/voc-bolec.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'Boli mnie głowa (ед. ч.) vs Bolą mnie zęby/plecy (мн. ч.)',
      examples: [
        {
          pl: 'Od rana bardzo bolą mnie plecy i gardło.',
          ru: 'С утра у меня сильно болят спина и горло.',
        },
      ],
      srsPromptSentence: 'Od wczoraj strasznie {{0}} mnie zęby.',
      srsAcceptedAnswers: ['bolą'],
      srsBaseHint: 'boleć (zęby — мн. ч.)',
    },
    {
      id: 'voc-a2-02-goraczka',
      pl: 'gorączka',
      ru: 'температура / жар',
      pronunciationHint: 'горончка',
      audioUrl: '/audio/mod-a2-02/voc-goraczka.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'mieć gorączkę (иметь жар — Biernik)',
      examples: [
        {
          pl: 'Dziecko ma wysoką gorączkę i kaszel.',
          ru: 'У ребёнка высокая температура и кашель.',
        },
      ],
      srsPromptSentence: 'Wczoraj miałem wysoką {{0}} — trzydzieści osiem i pięć.',
      srsAcceptedAnswers: ['gorączkę'],
      srsBaseHint: 'gorączka (Вин. п.)',
    },
    {
      id: 'voc-a2-02-gardlo',
      pl: 'gardło',
      ru: 'горло',
      pronunciationHint: 'гардло',
      audioUrl: '/audio/mod-a2-02/voc-gardlo.mp3',
      partOfSpeech: 'noun',
      gender: 'n',
      governmentHint: 'boli mnie gardło; tabletki na ból gardła',
      examples: [
        {
          pl: 'Poproszę tabletki do ssania na ból gardła.',
          ru: 'Дайте, пожалуйста, пастилки от боли в горле.',
        },
      ],
      srsPromptSentence: 'Nie mogę pić zimnej wody, bo bardzo boli mnie {{0}}.',
      srsAcceptedAnswers: ['gardło'],
      srsBaseHint: 'горло (ср. р.)',
    },
    {
      id: 'voc-a2-02-pomoc',
      pl: 'pomagać / pomóc',
      ru: 'помогать / помочь (кому? — Celownik)',
      pronunciationHint: 'помагач / помуц',
      audioUrl: '/audio/mod-a2-02/voc-pomoc.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'komu? (Celownik): pomóc koledze, pomóc Pani, pomóc bratu',
      examples: [
        {
          pl: 'Czy mogę Panu jakoś pomóc?',
          ru: 'Могу ли я вам чем-нибудь помочь?',
        },
      ],
      srsPromptSentence: 'Ten nowy lek od razu {{0}} mojemu bratu.',
      srsAcceptedAnswers: ['pomógł'],
      srsBaseHint: 'pomóc (прош. м.р.: помог)',
    },
    {
      id: 'voc-a2-02-podziekowac',
      pl: 'dziękować / podziękować',
      ru: 'благодарить / поблагодарить (кому? — Celownik)',
      pronunciationHint: 'дженьковач / подженьковач',
      audioUrl: '/audio/mod-a2-02/voc-podziekowac.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'komu? (Celownik) za co? (Biernik): dziękuję Panu za pomoc',
      examples: [
        {
          pl: 'Chcę serdecznie podziękować Pani doktor za opiekę.',
          ru: 'Хочу сердечно поблагодарить пани доктора за заботу.',
        },
      ],
      srsPromptSentence: 'Очень благодарен Вашей жене! → Bardzo {{0}} Pana żonie!',
      srsAcceptedAnswers: ['dziękuję'],
      srsBaseHint: 'dziękować (я благодарю)',
    },
    {
      id: 'voc-a2-02-pozyczyc',
      pl: 'pożyczyć (komu? co?)',
      ru: 'одолжить (кому?) / взять взаймы (у кого?)',
      pronunciationHint: 'пожычыч',
      audioUrl: '/audio/mod-a2-02/voc-pozyczyc.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'pożyczyć komuś (Celownik) coś (Biernik) / od kogoś (Dopełniacz)',
      examples: [
        {
          pl: 'Sąsiad pożyczył mi wczoraj termometr.',
          ru: 'Сосед одолжил мне вчера термометр.',
        },
      ],
      srsPromptSentence: 'Czy możesz {{0}} mi ładowarkę na jedną godzinę?',
      srsAcceptedAnswers: ['pożyczyć'],
      srsBaseHint: 'одолжить (инфинитив)',
    },
    {
      id: 'voc-a2-02-czuc-sie',
      pl: 'czuć się',
      ru: 'чувствовать себя',
      pronunciationHint: 'чуч ще',
      audioUrl: '/audio/mod-a2-02/voc-czuc-sie.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'czuję się dobrze / źle / lepiej / słabo',
      examples: [
        {
          pl: 'Po dwóch dniach odpoczynku czuję się znacznie lepiej.',
          ru: 'После двух дней отдыха я чувствую себя значительно лучше.',
        },
      ],
      srsPromptSentence: 'Jak {{0}} (вы вежл. Pani) dzisiaj po tym leku?',
      srsAcceptedAnswers: ['czuje się Pani', 'Pani się czuje'],
      srsBaseHint: 'czuć się + Pani',
    },
    {
      id: 'voc-a2-02-skierowanie',
      pl: 'skierowanie',
      ru: 'направление (к специалисту / на анализы)',
      pronunciationHint: 'скероване',
      audioUrl: '/audio/mod-a2-02/voc-skierowanie.mp3',
      partOfSpeech: 'noun',
      gender: 'n',
      governmentHint: 'wystawić skierowanie na badania / do kardiologa',
      examples: [
        {
          pl: 'Dostałem od lekarza rodzinnego skierowanie na badanie krwi.',
          ru: 'Я получил от семейного врача направление на анализ крови.',
        },
      ],
      srsPromptSentence: 'Aby zapisać się do specjalisty na NFZ, potrzebujesz {{0}}.',
      srsAcceptedAnswers: ['skierowania'],
      srsBaseHint: 'skierowanie (после potrzebujesz — Род. п.)',
    },
  ],

  // ===========================================================================
  // КВЕСТ МОДУЛЯ 8
  // ===========================================================================
  quest: {
    id: 'quest-a2-02',
    title: 'Миссия 8: Приём в поликлинике NFZ — симптомы, e-recepta и L4',
    descriptionRu:
      'Вы заболели и пришли к семейному врачу в przychodnia POZ. Опишите симптомы (boli/bolą), вежливо попросите рецепт и поблагодарите персонал в правильном Celownik.',
    locationName: 'Przychodnia POZ (NFZ)',
    completionTitleRu: 'Визит завершён: e-recepta и L4 получены!',
    completionMessageRu:
      'Вы точно назвали симптомы в ед. и мн. числе, без ошибок использовали Celownik (Panu, Pani, lekarzom) и получили нужные документы.',
    steps: [
      {
        id: 'qstep-a2-02-1',
        stepTitle: 'Этап 1: Запись в регистратуре',
        situationRu: 'Вы звоните в регистратуру поликлиники. Медсестра спрашивает, к кому и с какими жалобами вы обращаетесь.',
        npcSpeaker: 'Pani Zofia (Rejestracja)',
        npcLinePl: 'Dzień dobry, przychodnia POZ. W czym mogę Panu pomóc? Co się stało?',
        npcAudioUrl: '/audio/mod-a2-02/quest-npc-1.mp3',
        exercise: {
          id: 'ex-a2-02-q1',
          type: 'multiple_choice',
          skill: 'speaking',
          difficulty: 1,
          promptRu: 'Выберите естественный и грамматически верный ответ регистратуре:',
          grammarTag: 'Celownik + boli mnie gardło + bolą mnie plecy',
          explanationRu:
            '«Dziękuję Pani» (Celownik), «mam gorączkę, boli mnie gardło (ед. ч.) i bolą mnie plecy (мн. ч.)».',
          options: [
            {
              id: 'opt-1',
              text: 'Dzień dobry Pani! Mam gorączkę, boli mnie gardło i bardzo bolą mnie plecy.',
              isCorrect: true,
              feedbackRu: 'Идеально! Точный регистр Pani и безупречное согласование boli/bolą.',
            },
            {
              id: 'opt-2',
              text: 'Dzień dobry Panu! Mam gorączka, bolą mnie gardło i boli mnie plecy.',
              isCorrect: false,
              feedbackRu: 'Три ошибки: к женщине обращаемся Pani, «gorączkę» (Вин. п.), «boli gardło» и «bolą plecy».',
            },
            {
              id: 'opt-3',
              text: 'Dzień dobry! Mnie jest źle i boli mi zęby.',
              isCorrect: false,
              feedbackRu: 'Калька: правильно «Jest mi źle» или «Mnie jest źle, i bolą mnie zęby».',
            },
          ],
        },
      },
      {
        id: 'qstep-a2-02-2',
        stepTitle: 'Этап 2: Разговор с врачом о лечении',
        situationRu: 'Доктор Новак осматривает вас и спрашивает, что вам нужно для работы и аптеки.',
        npcSpeaker: 'Doktor Nowak',
        npcLinePl: 'Widzę, że ma Pan anginę. Czy potrzebuje Pan e-recepty oraz zwolnienia L4?',
        npcAudioUrl: '/audio/mod-a2-02/quest-npc-2.mp3',
        exercise: {
          id: 'ex-a2-02-q2',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu: 'Ответьте доктору Новаку (просьба + благодарность в Celownik):',
          sentenceTemplate:
            'Tak, proszę mi wystawić {{0}} (e-recepta — Вин. п.) i zwolnienie L4. Bardzo {{1}} (Pan — Дат. п.) dziękuję!',
          grammarTag: 'e-receptę (Biernik) + Panu (Celownik)',
          explanationRu:
            'wystawić co? → e-receptę; dziękuję komu? → Panu.',
          blanks: [
            { acceptedAnswers: ['e-receptę'], baseWordHint: 'e-recepta (Вин. п.)' },
            { acceptedAnswers: ['Panu', 'panu'], baseWordHint: 'Pan (кому?)' },
          ],
        },
      },
      {
        id: 'qstep-a2-02-3',
        stepTitle: 'Этап 3: Благодарность всем специалистам',
        situationRu: 'Оставьте короткий отзыв на сайте поликлиники для врачей и сестёр.',
        exercise: {
          id: 'ex-a2-02-q3',
          type: 'word_bank',
          skill: 'writing',
          difficulty: 2,
          promptRu:
            'Соберите отзыв: «Спасибо врачам, потому что они помогли моему отцу и моей жене».',
          targetSentences: ['Dziękuję lekarzom, bo pomogli mojemu ojcu i mojej żonie.'],
          tokens: [
            'Dziękuję',
            'lekarzom,',
            'bo',
            'pomogli',
            'mojemu',
            'ojcu',
            'i',
            'mojej',
            'żonie.',
            'ojcowi',
            'żony',
          ],
          grammarTag: 'Celownik: lekarzom, mojemu ojcu, mojej żonie',
          explanationRu:
            'lekarzom (-om), mojemu ojcu (исключение на -u), mojej żonie (C = Mc!).',
        },
      },
    ],
  },

  // ===========================================================================
  // ИТОГОВЫЙ ТЕСТ МОДУЛЯ 8
  // ===========================================================================
  finalTest: {
    id: 'test-a2-02',
    passingScorePercent: 80,
    exercises: [
      {
        id: 'test-a2-02-1',
        type: 'multiple_choice',
        skill: 'listening',
        difficulty: 2,
        promptRu:
          'Прослушайте рекомендацию фармацевта в аптеке и выберите точное описание:',
        audioUrl: '/audio/mod-a2-02/ex-a2-02-test-audio.mp3',
        audioTranscriptPl:
          'Oto Pana leki z e-recepty. Ten syrop musi Pan brać trzy razy dziennie po jedzeniu, a tabletki na gardło tylko wtedy, gdy bardzo boli.',
        grammarTag: 'Test A2.2: rozumienie ze słuchu (apteka)',
        explanationRu:
          'Фармацевт сказала: «syrop musi Pan brać trzy razy dziennie po jedzeniu», а таблетки — когда сильно болит горло.',
        options: [
          {
            id: 'opt-1',
            text: 'Сироп нужно пить 3 раза в день после еды, а таблетки для горла — при сильной боли.',
            isCorrect: true,
            feedbackRu: 'Верно! Вы точно поняли схему приёма обоих лекарств.',
          },
          {
            id: 'opt-2',
            text: 'Сироп принимают до еды 1 раз в день, а таблетки не нужны.',
            isCorrect: false,
            feedbackRu: 'В аудио прозвучало «trzy razy dziennie po jedzeniu».',
          },
        ],
      },
      {
        id: 'test-a2-02-2',
        type: 'cloze_input',
        skill: 'grammar',
        difficulty: 2,
        promptRu: 'Поставьте слова в Celownik (кому?):',
        sentenceTemplate:
          'Pielęgniarka podała wyniki badań starszemu {{0}} (brat), a potem pomogła młodej {{1}} (kobieta).',
        grammarTag: 'Test A2.2: Celownik bratu + kobiecie',
        explanationRu:
          'brat → bratu (исключение на -u); kobieta → kobiecie (C = Mc!).',
        blanks: [
          { acceptedAnswers: ['bratu'], baseWordHint: 'brat (кому?)' },
          { acceptedAnswers: ['kobiecie'], baseWordHint: 'kobieta (кому?)' },
        ],
      },
      {
        id: 'test-a2-02-3',
        type: 'error_detector',
        skill: 'grammar',
        difficulty: 2,
        promptRu: 'Найдите ошибку в согласовании «болят зубы» и напишите правильный глагол:',
        words: ['Od', 'poniedziałku', 'bardzo', 'boli', 'mnie', 'zęby', 'i', 'nie', 'mogę', 'spać.'],
        errorWordIndex: 3,
        acceptedCorrections: ['bolą'],
        errorHintRu:
          '«zęby» — множественное число, поэтому глагол «boleć» должен стоять в 3 л. мн. ч. («bolą»).',
        grammarTag: 'Test A2.2: bolą mnie zęby',
        explanationRu:
          'Только «boli mnie ząb» (один зуб) или «bolą mnie zęby» (зубы).',
      },
      {
        id: 'test-a2-02-4',
        type: 'multiple_choice',
        skill: 'vocabulary',
        difficulty: 1,
        promptRu: 'Что означает польская аббревиатура «L4» в разговоре с врачом?',
        grammarTag: 'Test A2.2: L4 = zwolnienie lekarskie',
        explanationRu:
          'L4 — общепринятое в Польше название больничного листа (zwolnienie lekarskie), которое врач отправляет электронно в ZUS и работодателю.',
        options: [
          {
            id: 'opt-1',
            text: 'Больничный лист (zwolnienie lekarskie)',
            isCorrect: true,
            feedbackRu: 'Верно! Каждый поляк называет больничный «L4».',
          },
          {
            id: 'opt-2',
            text: 'Направление на бесплатный анализ крови',
            isCorrect: false,
            feedbackRu: 'Направление называется «skierowanie», а L4 — это больничный лист.',
          },
        ],
      },
      {
        id: 'test-a2-02-5',
        type: 'word_bank',
        skill: 'speaking',
        difficulty: 2,
        promptRu:
          'Соберите фразу: «Мне нравится этот врач, потому что он всегда помогает пациентам».',
        targetSentences: ['Podoba mi się ten lekarz, bo zawsze pomaga pacjentom.'],
        tokens: [
          'Podoba',
          'mi',
          'się',
          'ten',
          'lekarz,',
          'bo',
          'zawsze',
          'pomaga',
          'pacjentom.',
          'mnie',
          'pacjentam',
        ],
        grammarTag: 'Test A2.2: Podoba mi się + pomaga pacjentom',
        explanationRu:
          'В середине фразы — короткое «mi» (Podoba mi się), а «пациентам» = pacjentom (-om!).',
      },
      {
        id: 'test-a2-02-6',
        type: 'free_translation',
        skill: 'writing',
        difficulty: 3,
        promptRu:
          'Переведите: «Вчера я чувствовал (или чувствовала) себя плохо, но сегодня мне уже лучше».',
        acceptedAnswers: [
          'Wczoraj czułem się źle, ale dzisiaj jest mi już lepiej.',
          'Wczoraj czułam się źle, ale dzisiaj jest mi już lepiej.',
          'Wczoraj czułem się źle, ale dziś czuję się już lepiej.',
          'Wczoraj czułam się źle, ale dziś czuję się już lepiej.',
        ],
        hintTokens: ['Wczoraj czułem się', 'źle,', 'ale dzisiaj', 'jest mi już lepiej.'],
        grammarTag: 'Test A2.2: czuć się + jest mi lepiej',
        explanationRu:
          '«чувствовал(а) себя» = czułem/czułam się; «мне уже лучше» = jest mi już lepiej / czuję się już lepiej.',
      },
    ],
  },

  errorClinic: [
    {
      tag: 'ERR_PAN_INFLECTION',
      title: '«Panowi / Panu» и «kolega / koledze» в Celownik',
      wrongPl: 'Bardzo dziękuję Panowi doktoru i mojemu koledzu.',
      correctPl: 'Bardzo dziękuję Panu doktorowi i mojemu koledze.',
      explanationRu:
        'Короткие слова типа Pan, ojciec, brat берут в Celownik -u (Panu, ojcu, bratu), остальные мужские — -owi (doktorowi). Мужские слова на -a (kolega, dentysta) склоняются по женскому типу C = Mc: koledze, dentyście!',
    },
    {
      tag: 'ERR_VERB_GOV',
      title: 'Согласование боли: «boli mnie głowa» vs «bolą mnie zęby/plecy»',
      wrongPl: 'Od wczoraj boli mnie zęby, oczy i plecy.',
      correctPl: 'Od wczoraj bolą mnie zęby, oczy i plecy.',
      explanationRu:
        'Глагол boleć согласуется в числе с больным органом: единственное число (głowa, gardło) → boli, множественное (zęby, oczy, plecy, nogi) → bolą.',
    },
    {
      tag: 'ERR_VERB_GOV',
      title: 'Место короткого «mi / ci» vs «mnie / tobie»',
      wrongPl: 'Mi jest zimno i lekarz pomógł mnie.',
      correctPl: 'Jest mi zimno (или Mnie jest zimno) i lekarz pomógł mi.',
      explanationRu:
        'Безударное «mi» НИКОГДА не ставится на первое место в предложении (в начале нужно «Mnie»). А внутри фразы без специального логического ударения звучит естественно «mi» (pomógł mi, podoba mi się).',
    },
    {
      tag: 'ERR_FALSE_FRIEND',
      title: '«-om» вместо русского «-ам» во множественном числе',
      wrongPl: 'Dziękuję wszystkim lekarzam i sąsiadam.',
      correctPl: 'Dziękuję wszystkim lekarzom i sąsiadom.',
      explanationRu:
        'В польском языке Дательный падеж множественного числа для ВСЕХ родов и склонений заканчивается одинаково: -om (lekarzom, kobietom, dzieciom).',
    },
  ],
};
