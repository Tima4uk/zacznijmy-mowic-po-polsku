import { CourseModule } from '@/types/curriculum';

export const MODULE_A2_04: CourseModule = {
  id: 'mod-a2-04',
  releaseNumber: 10,
  level: 'A2',
  titlePl: 'Dzieci, szkoła, Librus i Rodzaj męskoosobowy',
  titleRu: 'Дети, школа, электронный дневник и Мужско-личный род',
  subtitleRu:
    'Учимся общаться со школой в Польше: электронный дневник Librus, справки (usprawiedliwienie), родительское собрание (wywiadówka) и главная грамматическая категория польского множественного числа — rodzaj męskoosobowy (ci dobrzy nauczyciele byli vs te dobre nauczycielki / dzieci były).',
  estimatedHours: 4.5,
  learningGoalsRu: [
    'Чётко различать rodzaj męskoosobowy (группы с хотя бы одним мужчиной: ci dobrzy lekarze, polscy nauczyciele, nasi uczniowie) и niemęskoosobowy (женщины, дети, предметы: te dobre lekarki, polskie szkoły, moje dzieci).',
    'Образовывать чередования согласных в мужско-личных формах прилагательных и существительных: k→c (polski→polscy), g→dz (drogi→drodzy), t→ci (zajęty→zajęci), d→dzi (młody→młodzi), r→rz (dobry→dobrzy), ł→l (wesoły→weseli), -k/-ec/-a → -y/-i.',
    'Безошибочно согласовывать глаголы в прошедшем/будущем времени (-li vs -ły) и числительные для мужчин (dwaj/dwóch, trzej/trzech, pięciu uczniów).',
    'Свободно ориентироваться в польской школе: писать usprawiedliwienie в Librus, обсуждать oceny, sprawdziany и zajęcia dodatkowe с классным руководителем (wychowawca).',
  ],
  lessons: [
    // =========================================================================
    // УРОК 10.1: Rodzaj męskoosobowy vs niemęskoosobowy (прилагательные и существительные)
    // =========================================================================
    {
      id: 'les-a2-04-1',
      number: '10.1',
      titlePl: 'Ci dobrzy nauczyciele vs Te dobre szkoły: rodzaj męskoosobowy',
      titleRu: 'Мужско-личный род (męskoosobowy) в существительных и прилагательных',
      estimatedMinutes: 11,
      objectivesRu: [
        'Понять правило «1 мужчина в группе = rodzaj męskoosobowy» (ci dobrzy sąsiedzi, nawet jeśli w grupie jest 10 kobiet i 1 mężczyzna!)',
        'Запомнить чередования согласных для прилагательных м.-л. рода (polski→polscy, młody→młodzi, dobry→dobrzy, wesoły→weseli)',
        'Знать, что слово «dzieci» (дети), «kobiety» и «dziewczynki» — ВСЕГДА niemęskoosobowy (te małe dzieci, te zdolne uczennice)!',
      ],
      theory: {
        title: 'Два рода во множественном числе: Męskoosobowy vs Niemęskoosobowy',
        summaryRu:
          'В единственном числе в польском 3 рода (он/она/оно). А во множественном числе остаются всего ДВА: мужско-личный (męskoosobowy — мужчины или смешанная группа «хотя бы один мужчина») и немужско-личный (niemęskoosobowy — женщины, дети, животные, предметы). Главный триггер: «ci + мягкое окончание + -li» для мужчин vs «te + -e + -ły» для всех остальных!',
        keyRules: [
          {
            ruleTitle: '1. Как меняются прилагательные в Męskoosobowy',
            explanationRu:
              'В обычном множественном числе прилагательные заканчиваются на -e (te dobre, polskie, młode). В мужско-личном роде согласный основы смягчается и появляется -y или -i:\n• r → rz: dobry → dobrzy, stary → starzy\n• t → ci: zajęty → zajęci, bogaty → bogaci\n• d → dzi: młody → młodzi\n• k → c: polski → polscy, wysoki → wysocy\n• g → dz: drogi → drodzy\n• ł → l: mały → mali, wesoły → weseli, miły → mili\n• ż / sz → i: duży → duzi, starszy → starsi.',
            wrongExample: 'Te dobre polskie nauczyciele i młode dzieci byli w szkole.',
            correctExample: 'Ci dobrzy polscy nauczyciele byli w szkole, a te małe dzieci były w domu.',
            translationRu: 'Эти хорошие польские учителя были в школе, а эти маленькие дети были дома.',
          },
          {
            ruleTitle: '2. Существительные мужско-личного рода (-i / -y / -e / -owie)',
            explanationRu:
              '• Чередование + -i/-y: student → studenci, kolega → koledzy, Polak → Polacy, sąsiad → sąsiedzi.\n• Суффикс профессии/роли -owie (высок./вежл.): panowie, profesorowie, uczniowie, ojcowie, synowie.\n• Окончание -e (на -el, -rz, -anin): nauczyciel → nauczyciele, lekarz → lekarze, Rosjanin → Rosjanie.',
            wrongExample: 'Nasi nowe koledzy i panie nauczyciele przyszły na spotkanie.',
            correctExample: 'Nasi nowi koledzy przyszli na spotkanie, a te miłe nauczycielki też przyszły.',
            translationRu: 'Наши новые коллеги пришли на встречу, а эти милые учительницы тоже пришли.',
          },
        ],
        table: {
          headers: ['Слово (ед. ч.)', 'Męskoosobowy (oni / ci)', 'Niemęskoosobowy (one / te)'],
          rows: [
            ['dobry (хороший)', 'ci dobrzy nauczyciele', 'te dobre nauczycielki / szkoły'],
            ['polski (польский)', 'ci polscy uczniowie', 'te polskie książki / uczennice'],
            ['młody (молодой)', 'ci młodzi lekarze', 'te młode mamy / dzieci'],
            ['wesoły (весёлый)', 'ci weseli koledzy', 'te wesołe dziewczynki'],
            ['nasz / mój', 'nasi / moi rodzice', 'nasze / moje dzieci / oceny'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a2-04-1-1',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Выберите предложение с правильным мужско-личным согласованием:',
          grammarTag: 'Męskoosobowy: ci dobrzy polscy nauczyciele',
          explanationRu:
            'nauczyciele — мужско-личный род: ten → ci, dobry → dobrzy (r→rz), polski → polscy (k→c).',
          options: [
            {
              id: 'opt-1',
              text: 'Ci dobrzy polscy nauczyciele zawsze pomagają nowym uczniom.',
              isCorrect: true,
              feedbackRu: 'Верно! Точное чередование во всех трёх словах: ci + dobrzy + polscy.',
            },
            {
              id: 'opt-2',
              text: 'Te dobre polskie nauczyciele zawsze pomagają nowym uczniom.',
              isCorrect: false,
              feedbackRu: '«Te dobre polskie» — форма для женщин или предметов (niemęskoosobowy), а не для nauczyciele!',
            },
            {
              id: 'opt-3',
              text: 'Ci dobry polscy nauczycieli zawsze pomagają nowym uczniom.',
              isCorrect: false,
              feedbackRu: 'Во мн. ч. правильно «dobrzy» и «nauczyciele» (на -e, а не -i!).',
            },
          ],
        },
        {
          id: 'ex-a2-04-1-2',
          type: 'matching_pairs',
          skill: 'vocabulary',
          difficulty: 1,
          promptRu: 'Соедините существительное/прилагательное ед. ч. с формой męskoosobowy:',
          leftColumnLabel: 'Единственное число',
          rightColumnLabel: 'Męskoosobowy (oni)',
          grammarTag: 'Alternacje męskoosobowe: k→c, g→dz, r→rz, d→dzi',
          explanationRu:
            'kolega → koledzy, uczeń → uczniowie, sąsiad → sąsiedzi, młody → młodzi.',
          pairs: [
            { id: 'p1', leftText: 'kolega', rightText: 'koledzy' },
            { id: 'p2', leftText: 'uczeń', rightText: 'uczniowie' },
            { id: 'p3', leftText: 'sąsiad', rightText: 'sąsiedzi' },
            { id: 'p4', leftText: 'młody', rightText: 'młodzi' },
          ],
        },
        {
          id: 'ex-a2-04-1-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Поставьте прилагательные и местоимения в нужный род множественного числа:',
          sentenceTemplate:
            '{{0}} (nasz) {{1}} (nowy) koledzy ze szkoły są bardzo sympatyczni, ale {{2}} (ten) małe dzieci za bardzo hałasują.',
          grammarTag: 'nasi nowi koledzy vs te małe dzieci',
          explanationRu:
            'koledzy (м.-л.) → nasi nowi; dzieci (нем.-л.!) → te małe.',
          blanks: [
            { acceptedAnswers: ['Nasi', 'nasi'], baseWordHint: 'nasz (м.-л.)' },
            { acceptedAnswers: ['nowi'], baseWordHint: 'nowy (м.-л.)' },
            { acceptedAnswers: ['te'], baseWordHint: 'ten (для dzieci — нем.-л.)' },
          ],
        },
        {
          id: 'ex-a2-04-1-4',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите ошибку в мужско-личном прилагательном и замените его верной формой:',
          words: ['Moi', 'stare', 'przyjaciele', 'z', 'liceum', 'spotkali', 'się', 'w', 'sobotę', 'w', 'kawiarni.'],
          errorWordIndex: 1,
          acceptedCorrections: ['starzy'],
          errorHintRu:
            '«przyjaciele» — мужско-личный род, поэтому stary меняется на «starzy» (r → rz)!',
          grammarTag: 'stary -> starzy przyjaciele',
          explanationRu:
            'В мужско-личном роде согласный r чередуется с rz: stary → starzy przyjaciele.',
        },
        {
          id: 'ex-a2-04-1-5',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите фразу о родителях в чате класса: «Эти вежливые родители всегда читают сообщения в Librus».',
          targetSentences: ['Ci mili rodzice zawsze czytają wiadomości w Librusie.'],
          tokens: [
            'Ci',
            'mili',
            'rodzice',
            'zawsze',
            'czytają',
            'wiadomości',
            'w',
            'Librusie.',
            'Te',
            'miłe',
          ],
          grammarTag: 'Ci mili rodzice (męskoosobowy)',
          explanationRu:
            '«rodzice» (родители = папа и мама) — всегда мужско-личный род: ci mili rodzice (ł → l)!',
        },
        {
          id: 'ex-a2-04-1-6',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите: «Наши польские учителя очень терпеливые (cierpliwy), а наши дети очень весёлые (wesoły)».',
          acceptedAnswers: [
            'Nasi polscy nauczyciele są bardzo cierpliwi, a nasze dzieci są bardzo wesołe.',
            'Nasi polscy nauczyciele są bardzo cierpliwi, a nasze dzieci są wesołe.',
          ],
          hintTokens: [
            'Nasi polscy nauczyciele',
            'są bardzo cierpliwi,',
            'a nasze dzieci',
            'są bardzo wesołe.',
          ],
          grammarTag: 'nasi polscy cierpliwi (m.os) vs nasze dzieci wesołe (niem.os)',
          explanationRu:
            'nauczyciele (м.-л.): nasi polscy, cierpliwi; dzieci (нем.-л.): nasze dzieci, wesołe!',
        },
      ],
    },

    // =========================================================================
    // УРОК 10.2: Глаголы (-li vs -ły) и числительные для мужчин (dwaj/dwóch)
    // =========================================================================
    {
      id: 'les-a2-04-2',
      number: '10.2',
      titlePl: 'Uczniowie zdali, dzieci zdały: czasowniki i liczebniki męskoosobowe',
      titleRu: 'Согласование глаголов (-li vs -ły) и мужско-личные числительные (dwaj / dwóch)',
      estimatedMinutes: 11,
      objectivesRu: [
        'Автоматически ставить -li для смешанных компаний и мужчин (rodzice napisali, Paweł i Anna poszli) и -ły для женщин/детей (dziewczynki zdały, dzieci bawiły się)',
        'Использовать мужско-личные числительные: dwaj / dwóch, trzej / trzech, czterej / czterech, pięciu, dziesięciu (+ глагол в ср. роде ед. ч. для dwóch/pięciu: Dwóch uczniów zdało!)',
        'Запомнить матрицу прошедшего времени м.-л. и нем.-л. рода для глагола ZDAĆ / PISAĆ',
      ],
      theory: {
        title: 'Глаголы и числительные в мужско-личном роде',
        summaryRu:
          'В Польше мужско-личные числительные работают двумя способами, но для A2–B1 достаточно знать самое надёжное правило: после formy «dwóch, trzech, czterech, pięciu, wielu, kilku + Dopełniacz» глагол ВСЕГДА стоит в 3-м лице среднего рода единственного числа (Dwóch uczniów zdało egzamin; Pięciu kolegów przyszło)!',
        keyRules: [
          {
            ruleTitle: '1. Смешанная группа (она + он) = ВСЕГДА «-li»!',
            explanationRu:
              'Даже если в классе 15 девочек и 1 мальчик (или мама + сын), глагол переходит в мужско-личный род:\n• Mama i tata poszli na wywiadówkę.\n• Kasia i Tomek zdali sprawdzian z matematyki.\n• Только девочки / только дети: Kasia i Basia poszły; Dzieci napisały dyktando.',
            wrongExample: 'Marek i Anna były wczoraj na wywiadówce, a dzieci bawiłi się.',
            correctExample: 'Marek i Anna byli wczoraj na wywiadówce, a dzieci bawiły się.',
            translationRu: 'Марек и Анна были вчера на родительском собрании, а дети играли.',
          },
          {
            ruleTitle: '2. Числительные для мужчин: dwaj / dwóch, pięciu',
            explanationRu:
              '• Схема А (с именительным): dwaj koledzy byli, trzej uczniowie przyszli, czterej nauczyciele mówili.\n• Схема Б (универсальная для ВСЕХ чисел от 2 до 1000! — с Dopełniacz): dwóch kolegów było, trzech uczniów przyszło, pięciu nauczycieli mówiło (глагол на -ło / jest!).',
            wrongExample: 'Pięć uczniów nie zdali sprawdzianu z polskiego.',
            correctExample: 'Pięciu uczniów nie zdało sprawdzianu z polskiego.',
            translationRu: 'Пятеро учеников не сдали контрольную по польскому.',
          },
        ],
        table: {
          headers: ['Лицо (прош. вр. ZDAĆ)', 'Męskoosobowy (мы/вы/они — м. или смеш.)', 'Niemęskoosobowy (только ж. / дети)'],
          rows: [
            ['ja', 'zdałem', 'zdałam'],
            ['ty', 'zdałeś', 'zdałaś'],
            ['on / ona / ono', 'zdał', 'zdała / (ono) zdało'],
            ['my', 'zdaliśmy', 'zdałyśmy'],
            ['wy', 'zdaliście', 'zdałyście'],
            ['oni / one / Państwo', 'oni / Państwo zdali', 'one / dzieci zdały'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a2-04-2-1',
          type: 'conjugation_matrix',
          skill: 'grammar',
          difficulty: 1,
          promptRu: 'Заполните матрицу прошедшего времени глагола ZDAĆ (сдать экзамен — мужской и мужско-личный род):',
          verbInfinitivePl: 'ZDAĆ (czas przeszły, r.m./mo)',
          verbTranslationRu: 'сдать (экзамен, тест)',
          conjugationGroup: 'Прошедшее время: основа zdał- / zdal-',
          grammarTag: 'Czas przeszły męskoosobowy: zdać',
          explanationRu:
            'ja zdałem, ty zdałeś, on zdał, my zdaliśmy, wy zdaliście, oni/Państwo zdali.',
          cells: [
            { personLabel: 'ja (m.)', prefilledValue: 'zdałem', endingHint: '-łem' },
            { personLabel: 'ty (m.)', acceptedAnswers: ['zdałeś'], endingHint: '-łeś' },
            { personLabel: 'on / Pan', acceptedAnswers: ['zdał'], endingHint: '-ł' },
            { personLabel: 'my (m.os.)', acceptedAnswers: ['zdaliśmy'], endingHint: '-liśmy' },
            { personLabel: 'wy (m.os.)', acceptedAnswers: ['zdaliście'], endingHint: '-liście' },
            { personLabel: 'oni / Państwo', acceptedAnswers: ['zdali'], endingHint: '-li' },
          ],
        },
        {
          id: 'ex-a2-04-2-2',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Сколько учеников-мальчиков/смешанной группы пришло на дополнительные занятия? Выберите грамматически верную форму:',
          grammarTag: 'Liczebniki męskoosobowe: pięciu uczniów przyszło',
          explanationRu:
            'Для мужско-личных существительных число 5+ имеет форму «pięciu + Dopełniacz мн. ч. (uczniów) + глагол в ср. роде (przyszło)».',
          options: [
            {
              id: 'opt-1',
              text: 'Dzisiaj na zajęcia dodatkowe przyszło pięciu nowych uczniów.',
              isCorrect: true,
              feedbackRu: 'Идеально! pięciu + nowych uczniów + przyszło (ср. род)!',
            },
            {
              id: 'opt-2',
              text: 'Dzisiaj na zajęcia dodatkowe przyszli pięć nowych uczniów.',
              isCorrect: false,
              feedbackRu: 'Для мужско-личных лиц нельзя говорить «pięć uczniów» — нужно «pięciu uczniów przyszło».',
            },
            {
              id: 'opt-3',
              text: 'Dzisiaj na zajęcia dodatkowe przyszły pięciu nowe uczniowie.',
              isCorrect: false,
              feedbackRu: 'Смешаны формы: после «pięciu» нужен Dopełniacz (nowych uczniów) и глагол «przyszło».',
            },
          ],
        },
        {
          id: 'ex-a2-04-2-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Вставьте прошедшее время глаголов (внимательно: кто в подлежащем — смешанная группа, дети или мужчины?):',
          sentenceTemplate:
            'Rodzice {{0}} (przeczytać) wiadomość w Librusie, ale dzieci jeszcze nie {{1}} (odrobić) zadania domowego.',
          grammarTag: 'rodzice przeczytali vs dzieci nie odrobiły',
          explanationRu:
            'rodzice (м.-л.) → przeczytali; dzieci (нем.-л.) → nie odrobiły!',
          blanks: [
            { acceptedAnswers: ['przeczytali'], baseWordHint: 'przeczytać (rodzice)' },
            { acceptedAnswers: ['odrobiły'], baseWordHint: 'odrobić (dzieci)' },
          ],
        },
        {
          id: 'ex-a2-04-2-4',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите ошибку в согласовании глагола при подлежащем «все ученицы» и исправьте слово:',
          words: ['Wszystkie', 'uczennice', 'z', 'naszej', 'klasy', 'dobrze', 'napisali', 'wczorajszy', 'sprawdzian.'],
          errorWordIndex: 6,
          acceptedCorrections: ['napisały'],
          errorHintRu:
            '«Wszystkie uczennice» (только девочки) — это niemęskoosobowy, поэтому глагол должен заканчиваться на -ły («napisały»)!',
          grammarTag: 'Wszystkie uczennice napisały (nie napisali)',
          explanationRu:
            'Только группа с хотя бы одним мужчиной берёт -li; wyłącznie kobiety/dziewczynki берут -ły (napisały).',
        },
        {
          id: 'ex-a2-04-2-5',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите фразу: «Пан Петр и Пани Анна пошли на родительское собрание».',
          targetSentences: ['Pan Piotr i Pani Anna poszli na wywiadówkę.'],
          tokens: [
            'Pan',
            'Piotr',
            'i',
            'Pani',
            'Anna',
            'poszli',
            'na',
            'wywiadówkę.',
            'poszły',
            'w',
          ],
          grammarTag: 'Смешанная пара (Pan + Pani) -> poszli',
          explanationRu:
            'Так как в паре есть мужчина (Pan Piotr), глагол ставится в мужско-личной форме «poszli».',
        },
        {
          id: 'ex-a2-04-2-6',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите: «Трое учеников не сдали тест, но все девочки получили хорошие оценки».',
          acceptedAnswers: [
            'Trzech uczniów nie zdało testu, ale wszystkie dziewczynki dostały dobre oceny.',
            'Trzej uczniowie nie zdali testu, ale wszystkie dziewczynki dostały dobre oceny.',
            'Trzech uczniów nie zdało sprawdzianu, ale wszystkie dziewczynki dostały dobre oceny.',
          ],
          hintTokens: [
            'Trzech uczniów',
            'nie zdało testu,',
            'ale wszystkie dziewczynki',
            'dostały dobre oceny.',
          ],
          grammarTag: 'trzech uczniów nie zdało + dziewczynki dostały',
          explanationRu:
            'trzech uczniów nie zdało (+ D. testu); wszystkie dziewczynki (нем.-л.) → dostały dobre oceny.',
        },
      ],
    },

    // =========================================================================
    // УРОК 10.3: Школа в Польше, Librus и wywiadówka (Живой диалог)
    // =========================================================================
    {
      id: 'les-a2-04-3',
      number: '10.3',
      titlePl: 'Rozmowa z wychowawcą: Librus, usprawiedliwienie i zajęcia dodatkowe',
      titleRu: 'Беседа с классным руководителем: Librus, справки и кружки',
      estimatedMinutes: 13,
      objectivesRu: [
        'Понимать школьную лексику современной Польши: dziennik elektroniczny (Librus / Vulcan), wychowawca, wywiadówka, usprawiedliwienie nieobecności, sprawdzian, ocena',
        'Корректно просить учителя в Librus освободить или оправдать пропуск ребёнка',
        'Воспринимать на слух объявления классного руководителя о родительском собрании',
      ],
      theory: {
        title: 'Польская школа и Librus: что нужно знать родителям',
        summaryRu:
          'Почти все школы в Польше используют электронный дневник (dziennik elektroniczny — чаще всего Librus или Vulcan). Через него родители получают сообщения от классного руководителя (wychowawca), видят оценки (oceny от 1 до 6) и отправляют оправдания пропусков (usprawiedliwienie nieobecności). Бумажные записки практически не используются.',
        keyRules: [
          {
            ruleTitle: 'Готовые фразы для переписки в Librus и разговора на wywiadówce',
            explanationRu:
              '• Dzień dobry, Pani Wychowawczyni / Panie Profesorze! — Добрый день, классный руководитель!\n• Proszę o usprawiedliwienie nieobecności syna / córki z powodu choroby. — Прошу оправдать отсутствие сына/дочери по болезни.\n• Kiedy odbędzie się najbliższa wywiadówka? — Когда пройдёт ближайшее родительское собрание?\n• Chcemy zapisać córkę na dodatkowe zajęcia z matematyki. — Хотим записать дочь на дополнительные занятия по математике.',
            correctExample: 'Proszę o usprawiedliwienie wczorajszej nieobecności mojego syna.',
            translationRu: 'Прошу оправдать вчерашнее отсутствие моего сына.',
          },
        ],
      },
      dialogue: {
        title: 'Разговор на родительском собрании (wywiadówka) в польской школе',
        contextRu: 'Мама Ольга разговаривает с классным руководителем паном Томашем о сыне и классе.',
        lines: [
          {
            speaker: 'Olga',
            role: 'user',
            pl: 'Dzień dobry, Panie Tomaszu! Dziękuję za wiadomość w Librusie. Jak moi synowie radzą sobie w tym semestrze?',
            ru: 'Добрый день, пан Томаш! Спасибо за сообщение в Librus. Как мои сыновья справляются в этом семестре?',
            audioUrl: '/audio/mod-a2-04/dlg-1.mp3',
            grammarNote: 'Panie Tomaszu (Wołacz); moi synowie (rodzaj męskoosobowy)',
          },
          {
            speaker: 'Pan Tomasz',
            role: 'npc',
            pl: 'Dzień dobry, Pani Olgo! Obaj chłopcy bardzo się starają. W zeszłym tygodniu wszyscy uczniowie dobrze napisali sprawdzian z matematyki.',
            ru: 'Добрый день, пани Ольга! Оба мальчика очень стараются. На прошлой неделе все ученики хорошо написали контрольную по математике.',
            audioUrl: '/audio/mod-a2-04/dlg-2.mp3',
          },
          {
            speaker: 'Olga',
            role: 'user',
            pl: 'Cieszę się! W poniedziałek młodszy syn był przeziębiony — wysłałam już Panu usprawiedliwienie w systemie.',
            ru: 'Я рада! В понедельник младший сын был простужен — я уже отправила Вам оправдание пропуска в системе.',
            audioUrl: '/audio/mod-a2-04/dlg-3.mp3',
          },
          {
            speaker: 'Pan Tomasz',
            role: 'npc',
            pl: 'Tak, widziałem i od razu zatwierdziłem. A czy chłopcy chcieliby chodzić na dodatkowe zajęcia z programowania?',
            ru: 'Да, я видел и сразу подтвердил. А не хотели бы мальчики ходить на дополнительные занятия по программированию?',
            audioUrl: '/audio/mod-a2-04/dlg-4.mp3',
          },
          {
            speaker: 'Olga',
            role: 'user',
            pl: 'Chętnie! Nasi znajomi rodzice też mówili, że te zajęcia są świetne. O której godzinie się zaczynają?',
            ru: 'С удовольствием! Знакомые родители тоже говорили, что эти занятия отличные. Во сколько они начинаются?',
            audioUrl: '/audio/mod-a2-04/dlg-5.mp3',
            grammarNote: 'rodzice mówili (-li!) vs te zajęcia są świetne',
          },
          {
            speaker: 'Pan Tomasz',
            role: 'npc',
            pl: 'W każdy czwartek o piętnastej trzydzieści. Wyślę jeszcze dzisiaj wszystkie szczegóły przez dziennik elektroniczny.',
            ru: 'Каждый четверг в 15:30. Я отправлю ещё сегодня все детали через электронный дневник.',
            audioUrl: '/audio/mod-a2-04/dlg-6.mp3',
          },
        ],
      },
      exercises: [
        {
          id: 'ex-a2-04-3-1',
          type: 'multiple_choice',
          skill: 'listening',
          difficulty: 1,
          promptRu:
            'Прослушайте объявление классного руководителя и выберите правильный вывод:',
          audioUrl: '/audio/mod-a2-04/ex-librus-szkola.mp3',
          audioTranscriptPl:
            'Drodzy rodzice, przypominam, że w środę o osiemnastej odbędzie się wywiadówka w sali numer dwanaście. Nauczyciele rozdadzą też wyniki próbnych egzaminów.',
          grammarTag: 'Rozumienie ze słuchu: wywiadówka, nauczyciele rozdadzą',
          explanationRu:
            'Собрание (wywiadówka) состоится в среду в 18:00 в кабинете 12, а учителя раздадут результаты пробных экзаменов.',
          options: [
            {
              id: 'opt-1',
              text: 'Родительское собрание пройдёт в среду в 18:00 в кабинете 12; учителя раздадут результаты пробных экзаменов.',
              isCorrect: true,
              feedbackRu: 'Точно! Вы уловили и день/время/кабинет, и тему встречи.',
            },
            {
              id: 'opt-2',
              text: 'Собрание отменили, а результаты экзаменов появятся только через месяц.',
              isCorrect: false,
              feedbackRu: 'В аудио ясно сказано: «w środę o osiemnastej odbędzie się wywiadówka».',
            },
            {
              id: 'opt-3',
              text: 'В четверг в 12:00 все дети пишут пробный экзамен в актовом зале.',
              isCorrect: false,
              feedbackRu: 'В среду в 18:00, кабинет 12, собрание для родителей.',
            },
          ],
        },
        {
          id: 'ex-a2-04-3-2',
          type: 'multiple_choice',
          skill: 'reading',
          difficulty: 1,
          promptRu:
            'На основе диалога Ольги и Пана Томаша: почему младшего сына не было в понедельник?',
          grammarTag: 'Czytanie ze zrozumieniem: usprawiedliwienie w Librusie',
          explanationRu:
            'Ольга сказала: «W poniedziałek młodszy syn był przeziębiony — wysłałam już Panu usprawiedliwienie».',
          options: [
            {
              id: 'opt-1',
              text: 'Он был простужен, и мама уже отправила оправдание пропуска в Librus.',
              isCorrect: true,
              feedbackRu: 'Верно! Вы точно поняли причину пропуска и статус справки.',
            },
            {
              id: 'opt-2',
              text: 'Он ходил на дополнительные занятия по программированию.',
              isCorrect: false,
              feedbackRu: 'Кружок по программированию идёт по четвергам, а в понедельник сын był przeziębiony.',
            },
            {
              id: 'opt-3',
              text: 'Учителя отменили уроки в понедельник.',
              isCorrect: false,
              feedbackRu: 'Нет, ребёнок болел.',
            },
          ],
        },
        {
          id: 'ex-a2-04-3-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu: 'Дополните сообщение в Librus (муж.-лич. согласование + вежливая просьба):',
          sentenceTemplate:
            'Drodzy {{0}} (rodzic — мн. ч.), wszyscy nasi {{1}} (uczeń — мн. ч.) bardzo dobrze {{2}} (napisać — прош. м.-л.) ostatni test.',
          grammarTag: 'rodzice + uczniowie + napisali',
          explanationRu:
            'rodzice (мн. ч.), uczniowie (м.-л. -owie), napisali (-li).',
          blanks: [
            { acceptedAnswers: ['rodzice'], baseWordHint: 'rodzic (мн. ч.)' },
            { acceptedAnswers: ['uczniowie'], baseWordHint: 'uczeń (мн. ч.)' },
            { acceptedAnswers: ['napisali'], baseWordHint: 'napisać (прош. м.-л.)' },
          ],
        },
        {
          id: 'ex-a2-04-3-4',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите обращение в Librus: «Прошу оправдать отсутствие дочери в среду».',
          targetSentences: ['Proszę o usprawiedliwienie nieobecności córki w środę.'],
          tokens: [
            'Proszę',
            'o',
            'usprawiedliwienie',
            'nieobecności',
            'córki',
            'w',
            'środę.',
            'za',
            'obecności',
          ],
          grammarTag: 'Proszę o usprawiedliwienie nieobecności',
          explanationRu:
            'Стандартное польское клише: «Proszę o + Biernik (usprawiedliwienie) + Dopełniacz (nieobecności córki)».',
        },
        {
          id: 'ex-a2-04-3-5',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите: «Вчера наши дети ходили на дополнительные занятия, а польские учителя хвалили (chwalić) всех учеников».',
          acceptedAnswers: [
            'Wczoraj nasze dzieci chodziły na zajęcia dodatkowe, a polscy nauczyciele chwalili wszystkich uczniów.',
            'Wczoraj nasze dzieci chodziły na dodatkowe zajęcia, a polscy nauczyciele chwalili wszystkich uczniów.',
          ],
          hintTokens: [
            'Wczoraj nasze dzieci',
            'chodziły na zajęcia dodatkowe,',
            'a polscy nauczyciele',
            'chwalili wszystkich uczniów.',
          ],
          grammarTag: 'dzieci chodziły + polscy nauczyciele chwalili wszystkich uczniów',
          explanationRu:
            'dzieci (нем.-л.) → chodziły; polscy nauczyciele (м.-л.) → chwalili + wszystkich uczniów (Вин. п. м.-л. = Dopełniacz!).',
        },
      ],
    },
  ],

  // ===========================================================================
  // СЛОВАРЬ МОДУЛЯ 10 (12 карточек SRS)
  // ===========================================================================
  vocabulary: [
    {
      id: 'voc-a2-04-wychowawca',
      pl: 'wychowawca / wychowawczyni',
      ru: 'классный руководитель',
      pronunciationHint: 'выховавца / выховавчыни',
      audioUrl: '/audio/mod-a2-04/voc-wychowawca.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'napisać wiadomość do wychowawcy (Род. п.)',
      examples: [
        {
          pl: 'Wychowawca naszej klasy zawsze szybko odpowiada w Librusie.',
          ru: 'Классный руководитель нашего класса всегда быстро отвечает в Librus.',
        },
      ],
      srsPromptSentence: 'Wysłałem wiadomość o chorobie syna bezpośrednio do {{0}}.',
      srsAcceptedAnswers: ['wychowawcy', 'wychowawczyni'],
      srsBaseHint: 'wychowawca (после predлога do — Род. п.)',
    },
    {
      id: 'voc-a2-04-wywiadowka',
      pl: 'wywiadówka',
      ru: 'родительское собрание в школе',
      pronunciationHint: 'вывядувка',
      audioUrl: '/audio/mod-a2-04/voc-wywiadowka.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'iść na wywiadówkę (куда? Вин. п.); być na wywiadówce (где? П. п.)',
      examples: [
        {
          pl: 'W ten czwartek o osiemnastej idziemy na wywiadówkę.',
          ru: 'В этот четверг в 18:00 мы идём на родительское собрание.',
        },
      ],
      srsPromptSentence: 'W przyszłym tygodniu w szkole odbędzie się pierwsza {{0}}.',
      srsAcceptedAnswers: ['wywiadówka'],
      srsBaseHint: 'родительское собрание (Им. п.)',
    },
    {
      id: 'voc-a2-04-librus',
      pl: 'dziennik elektroniczny (Librus)',
      ru: 'электронный дневник (Librus / Vulcan)',
      pronunciationHint: 'дженник элэктроничны',
      audioUrl: '/audio/mod-a2-04/voc-librus.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'w dzienniku elektronicznym / w Librusie',
      examples: [
        {
          pl: 'Wszystkie oceny i zadania domowe sprawdzamy w dzienniku elektronicznym.',
          ru: 'Все оценки и домашние задания мы проверяем в электронном дневнике.',
        },
      ],
      srsPromptSentence: 'Nauczyciel wysłał ważną wiadomość rodzicom przez {{0}} elektroniczny.',
      srsAcceptedAnswers: ['dziennik'],
      srsBaseHint: 'дневник (Вин. п.)',
    },
    {
      id: 'voc-a2-04-usprawiedliwienie',
      pl: 'usprawiedliwienie',
      ru: 'оправдательная записка / справка о пропуске',
      pronunciationHint: 'успшаведливене',
      audioUrl: '/audio/mod-a2-04/voc-usprawiedliwienie.mp3',
      partOfSpeech: 'noun',
      gender: 'n',
      governmentHint: 'prosić o usprawiedliwienie nieobecności',
      examples: [
        {
          pl: 'Po chorobie dziecka trzeba wysłać usprawiedliwienie przez Librus.',
          ru: 'После болезни ребёнка нужно отправить оправдание пропуска через Librus.',
        },
      ],
      srsPromptSentence: 'Szanowna Pani, proszę o {{0}} nieobecności mojej córki.',
      srsAcceptedAnswers: ['usprawiedliwienie'],
      srsBaseHint: 'оправдание пропуска (ср. р.)',
    },
    {
      id: 'voc-a2-04-ocena',
      pl: 'ocena',
      ru: 'оценка / отметка в школе',
      pronunciationHint: 'оцэна',
      audioUrl: '/audio/mod-a2-04/voc-ocena.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'dostać dobrą ocenę (получить хорошую оценку), poprawić ocenę',
      examples: [
        {
          pl: 'Moja córka dostała wczoraj świetną ocenę z matematyki.',
          ru: 'Моя дочь получила вчера отличную оценку по математике.',
        },
      ],
      srsPromptSentence: 'W tym semestrze nasi synowie mają same dobre {{0}}.',
      srsAcceptedAnswers: ['oceny'],
      srsBaseHint: 'ocena (мн. ч.)',
    },
    {
      id: 'voc-a2-04-sprawdzian',
      pl: 'sprawdzian / egzamin',
      ru: 'контрольная работа / экзамен',
      pronunciationHint: 'спшавджян / эгзамин',
      audioUrl: '/audio/mod-a2-04/voc-sprawdzian.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'napisać sprawdzian z polskiego; zdać egzamin ósmoklasisty',
      examples: [
        {
          pl: 'W piątek cała klasa pisze trudny sprawdzian z historii.',
          ru: 'В пятницу весь класс пишет трудную контрольную по истории.',
        },
      ],
      srsPromptSentence: 'Uczniowie dobrze przygotowali się i napisali {{0}} na piątkę.',
      srsAcceptedAnswers: ['sprawdzian', 'egzamin'],
      srsBaseHint: 'контрольная / экзамен (Вин. п.)',
    },
    {
      id: 'voc-a2-04-uczniowie',
      pl: 'uczniowie (ед. ч. uczeń)',
      ru: 'ученики (род мужско-личный)',
      pronunciationHint: 'учнёве',
      audioUrl: '/audio/mod-a2-04/voc-uczniowie.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'ci zdolni uczniowie byli; D. мн. ч.: pięciu uczniów',
      examples: [
        {
          pl: 'Wszyscy uczniowie przyszli dzisiaj na lekcję na czas.',
          ru: 'Все ученики пришли сегодня на урок вовремя.',
        },
      ],
      srsPromptSentence: 'Ci młodzi {{0}} z naszej klasy wygrali konkurs matematyczny.',
      srsAcceptedAnswers: ['uczniowie'],
      srsBaseHint: 'ученики (Им. п. м.-л.)',
    },
    {
      id: 'voc-a2-04-nauczyciele',
      pl: 'nauczyciele (ед. ч. nauczyciel)',
      ru: 'учителя (род мужско-личный)',
      pronunciationHint: 'научычеле',
      audioUrl: '/audio/mod-a2-04/voc-nauczyciele.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'polscy nauczyciele pomogli (не nauczycieli!); D.: do nauczycieli',
      examples: [
        {
          pl: 'Nasi polscy nauczyciele zawsze cierpliwie tłumaczą nowe tematy.',
          ru: 'Наши польские учителя всегда терпеливо объясняют новые темы.',
        },
      ],
      srsPromptSentence: 'Wszyscy {{0}} (учителя) życzyli uczniom powodzenia na egzaminie.',
      srsAcceptedAnswers: ['nauczyciele'],
      srsBaseHint: 'учителя (Им. п. м.-л.)',
    },
    {
      id: 'voc-a2-04-koledzy',
      pl: 'koledzy (ед. ч. kolega)',
      ru: 'друзья / одноклассники / коллеги',
      pronunciationHint: 'колэдзы',
      audioUrl: '/audio/mod-a2-04/voc-koledzy.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'g → dz! nowi koledzy przyszli; dwóch kolegów przyszło',
      examples: [
        {
          pl: 'Moi nowi koledzy ze szkoły zaprosili mnie na urodziny.',
          ru: 'Мои новые одноклассники пригласили меня на день рождения.',
        },
      ],
      srsPromptSentence: 'Wczoraj moi {{0}} z klasy razem grali w piłkę po lekcjach.',
      srsAcceptedAnswers: ['koledzy'],
      srsBaseHint: 'kolega (мн. ч. м.-л.)',
    },
    {
      id: 'voc-a2-04-rodzice',
      pl: 'rodzice',
      ru: 'родители (всегда мужско-личный род!)',
      pronunciationHint: 'роджицэ',
      audioUrl: '/audio/mod-a2-04/voc-rodzice.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'nasi rodzice byli; D. мн. ч.: dla rodziców',
      examples: [
        {
          pl: 'Drodzy rodzice, dziękujemy za udział w spotkaniu.',
          ru: 'Дорогие родители, благодарим за участие во встрече.',
        },
      ],
      srsPromptSentence: 'Wszyscy {{0}} (родители) otrzymali zaproszenie na wywiadówkę.',
      srsAcceptedAnswers: ['rodzice'],
      srsBaseHint: 'родители (Им. п.)',
    },
    {
      id: 'voc-a2-04-zdac',
      pl: 'zdawać / zdać',
      ru: 'сдавать / сдать (экзамен, тест)',
      pronunciationHint: 'здавач / здач',
      audioUrl: '/audio/mod-a2-04/voc-zdac.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'zdać egzamin / sprawdzian z matematyki; oni zdali / one zdały',
      examples: [
        {
          pl: 'W maju nasi uczniowie na pewno zdadzą egzamin z języka polskiego.',
          ru: 'В мае наши ученики обязательно сдадут экзамен по польскому языку.',
        },
      ],
      srsPromptSentence: 'Cała grupa pilnie się uczyła i wszyscy chłopcy {{0}} test bez błędu.',
      srsAcceptedAnswers: ['zdali'],
      srsBaseHint: 'zdać (они м.-л. сдали)',
    },
    {
      id: 'voc-a2-04-zajecia',
      pl: 'zajęcia dodatkowe',
      ru: 'дополнительные занятия / кружки',
      pronunciationHint: 'заенча додатковэ',
      audioUrl: '/audio/mod-a2-04/voc-zajecia.mp3',
      partOfSpeech: 'noun',
      gender: 'n',
      governmentHint: 'Всегда мн. ч. niemęskoosobowy: ciekawe zajęcia odbyły się',
      examples: [
        {
          pl: 'Po lekcjach dzieci często chodzą na zajęcia sportowe lub muzyczne.',
          ru: 'После уроков дети часто ходят на спортивные или музыкальные кружки.',
        },
      ],
      srsPromptSentence: 'W czwartek po południu moje dzieci mają {{0}} z angielskiego.',
      srsAcceptedAnswers: ['zajęcia', 'zajęcia dodatkowe'],
      srsBaseHint: 'дополнительные занятия (мн. ч.)',
    },
  ],

  // ===========================================================================
  // КВЕСТ МОДУЛЯ 10
  // ===========================================================================
  quest: {
    id: 'quest-a2-04',
    title: 'Миссия 10: Диалог в Librus и родительское собрание (Wywiadówka)',
    descriptionRu:
      'Ваш ребёнок пропустил два дня школы по болезни. Напишите usprawiedliwienie в Librus, обсудите оценки всего класса с классным руководителем и запишите детей на кружок.',
    locationName: 'Szkoła Podstawowa i Librus',
    completionTitleRu: 'Школьный квест выполнен на 6+!',
    completionMessageRu:
      'Вы уверенно владеете мужско-личным и немужско-личным родом (ci dobrzy uczniowie vs te małe dzieci) и современной школьной лексикой Польши.',
    steps: [
      {
        id: 'qstep-a2-04-1',
        stepTitle: 'Этап 1: Сообщение в дневнике Librus',
        situationRu: 'Нужно вежливо объяснить отсутствие сына и спросить о контрольной.',
        npcSpeaker: 'Pan Tomasz (Wychowawca)',
        npcLinePl: 'Dzień dobry! Widziałem, że syna nie było dwa dni w szkole. Czy wszystko w porządku?',
        npcAudioUrl: '/audio/mod-a2-04/quest-npc-1.mp3',
        exercise: {
          id: 'ex-a2-04-q1',
          type: 'multiple_choice',
          skill: 'speaking',
          difficulty: 1,
          promptRu: 'Выберите грамматически точный ответ классному руководителю:',
          grammarTag: 'usprawiedliwienie + uczniowie napisali',
          explanationRu:
            '«wysłałem usprawiedliwienie» и «wszyscy uczniowie napisali» (муж.-лич. форма -li!).',
          options: [
            {
              id: 'opt-1',
              text: 'Dzień dobry! Tak, był przeziębiony — wysłałem już usprawiedliwienie. Czy wszyscy uczniowie napisali już sprawdzian?',
              isCorrect: true,
              feedbackRu: 'Отлично! Грамотное согласование «wszyscy uczniowie napisali» и точная лексика.',
            },
            {
              id: 'opt-2',
              text: 'Dzień dobry! Wysłałem usprawiedliwienia. Czy wszystkie ucznie napisały sprawdzian?',
              isCorrect: false,
              feedbackRu: 'Ошибки: правильно «wszyscy uczniowie napisali» (муж.-лич. род!).',
            },
            {
              id: 'opt-3',
              text: 'Dzień dobry! Syn był chory i pięć uczniowie nie byli w szkole.',
              isCorrect: false,
              feedbackRu: 'С числом 5 мужчин говорим «pięciu uczniów nie było».',
            },
          ],
        },
      },
      {
        id: 'qstep-a2-04-2',
        stepTitle: 'Этап 2: Итоги семестра на wywiadówce',
        situationRu: 'Учитель рассказывает про успех класса и просит подтвердить присутствие родителей.',
        npcSpeaker: 'Pan Tomasz (Wychowawca)',
        npcLinePl: 'Tak, klasa jest bardzo zdolna! A czy rodzice i dzieci dostali już informację o wycieczce?',
        npcAudioUrl: '/audio/mod-a2-04/quest-npc-2.mp3',
        exercise: {
          id: 'ex-a2-04-q2',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu: 'Заполните ответ (различая męskoosobowy для rodzice и niemęskoosobowy для dzieci):',
          sentenceTemplate:
            'Tak, wszyscy {{0}} (rodzic — мн. ч.) przeczytali wiadomość, a nasze {{1}} (dziecko — мн. ч.) bardzo się ucieszyły!',
          grammarTag: 'wszyscy rodzice przeczytali vs dzieci ucieszyły się',
          explanationRu:
            'rodzice (м.-л.) → przeczytali; dzieci (нем.-л.) → ucieszyły się!',
          blanks: [
            { acceptedAnswers: ['rodzice'], baseWordHint: 'родители' },
            { acceptedAnswers: ['dzieci'], baseWordHint: 'дети' },
          ],
        },
      },
      {
        id: 'qstep-a2-04-3',
        stepTitle: 'Этап 3: Запись на кружок',
        situationRu: 'Напишите в чате родителей, сколько мальчиков уже записалось на кружок.',
        exercise: {
          id: 'ex-a2-04-q3',
          type: 'word_bank',
          skill: 'writing',
          difficulty: 2,
          promptRu:
            'Соберите фразу: «На дополнительные занятия уже записались двое новых учеников (и/или трое)».',
          targetSentences: ['Na zajęcia dodatkowe zapisało się już dwóch nowych uczniów.'],
          tokens: [
            'Na',
            'zajęcia',
            'dodatkowe',
            'zapisało',
            'się',
            'już',
            'dwóch',
            'nowych',
            'uczniów.',
            'zapisali',
            'dwa',
          ],
          grammarTag: 'dwóch nowych uczniów zapisało się',
          explanationRu:
            'После «dwóch + Dopełniacz (nowych uczniów)» глагол стоит в 3 л. ед. ч. среднего рода «zapisało się»!',
        },
      },
    ],
  },

  // =========================================================================
  // ИТОГОВЫЙ ТЕСТ МОДУЛЯ 10
  // =========================================================================
  finalTest: {
    id: 'test-a2-04',
    passingScorePercent: 80,
    exercises: [
      {
        id: 'test-a2-04-1',
        type: 'multiple_choice',
        skill: 'listening',
        difficulty: 2,
        promptRu:
          'Прослушайте сообщение директора школы и выберите точный перевод фактов:',
        audioUrl: '/audio/mod-a2-04/ex-a2-04-test-audio.mp3',
        audioTranscriptPl:
          'Wszyscy nasi uczniowie i nauczyciele świetnie przygotowali się do konkursu, a pięciu chłopców zdobyło pierwsze miejsce w mieście.',
        grammarTag: 'Test A2.4: rozumienie ze słuchu (uczniowie, nauczyciele, pięciu chłopców)',
        explanationRu:
          'В сообщении сказано, что все ученики и учителя отлично подготовились, а пятеро мальчиков заняли первое место.',
        options: [
          {
            id: 'opt-1',
            text: 'Все ученики и учителя отлично подготовились к конкурсу, а пятеро мальчиков заняли 1-е место.',
            isCorrect: true,
            feedbackRu: 'Верно! Вы точно поняли все мужско-личные формы.',
          },
          {
            id: 'opt-2',
            text: 'Пять девочек не пришли на конкурс, потому что не подготовились.',
            isCorrect: false,
            feedbackRu: 'Прозвучало: «pięciu chłopców zdobyło pierwsze miejsce».',
          },
        ],
      },
      {
        id: 'test-a2-04-2',
        type: 'cloze_input',
        skill: 'grammar',
        difficulty: 2,
        promptRu: 'Поставьте слова в мужско-личный род:',
        sentenceTemplate:
          'Nasi {{0}} (dobry) i {{1}} (młody) {{2}} (lekarz — мн. ч.) pracują w tej przychodni od rana.',
        grammarTag: 'Test A2.4: dobrzy młodzi lekarze',
        explanationRu:
          'dobry → dobrzy (r→rz), młody → młodzi (d→dzi), lekarz → lekarze (-e).',
        blanks: [
          { acceptedAnswers: ['dobrzy'], baseWordHint: 'dobry (м.-л.)' },
          { acceptedAnswers: ['młodzi'], baseWordHint: 'młody (м.-л.)' },
          { acceptedAnswers: ['lekarze'], baseWordHint: 'lekarz (мн. ч.)' },
        ],
      },
      {
        id: 'test-a2-04-3',
        type: 'error_detector',
        skill: 'grammar',
        difficulty: 2,
        promptRu: 'Найдите ошибку в роде глагола со словом «dzieci» и исправьте её:',
        words: ['Po', 'lekcjach', 'wszystkie', 'małe', 'dzieci', 'byli', 'bardzo', 'zmęczone', 'i', 'głodne.'],
        errorWordIndex: 5,
        acceptedCorrections: ['były'],
        errorHintRu:
          'Слово «dzieci» (как и kobiety) в польском языке ВСЕГДА niemęskoosobowy, поэтому глагол = «były»!',
        grammarTag: 'Test A2.4: dzieci były (nie byli)',
        explanationRu:
          'Только «wszystkie małe dzieci były zmęczone».',
      },
      {
        id: 'test-a2-04-4',
        type: 'multiple_choice',
        skill: 'vocabulary',
        difficulty: 1,
        promptRu: 'Как в Польше называется родительское собрание в школе?',
        grammarTag: 'Test A2.4: wywiadówka',
        explanationRu:
          'Родительское собрание в польской школе называется «wywiadówka» (или zebranie z rodzicami).',
        options: [
          {
            id: 'opt-1',
            text: 'wywiadówka',
            isCorrect: true,
            feedbackRu: 'Верно! Каждый польский родитель знает слово «wywiadówka».',
          },
          {
            id: 'opt-2',
            text: 'usprawiedliwienie',
            isCorrect: false,
            feedbackRu: '«Usprawiedliwienie» — это справка/оправдание пропуска ученика.',
          },
        ],
      },
      {
        id: 'test-a2-04-5',
        type: 'word_bank',
        skill: 'speaking',
        difficulty: 2,
        promptRu:
          'Соберите фразу: «Эти польские студенты уже сдали все экзамены».',
        targetSentences: ['Ci polscy studenci zdali już wszystkie egzaminy.'],
        tokens: [
          'Ci',
          'polscy',
          'studenci',
          'zdali',
          'już',
          'wszystkie',
          'egzaminy.',
          'Te',
          'zdały',
        ],
        grammarTag: 'Test A2.4: Ci polscy studenci zdali',
        explanationRu:
          'studenci (м.-л.): ci + polscy (k→c) + studenci + zdali (-li).',
      },
      {
        id: 'test-a2-04-6',
        type: 'free_translation',
        skill: 'writing',
        difficulty: 3,
        promptRu:
          'Переведите: «Трое моих коллег пришли на встречу вовремя и прочитали все документы».',
        acceptedAnswers: [
          'Trzech moich kolegów przyszło na spotkanie na czas i przeczytało wszystkie dokumenty.',
          'Trzej moi koledzy przyszli na spotkanie na czas i przeczytali wszystkie dokumenty.',
          'Trzech moich kolegów przyszło na spotkanie punktualnie i przeczytało wszystkie dokumenty.',
        ],
        hintTokens: [
          'Trzech moich kolegów',
          'przyszło na spotkanie na czas',
          'i przeczytało',
          'wszystkie dokumenty.',
        ],
        grammarTag: 'Test A2.4: trzech kolegów przyszło + przeczytało',
        explanationRu:
          'С «trzech kolegów» оба глагола стоят в среднем роде (przyszło, przeczytało); с «trzej koledzy» — во м.-л. роде (przyszli, przeczytali).',
      },
    ],
  },

  errorClinic: [
    {
      tag: 'ERR_MESKOOSOBOWY',
      title: 'Ловушка «dzieci byli» вместо «dzieci były»',
      wrongPl: 'Wszystkie małe dzieci poszli do szkoły i byli bardzo wesołe.',
      correctPl: 'Wszystkie małe dzieci poszły do szkoły i były bardzo wesołe.',
      explanationRu:
        'Слово «dzieci» (и слова dziewczynki, kobiety, szkoły, książki) относятся к немужско-личному роду (niemęskoosobowy), поэтому окончания здесь ВСЕГДА -e и -ły: te małe dzieci były.',
    },
    {
      tag: 'ERR_MESKOOSOBOWY',
      title: 'Чередования в прилагательных м.-л. рода (polscy, dobrzy, młodzi)',
      wrongPl: 'Te dobre polskie lekarze i stare nauczyciele pomogli nam.',
      correctPl: 'Ci dobrzy polscy lekarze i starzy nauczyciele pomogli nam.',
      explanationRu:
        'Для мужско-личных существительных нельзя оставлять женское/предметное «te -e»! Запомните основные замены: r→rz (dobrzy, starzy), k→c (polscy), d→dzi (młodzi), t→ci (zajęci).',
    },
    {
      tag: 'ERR_MESKOOSOBOWY',
      title: 'Мужчины с числами 2–100 (dwóch / pięciu uczniów przyszło)',
      wrongPl: 'Dzisiaj pięć uczniów nie przyszli na matematykę.',
      correctPl: 'Dzisiaj pięciu uczniów nie przyszło na matematykę.',
      explanationRu:
        'Для подсчёта мужчин и смешанных групп используются формы dwóch, trzech, czterech, pięciu, dziesięciu + Родительный падеж мн. ч. (uczniów, kolegów) + глагол в СРЕДНЕМ роде ед. ч. (przyszło / było).',
    },
    {
      tag: 'ERR_POLITE_PLURAL',
      title: 'Смешанная компания (Pan + Pani / он + она) = ВСЕГДА муж.-лич. род!',
      wrongPl: 'Mama i tata pojechały razem na zakupy.',
      correctPl: 'Mama i tata pojechali razem na zakupy.',
      explanationRu:
        'Даже если в компании 100 женщин и всего 1 мужчина (или папа с мамой = rodzice), польский язык требует мужско-личной формы глагола «-li» (pojechali, byli).',
    },
  ],
};
