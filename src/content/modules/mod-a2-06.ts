import { CourseModule } from '@/types/curriculum';

export const MODULE_A2_06: CourseModule = {
  id: 'mod-a2-06',
  releaseNumber: 12,
  level: 'A2',
  titlePl: 'Podróże po Polsce, tradycje i Egzamin A2',
  titleRu: 'Путешествия по Польше, праздники и Рубежный экзамен A2',
  subtitleRu:
    'Финишный модуль уровня A2: учимся связывать сложные мысли (ponieważ, dlatego że, chociaż, żeby + инфинитив, zanim), планируем поездки по Польше (Gdańsk, Kraków, Tatry), поздравляем поляков с праздниками (Wigilia, Wielkanoc, Majówka) и сдаём итоговый 8-задачный срез уровня A2.',
  estimatedHours: 5.0,
  learningGoalsRu: [
    'Строить сложные предложения причины (bo / ponieważ / dlatego że — без ошибки «dlatego, bo»!), цели (żeby + инфинитив при одном субъекте), времени (kiedy, zanim, po tym jak) и уступки (chociaż / mimo że).',
    'Систематизировать все 7 падежей и предлоги маршрута/праздников на реальных кейсах путешествий по Польше (над море — nad morze / nad morzem, в горы — w góry / w górach, на Мазуры — na Mazury).',
    'Знать главные польские традиции, выходные (Majówka, Wigilia, Boże Narodzenie, Wielkanoc) и естественные формулы поздравлений (Wszystkiego najlepszego!, Wesołych Świąt!, Wesołego Alleluja!).',
    'Сдать итоговый комплексный экзамен уровня A2 (аспект, будущее время, Celownik, Dopełniacz мн. ч., мужско-личный род, степени сравнения и сложный синтаксис).',
  ],
  lessons: [
    // =========================================================================
    // УРОК 12.1: Придаточные причины, времени, цели и уступки
    // =========================================================================
    {
      id: 'les-a2-06-1',
      number: '12.1',
      titlePl: 'Ponieważ, chociaż, zanim i żeby: budowanie dłuższych zdań',
      titleRu: 'Сложные предложения: ponieważ, chociaż, zanim и żeby + инфинитив',
      estimatedMinutes: 11,
      objectivesRu: [
        'Различать союзы причины: bo (разговорный, в середине фразы), ponieważ (нейтральный, можно в начале!) и dlatego że (именно dlatego..., że — без кальки «dlatego, bo»)',
        'Правильно использовать союз цели «żeby» (при одном субъекте → żeby + инфинитив: Jadę do Krakowa, żeby zwiedzić Wawel!)',
        'Строить предложения уступки (chociaż / mimo że — «хотя») и времени (zanim — «прежде чем», kiedy — «когда»)',
      ],
      theory: {
        title: 'Как красиво соединять мысли в польском (уровень A2–B1)',
        summaryRu:
          'На уровне A1 мы говорим короткими фразами; на уровне A2 начинаем связывать причину, цель и контраст. Главный секрет союза «żeby»: если действие делает ОДИН И ТОТ ЖЕ человек («Я еду, чтобы посмотреть...»), после «żeby» ставится просто ИНФИНИТИВ (Jadę, żeby zwiedzić) — никакой -ł-формы (żebym zwiedził), в отличие от ситуации двух разных людей!',
        keyRules: [
          {
            ruleTitle: '1. Причина (почему?): bo / ponieważ / dlatego że',
            explanationRu:
              '• bo («потому что» — разговорный, только в середине): Zostaję w domu, bo pada deszcz.\n• ponieważ («так как / поскольку» — подходит для письма и начала фразы!): Ponieważ mam wolny piątek, jadę w góry.\n• dlatego ..., że (парой или «dlatego że»): Jadę pociągiem, dlatego że jest szybciej (НИКОГДА «dlatego, bo»!).',
            wrongExample: 'Zarezerwowałem hotel wcześniej, dlatego bo w maju są drogie ceny.',
            correctExample: 'Zarezerwowałem hotel wcześniej, ponieważ (или bo) w maju są wysokie ceny.',
            translationRu: 'Я забронировал отель заранее, потому что в мае высокие цены.',
          },
          {
            ruleTitle: '2. Цель (żeby + bezokolicznik), уступка (chociaż) и время (zanim)',
            explanationRu:
              '• żeby + инфинитив (тот же субъект): Kupiliśmy bilety online, żeby nie stać w kolejce.\n• chociaż / mimo że («хотя»): Chociaż pogoda była chłodna, zwiedziliśmy cały Gdańsk.\n• zanim («прежде чем»): Zanim wyjedziesz w podróż, sprawdź ważność paszportu.',
            wrongExample: 'Jedziemy do Zakopanego, żeby chodzimy po górach.',
            correctExample: 'Jedziemy do Zakopanego, żeby pochodzić po górach.',
            translationRu: 'Мы едем в Закопане, чтобы походить по горам.',
          },
        ],
        table: {
          headers: ['Смысл', 'Союз', 'Пример предложения'],
          rows: [
            ['Причина', 'ponieważ / bo / dlatego że', 'Ponieważ mam urlop, jadę nad Bałtyk.'],
            ['Цель (1 лицо)', 'żeby + инфинитив', 'Jedziemy nad morze, żeby odpocząć.'],
            ['Уступка', 'chociaż / mimo że', 'Chociaż padał deszcz, spacerowaliśmy po molo.'],
            ['Время (до)', 'zanim', 'Zanim kupisz nocleg, przeczytaj opinie.'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a2-06-1-1',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Выберите грамматически правильное предложение цели («Мы едем в Краков, чтобы осмотреть Вавель»):',
          grammarTag: 'żeby + bezokolicznik (один субъект)',
          explanationRu:
            'Когда субъект один («мы едем... чтобы мы осмотрели»), после «żeby» в польском ВСЕГДА ставится инфинитив: «żeby zwiedzić»!',
          options: [
            {
              id: 'opt-1',
              text: 'Jedziemy do Krakowa na weekend, żeby zwiedzić Wawel i Stare Miasto.',
              isCorrect: true,
              feedbackRu: 'Безупречно! «Jedziemy..., żeby zwiedzić» (инфинитив!).',
            },
            {
              id: 'opt-2',
              text: 'Jedziemy do Krakowa na weekend, żeby zwiedzimy Wawel i Stare Miasto.',
              isCorrect: false,
              feedbackRu: 'После «żeby» нельзя ставить личную форму настоящего/будущего («zwiedzimy») — нужен инфинитив «zwiedzić».',
            },
            {
              id: 'opt-3',
              text: 'Jedziemy do Krakowa, dlatego bo chcemy zwiedzać Wawel.',
              isCorrect: false,
              feedbackRu: '«Dlatego bo» — речевой плеоназм! Нужно либо «ponieważ», либо «bo», либо «dlatego że».',
            },
          ],
        },
        {
          id: 'ex-a2-06-1-2',
          type: 'matching_pairs',
          skill: 'vocabulary',
          difficulty: 1,
          promptRu: 'Соедините польский союз с его точным значением:',
          leftColumnLabel: 'Польский союз',
          rightColumnLabel: 'Значение по-русски',
          grammarTag: 'Spójniki: ponieważ, chociaż, zanim, żeby',
          explanationRu:
            'ponieważ = потому что / так как, chociaż = хотя, zanim = прежде чем, żeby = чтобы.',
          pairs: [
            { id: 'p1', leftText: 'ponieważ', rightText: 'потому что / так как' },
            { id: 'p2', leftText: 'chociaż', rightText: 'хотя / несмотря на то что' },
            { id: 'p3', leftText: 'zanim', rightText: 'прежде чем / до того как' },
            { id: 'p4', leftText: 'żeby', rightText: 'чтобы / для того чтобы' },
          ],
        },
        {
          id: 'ex-a2-06-1-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Вставьте подходящие союзы (ponieważ / chociaż / żeby):',
          sentenceTemplate:
            '{{0}} (Хотя) bilet był dość drogi, kupiliśmy go od razu, {{1}} (чтобы) mieć dobre miejsca przy oknie.',
          grammarTag: 'chociaż + żeby',
          explanationRu:
            'Контраст («несмотря на цену») → Chociaż; цель («чтобы иметь места») → żeby.',
          blanks: [
            { acceptedAnswers: ['Chociaż', 'chociaż'], baseWordHint: 'Хотя' },
            { acceptedAnswers: ['żeby'], baseWordHint: 'чтобы' },
          ],
        },
        {
          id: 'ex-a2-06-1-4',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите лишнее слово в разговорной кальке «dlatego bo» и замените конструкцию одним верным союзом:',
          words: ['Zarezerwowaliśmy', 'nocleg', 'miesiąc', 'wcześniej,', 'dlatego', 'bo', 'na', 'Majówkę', 'brakuje', 'miejsc.'],
          errorWordIndex: 4,
          acceptedCorrections: ['ponieważ', 'gdyż'],
          errorHintRu:
            'Нельзя соединять «dlatego» и «bo» подряд! Замените «dlatego» (или всю связку) одним союзом «ponieważ» (или оставьте просто «bo»).',
          grammarTag: 'Błąd: dlatego bo -> ponieważ / bo',
          explanationRu:
            'Правильно: «...wcześniej, ponieważ / bo na Majówkę brakuje miejsc».',
        },
        {
          id: 'ex-a2-06-1-5',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите совет туристу: «Прежде чем поедешь в Закопане, забронируй жильё в центре».',
          targetSentences: ['Zanim pojedziesz do Zakopanego, zarezerwuj nocleg w centrum.'],
          tokens: [
            'Zanim',
            'pojedziesz',
            'do',
            'Zakopanego,',
            'zarezerwuj',
            'nocleg',
            'w',
            'centrum.',
            'Zakopane,',
            'chociaż',
          ],
          grammarTag: 'Zanim pojedziesz do Zakopanego + zarezerwuj nocleg',
          explanationRu:
            'Название «Zakopane» склоняется как прилагательное среднего рода: do Zakopanego!',
        },
        {
          id: 'ex-a2-06-1-6',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите: «Мы поехали на море, чтобы отдохнуть, хотя вода была холодная».',
          acceptedAnswers: [
            'Pojechaliśmy nad morze, żeby odpocząć, chociaż woda była zimna.',
            'Pojechałyśmy nad morze, żeby odpocząć, chociaż woda była zimna.',
            'Pojechaliśmy nad morze, aby odpocząć, chociaż woda była zimna.',
          ],
          hintTokens: [
            'Pojechaliśmy nad morze,',
            'żeby odpocząć,',
            'chociaż woda',
            'była zimna.',
          ],
          grammarTag: 'nad morze + żeby odpocząć + chociaż woda była zimna',
          explanationRu:
            'на море (куда?) = nad morze; чтобы отдохнуть = żeby odpocząć; хотя = chociaż.',
        },
      ],
    },

    // =========================================================================
    // УРОК 12.2: Путешествия по Польше, 7 падежей и польские праздники
    // =========================================================================
    {
      id: 'les-a2-06-2',
      number: '12.2',
      titlePl: 'Góry, morze, Mazury i polskie święta: powtórzenie 7 przypadków',
      titleRu: 'Горы, море, Мазуры и польские праздники: систематизация всех 7 падежей',
      estimatedMinutes: 11,
      objectivesRu: [
        'Закрепить предлоги географии Польши: nad morze/morzem, w góry/w górach, na Mazury/na Mazurach, do Gdańska/w Gdańsku, do Zakopanego/w Zakopanem',
        'Узнать главные польские праздники (Wigilia, Boże Narodzenie, Wielkanoc, Majówka 1–3 maja, Wszystkich Świętych 1 listopada) и уметь поздравить коллег',
        'Спрягать глагол POLECAĆ (рекомендовать / советовать) в настоящем времени',
      ],
      theory: {
        title: 'Путешествия по Польше, праздники и 7 падежей в действии',
        summaryRu:
          'Поляки обожают длинные выходные (długi weekend — особенно майский: 1 мая Święto Pracy и 3 мая Święto Konstytucji, то есть «Majówka»). А главные семейные праздники года — Рождество (Wigilia — 24 декабря, ужин с 12 блюдами без мяса, и Boże Narodzenie — 25–26 декабря) и Пасха (Wielkanoc). При планировании маршрута работает чёткая система предлогов DOKĄD vs GDZIE.',
        keyRules: [
          {
            ruleTitle: '1. География Польши: DOKĄD? vs GDZIE?',
            explanationRu:
              '• Горы: jadę w góry (куда? B) ↔ jestem w górach (где? Mc).\n• Море / Озеро: jadę nad morze / nad jezioro (куда? B) ↔ jestem nad morzem / nad jeziorem (где? N).\n• Мазуры (округ озёр): jadę na Mazury ↔ odpoczywam na Mazurach.\n• Города (на -e как Zakopane): jadę do Zakopanego (D) ↔ jestem w Zakopanem (Mc — окончание -em!).',
            wrongExample: 'W zeszłym roku byliśmy na morzu i w Zakopane, a teraz jedziemy w Mazury.',
            correctExample: 'W zeszłym roku byliśmy nad morzem i w Zakopanem, a teraz jedziemy na Mazury.',
            translationRu: 'В прошлом году мы были на море и в Закопане, а сейчас едем на Мазуры.',
          },
          {
            ruleTitle: '2. Главные польские праздники и поздравления (Życzenia)',
            explanationRu:
              '• Рождество: w Wigilię (24 XII — вечер с оплятком), na Boże Narodzenie → Wesołych Świąt! (Весёлых праздников!)\n• Пасха: na Wielkanoc → Wesołych Świąt Wielkanocnych! Wesołego Alleluja!\n• День рождения / любой повод: Wszystkiego najlepszego z okazji urodzin! Dużo zdrowia i sukcesów! (+ Dopełniacz!)',
            correctExample: 'Życzę Państwu Wesołych Świąt, dużo zdrowia i szczęśliwego Nowego Roku!',
            translationRu: 'Желаю вам (Państwu) весёлых праздников, много здоровья и счастливого Нового года!',
          },
        ],
        table: {
          headers: ['Лицо', 'POLECAĆ (рекомендовать)', 'Куда? (Dokąd?) → Где? (Gdzie?)'],
          rows: [
            ['ja', 'polecam', 'w góry → w górach'],
            ['ty', 'polecasz', 'nad morze → nad morzem'],
            ['on / ona / Pan / Pani', 'poleca', 'na Mazury → na Mazurach'],
            ['my', 'polecamy', 'do Gdańska → w Gdańsku'],
            ['wy', 'polecacie', 'do Krakowa → w Krakowie'],
            ['oni / one / Państwo', 'polecają', 'do Zakopanego → w Zakopanem'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a2-06-2-1',
          type: 'conjugation_matrix',
          skill: 'grammar',
          difficulty: 1,
          promptRu: 'Заполните матрицу спряжения глагола POLECAĆ (рекомендовать / советовать, III спряжение -am/-asz):',
          verbInfinitivePl: 'POLECAĆ',
          verbTranslationRu: 'рекомендовать / советовать',
          conjugationGroup: 'III спряжение (-am, -asz, -a, -amy, -acie, -ają)',
          grammarTag: 'Koniugacja: polecać (6 osób)',
          explanationRu:
            'ja polecam, ty polecasz, on/ona poleca, my polecamy, wy polecacie, oni/Państwo polecają.',
          cells: [
            { personLabel: 'ja', prefilledValue: 'polecam', endingHint: '-am' },
            { personLabel: 'ty', acceptedAnswers: ['polecasz'], endingHint: '-asz' },
            { personLabel: 'on / ona / Pan / Pani', acceptedAnswers: ['poleca'], endingHint: '-a' },
            { personLabel: 'my', acceptedAnswers: ['polecamy'], endingHint: '-amy' },
            { personLabel: 'wy', acceptedAnswers: ['polecacie'], endingHint: '-acie' },
            { personLabel: 'oni / one / Państwo', acceptedAnswers: ['polecają'], endingHint: '-ają' },
          ],
        },
        {
          id: 'ex-a2-06-2-2',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Где правильно указаны предлоги и падежи для путешествия по Польше?',
          grammarTag: 'nad morzem, w górach, na Mazury, w Zakopanem',
          explanationRu:
            'отдых у моря = nad morzem (N); в горах = w górach (Mc); поехать на Мазуры = na Mazury (B).',
          options: [
            {
              id: 'opt-1',
              text: 'Latem odpoczywamy nad morzem albo na Mazurach, a zimą jeździmy w góry.',
              isCorrect: true,
              feedbackRu: 'Идеально! Все три туристических направления в безупречных предлогах.',
            },
            {
              id: 'opt-2',
              text: 'Latem odpoczywamy na morzu albo w Mazurach, a zimą jeździmy do gór.',
              isCorrect: false,
              feedbackRu: 'У воды — только «nad morzem», район озёр — «na Mazurach», а в горы — «w góry».',
            },
            {
              id: 'opt-3',
              text: 'Latem odpoczywamy nad morze albo na Mazury, a zimą jeździmy w górach.',
              isCorrect: false,
              feedbackRu: 'Перепутаны «где» и «куда»: «odpoczywamy» (где?) требует «nad morzem / na Mazurach», а «jeździmy» (куда?) — «w góry».',
            },
          ],
        },
        {
          id: 'ex-a2-06-2-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Дополните рассказ о праздниках в Польше правильными падежами:',
          sentenceTemplate:
            'W {{0}} (Wigilia — П. п.) cała rodzina spotyka się przy stole i składa sobie {{1}} (życzenia — мн. ч. Вин. п.), a przyjaciołom z pracy życzymy {{2}} (dużo — много) zdrowia i sukcesów.',
          grammarTag: 'w Wigilię + składać życzenia + dużo zdrowia',
          explanationRu:
            '24 декабря = w Wigilię (в сочельник — Вин. п.!); składać co? → życzenia; dużo czego? → zdrowia (уже есть, нужно «dużo» или подождите — в шаблоне hint = dużo!).',
          blanks: [
            { acceptedAnswers: ['Wigilię', 'wigilię'], baseWordHint: 'Wigilia (w ... — когда?)' },
            { acceptedAnswers: ['życzenia'], baseWordHint: 'пожелания (мн. ч.)' },
            { acceptedAnswers: ['dużo'], baseWordHint: 'много' },
          ],
        },
        {
          id: 'ex-a2-06-2-4',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите ошибку в названии города Закопане (где? = Miejscownik) и исправьте форму:',
          words: ['W', 'zeszłą', 'zimę', 'spędziliśmy', 'tydzień', 'w', 'Zakopane', 'i', 'kupiliśmy', 'pamiątki.'],
          errorWordIndex: 6,
          acceptedCorrections: ['Zakopanem'],
          errorHintRu:
            'Zakopane склоняется как прилагательное среднего рода: где? → w Zakopanem (куда? → do Zakopanego)!',
          grammarTag: 'Miejscownik: w Zakopanem',
          explanationRu:
            'Только «w Zakopanem» (как w nowem/nowym — историческое -em для названий местностей на -e).',
        },
        {
          id: 'ex-a2-06-2-5',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите праздничное поздравление: «Желаю Вам (Пани) весёлых праздников и удачного отдыха!».',
          targetSentences: ['Życzę Pani Wesołych Świąt i udanego odpoczynku!'],
          tokens: [
            'Życzę',
            'Pani',
            'Wesołych',
            'Świąt',
            'i',
            'udanego',
            'odpoczynku!',
            'Panią',
            'Wesołe',
          ],
          grammarTag: 'Życzę Pani (Celownik) + Wesołych Świąt (Dopełniacz)',
          explanationRu:
            'życzyć кому? = Pani (Celownik) + чего? = Wesołych Świąt i udanego odpoczynku (Dopełniacz)!',
        },
        {
          id: 'ex-a2-06-2-6',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите: «Друзья порекомендовали нам тихий отель в Гданьске, близко к морю».',
          acceptedAnswers: [
            'Znajomi polecili nam cichy hotel w Gdańsku, blisko morza.',
            'Przyjaciele polecili nam cichy hotel w Gdańsku, blisko morza.',
            'Koledzy polecili nam cichy hotel w Gdańsku, blisko morza.',
          ],
          hintTokens: [
            'Znajomi polecili nam',
            'cichy hotel w Gdańsku,',
            'blisko morza.',
          ],
          grammarTag: 'polecili nam (C) + hotel w Gdańsku (Mc) + blisko morza (D)',
          explanationRu:
            'друзья (м.-л.) → znajomi/koledzy polecili nam; в Гданьске = w Gdańsku; близко к морю = blisko morza (Dopełniacz!).',
        },
      ],
    },

    // =========================================================================
    // УРОК 12.3: Бронирование выходных на Majówkę (Живой диалог)
    // =========================================================================
    {
      id: 'les-a2-06-3',
      number: '12.3',
      titlePl: 'Rezerwacja noclegu na Majówkę i plany na długi weekend',
      titleRu: 'Бронирование ночлега на майские праздники (Majówka) и маршруты',
      estimatedMinutes: 13,
      objectivesRu: [
        'Бронировать жильё по телефону или переписке (rezerwacja noclegu, pokój dwuosobowy ze śniadaniem, doba hotelowa)',
        'Свободно сочетать все ключевые темы A2 в одном разговоре: виды глаголов, будущее время, Celownik, сравнения и придаточные',
        'Понимать на слух ответ администратора отеля/гостевого дома',
      ],
      theory: {
        title: 'Как бронировать отдых в Польше (Majówka, Tatry, Bałtyk)',
        summaryRu:
          'На майские выходные (Majówka: 1–3 мая) и в летний сезон поляки бронируют domki (домики) или apartamenty заранее. Полезные слова для бронирования: rezerwacja (бронь), nocleg ze śniadaniem (ночлег с завтраком), doba hotelowa (расчётный час: zwykle zameldowanie od 15:00, wymeldowanie do 11:00) и pamiątka (сувенир).',
        keyRules: [
          {
            ruleTitle: 'Готовые фразы при бронировании (Rezerwacja)',
            explanationRu:
              '• Chciałbym zarezerwować pokój dwuosobowy ze śniadaniem na długi weekend majowy. — Я хотел бы забронировать двухместный номер с завтраком на майские.\n• Od której godziny zaczyna się doba hotelowa? — С которого часа начинается заселение?\n• Czy na miejscu jest bezpłatny parking i szybkie Wi-Fi? — Есть ли на месте бесплатная парковка и быстрый Wi-Fi?\n• Dziękujemy za pobyt i życzymy wszystkiego najlepszego! — Благодарим за пребывание и желаем всего наилучшего!',
            correctExample: 'Chcemy zarezerwować pokój na trzy noce ze śniadaniem.',
            translationRu: 'Мы хотим забронировать номер на три ночи с завтраком.',
          },
        ],
      },
      dialogue: {
        title: 'Звонок в гостевой дом в Гданьске перед Majówką',
        contextRu: 'Павел звонит в небольшой отель у моря, чтобы уточнить детали брони.',
        lines: [
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Dzień dobry! Dzwonię, ponieważ chcemy zarezerwować nocleg na Majówkę od pierwszego do czwartego maja.',
            ru: 'Добрый день! Я звоню, потому что мы хотим забронировать жильё на майские праздники с первого по четвёртое мая.',
            audioUrl: '/audio/mod-a2-06/dlg-1.mp3',
            grammarNote: 'od pierwszego do czwartego maja (Dopełniacz для дат!)',
          },
          {
            speaker: 'Recepcja',
            role: 'npc',
            pl: 'Dzień dobry! Mamy jeszcze jeden większy apartament z balkonem, chociaż na ten termin zostało już mało miejsc.',
            ru: 'Добрый день! У нас ещё есть одни апартаменты побольше с балконом, хотя на эти даты уже осталось мало мест.',
            audioUrl: '/audio/mod-a2-06/dlg-2.mp3',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Świetnie! A czy ten apartament jest blisko morza i czy cena obejmuje śniadanie?',
            ru: 'Отлично! А эти апартаменты близко к морю и включает ли цена завтрак?',
            audioUrl: '/audio/mod-a2-06/dlg-3.mp3',
          },
          {
            speaker: 'Recepcja',
            role: 'npc',
            pl: 'Tak, do plaży idzie się pięć minut pieszo, a śniadanie jest w cenie. Polecam też wycieczkę do Starego Miasta.',
            ru: 'Да, до пляжа идти пять минут пешком, а завтрак включён в цену. Я также рекомендую прогулку в Старый город.',
            audioUrl: '/audio/mod-a2-06/dlg-4.mp3',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Dziękuję Pani za radę! Bierzemy ten apartament, żeby spokojnie odpocząć nad morzem.',
            ru: 'Спасибо Вам за совет! Мы берём эти апартаменты, чтобы спокойно отдохнуть у моря.',
            audioUrl: '/audio/mod-a2-06/dlg-5.mp3',
          },
          {
            speaker: 'Recepcja',
            role: 'npc',
            pl: 'Już zapisałam rezerwację i wysłałam Panu potwierdzenie mailem. Do zobaczenia w maju!',
            ru: 'Я уже записала бронь и отправила Вам подтверждение на почту. До встречи в мае!',
            audioUrl: '/audio/mod-a2-06/dlg-6.mp3',
          },
        ],
      },
      exercises: [
        {
          id: 'ex-a2-06-3-1',
          type: 'multiple_choice',
          skill: 'listening',
          difficulty: 1,
          promptRu:
            'Прослушайте сообщение администратора гостевого дома и отметьте верные детали:',
          audioUrl: '/audio/mod-a2-06/ex-podroz-majowka.mp3',
          audioTranscriptPl:
            'Dzień dobry, potwierdzam Państwa rezerwację w Zakopanem od drugiego do piątego maja. Zameldowanie zaczyna się o piętnastej, a przy recepcji polecamy kupić pamiątki z gór.',
          grammarTag: 'Rozumienie ze słuchu: rezerwacja, Zakopane, pamiątki',
          explanationRu:
            'Подтверждена бронь в Закопане со 2 по 5 мая, заселение с 15:00, на ресепшене советуют сувениры.',
          options: [
            {
              id: 'opt-1',
              text: 'Бронь в Закопане подтверждена со 2 по 5 мая, заселение с 15:00.',
              isCorrect: true,
              feedbackRu: 'Верно! Вы точно поняли даты, город и время заселения.',
            },
            {
              id: 'opt-2',
              text: 'Бронь отменена, потому что все номера заняты до пятнадцатого мая.',
              isCorrect: false,
              feedbackRu: 'Администратор сказал: «potwierdzam Państwa rezerwację... o piętnastej».',
            },
            {
              id: 'opt-3',
              text: 'Заселение начинается в 5 утра без завтрака.',
              isCorrect: false,
              feedbackRu: 'Заселение в 15:00 («o piętnastej»).',
            },
          ],
        },
        {
          id: 'ex-a2-06-3-2',
          type: 'multiple_choice',
          skill: 'reading',
          difficulty: 1,
          promptRu:
            'На основе диалога о бронировании в Гданьске: что включено в цену апартаментов?',
          grammarTag: 'Czytanie ze zrozumieniem: rezerwacja w Gdańsku',
          explanationRu:
            'Администратор ответила: «do plaży idzie się pięć minut pieszo, a śniadanie jest w cenie».',
          options: [
            {
              id: 'opt-1',
              text: 'Завтрак уже включён в стоимость проживания, а до пляжа 5 минут пешком.',
              isCorrect: true,
              feedbackRu: 'Точно! Вы уловили главные условия из диалога.',
            },
            {
              id: 'opt-2',
              text: 'Включена только парковка, а завтрак платный.',
              isCorrect: false,
              feedbackRu: 'Сказано чётко: «śniadanie jest w cenie».',
            },
            {
              id: 'opt-3',
              text: 'Апартаменты находятся в Закопане в горах.',
              isCorrect: false,
              feedbackRu: 'Речь о море и поездке в Stare Miasto в Гданьске.',
            },
          ],
        },
        {
          id: 'ex-a2-06-3-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Дополните письмо хозяину апартаментов (причина + ночлег + цель):',
          sentenceTemplate:
            'Chcemy zarezerwować {{0}} (nocleg — Вин. п.) w Gdańsku na cztery noce, {{1}} (ponieważ / bo) jedziemy tam na Majówkę, {{2}} (чтобы) zwiedzić miasto i odpocząć.',
          grammarTag: 'nocleg + ponieważ/bo + żeby zwiedzić',
          explanationRu:
            'zarezerwować co? → nocleg; причина → ponieważ/bo; цель → żeby.',
          blanks: [
            { acceptedAnswers: ['nocleg'], baseWordHint: 'ночлег' },
            { acceptedAnswers: ['ponieważ', 'bo'], baseWordHint: 'потому что' },
            { acceptedAnswers: ['żeby'], baseWordHint: 'чтобы' },
          ],
        },
        {
          id: 'ex-a2-06-3-4',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите фразу о покупке сувениров: «Перед возвращением купим несколько красивых сувениров для семьи».',
          targetSentences: ['Przed powrotem kupimy kilka ładnych pamiątek dla rodziny.'],
          tokens: [
            'Przed',
            'powrotem',
            'kupimy',
            'kilka',
            'ładnych',
            'pamiątek',
            'dla',
            'rodziny.',
            'pamiątki',
            'rodzinie.',
          ],
          grammarTag: 'kilka ładnych pamiątek (D.l.mn.) dla rodziny',
          explanationRu:
            'kilka + Dopełniacz мн. ч. → ładnych pamiątek (-∅ + беглое -e-!); dla kogo? → dla rodziny.',
        },
        {
          id: 'ex-a2-06-3-5',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите: «Мы поехали на Мазуры на три дня, потому что хотели пожить (mieszkać) ближе к природе».',
          acceptedAnswers: [
            'Pojechaliśmy na Mazury na trzy dni, ponieważ chcieliśmy mieszkać bliżej natury.',
            'Pojechaliśmy na Mazury na trzy dni, bo chcieliśmy mieszkać bliżej natury.',
            'Pojechałyśmy na Mazury na trzy dni, ponieważ chciałyśmy mieszkać bliżej natury.',
          ],
          hintTokens: [
            'Pojechaliśmy na Mazury',
            'na trzy dni,',
            'ponieważ chcieliśmy',
            'mieszkać bliżej natury.',
          ],
          grammarTag: 'na Mazury + ponieważ chcieliśmy + bliżej natury',
          explanationRu:
            'на Мазуры = na Mazury; хотели (м.-л.) = chcieliśmy; ближе к природе = bliżej natury (сравнит. наречие + Род. п.).',
        },
      ],
    },
  ],

  // ===========================================================================
  // СЛОВАРЬ МОДУЛЯ 12 (12 карточек SRS)
  // ===========================================================================
  vocabulary: [
    {
      id: 'voc-a2-06-rezerwacja',
      pl: 'rezerwacja',
      ru: 'бронирование / бронь (отеля, столика)',
      pronunciationHint: 'рэзэрвацья',
      audioUrl: '/audio/mod-a2-06/voc-rezerwacja.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'zrobić / potwierdzić / odwołać rezerwację (Вин. п.)',
      examples: [
        {
          pl: 'Zrobiłem rezerwację hotelu przez internet miesiąc temu.',
          ru: 'Я сделал бронь отеля через интернет месяц назад.',
        },
      ],
      srsPromptSentence: 'Dzień dobry, dzwonię, żeby potwierdzić naszą {{0}} na piątek.',
      srsAcceptedAnswers: ['rezerwację'],
      srsBaseHint: 'rezerwacja (Вин. п.)',
    },
    {
      id: 'voc-a2-06-nocleg',
      pl: 'nocleg',
      ru: 'ночлег / проживание в поездке',
      pronunciationHint: 'ноцлег',
      audioUrl: '/audio/mod-a2-06/voc-nocleg.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'szukać taniego noclegu (Род. п.); nocleg ze śniadaniem',
      examples: [
        {
          pl: 'Szukamy spokojnego noclegu blisko centrum Krakowa.',
          ru: 'Мы ищем спокойное жильё близко к центру Кракова.',
        },
      ],
      srsPromptSentence: 'W tym roku wybraliśmy wygodny {{0}} w górach ze śniadaniem.',
      srsAcceptedAnswers: ['nocleg'],
      srsBaseHint: 'ночлег (Вин. п.)',
    },
    {
      id: 'voc-a2-06-zwiedzac',
      pl: 'zwiedzać / zwiedzić',
      ru: 'осматривать достопримечательности / посещать (город, музей)',
      pronunciationHint: 'зведжач / зведжич',
      audioUrl: '/audio/mod-a2-06/voc-zwiedzac.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'zwiedzać Kraków / muzeum / zamek (Biernik, без предлога!)',
      examples: [
        {
          pl: 'Kiedy pojedziemy do Gdańska, zwiedzimy Stare Miasto i muzeum.',
          ru: 'Когда поедем в Гданьск, осмотрим Старый город и музей.',
        },
      ],
      srsPromptSentence: 'Pojechaliśmy do Krakowa na weekend, żeby {{0}} Zamek Królewski na Wawelu.',
      srsAcceptedAnswers: ['zwiedzić'],
      srsBaseHint: 'zwiedzić (инфинитив после żeby)',
    },
    {
      id: 'voc-a2-06-polecac',
      pl: 'polecać / polecić',
      ru: 'рекомендовать / посоветовать (кому? что?)',
      pronunciationHint: 'полэцач / полэчич',
      audioUrl: '/audio/mod-a2-06/voc-polecac.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'polecić komuś (Celownik) coś (Biernik): Polecam Panu ten hotel!',
      examples: [
        {
          pl: 'Bardzo polecam tę restaurację blisko rynku.',
          ru: 'Очень рекомендую этот ресторан близко к рыночной площади.',
        },
      ],
      srsPromptSentence: 'Co {{0}} (вы мн. ч. вежл. Państwo) zwiedzić we Wrocławiu w jeden dzień?',
      srsAcceptedAnswers: ['polecają Państwo', 'Państwo polecają'],
      srsBaseHint: 'polecać + Państwo',
    },
    {
      id: 'voc-a2-06-pamiatka',
      pl: 'pamiątka',
      ru: 'сувенир / память о поездке',
      pronunciationHint: 'памёнтка',
      audioUrl: '/audio/mod-a2-06/voc-pamiatka.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'kupić pamiątkę; na pamiątkę (на память); D. мн. ч.: pamiątek',
      examples: [
        {
          pl: 'Z każdej podróży przywozimy małe pamiątki dla przyjaciół.',
          ru: 'Из каждой поездки мы привозим маленькие сувениры для друзей.',
        },
      ],
      srsPromptSentence: 'W sklepie obok rynku kupiliśmy kilka ładnych {{0}} z Zakopanego.',
      srsAcceptedAnswers: ['pamiątek'],
      srsBaseHint: 'pamiątka (kilka — Род. п. мн. ч.)',
    },
    {
      id: 'voc-a2-06-majowka',
      pl: 'Majówka',
      ru: 'майские праздники / длинные выходные 1–3 мая',
      pronunciationHint: 'маювка',
      audioUrl: '/audio/mod-a2-06/voc-majowka.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'na Majówkę (на майские); podczas Majówki',
      examples: [
        {
          pl: 'Na Majówkę miliony Polaków wyjeżdżają nad morze lub w góry.',
          ru: 'На майские выходные миллионы поляков уезжают к морю или в горы.',
        },
      ],
      srsPromptSentence: 'Gdzie wyjeżdżacie w tym roku na {{0}}?',
      srsAcceptedAnswers: ['Majówkę', 'majówkę'],
      srsBaseHint: 'Majówka (Вин. п.)',
    },
    {
      id: 'voc-a2-06-wigilia',
      pl: 'Wigilia / Boże Narodzenie',
      ru: 'Сочельник (24 декабря) / Рождество (25–26 декабря)',
      pronunciationHint: 'вигилья / божэ нарозэнэ',
      audioUrl: '/audio/mod-a2-06/voc-wigilia.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'w Wigilię; na Boże Narodzenie; kolacja wigilijna',
      examples: [
        {
          pl: 'W Wigilię cała rodzina siada razem do uroczystej kolacji.',
          ru: 'В Сочельник вся семья садится вместе за торжественный ужин.',
        },
      ],
      srsPromptSentence: 'W Polsce {{0}} jest dwudziestego czwartego grudnia.',
      srsAcceptedAnswers: ['Wigilia', 'wigilia'],
      srsBaseHint: 'Сочельник (Им. п.)',
    },
    {
      id: 'voc-a2-06-wielkanoc',
      pl: 'Wielkanoc',
      ru: 'Пасха',
      pronunciationHint: 'вельканоц',
      audioUrl: '/audio/mod-a2-06/voc-wielkanoc.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'na Wielkanoc; śniadanie wielkanocne',
      examples: [
        {
          pl: 'Na Wielkanoc często odwiedzamy rodzinę i jemy żurek.',
          ru: 'На Пасху мы часто навещаем семью и едим журек.',
        },
      ],
      srsPromptSentence: 'Wiosną na {{0}} sklepy w niedzielę i poniedziałek są zamknięte.',
      srsAcceptedAnswers: ['Wielkanoc', 'wielkanoc'],
      srsBaseHint: 'Пасха',
    },
    {
      id: 'voc-a2-06-zyczenia',
      pl: 'życzenia (składać życzenia)',
      ru: 'поздравления / пожелания',
      pronunciationHint: 'жычэня',
      audioUrl: '/audio/mod-a2-06/voc-zyczenia.mp3',
      partOfSpeech: 'noun',
      gender: 'n',
      governmentHint: 'składać komuś (Celownik) życzenia; Wszystkiego najlepszego!',
      examples: [
        {
          pl: 'Przed świętami składamy kolegom w biurze serdeczne życzenia.',
          ru: 'Перед праздниками мы поздравляем коллег в офисе.',
        },
      ],
      srsPromptSentence: 'Chciałbym złożyć Pani serdeczne {{0}} z okazji urodzin!',
      srsAcceptedAnswers: ['życzenia'],
      srsBaseHint: 'поздравления / пожелания (мн. ч.)',
    },
    {
      id: 'voc-a2-06-poniewaz',
      pl: 'ponieważ / dlatego że',
      ru: 'потому что / так как (не «dlatego, bo»!)',
      pronunciationHint: 'поневаж / длятэго жэ',
      audioUrl: '/audio/mod-a2-06/voc-poniewaz.mp3',
      partOfSpeech: 'phrase',
      governmentHint: 'Ponieważ + причина, ... (можно ставить в начале предложения)',
      examples: [
        {
          pl: 'Kupiliśmy bilety wcześniej, ponieważ na weekend brakuje miejsc.',
          ru: 'Мы купили билеты заранее, потому что на выходные не хватает мест.',
        },
      ],
      srsPromptSentence: '{{0}} dzisiaj pada deszcz, zostaniemy w domu i obejrzymy film.',
      srsAcceptedAnswers: ['Ponieważ', 'ponieważ'],
      srsBaseHint: 'Так как / Поскольку (в начале фразы!)',
    },
    {
      id: 'voc-a2-06-chociaz',
      pl: 'chociaż / mimo że',
      ru: 'хотя / несмотря на то что',
      pronunciationHint: 'хочяш / мимо жэ',
      audioUrl: '/audio/mod-a2-06/voc-chociaz.mp3',
      partOfSpeech: 'phrase',
      governmentHint: 'Уступка: Chociaż było zimno, poszliśmy na spacer.',
      examples: [
        {
          pl: 'Chociaż podróż była długa, wszyscy byli w świetnym humorze.',
          ru: 'Хотя дорога была долгой, все были в отличном настроении.',
        },
      ],
      srsPromptSentence: 'Bardzo lubię Zakopane, {{0}} latem bywa tam dużo turystów.',
      srsAcceptedAnswers: ['chociaż', 'mimo że'],
      srsBaseHint: 'хотя',
    },
    {
      id: 'voc-a2-06-zeby',
      pl: 'żeby (+ инфинитив)',
      ru: 'чтобы (сделать что-л.)',
      pronunciationHint: 'жэбы',
      audioUrl: '/audio/mod-a2-06/voc-zeby.mp3',
      partOfSpeech: 'phrase',
      governmentHint: 'Один субъект → żeby + bezokolicznik (Jadę, żeby odpocząć)',
      examples: [
        {
          pl: 'Uczę się polskiego codziennie, żeby bez problemu zdać egzamin.',
          ru: 'Я учу польский каждый день, чтобы без проблем сдать экзамен.',
        },
      ],
      srsPromptSentence: 'Wyjeżdżamy rano o szóstej, {{0}} zdążyć na pierwszy pociąg.',
      srsAcceptedAnswers: ['żeby', 'aby'],
      srsBaseHint: 'чтобы',
    },
  ],

  // ===========================================================================
  // КВЕСТ МОДУЛЯ 12
  // ===========================================================================
  quest: {
    id: 'quest-a2-06',
    title: 'Миссия 12: Выходные в Закопане и поздравление польской семьи',
    descriptionRu:
      'Забронируйте жильё на Majówkę, объясните планы поездки с союзами (ponieważ, chociaż, żeby) и красиво поздравьте хозяев с наступающими праздниками.',
    locationName: 'Zakopane & Podhale',
    completionTitleRu: 'Весь уровень A2 успешно пройден!',
    completionMessageRu:
      'Вы готовы к переходу на экзаменационный трек B1: владеете видом глаголов, всеми 7 падежами в единственном и множественном числе, степенями сравнения и сложными предложениями.',
    steps: [
      {
        id: 'qstep-a2-06-1',
        stepTitle: 'Этап 1: Уточнение маршрута и брони',
        situationRu: 'Хозяин гостевого дома в Закопане спрашивает, почему вы выбрали именно этот регион и когда приедете.',
        npcSpeaker: 'Pani Anna (Gospodyni)',
        npcLinePl: 'Dzień dobry! Bardzo się cieszę z Państwa rezerwacji. Dlaczego zdecydowali się Państwo na Zakopane?',
        npcAudioUrl: '/audio/mod-a2-06/quest-npc-1.mp3',
        exercise: {
          id: 'ex-a2-06-q1',
          type: 'multiple_choice',
          skill: 'speaking',
          difficulty: 1,
          promptRu: 'Выберите грамматически безупречный ответ хозяйке:',
          grammarTag: 'ponieważ + w Zakopanem + żeby pochodzić po górach',
          explanationRu:
            '«ponieważ» (причина), «w Zakopanem» (где? -em!), «żeby pochodzić po górach» (инфинитив после żeby!).',
          options: [
            {
              id: 'opt-1',
              text: 'Przyjeżdżamy, ponieważ chcemy odpocząć w Zakopanem i żeby pochodzić po górach.',
              isCorrect: true,
              feedbackRu: 'Идеально! Отличная связка «ponieważ», «w Zakopanem» и «żeby + инфинитив».',
            },
            {
              id: 'opt-2',
              text: 'Przyjeżdżamy, dlatego bo chcemy być w Zakopane, żeby pochodzimy po górach.',
              isCorrect: false,
              feedbackRu: 'Три ошибки: не «dlatego bo», правильно «w Zakopanem» и после «żeby» только инфинитив («pochodzić»).',
            },
            {
              id: 'opt-3',
              text: 'Przyjeżdżamy, chociaż nie lubimy góry i nigdy nie chodziliśmy w górach.',
              isCorrect: false,
              feedbackRu: 'Странный ответ хозяйке дома в горах, да и «не любим кого/чего?» требует Dopełniacz «gór».',
            },
          ],
        },
      },
      {
        id: 'qstep-a2-06-2',
        stepTitle: 'Этап 2: Отзыв и рекомендации',
        situationRu: 'После отдыха в горах опишите впечатления с союзом «chociaż» и сравнением.',
        npcSpeaker: 'Pani Anna (Gospodyni)',
        npcLinePl: 'Jak minęła Państwu podróż i czy podobał się pobyt w naszym mieście?',
        npcAudioUrl: '/audio/mod-a2-06/quest-npc-2.mp3',
        exercise: {
          id: 'ex-a2-06-q2',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu: 'Завершите тёплый отзыв (chociaż + лучше + ближе):',
          sentenceTemplate:
            '{{0}} (Хотя) w niedzielę padał deszcz, czuliśmy się u Pani {{1}} (хорошо — лучше!) niż w wielkim mieście, bo domek jest blisko gór.',
          grammarTag: 'Chociaż + lepiej niż',
          explanationRu:
            'Контраст → Chociaż; czuć się как? → lepiej (от dobrze).',
          blanks: [
            { acceptedAnswers: ['Chociaż', 'chociaż'], baseWordHint: 'Хотя' },
            { acceptedAnswers: ['lepiej'], baseWordHint: 'dobrze (лучше)' },
          ],
        },
      },
      {
        id: 'qstep-a2-06-3',
        stepTitle: 'Этап 3: Праздничное поздравление',
        situationRu: 'Поздравьте хозяйку и её семью с наступающей Пасхой или праздниками.',
        exercise: {
          id: 'ex-a2-06-q3',
          type: 'word_bank',
          skill: 'writing',
          difficulty: 2,
          promptRu:
            'Соберите тёплое поздравление: «Желаю Вам (Пани) много здоровья, радости и весёлых праздников!».',
          targetSentences: ['Życzę Pani dużo zdrowia, radości i Wesołych Świąt!'],
          tokens: [
            'Życzę',
            'Pani',
            'dużo',
            'zdrowia,',
            'radości',
            'i',
            'Wesołych',
            'Świąt!',
            'Panią',
            'zdrowie,',
          ],
          grammarTag: 'Życzę Pani + dużo zdrowia + Wesołych Świąt',
          explanationRu:
            'życzyć Pani (Celownik) + czego? (Dopełniacz): zdrowia, radości, Wesołych Świąt!',
        },
      },
    ],
  },

  // ===========================================================================
  // РУБЕЖНЫЙ ЭКЗАМЕН УРОВНЯ A2 (8 заданий — синтез всех модулей 7–12)
  // ===========================================================================
  finalTest: {
    id: 'test-a2-06',
    passingScorePercent: 80,
    exercises: [
      {
        id: 'test-a2-06-1',
        type: 'multiple_choice',
        skill: 'listening',
        difficulty: 2,
        promptRu:
          'Аудирование (срез A2): прослушайте рассказ о поездке и отметьте точный факт:',
        audioUrl: '/audio/mod-a2-06/ex-a2-06-test-audio.mp3',
        audioTranscriptPl:
          'Chociaż na Majówkę w Gdańsku było mało tanich hoteli, moi znajomi zarezerwowali świetny nocleg blisko morza i za tydzień wracają do domu.',
        grammarTag: 'Egzamin A2: rozumienie ze słuchu (chociaż, mało hoteli, za tydzień)',
        explanationRu:
          'Несмотря на нехватку дешёвых отелей в Гданьске («mało tanich hoteli»), друзья забронировали жильё у моря и вернутся через неделю («za tydzień»).',
        options: [
          {
            id: 'opt-1',
            text: 'Хотя дешёвых отелей в Гданьске было мало, друзья забронировали жильё у моря и вернутся через неделю.',
            isCorrect: true,
            feedbackRu: 'Браво! Вы без ошибки уловили уступку, количество и будущее время.',
          },
          {
            id: 'opt-2',
            text: 'Друзья вернулись из Гданьска неделю назад, потому что не нашли ни одного отеля.',
            isCorrect: false,
            feedbackRu: 'Сказано: «zarezerwowali świetny nocleg... i za tydzień wracają».',
          },
        ],
      },
      {
        id: 'test-a2-06-2',
        type: 'cloze_input',
        skill: 'grammar',
        difficulty: 2,
        promptRu:
          'Срез A2 (вид + будущее время + Celownik): вставьте правильные формы глаголов и местоимений:',
        sentenceTemplate:
          'Jutro rano {{0}} (wziąć — я) urlop, pomogę mojemu {{1}} (ojciec — кому?) i na pewno {{2}} (zrobić — я) ten projekt do piątku.',
        grammarTag: 'Egzamin A2: wezmę + ojcu + zrobię',
        explanationRu:
          'wziąć (я) = wezmę; ojciec (Celownik -u!) = ojcu; zrobić (я) = zrobię.',
        blanks: [
          { acceptedAnswers: ['wezmę'], baseWordHint: 'wziąć (я возьму)' },
          { acceptedAnswers: ['ojcu'], baseWordHint: 'ojciec (кому?)' },
          { acceptedAnswers: ['zrobię'], baseWordHint: 'zrobić (я сделаю)' },
        ],
      },
      {
        id: 'test-a2-06-3',
        type: 'cloze_input',
        skill: 'writing',
        difficulty: 2,
        promptRu:
          'Срез A2 (Dopełniacz мн. ч. и глаголы движения): вставьте точные формы:',
        sentenceTemplate:
          'Wczoraj {{0}} (wejść — я ж.р.) do biura o dziewiątej, ale nie było tam naszych {{1}} (klient — мн. ч.) ani wolnych {{2}} (mieszkanie — мн. ч.) na liście.',
        grammarTag: 'Egzamin A2: weszłam + nie było klientów + mieszkań',
        explanationRu:
          'wejść (1 л. ж.р.) = weszłam (без -d-!); nie było kogo? = klientów (-ów); mieszkań (-∅).',
        blanks: [
          { acceptedAnswers: ['weszłam'], baseWordHint: 'wejść (я — ж.р.)' },
          { acceptedAnswers: ['klientów'], baseWordHint: 'klient (не было — мн. ч.)' },
          { acceptedAnswers: ['mieszkań'], baseWordHint: 'mieszkanie (не было — мн. ч.)' },
        ],
      },
      {
        id: 'test-a2-06-4',
        type: 'error_detector',
        skill: 'grammar',
        difficulty: 2,
        promptRu:
          'Срез A2 (мужско-личный род): найдите ошибку в роде прилагательного и исправьте её:',
        words: ['Nasi', 'młode', 'polscy', 'koledzy', 'przeprowadzili', 'się', 'w', 'zeszłym', 'miesiącu', 'do', 'Wrocławia.'],
        errorWordIndex: 1,
        acceptedCorrections: ['młodzi'],
        errorHintRu:
          '«koledzy» — мужско-личный род (męskoosobowy), поэтому młody меняется на «młodzi» (d → dzi)!',
        grammarTag: 'Egzamin A2: młodzi koledzy',
        explanationRu:
          'Правильно: Nasi młodzi polscy koledzy przeprowadzili się...',
      },
      {
        id: 'test-a2-06-5',
        type: 'multiple_choice',
        skill: 'vocabulary',
        difficulty: 1,
        promptRu:
          'Срез A2 (лексика + предлоги): какая фраза переводится как «Мы отдыхали на Мазурах, хотя билеты были дороже, чем год назад»?',
        grammarTag: 'Egzamin A2: na Mazurach + chociaż + droższe niż',
        explanationRu:
          'на Мазурах = na Mazurach, хотя = chociaż, дороже = droższe niż rok temu.',
        options: [
          {
            id: 'opt-1',
            text: 'Odpoczywaliśmy na Mazurach, chociaż bilety były droższe niż rok temu.',
            isCorrect: true,
            feedbackRu: 'Отлично! Все 4 грамматических узла (na Mazurach, chociaż, droższe niż, rok temu) безупречны.',
          },
          {
            id: 'opt-2',
            text: 'Odpoczywaliśmy w Mazury, dlatego bo bilety były bardziej drogie od rok temu.',
            isCorrect: false,
            feedbackRu: 'Ошибки: правильно «na Mazurach», «chociaż / ponieważ», «droższe niż».',
          },
        ],
      },
      {
        id: 'test-a2-06-6',
        type: 'multiple_choice',
        skill: 'reading',
        difficulty: 2,
        promptRu:
          'Прочитайте заметку туриста: «Zanim pojedziemy do Zakopanego, musimy wysłać zaliczkę, bo inaczej właściciel odda pokój komuś innemu». Что нужно сделать ДО поездки?',
        grammarTag: 'Egzamin A2: rozumienie tekstu (zanim, zaliczka, komuś innemu)',
        explanationRu:
          '«Zanim pojedziemy... musimy wysłać zaliczkę» = до поездки нужно отправить предоплату (аванс), иначе хозяин отдаст номер кому-то другому.',
        options: [
          {
            id: 'opt-1',
            text: 'Отправить аванс заранее, чтобы номер не отдали другим гостям.',
            isCorrect: true,
            feedbackRu: 'Верно! Вы точно поняли конструкцию «zanim» и «komuś innemu» (Celownik!).',
          },
          {
            id: 'opt-2',
            text: 'Оплатить номер только на обратном пути.',
            isCorrect: false,
            feedbackRu: 'Сказано «Zanim pojedziemy... musimy wysłać zaliczkę».',
          },
        ],
      },
      {
        id: 'test-a2-06-7',
        type: 'word_bank',
        skill: 'speaking',
        difficulty: 2,
        promptRu:
          'Соберите фразу: «Еду в Гданьск на поезде, чтобы осмотреть море и встретиться с коллегами».',
        targetSentences: ['Jadę do Gdańska pociągiem, żeby zobaczyć morze i spotkać się z kolegami.'],
        tokens: [
          'Jadę',
          'do',
          'Gdańska',
          'pociągiem,',
          'żeby',
          'zobaczyć',
          'morze',
          'i',
          'spotkać',
          'się',
          'z',
          'kolegami.',
          'zobaczę',
          'kolegów.',
        ],
        grammarTag: 'Egzamin A2: pociągiem + żeby zobaczyć i spotkać się z kolegami',
        explanationRu:
          'после «żeby» — инфинитивы «zobaczyć» i «spotkać się»; с кем? = z kolegami (Narzędnik мн. ч.).',
      },
      {
        id: 'test-a2-06-8',
        type: 'free_translation',
        skill: 'writing',
        difficulty: 3,
        promptRu:
          'Финальное задание уровня A2: переведите: «Большое спасибо Вам (Пану), потому что Вы помогли мне найти лучший и более дешёвый отель у моря».',
        acceptedAnswers: [
          'Bardzo Panu dziękuję, ponieważ pomógł mi Pan znaleźć lepszy i tańszy hotel nad morzem.',
          'Bardzo Panu dziękuję, bo pomógł mi Pan znaleźć lepszy i tańszy hotel nad morzem.',
          'Dziękuję bardzo Panu, ponieważ pomógł mi Pan znaleźć lepszy i tańszy hotel nad morzem.',
          'Bardzo dziękuję Panu, bo pomógł mi Pan znaleźć lepszy i tańszy hotel nad morzem.',
        ],
        hintTokens: [
          'Bardzo Panu dziękuję,',
          'ponieważ pomógł mi Pan',
          'znaleźć lepszy i tańszy hotel',
          'nad morzem.',
        ],
        grammarTag: 'Cumulative A2 Production: Panu + pomógł mi Pan + lepszy i tańszy + nad morzem',
        explanationRu:
          'Синтез A2: Celownik (Panu, mi), причина (ponieważ/bo), сравнение (lepszy i tańszy) и предлог места (nad morzem).',
      },
    ],
  },

  errorClinic: [
    {
      tag: 'ERR_VERB_GOV',
      title: 'Нельзя говорить «dlatego, bo» — выбирайте ОДИН союз',
      wrongPl: 'Jedziemy wcześnie, dlatego bo na drodze bywa duży ruch.',
      correctPl: 'Jedziemy wcześnie, ponieważ (или bo / dlatego że) na drodze bywa duży ruch.',
      explanationRu:
        'Сочетание «dlatego, bo» в литературном польском считается ошибкой (удвоением). Говорите «ponieważ», «bo» или «dlatego że».',
    },
    {
      tag: 'ERR_VERB_GOV',
      title: 'После «żeby» при одном субъекте ставится ИНФИНИТИВ',
      wrongPl: 'Jedziemy do Krakowa, żeby zwiedzimy Wawel i odpoczniemy.',
      correctPl: 'Jedziemy do Krakowa, żeby zwiedzić Wawel i odpocząć.',
      explanationRu:
        'Когда цель относится к тому же человеку, который действует (мы едем, чтобы мы посмотрели), после «żeby / aby» всегда используется инфинитив без личных окончаний.',
    },
    {
      tag: 'ERR_VERB_GOV',
      title: '«W Zakopanem» (как прилагательное) и «nad morzem / na Mazurach»',
      wrongPl: 'Odpoczywaliśmy w Zakopane i na morzu, a za tydzień jedziemy w Mazury.',
      correctPl: 'Odpoczywaliśmy w Zakopanem i nad morzem, a za tydzień jedziemy na Mazury.',
      explanationRu:
        'Города среднего рода на -e (Zakopane) имеют окончание -em в Miejscownik (w Zakopanem). Море всегда берёт «nad», а Мазуры — «na».',
    },
    {
      tag: 'ERR_GENITIVE_NEGATION',
      title: 'Пожелания через «życzyć komu? (Celownik) czego? (Dopełniacz)»',
      wrongPl: 'Życzę Panią dużo zdrowie i wesołe święta!',
      correctPl: 'Życzę Pani dużo zdrowia i Wesołych Świąt!',
      explanationRu:
        'Глагол życzyć требует двух падежей: адресат в Celownik (Pani / Panu) + пожелание в Dopełniacz (dużo zdrowia, Wesołych Świąt, wszystkiego najlepszego!).',
    },
  ],
};
