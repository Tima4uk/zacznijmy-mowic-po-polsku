import { CourseModule } from '@/types/curriculum';

export const MODULE_A1_04: CourseModule = {
  id: 'mod-a1-04',
  releaseNumber: 5,
  level: 'A1',
  titlePl: 'Gdzie mieszkasz? Miejscownik, DOKĄD vs GDZIE i komunikacja miejska',
  titleRu: 'Где мы живём и ездим? Предложный падеж (Miejscownik), DOKĄD vs GDZIE и транспорт',
  subtitleRu:
    'Осваиваем Предложный падеж (Miejscownik: o kim? o czym? gdzie?) со всеми чередованиями согласных (Polska → w Polsce, biuro → w biurze), 5-строчную матрицу DOKĄD? vs GDZIE? (do/w, na/na, nad morze/nad morzem, na dworzec, na Białoruś), спряжение jechać и iść и покупку билетов PKP / ZTM.',
  estimatedHours: 4.5,
  learningGoalsRu: [
    'Безошибочно образовывать Miejscownik с предлогами w, na, o, przy — включая чередования согласных (Polska → w Polsce, miasto → w mieście, biuro → w biurze), исключение w domu и форму we Wrocławiu',
    'Различать направление (DOKĄD?) и местонахождение (GDZIE?) по 5-строчной матрице: do/u, do/w, na/na (включая na dworzec, na pocztę, na Białoruś), w/w и nad + Biernik / nad + Narzędnik',
    'Спрягать глаголы движения jechać (jadę, jedziesz, jadą — не путать с jedzą!) и iść (idę, idziesz, idą) и называть транспорт в Творительном падеже без предлога (jadę pociągiem, tramwajem)',
    'Покупать билет в кассе PKP Intercity (połączenie bezpośrednie, miejsce przy oknie, peron/tor) и пользоваться городским транспортом (skasować bilet w kasowniku)',
  ],
  lessons: [
    // =========================================================================
    // УРОК 5.1: Miejscownik (Gdzie? O kim? O czym?) и чередования согласных
    // =========================================================================
    {
      id: 'les-a1-04-1',
      number: '5.1',
      titlePl: 'W Polsce, w biurze i w domu: Miejscownik (Gdzie? O kim? O czym?) i wymiany spółgłosek',
      titleRu: 'В Польше, в офисе и дома: Предложный падеж (Miejscownik) и чередования согласных',
      estimatedMinutes: 25,
      objectivesRu: [
        'Освоить два главных окончания существительных в Miejscowniku (-e/-ie и -u) и окончания прилагательных (-ym/-im в м./ср.р., -ej в ж.р.)',
        'Запомнить таблицу чередований согласных перед -e/-ie (r→rz, t→ci, d→dzi, st→ść, ł→l, k→c, g→dz, ch→sz)',
        'Усвоить исключения на -u (w domu, o panu, o synu), беглые гласные (na dworcu, w Krakowie) и предлог we перед w/f-кластерами (we Wrocławiu)',
      ],
      theory: {
        title: 'Предложный падеж (Miejscownik — O kim? O czym? Gdzie?) и чередования согласных',
        summaryRu:
          'Miejscownik никогда не употребляется без предлога! Он отвечает на вопросы Gdzie? (где?) и O kim? O czym? (о ком? о чём?) и используется с предлогами w (we), na, o, po, przy. Его главная особенность — регулярные чередования согласных в конце основы перед окончанием -e (-ie).',
        keyRules: [
          {
            ruleTitle: '1. Окончания существительных и прилагательных в Miejscowniku',
            explanationRu:
              '• Прилагательные и местоимения: в мужском и среднем роде окончание -ym (или -im после k, g и мягких): w nowym biurze, w polskim mieście; в женском роде — -ej (-iej): w dużej aptece, w polskiej szkole.\n• Существительные м.р. и ср.р.: после k, g, ch, мягких (ć, ń, ś, ź, j, l) и отвердевших (c, dz, cz, sz, rz, ż) ставится окончание -u (w banku, w pociągu, w hotelu, w pokoju, w mieszkaniu); после твёрдых согласных — окончание -e/-ie с чередованием.\n• Существительные ж.р.: после твёрдых согласных — -e/-ie (w szkole, w Polsce, o pracy), а после мягких и отвердевших — -i или -y (w kuchni, w aptece от k→c, на ulicy, w nocy, w pracy).',
            wrongExample: 'Mieszkam w Polska i pracuję w duży biuro.',
            correctExample: 'Mieszkam w Polsce i pracuję w dużym biurze.',
            translationRu: 'Я живу в Польше и работаю в большом офисе.',
          },
          {
            ruleTitle: '2. Главные чередования согласных перед -e (-ie)',
            explanationRu:
              'Когда твёрдая согласная встречается с окончанием -e/-ie, она смягчается по строгому правилу (в русском языке это тоже знакомо: рука → о руке, но в польском таких чередований больше):\n• r → rz: biuro → w biurze, rower → na rowerze, Kraków → w Krakowie (беглое ó→o)\n• t → ci: bilet → o bilecie, uniwersytet → na uniwersytecie, kłopoty → o kłopotach (мн.ч. -ach)\n• d → dzi: urząd → w urzędzie, listopad → w listopadzie, samochód → w samochodzie\n• st → ść: miasto → w mieście, most → na moście • sł → śl: krzesło → na krześle\n• ł → l: stół → na stole, szkoła → w szkole, koło → w kole\n• в женском роде перед -e: k → c (Polska → w Polsce, apteka → w aptece, ręka → w ręce), g → dz (droga → na drodze, noga → na nodze), ch → sz (mucha → o musze).',
            wrongExample: 'W biure, w urzęde, w miaste, w Polske, w apteke.',
            correctExample: 'W biurze, w urzędzie, w mieście, w Polsce, w aptece.',
            translationRu: 'В офисе, в ужонде, в городе, в Польше, в аптеке.',
          },
          {
            ruleTitle: '3. Важные исключения на -u, беглые гласные и предлог WE',
            explanationRu:
              '• Три главных исключения с окончанием -u (вместо -e): dom → w domu (дома / в доме, НИКОГДА «w domie»!), pan → o panu (о пане), syn → o synu (о сыне).\n• Беглая гласная при склонении: dworzec → na dworcu (t/c после исчезновения e получает -u!), marzec → w marcu, lipiec → w lipcu, Kraków → w Krakowie (ó → o).\n• Предлог we (вместо w): используется перед словами, которые начинаются на w/f + согласный: we Wrocławiu, we wtorek, we wrześniu, we Francji.',
            wrongExample: 'Jestem w domie. Mieszkam w Wrocławie.',
            correctExample: 'Jestem w domu. Mieszkam we Wrocławiu, a pociąg czeka na dworcu.',
            translationRu: 'Я дома. Я живу во Вроцлаве, а поезд ждёт на вокзале.',
          },
        ],
        table: {
          headers: ['Чередование / Группа', 'Mianownik (Kto? Co?)', 'Miejscownik (Gdzie? O czym?)'],
          rows: [
            ['r → rz', 'biuro, rower, komputer', 'w biurze, na rowerze, przy komputerze'],
            ['t → ci', 'bilet, uniwersytet, lot', 'o bilecie, na uniwersytecie, po locie'],
            ['d → dzi', 'urząd, samochód, wyjazd', 'w urzędzie, w samochodzie, po wyjeździe'],
            ['st → ść / sł → śl', 'miasto, most, krzesło', 'w mieście, na moście, na krześle'],
            ['ł → l', 'szkoła, stół, kościół', 'w szkole, na stole, w kościele'],
            ['k → c (женский род)', 'Polska, apteka, biblioteka', 'w Polsce, w aptece, w bibliotece'],
            ['g → dz / ch → sz (ж.р.)', 'droga, noga, Praga', 'na drodze, na nodze, w Pradze'],
            ['Окончание -u и исключения', 'bank, pociąg, dom, dworzec, Wrocław', 'w banku, w pociągu, w domu, na dworcu, we Wrocławiu'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a1-04-1-1',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Выберите предложение без грамматических ошибок в Предложном падеже (Miejscownik):',
          grammarTag: 'Miejscownik: w Polsce, we Wrocławiu, w dużym biurze',
          explanationRu:
            'Polska → w Polsce (k→c), Wrocław → we Wrocławiu (предлог we + -iu), biuro → w dużym biurze (r→rz).',
          options: [
            {
              id: 'opt-1',
              text: 'Mieszkam w Polsce, we Wrocławiu, i pracuję w dużym biurze.',
              isCorrect: true,
              feedbackRu: 'Безупречно! Правильные чередования w Polsce / w biurze и предлог we Wrocławiu.',
            },
            {
              id: 'opt-2',
              text: 'Mieszkam w Polske, w Wrocławie, i pracuję w dużym biure.',
              isCorrect: false,
              feedbackRu: 'Сразу три ошибки: нужно w Polsce (k→c), we Wrocławiu и w biurze (r→rz).',
            },
            {
              id: 'opt-3',
              text: 'Mieszkam w Polscy, we Wrocławu, i pracuję w duży biurze.',
              isCorrect: false,
              feedbackRu: 'Нужны формы w Polsce, we Wrocławiu и прилагательное w dużym (-ym).',
            },
          ],
        },
        {
          id: 'ex-a1-04-1-2',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Поставьте слова в скобках в Miejscownik, применив чередования согласных (k→c, st→ść, r→rz):',
          sentenceTemplate: 'Mieszkam w {{0}} (Polska), w dużym {{1}} (miasto), i codziennie pracuję w {{2}} (biuro).',
          grammarTag: 'Wymiany spółgłosek w Miejscowniku',
          explanationRu:
            'Polska → w Polsce (k→c), miasto → w mieście (st→ść + a→e), biuro → w biurze (r→rz).',
          interferenceChecks: [
            {
              patternRegex: 'polsk[aeię]|miast[eo]|biur[oe]$',
              tag: 'ERR_VERB_GOV',
              feedbackRu:
                'В Miejscowniku происходят чередования согласных: Polska → w Polsce (k→c), miasto → w mieście (st→ść), biuro → w biurze (r→rz)!',
            },
          ],
          blanks: [
            {
              acceptedAnswers: ['Polsce'],
              baseWordHint: 'Polska (в Польше)',
            },
            {
              acceptedAnswers: ['mieście'],
              baseWordHint: 'miasto (в городе)',
            },
            {
              acceptedAnswers: ['biurze'],
              baseWordHint: 'biuro (в офисе)',
            },
          ],
        },
        {
          id: 'ex-a1-04-1-3',
          type: 'cloze_input',
          skill: 'writing',
          difficulty: 2,
          promptRu:
            'Впишите слова с окончанием -u в Miejscowniku (слова на -k, -g и важное исключение dom → w domu):',
          sentenceTemplate: 'Rano jestem w {{0}} (bank), w południe czytam książkę w {{1}} (pociąg), a wieczorem odpoczywam w {{2}} (dom).',
          grammarTag: 'Miejscownik na -u: w banku, w pociągu, w domu',
          explanationRu:
            'После заднеязычных k, g (w banku, w pociągu) и в слове-исключении dom (w domu) в Miejscowniku всегда пишется -u.',
          interferenceChecks: [
            {
              patternRegex: 'domie$',
              tag: 'ERR_VERB_GOV',
              feedbackRu: 'Слово dom — исключение в Miejscowniku: всегда «w domu» (а не «w domie»)!',
            },
          ],
          blanks: [
            {
              acceptedAnswers: ['banku'],
              baseWordHint: 'bank (в банке)',
            },
            {
              acceptedAnswers: ['pociągu'],
              baseWordHint: 'pociąg (в поезде)',
            },
            {
              acceptedAnswers: ['domu'],
              baseWordHint: 'dom (дома — исключение!)',
            },
          ],
        },
        {
          id: 'ex-a1-04-1-4',
          type: 'matching_pairs',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Соедините существительное с его правильной формой в Miejscowniku (обратите внимание на чередования и предлог we):',
          leftColumnLabel: 'Mianownik и правило',
          rightColumnLabel: 'Miejscownik (Gdzie?)',
          grammarTag: 'Miejscownik: dopasowanie wymian',
          explanationRu:
            'apteka → w aptece, urząd → w urzędzie, szkoła → w szkole, uniwersytet → na uniwersytecie, dworzec → na dworcu, Wrocław → we Wrocławiu.',
          pairs: [
            {
              id: 'm-1',
              leftText: 'apteka (k → c)',
              rightText: 'w aptece',
            },
            {
              id: 'm-2',
              leftText: 'urząd (d → dzi)',
              rightText: 'w urzędzie',
            },
            {
              id: 'm-3',
              leftText: 'szkoła (ł → l)',
              rightText: 'w szkole',
            },
            {
              id: 'm-4',
              leftText: 'uniwersytet (t → ci)',
              rightText: 'na uniwersytecie',
            },
            {
              id: 'm-5',
              leftText: 'dworzec (беглая -e-)',
              rightText: 'na dworcu',
            },
            {
              id: 'm-6',
              leftText: 'Wrocław (предлог we)',
              rightText: 'we Wrocławiu',
            },
          ],
        },
        {
          id: 'ex-a1-04-1-5',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите слово с пропущенным чередованием в Предложном падеже и исправьте его:',
          words: ['Moja', 'siostra', 'pracuje', 'w', 'nowym', 'biure', 'blisko', 'centrum.'],
          errorWordIndex: 5,
          acceptedCorrections: ['biurze'],
          errorHintRu:
            'В Miejscowniku перед окончанием -e согласная «r» всегда переходит в «rz» (biuro → w biurze)!',
          grammarTag: 'Wymiana r → rz w Miejscowniku',
          explanationRu:
            'Согласная r перед окончанием -e в Miejscowniku обязательно чередуется в rz: biuro → w biurze.',
        },
        {
          id: 'ex-a1-04-1-6',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите фразу: «Я живу во Вроцлаве, а моя жена работает в аптеке».',
          targetSentences: ['Mieszkam we Wrocławiu, a moja żona pracuje w aptece.'],
          tokens: [
            'Mieszkam',
            'we',
            'Wrocławiu,',
            'a',
            'moja',
            'żona',
            'pracuje',
            'w',
            'aptece.',
            'Wrocławu,',
            'aptekę.',
          ],
          grammarTag: 'we Wrocławiu + w aptece',
          explanationRu:
            'Перед Wrocław используется предлог we (we Wrocławiu), а apteka в Miejscowniku меняет k → c: w aptece.',
        },
      ],
    },

    // =========================================================================
    // УРОК 5.2: DOKĄD? vs GDZIE? и глаголы jechać / iść + транспорт
    // =========================================================================
    {
      id: 'les-a1-04-2',
      number: '5.2',
      titlePl: 'DOKĄD jedziesz i GDZIE jesteś? Przyimki do/w, na/na, nad oraz czasowniki jechać i iść',
      titleRu: 'Куда едешь и где находишься? Матрица DOKĄD? vs GDZIE? и глаголы jechać / iść',
      estimatedMinutes: 25,
      objectivesRu: [
        'Запомнить 5-строчную матрицу предлогов направления и места (do/u, do/w, na/na, w/w, nad/nad)',
        'Не путать исключения с предлогом na (na dworzec/dworcu, na pocztę/poczcie, na Białoruś/Białorusi, na Ukrainę, na Litwę)',
        'Спрягать глаголы jechać и iść и правильно называть вид транспорта в Narzędniku (pociągiem, tramwajem)',
      ],
      theory: {
        title: 'Матрица DOKĄD? vs GDZIE? и глаголы движения jechać / iść',
        summaryRu:
          'Русские предлоги «в» и «на» не совпадают с польскими один в один! Выбор пары предлогов зависит от вопроса — двигаетесь ли вы КУДА-то (Dokąd?) или уже находитесь ГДЕ-то (Gdzie?) — и от типа места.',
        keyRules: [
          {
            ruleTitle: '1. Пять главных пар предлогов: DOKĄD? (Куда?) ↔ GDZIE? (Где?)',
            explanationRu:
              '1) К человеку: idę DO + Dopełniacz (idę do lekarza, do znajomych) ↔ jestem U + Dopełniacz (jestem u lekarza, u znajomych).\n2) В закрытое помещение, город, большинство стран: idę/jadę DO + Dopełniacz (do banku, do sklepu, do Krakowa, do Polski) ↔ jestem W + Miejscownik (w banku, w sklepie, w Krakowie, w Polsce).\n3) На открытое пространство, событие и особые учреждения: idę/jadę NA + Biernik (na dworzec, na pocztę, na przystanek, na lotnisko, na uniwersytet, na komisariat, na rynek, na koncert) ↔ jestem NA + Miejscownik (na dworcu, na poczcie, na przystanku, na lotnisku).\n4) В горы: jadę W + Biernik (jadę w góry, w Tatry) ↔ jestem W + Miejscownik (jestem w górach, w Tatrach).\n5) К воде (море, озеро, река): jadę NAD + Biernik (jadę nad morze, nad jezioro, nad rzekę) ↔ jestem NAD + Narzędnik (jestem nad morzem, nad jeziorem, nad rzeką).',
            wrongExample: 'Idę do poczty i potem jadę w morze.',
            correctExample: 'Idę na pocztę, a w lipcu jadę nad morze i będę nad morzem.',
            translationRu: 'Я иду на почту, а в июле еду на море и буду на море.',
          },
          {
            ruleTitle: '2. Шесть стран, с которыми в польском используется предлог NA (а не do/w!)',
            explanationRu:
              'С большинством стран мира и с Польшей используется пара do / w (jadę do Polski — mieszkam w Polsce). Но исторически сложилась группа из 6 соседних стран/регионов, с которыми поляки обычно говорят na + Biernik (куда?) и na + Miejscownik (где?): na Białoruś / na Białorusi, na Ukrainę / na Ukrainie, na Litwę / na Litwie, na Łotwę / na Łotwie, na Słowację / na Słowacji, na Węgry / na Węgrzech.',
            wrongExample: 'Jadę do Białorusi i mieszkałem w Białorusi.',
            correctExample: 'Jadę na Białoruś, a moi rodzice mieszkają na Białorusi.',
            translationRu: 'Я еду в Беларусь, а мои родители живут в Беларуси.',
          },
          {
            ruleTitle: '3. Глаголы jechać (ехать) vs iść (идти) и транспорт в Narzędniku',
            explanationRu:
              '• jechać (ехать сейчас на транспорте): ja jadę, ty jedziesz, on/ona/Pan/Pani jedzie, my jedziemy, wy jedziecie, oni/Państwo jadą. КРИТИЧЕСКАЯ ЛОВУШКА: не путайте jadę / jadą (от jechać «ехать») и jem / jedzą (от jeść «есть»)! «Oni jadą pociągiem» = они едут поездом, а «oni jedzą obiad» = они едят обед.\n• iść (идти пешком сейчас): ja idę, ty idziesz, on/ona idzie, my idziemy, wy idziecie, oni/Państwo idą.\n• Средство передвижения ставится в Narzędnik БЕЗ предлога: jadę pociągiem, autobusem, tramwajem, metrem, taksówką, rowerem (но: idę pieszo / na piechotę).',
            wrongExample: 'Ja jedę na tramwaju na dworzec. Oni jedzą nad morze.',
            correctExample: 'Jadę tramwajem na dworzec. Oni jadą nad morze pociągiem.',
            translationRu: 'Я еду на трамвае на вокзал. Они едут на море поездом.',
          },
        ],
        table: {
          headers: ['Тип места', 'DOKĄD? (Куда?)', 'GDZIE? (Где?)'],
          rows: [
            ['К человеку / специалисту', 'do + Р.п. (idę do lekarza, do mamy)', 'u + Р.п. (jestem u lekarza, u mamy)'],
            ['Здания, города, большинство стран', 'do + Р.п. (do biura, do Krakowa, do Polski)', 'w + П.п. (w biurze, w Krakowie, w Polsce)'],
            ['Открытые места, события, 6 стран', 'na + В.п. (na dworzec, na pocztę, na Białoruś)', 'na + П.п. (na dworcu, na poczcie, na Białorusi)'],
            ['Горы (и массивы)', 'w + В.п. (jadę w góry, w Tatry)', 'w + П.п. (jestem w górach, w Tatrach)'],
            ['Вода (море, озеро, река)', 'nad + В.п. (jadę nad morze, nad jezioro)', 'nad + Тв.п. (jestem nad morzem, nad jeziorem)'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a1-04-2-1',
          type: 'matching_pairs',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Соедините фразу движения DOKĄD? (куда?) с правильной фразой местонахождения GDZIE? (где?):',
          leftColumnLabel: 'DOKĄD? (Куда иду / еду?)',
          rightColumnLabel: 'GDZIE? (Где нахожусь?)',
          grammarTag: 'Matryca DOKĄD vs GDZIE',
          explanationRu:
            'do lekarza ↔ u lekarza; do Krakowa ↔ w Krakowie; na pocztę ↔ na poczcie; w góry ↔ w górach; nad morze ↔ nad morzem; na Białoruś ↔ na Białorusi.',
          pairs: [
            {
              id: 'dg-1',
              leftText: 'Idę do lekarza',
              rightText: 'Jestem u lekarza',
            },
            {
              id: 'dg-2',
              leftText: 'Jadę do Krakowa',
              rightText: 'Jestem w Krakowie',
            },
            {
              id: 'dg-3',
              leftText: 'Idę na pocztę',
              rightText: 'Jestem na poczcie',
            },
            {
              id: 'dg-4',
              leftText: 'Jadę w góry',
              rightText: 'Jestem w górach',
            },
            {
              id: 'dg-5',
              leftText: 'Jadę nad morze',
              rightText: 'Jestem nad morzem',
            },
            {
              id: 'dg-6',
              leftText: 'Jadę na Białoruś',
              rightText: 'Jestem na Białorusi',
            },
          ],
        },
        {
          id: 'ex-a1-04-2-2',
          type: 'conjugation_matrix',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Заполните матрицу спряжения глагола JECHAĆ (ехать на транспорте). Следите за чередованием a ↔ e и не путайте «oni jadą» с «oni jedzą» (они едят)!',
          verbInfinitivePl: 'JECHAĆ',
          verbTranslationRu: 'ехать (на транспорте)',
          conjugationGroup: 'I спряжение (чередование a → e, d → dz)',
          grammarTag: 'Koniugacja: jechać (6 osób)',
          explanationRu:
            'ja jadę, ty jedziesz, on/ona/Pan/Pani jedzie, my jedziemy, wy jedziecie, oni/one/Państwo jadą.',
          cells: [
            {
              personLabel: '1 л. ед. ч. (ja)',
              acceptedAnswers: ['jadę'],
              endingHint: 'буква a: jadę',
            },
            {
              personLabel: '2 л. ед. ч. (ty)',
              acceptedAnswers: ['jedziesz'],
              endingHint: 'чередование a→e, d→dz',
            },
            {
              personLabel: '3 л. ед. ч. (on / ona / Pan / Pani)',
              acceptedAnswers: ['jedzie'],
              endingHint: 'гласная -e (без «т»!)',
            },
            {
              personLabel: '1 л. мн. ч. (my)',
              prefilledValue: 'jedziemy',
              endingHint: 'окончание -my',
            },
            {
              personLabel: '2 л. мн. ч. (wy)',
              prefilledValue: 'jedziecie',
              endingHint: 'окончание -cie',
            },
            {
              personLabel: '3 л. мн. ч. (oni / one / Państwo)',
              acceptedAnswers: ['jadą'],
              endingHint: 'возврат -a-: jadą!',
            },
          ],
          interferenceChecks: [
            {
              patternRegex: 'jed[eę]$',
              tag: 'ERR_FALSE_FRIEND',
              feedbackRu: 'В 1-м лице от jechać пишется «ja jadę» (через a, а не jedę)!',
            },
            {
              patternRegex: 'jedz[aą]$',
              tag: 'ERR_FALSE_FRIEND',
              feedbackRu: 'Осторожно! «Oni jedzą» — это «они ЕДЯТ» (от jeść), а «они ЕДУТ» — «oni jadą»!',
            },
          ],
        },
        {
          id: 'ex-a1-04-2-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Примените правила DOKĄD? vs GDZIE? для вокзала (dworzec) и моря (morze):',
          sentenceTemplate:
            'Idę teraz na {{0}} (вокзал — куда?, dworzec), bo czekam na kolegę na {{1}} (на вокзале — где?, dworcu), a w lipcu jedziemy nad {{2}} (на море — куда?, morze).',
          grammarTag: 'na dworzec / na dworcu / nad morze',
          explanationRu:
            'Куда на вокзал → na dworzec (Biernik); где на вокзале → na dworcu (Miejscownik); куда на море → nad morze (Biernik).',
          blanks: [
            {
              acceptedAnswers: ['dworzec'],
              baseWordHint: 'dworzec (куда?)',
            },
            {
              acceptedAnswers: ['dworcu'],
              baseWordHint: 'dworzec (где?)',
            },
            {
              acceptedAnswers: ['morze'],
              baseWordHint: 'morze (куда? — nad ...)',
            },
          ],
        },
        {
          id: 'ex-a1-04-2-4',
          type: 'multiple_choice',
          skill: 'vocabulary',
          difficulty: 1,
          promptRu:
            'Как правильно сказать по-польски: «Я еду поездом в аэропорт, а потом возвращаюсь автобусом в центр»?',
          grammarTag: 'Narzędnik transportu + na lotnisko / do centrum',
          explanationRu:
            'Вид транспорта — в Narzędniku без предлога (pociągiem, autobusem); в аэропорт = na lotnisko; в центр = do centrum.',
          options: [
            {
              id: 'opt-1',
              text: 'Jadę pociągiem na lotnisko, a potem wracam autobusem do centrum.',
              isCorrect: true,
              feedbackRu: 'Верно! Pociągiem / autobusem (без предлога na), na lotnisko и do centrum.',
            },
            {
              id: 'opt-2',
              text: 'Jadę na pociągu w lotnisko, a potem wracam na autobusie w centrum.',
              isCorrect: false,
              feedbackRu: 'В польском транспорт ставится в Творительный падеж без предлога (pociągiem, autobusem), а в аэропорт — na lotnisko.',
            },
            {
              id: 'opt-3',
              text: 'Jedę w pociągu do lotniska, a potem wracam autobusem na centrum.',
              isCorrect: false,
              feedbackRu: 'Ошибки: правильно «jadę pociągiem» и «na lotnisko / do centrum».',
            },
          ],
        },
        {
          id: 'ex-a1-04-2-5',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите неверный предлог перед словом dworzec в значении «на вокзале» и замените его на правильный:',
          words: ['Czekam', 'na', 'ciebie', 'w', 'dworcu', 'głównym', 'obok', 'kasy.'],
          errorWordIndex: 3,
          acceptedCorrections: ['na'],
          errorHintRu:
            'Со словом dworzec (как и poczta, lotnisko, przystanek, uniwersytet) поляки никогда не используют w/do — только na!',
          grammarTag: 'Przyimek na: na dworcu (nie w dworcu!)',
          explanationRu:
            'Со словом dworzec всегда употребляется предлог na: idę na dworzec (куда) → czekam na dworcu (где).',
        },
        {
          id: 'ex-a1-04-2-6',
          type: 'cloze_input',
          skill: 'writing',
          difficulty: 2,
          promptRu:
            'Вставьте формы глаголов jechać, iść и вид транспорта (tramwaj) в Творительном падеже:',
          sentenceTemplate: 'Codziennie (ja) {{0}} (jechać) do pracy {{1}} (tramwaj — Тв.п.), a czasem (ja) {{2}} (iść) pieszo.',
          grammarTag: 'jadę tramwajem vs idę pieszo',
          explanationRu:
            'ja jadę (ехать) + tramwajem (Тв.п. от tramwaj), a czasem idę pieszo (идти пешком).',
          interferenceChecks: [
            {
              patternRegex: 'jed[eę]$',
              tag: 'ERR_FALSE_FRIEND',
              feedbackRu: 'От глагола jechać в 1-м лице ед. ч. всегда «jadę» (не «jedę»)!',
            },
          ],
          blanks: [
            {
              acceptedAnswers: ['jadę'],
              baseWordHint: 'jechać (для ja)',
            },
            {
              acceptedAnswers: ['tramwajem'],
              baseWordHint: 'tramwaj (на трамвае — Тв.п.)',
            },
            {
              acceptedAnswers: ['idę'],
              baseWordHint: 'iść (для ja)',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // УРОК 5.3: Вокзал PKP, покупка билета и транспорт в городе
    // =========================================================================
    {
      id: 'les-a1-04-3',
      number: '5.3',
      titlePl: 'Na dworcu PKP i w autobusie: zakup biletu, przesiadka i orientacja w mieście',
      titleRu: 'На вокзале PKP и в городском транспорте: покупка билета, пересадка и дорога',
      estimatedMinutes: 30,
      objectivesRu: [
        'Покупать билет на поезд в кассе PKP Intercity (połączenie bezpośrednie, z przesiadką, miejsce przy oknie, przodem do kierunku jazdy)',
        'Понимать вокзальные объявления (peron, tor, opóźnienie) и правила проезда в городском транспорте (skasować bilet w kasowniku)',
        'Спрашивать дорогу и объяснять маршрут в городе (prosto, na skrzyżowaniu w lewo/w prawo, przez rondo)',
      ],
      theory: {
        title: 'Билеты PKP Intercity, городской транспорт (ZTM / MPK) и навигация',
        summaryRu:
          'На польском вокзале и в городском транспорте важна каждая мелочь: перепутав peron (платформа) и tor (путь) или забыв прокомпостировать бумажный билет сразу при входе в трамвай, можно опоздать на поезд или получить штраф (mandat).',
        keyRules: [
          {
            ruleTitle: '1. На вокзале PKP Intercity: билет, вагон и платформа',
            explanationRu:
              '• połączenie bezpośrednie (прямое сообщение без пересадок) vs z przesiadką (с пересадкой).\n• bilet normalny (полный билет) vs bilet ulgowy (льготный — нужен документ legitymacja!).\n• miejsce przy oknie (место у окна) / przy korytarzu (у прохода), przodem do kierunku jazdy (лицом по ходу движения).\n• peron (платформа, например na peronie trzecim) vs tor (путь: tor drugi); opóźnienie (опоздание) и rozkład jazdy (расписание).',
            correctExample: 'Poproszę bilet normalny do Krakowa, miejsce przy oknie, przodem do kierunku jazdy.',
            translationRu: 'Пожалуйста, полный билет до Кракова, место у окна, лицом по ходу движения.',
          },
          {
            ruleTitle: '2. В городском транспорте (ZTM / MPK) и на улицах города',
            explanationRu:
              '• Сразу после входа в автобус или трамвай бумажный билет нужно прокомпостировать: skasować bilet w kasowniku! Иначе контролёр выпишет штраф (mandat).\n• Навигация: iść prosto (идти прямо), skręcić na skrzyżowaniu w lewo / w prawo (повернуть на перекрёстке налево / направо), przejść przez rondo (пройти через кольцо), wysiąść na drugim przystanku i przesiąść się na tramwaj numer osiem.',
            wrongExample: 'Nie skasowałem biletu, jadę na autobusie przez dworzec.',
            correctExample: 'Skasowałem bilet w kasowniku i na skrzyżowaniu jadę w prawo przez rondo.',
            translationRu: 'Я прокомпостировал билет в компостере и на перекрёстке еду направо через кольцо.',
          },
        ],
      },
      dialogue: {
        title: 'W kasie biletowej PKP Intercity (Покупка билета на поезд в Краков)',
        contextRu:
          'Павел покупает на вокзале билет на поезд до Кракова, уточняет прямое сообщение, место у окна и время отправления.',
        lines: [
          {
            speaker: 'Kasjerka',
            role: 'npc',
            pl: 'Dzień dobry! W czym mogę Panu pomóc?',
            ru: 'Добрый день! Чем я могу вам помочь?',
            pronunciationHint: 'джень до́-бры! ф чым мо́-гэ па́-ну по́-муц?',
            audioUrl: '/audio/mod-a1-04/dlg-1.mp3',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Dzień dobry! Poproszę jeden bilet normalny na pociąg do Krakowa na dzisiaj po południu. Czy jest połączenie bezpośrednie?',
            ru: 'Добрый день! Пожалуйста, один полный билет на поезд до Кракова на сегодня после обеда. Есть ли прямое сообщение?',
            pronunciationHint: 'по-про́-шэ е́-дэн би́-лет нор-ма́ль-ны на по́-чёнг до кра-ко́-ва... по-вон-чэ́-не бэс-по-щрэ́д-не?',
            audioUrl: '/audio/mod-a1-04/dlg-2.mp3',
            grammarNote: 'do Krakowa (DOKĄD? → do + Р.п.); połączenie bezpośrednie = прямой рейс.',
          },
          {
            speaker: 'Kasjerka',
            role: 'npc',
            pl: 'Tak, pociąg Intercity odjeżdża o czternastej piętnaście z peronu trzeciego, tor drugi. Czy woli Pan miejsce przy oknie czy przy korytarzu?',
            ru: 'Да, поезд Intercity отправляется в 14:15 с третьего перрона, второй путь. Вы предпочитаете место у окна или у прохода?',
            pronunciationHint: 'од-е́ж-джа о чтэр-на́-стэй пент-на́-щче з пэ-ро́-ну тшэ-че́-го, тор дру́-ги.',
            audioUrl: '/audio/mod-a1-04/dlg-3.mp3',
            grammarNote: 'przy oknie / przy korytarzu — предлог przy + Miejscownik!',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Poproszę miejsce przy oknie, przodem do kierunku jazdy. Ile kosztuje ten bilet i czy pociąg nie ma opóźnienia?',
            ru: 'Пожалуйста, место у окна, лицом по ходу движения. Сколько стоит этот билет и нет ли у поезда опоздания?',
            pronunciationHint: 'ме́й-сцэ пшы о́к-не, пшо́-дэм до ке-ру́н-ку я́з-ды... не ма о-пужь-не́-ня?',
            audioUrl: '/audio/mod-a1-04/dlg-4.mp3',
          },
          {
            speaker: 'Kasjerka',
            role: 'npc',
            pl: 'Bilet kosztuje sześćdziesiąt osiem złotych. Pociąg jedzie zgodnie z rozkładem. Proszę, oto Pana bilet i paragon. Szerokiej drogi!',
            ru: 'Билет стоит шестьдесят восемь злотых. Поезд идёт по расписанию. Пожалуйста, вот ваш билет и чек. Счастливого пути!',
            pronunciationHint: 'шещь-дже́-щёнт о́-щем зво́-тых... зго́д-не з рос-ква́-дэм... шэ-ро́-кей дро́-ги!',
            audioUrl: '/audio/mod-a1-04/dlg-5.mp3',
          },
        ],
      },
      exercises: [
        {
          id: 'ex-a1-04-3-1',
          type: 'multiple_choice',
          skill: 'listening',
          difficulty: 1,
          promptRu:
            'Прослушайте объявление на вокзале PKP и отметьте точный номер перрона, пути и задержку поезда:',
          audioUrl: '/audio/mod-a1-04/ex-pkp-komunikat.mp3',
          audioTranscriptPl:
            'Uwaga, pasażerowie! Pociąg Intercity ze stacji Wrocław Główny do Krakowa Głównego wjedzie na peron trzeci, tor drugi, z opóźnieniem piętnastu minut.',
          grammarTag: 'Słuchanie: komunikat na dworcu PKP',
          explanationRu:
            'Диктор объявляет: «wjedzie na peron trzeci, tor drugi, z opóźnieniem piętnastu minut» — перрон 3, путь 2, опоздание 15 минут.',
          options: [
            {
              id: 'opt-1',
              text: 'Перрон 3, путь 2, опоздание 15 минут',
              isCorrect: true,
              feedbackRu: 'Верно! Peron trzeci, tor drugi, opóźnienie piętnastu minut.',
            },
            {
              id: 'opt-2',
              text: 'Перрон 2, путь 3, опоздание 5 минут',
              isCorrect: false,
              feedbackRu: 'Перепутаны номера перрона и пути, а также длительность задержки (15 минут, piętnastu).',
            },
            {
              id: 'opt-3',
              text: 'Перрон 3, путь 2, поезд прибывает строго по расписанию',
              isCorrect: false,
              feedbackRu: 'В конце объявления говорится: «z opóźnieniem piętnastu minut» (с опозданием на 15 минут).',
            },
          ],
        },
        {
          id: 'ex-a1-04-3-2',
          type: 'multiple_choice',
          skill: 'reading',
          difficulty: 1,
          promptRu:
            'Прочитайте памятку в трамвае MPK: «Bilet czasowy 20-minutowy należy skasować w kasowniku natychmiast po wejściu do pojazdu. Bilet ulgowy jest ważny wyłącznie z legitymacją». Что обязан сделать пассажир с таким билетом?',
          grammarTag: 'Czytanie: regulamin MPK / kasownik',
          explanationRu:
            'Фраза «należy skasować w kasowniku natychmiast po wejściu» означает, что билет нужно прокомпостировать сразу после входа в транспорт, а льготный билет действует только с документом (legitymacja).',
          options: [
            {
              id: 'opt-1',
              text: 'Прокомпостировать билет в компостере сразу после входа в трамвай (а для льготного — иметь удостоверение).',
              isCorrect: true,
              feedbackRu: 'Точно! Kasownik — это компостер, а legitymacja — удостоверение для льготы.',
            },
            {
              id: 'opt-2',
              text: 'Показать билет водителю при выходе из трамвая на конечной остановке.',
              isCorrect: false,
              feedbackRu: 'Билет нужно прокомпостировать сразу при входе (po wejściu), иначе контролёр выпишет штраф.',
            },
            {
              id: 'opt-3',
              text: 'Купить второй билет, если поездка длится меньше двадцати минут.',
              isCorrect: false,
              feedbackRu: '20-минутный билет действует 20 минут с момента компостирования.',
            },
          ],
        },
        {
          id: 'ex-a1-04-3-3',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите реплику в кассе PKP: «Пожалуйста, полный билет до Кракова у окна».',
          targetSentences: ['Poproszę bilet normalny do Krakowa przy oknie.'],
          tokens: [
            'Poproszę',
            'bilet',
            'normalny',
            'do',
            'Krakowa',
            'przy',
            'oknie.',
            'w',
            'Krakowie',
            'okno.',
          ],
          grammarTag: 'do Krakowa (Dopełniacz) + przy oknie (Miejscownik)',
          explanationRu:
            'Направление до города — do Krakowa (Р.п.), расположение рядом с окном — przy oknie (П.п. на -ie от okno).',
        },
        {
          id: 'ex-a1-04-3-4',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите на польский язык: «Я живу в Польше, во Вроцлаве, и езжу на работу на трамвае».',
          acceptedAnswers: [
            'Mieszkam w Polsce, we Wrocławiu, i jeżdżę do pracy tramwajem.',
            'Mieszkam w Polsce, we Wrocławiu i jeżdżę do pracy tramwajem.',
            'Mieszkam w Polsce, we Wrocławiu, i jadę do pracy tramwajem.',
            'Mieszkam w Polsce, we Wrocławiu i jadę do pracy tramwajem.',
          ],
          hintTokens: [
            'Mieszkam',
            'w Polsce,',
            'we Wrocławiu,',
            'i',
            'jadę',
            'do pracy',
            'tramwajem.',
          ],
          grammarTag: 'Miejscownik (w Polsce, we Wrocławiu) + Narzędnik (tramwajem)',
          explanationRu:
            'w Polsce (Miejscownik k→c), we Wrocławiu (предлог we + Miejscownik), do pracy (направление do + Р.п.), tramwajem (вид транспорта в Narzędniku без предлога).',
          interferenceChecks: [
            {
              patternRegex: 'w polsk[ae]|na tramwaju',
              tag: 'ERR_VERB_GOV',
              feedbackRu:
                'В Miejscowniku: w Polsce (k→c), а вид транспорта ставится в Narzędniku без предлога: tramwajem!',
            },
          ],
        },
        {
          id: 'ex-a1-04-3-5',
          type: 'matching_pairs',
          skill: 'vocabulary',
          difficulty: 1,
          promptRu:
            'Соедините ключевые выражения вокзала PKP и городского транспорта с их значением на русском:',
          leftColumnLabel: 'Польский термин',
          rightColumnLabel: 'Значение на русском',
          grammarTag: 'Słownictwo: dworzec PKP i komunikacja miejska',
          explanationRu:
            'Эти 5 фраз позволяют уверенно купить билет в кассе PKP и избежать штрафа (mandat) в городском транспорте.',
          pairs: [
            {
              id: 'pkp-1',
              leftText: 'połączenie bezpośrednie',
              rightText: 'прямой рейс (без пересадок)',
            },
            {
              id: 'pkp-2',
              leftText: 'przodem do kierunku jazdy',
              rightText: 'лицом по ходу движения',
            },
            {
              id: 'pkp-3',
              leftText: 'skasować bilet w kasowniku',
              rightText: 'прокомпостировать билет в компостере',
            },
            {
              id: 'pkp-4',
              leftText: 'bilet ulgowy z legitymacją',
              rightText: 'льготный билет с удостоверением',
            },
            {
              id: 'pkp-5',
              leftText: 'opóźnienie pociągu',
              rightText: 'опоздание поезда',
            },
          ],
        },
        {
          id: 'ex-a1-04-3-6',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Вставьте правильные падежные формы слов навигации и транспорта (na + П.п., przez + В.п., w + П.п.):',
          sentenceTemplate:
            'Proszę iść prosto, na {{0}} (skrzyżowanie) skręcić w prawo, przejść przez {{1}} (rondo) i w tramwaju skasować bilet w {{2}} (kasownik).',
          grammarTag: 'Nawigacja i transport: na skrzyżowaniu / przez rondo / w kasowniku',
          explanationRu:
            'na + Miejscownik → na skrzyżowaniu; przez + Biernik → przez rondo; w + Miejscownik → w kasowniku.',
          blanks: [
            {
              acceptedAnswers: ['skrzyżowaniu'],
              baseWordHint: 'skrzyżowanie (на перекрёстке — П.п.)',
            },
            {
              acceptedAnswers: ['rondo'],
              baseWordHint: 'rondo (через кольцо — В.п.)',
            },
            {
              acceptedAnswers: ['kasowniku'],
              baseWordHint: 'kasownik (в компостере — П.п.)',
            },
          ],
        },
        {
          id: 'ex-a1-04-3-7',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите падежную ошибку после предлога «przy» (Miejscownik) в заказе билета на поезд и исправьте слово:',
          words: ['Poproszę', 'bilet', 'normalny', 'do', 'Krakowa,', 'miejsce', 'przy', 'okno', 'w', 'drugiej', 'klasie.'],
          errorWordIndex: 7,
          acceptedCorrections: ['oknie'],
          errorHintRu: 'Предлог «przy» всегда требует Miejscownika (П.п.): okno → przy oknie!',
          grammarTag: 'Miejscownik: miejsce przy oknie (nie przy okno!)',
          explanationRu:
            'Предлог «przy» («у / рядом с») управляет Предложным падежом (Miejscownik): przy oknie, przy korytarzu.',
        },
      ],
    },
  ],

  // ===========================================================================
  // СЛОВАРЬ МОДУЛЯ 5 (12 карточек SRS с нейроголосами)
  // ===========================================================================
  vocabulary: [
    {
      id: 'voc-a1-04-jechac',
      pl: 'jechać (jadę, jedziesz, jadą)',
      ru: 'ехать (на транспорте)',
      pronunciationHint: 'е́-хачь (я́-дэ, е́-джеш, я́-дом)',
      audioUrl: '/audio/mod-a1-04/voc-jechac.mp3',
      partOfSpeech: 'verb',
      falseFriendWarning: 'Не путайте: oni jadą = они ЕДУТ (от jechać), а oni jedzą = они ЕДЯТ (от jeść)!',
      examples: [
        {
          pl: 'Jadę pociągiem do Krakowa, a oni jadą nad morze.',
          ru: 'Я еду поездом в Краков, а они едут на море.',
        },
      ],
      srsPromptSentence: 'Dzisiaj po południu (ja) {{0}} (еду — jechać) na lotnisko autobusem.',
      srsAcceptedAnswers: ['jadę', 'jechać'],
      srsBaseHint: 'jechać (для ja)',
    },
    {
      id: 'voc-a1-04-isc',
      pl: 'iść (idę, idziesz, idą)',
      ru: 'идти (пешком)',
      pronunciationHint: 'и́щчь (и́-дэ, и́-джеш, и́-дом)',
      audioUrl: '/audio/mod-a1-04/voc-isc.mp3',
      partOfSpeech: 'verb',
      examples: [
        {
          pl: 'Idę na dworzec pieszo, bo mieszkam bardzo blisko.',
          ru: 'Я иду на вокзал пешком, потому что живу очень близко.',
        },
      ],
      srsPromptSentence: 'Teraz {{0}} (иду — iść) na pocztę, a potem wracam do domu.',
      srsAcceptedAnswers: ['idę', 'iść'],
      srsBaseHint: 'iść (для ja)',
    },
    {
      id: 'voc-a1-04-polaczenie',
      pl: 'połączenie bezpośrednie',
      ru: 'прямое сообщение (рейс без пересадок)',
      pronunciationHint: 'по-вон-чэ́-не бэс-по-щрэ́д-не',
      audioUrl: '/audio/mod-a1-04/voc-polaczenie.mp3',
      partOfSpeech: 'phrase',
      examples: [
        {
          pl: 'Czy na tej trasie jest połączenie bezpośrednie do Gdańska?',
          ru: 'На этом маршруте есть прямое сообщение до Гданьска?',
        },
      ],
      srsPromptSentence: 'Szukam pociągu, który ma {{0}} (прямое сообщение — 2 слова) bez przesiadki.',
      srsAcceptedAnswers: ['połączenie bezpośrednie'],
      srsBaseHint: 'прямое сообщение',
    },
    {
      id: 'voc-a1-04-przesiadka',
      pl: 'przesiadka (z przesiadką)',
      ru: 'пересадка (с пересадкой)',
      pronunciationHint: 'пшэ-щя́т-ка (з пшэ-щя́т-ком)',
      audioUrl: '/audio/mod-a1-04/voc-przesiadka.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      examples: [
        {
          pl: 'Ten pociąg jedzie niestety z przesiadką w Poznaniu.',
          ru: 'Этот поезд идёт, к сожалению, с пересадкой в Познани.',
        },
      ],
      srsPromptSentence: 'Podróż trwa dłużej, bo mamy jedną {{0}} (пересадку — В.п., przesiadkę) w Warszawie.',
      srsAcceptedAnswers: ['przesiadkę', 'przesiadka'],
      srsBaseHint: 'пересадка (przesiadka)',
    },
    {
      id: 'voc-a1-04-peron',
      pl: 'peron / tor',
      ru: 'перрон (платформа) / железнодорожный путь',
      pronunciationHint: 'пэ́-рон / тор',
      audioUrl: '/audio/mod-a1-04/voc-peron.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      examples: [
        {
          pl: 'Pociąg odjeżdża z peronu trzeciego przy torze drugim.',
          ru: 'Поезд отправляется с третьего перрона у второго пути.',
        },
      ],
      srsPromptSentence: 'Sprawdź na tablicy, na który {{0}} (перрон) wjedzie nasz pociąg.',
      srsAcceptedAnswers: ['peron'],
      srsBaseHint: 'перрон / платформа',
    },
    {
      id: 'voc-a1-04-rozklad',
      pl: 'rozkład jazdy',
      ru: 'расписание движения (поездов/автобусов)',
      pronunciationHint: 'ро́с-кват я́з-ды',
      audioUrl: '/audio/mod-a1-04/voc-rozklad.mp3',
      partOfSpeech: 'phrase',
      examples: [
        {
          pl: 'Na przystanku wisi nowy rozkład jazdy autobusów.',
          ru: 'На остановке висит новое расписание движения автобусов.',
        },
      ],
      srsPromptSentence: 'Pociąg jedzie dokładnie zgodnie z {{0}} (расписанием движения — Тв.п., rozkładem jazdy).',
      srsAcceptedAnswers: ['rozkładem jazdy', 'rozkład jazdy'],
      srsBaseHint: 'расписание движения',
    },
    {
      id: 'voc-a1-04-kasownik',
      pl: 'kasownik (skasować bilet)',
      ru: 'компостер (прокомпостировать билет)',
      pronunciationHint: 'ка-со́в-ник (ска-со́-вачь би́-лет)',
      audioUrl: '/audio/mod-a1-04/voc-kasownik.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      examples: [
        {
          pl: 'Po wejściu do tramwaju trzeba od razu skasować bilet w kasowniku.',
          ru: 'После входа в трамвай нужно сразу прокомпостировать билет в компостере.',
        },
      ],
      srsPromptSentence: 'Włóż papierowy bilet do {{0}} (компостера — Р.п., kasownika), żeby nie dostać mandatu.',
      srsAcceptedAnswers: ['kasownika', 'kasownik'],
      srsBaseHint: 'компостер (kasownik)',
    },
    {
      id: 'voc-a1-04-ulgowy',
      pl: 'bilet normalny / ulgowy',
      ru: 'полный / льготный билет',
      pronunciationHint: 'би́-лет нор-ма́ль-ны / уль-го́-вы',
      audioUrl: '/audio/mod-a1-04/voc-ulgowy.mp3',
      partOfSpeech: 'phrase',
      examples: [
        {
          pl: 'Studenci kupują bilet ulgowy, a dorośli — bilet normalny.',
          ru: 'Студенты покупают льготный билет, а взрослые — полный билет.',
        },
      ],
      srsPromptSentence: 'Poproszę jeden {{0}} (полный билет — 2 слова) na pociąg do Warszawy.',
      srsAcceptedAnswers: ['bilet normalny'],
      srsBaseHint: 'полный билет',
    },
    {
      id: 'voc-a1-04-kierunek',
      pl: 'kierunek (przodem do kierunku jazdy)',
      ru: 'направление (лицом по ходу движения)',
      pronunciationHint: 'ке-ру́-нэк (пшо́-дэм до ке-ру́н-ку я́з-ды)',
      audioUrl: '/audio/mod-a1-04/voc-kierunek.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      examples: [
        {
          pl: 'Zawsze wybieram w pociągu miejsce przodem do kierunku jazdy.',
          ru: 'Я всегда выбираю в поезде место лицом по ходу движения.',
        },
      ],
      srsPromptSentence: 'Czy to miejsce jest przodem do {{0}} (направления — Р.п., kierunku) jazdy?',
      srsAcceptedAnswers: ['kierunku', 'kierunek'],
      srsBaseHint: 'направление (kierunek)',
    },
    {
      id: 'voc-a1-04-rondo',
      pl: 'rondo',
      ru: 'круговое движение (кольцо)',
      pronunciationHint: 'ро́н-до',
      audioUrl: '/audio/mod-a1-04/voc-rondo.mp3',
      partOfSpeech: 'noun',
      gender: 'n',
      examples: [
        {
          pl: 'Na rondzie trzeba skręcić w drugi zjazd w prawo.',
          ru: 'На кольце нужно повернуть во второй съезд направо.',
        },
      ],
      srsPromptSentence: 'Proszę jechać prosto przez {{0}} (кольцо / круговое движение), a potem w lewo.',
      srsAcceptedAnswers: ['rondo'],
      srsBaseHint: 'круговое движение',
    },
    {
      id: 'voc-a1-04-poczta',
      pl: 'poczta (na poczcie)',
      ru: 'почта (на почте — всегда с предлогом na!)',
      pronunciationHint: 'по́ч-та (на по́ч-че)',
      audioUrl: '/audio/mod-a1-04/voc-poczta.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'Idę na pocztę (куда?) → Jestem na poczcie (где? — чередование t → ci).',
      examples: [
        {
          pl: 'Muszę wysłać list polecony na poczcie głównej.',
          ru: 'Мне нужно отправить заказное письмо на главпочтамте.',
        },
      ],
      srsPromptSentence: 'Po pracy pójdę na {{0}} (на почту — В.п., pocztę), żeby odebrać paczkę.',
      srsAcceptedAnswers: ['pocztę', 'poczcie'],
      srsBaseHint: 'почта (на почту)',
    },
    {
      id: 'voc-a1-04-biuro',
      pl: 'biuro (w biurze)',
      ru: 'офис (в офисе — чередование r → rz)',
      pronunciationHint: 'бю́-ро (в бю́-жэ)',
      audioUrl: '/audio/mod-a1-04/voc-biuro.mp3',
      partOfSpeech: 'noun',
      gender: 'n',
      governmentHint: 'В Miejscowniku согласная r чередуется в rz: biuro → w biurze.',
      examples: [
        {
          pl: 'Od poniedziałku do środy pracuję w biurze w centrum.',
          ru: 'С понедельника по среду я работаю в офисе в центре.',
        },
      ],
      srsPromptSentence: 'Dzisiaj wszyscy koledzy są w {{0}} (в офисе — П.п., biurze) na spotkaniu.',
      srsAcceptedAnswers: ['biurze'],
      srsBaseHint: 'офис (в офисе)',
    },
  ],

  // ===========================================================================
  // ПРАКТИЧЕСКАЯ МИССИЯ 5: КАССА PKP И ПЕРЕСАДКА В ГОРОДЕ
  // ===========================================================================
  quest: {
    id: 'quest-a1-04',
    title: 'Миссия 5: Вокзал PKP Intercity и поездка на автобусе в аэропорт',
    descriptionRu:
      'Купите билет до Кракова в кассе вокзала, уточните на остановке правила компостирования билета в городском автобусе и расскажите о планах на море.',
    locationName: 'Dworzec Główny PKP & Przystanek MPK',
    completionTitleRu: 'Миссия выполнена: Билет в Краков в кармане!',
    completionMessageRu:
      'Вы купили билет PKP Intercity у окна, подсказали маршрут в Miejscownik и не перепутали направление (nad morze) с местонахождением (na dworcu).',
    steps: [
      {
        id: 'q-a1-04-step-1',
        stepTitle: 'Шаг 1 из 3: У кассы PKP Intercity (DOKĄD? + место у окна)',
        situationRu:
          'Кассир в окошке на вокзале спрашивает, куда вы едете и какой билет выбираете.',
        npcSpeaker: 'Kasjerka PKP (Кассир вокзала)',
        npcLinePl: 'Dzień dobry! Dokąd Pan jedzie i jaki bilet Pan wybiera?',
        npcAudioUrl: '/audio/mod-a1-04/quest-npc-1.mp3',
        exercise: {
          id: 'ex-q-a1-04-1',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Ответьте кассиру: «Я еду в Краков. Пожалуйста, полный билет у окна».',
          targetSentences: ['Jadę do Krakowa. Poproszę bilet normalny przy oknie.'],
          tokens: [
            'Jadę',
            'do',
            'Krakowa.',
            'Poproszę',
            'bilet',
            'normalny',
            'przy',
            'oknie.',
            'Jedę',
            'w',
            'Krakowie.',
          ],
          grammarTag: 'Quest: Jadę do Krakowa + przy oknie',
          explanationRu:
            'От jechać 1-е лицо = jadę, направление = do Krakowa, расположение у окна = przy oknie.',
        },
      },
      {
        id: 'q-a1-04-step-2',
        stepTitle: 'Шаг 2 из 3: На остановке MPK (Miejscownik места)',
        situationRu:
          'Пассажир у расписания спрашивает, откуда отправляется экспресс в аэропорт и где прокомпостировать билет.',
        npcSpeaker: 'Pasażer (Пассажир на остановке)',
        npcLinePl: 'Przepraszam, czy wie Pan, skąd odjeżdża autobus na lotnisko i gdzie kupię bilet?',
        npcAudioUrl: '/audio/mod-a1-04/quest-npc-2.mp3',
        exercise: {
          id: 'ex-q-a1-04-2',
          type: 'cloze_input',
          skill: 'writing',
          difficulty: 2,
          promptRu:
            'Ответьте, поставив существительные в Miejscownik (где?): «Автобус отправляется с остановки на вокзале (dworcu), а билет нужно прокомпостировать в компостере (kasowniku) в автобусе (autobusie)»:',
          sentenceTemplate:
            'Autobus odjeżdża z przystanku na {{0}} (вокзал — П.п., dworcu), a bilet trzeba skasować w {{1}} (компостер — П.п., kasowniku) w {{2}} (автобус — П.п., autobusie).',
          grammarTag: 'Quest: Miejscownik na dworcu / w kasowniku / w autobusie',
          explanationRu:
            'dworzec → na dworcu (беглая -e-), kasownik → w kasowniku (-u после k), autobus → w autobusie (-ie после s).',
          blanks: [
            {
              acceptedAnswers: ['dworcu'],
              baseWordHint: 'dworzec (П.п.)',
            },
            {
              acceptedAnswers: ['kasowniku'],
              baseWordHint: 'kasownik (П.п.)',
            },
            {
              acceptedAnswers: ['autobusie'],
              baseWordHint: 'autobus (П.п.)',
            },
          ],
        },
      },
      {
        id: 'q-a1-04-step-3',
        stepTitle: 'Шаг 3 из 3: Планы на выходные у моря',
        situationRu:
          'По пути на платформу вам звонит друг и спрашивает, где вы сейчас и куда едете на выходных.',
        exercise: {
          id: 'ex-q-a1-04-3',
          type: 'free_translation',
          skill: 'speaking',
          difficulty: 3,
          promptRu:
            'Переведите на польский: «Сейчас я на вокзале, а на выходных еду на море на поезде».',
          acceptedAnswers: [
            'Teraz jestem na dworcu, a w weekend jadę nad morze pociągiem.',
            'Jestem teraz na dworcu, a w weekend jadę nad morze pociągiem.',
            'Teraz jestem na dworcu, a na weekend jadę nad morze pociągiem.',
          ],
          hintTokens: [
            'Teraz',
            'jestem',
            'na dworcu,',
            'a w weekend',
            'jadę',
            'nad morze',
            'pociągiem.',
          ],
          grammarTag: 'Quest: GDZIE (na dworcu) vs DOKĄD (nad morze) + pociągiem',
          explanationRu:
            'Местоположение «на вокзале» = na dworcu (П.п.), направление «на море» = nad morze (nad + В.п.), транспорт = pociągiem (Тв.п. без предлога).',
        },
      },
    ],
  },

  // ===========================================================================
  // ИТОГОВЫЙ КОНТРОЛЬНЫЙ ТЕСТ МОДУЛЯ 5 (Порог 80%)
  // ===========================================================================
  finalTest: {
    id: 'test-a1-04',
    passingScorePercent: 80,
    exercises: [
      {
        id: 'test-a1-04-1',
        type: 'multiple_choice',
        skill: 'grammar',
        difficulty: 1,
        promptRu: 'Выберите предложение с правильными формами Предложного падежа (Miejscownik):',
        grammarTag: 'Miejscownik: w Polsce, w biurze, w domu',
        explanationRu:
          'k→c (w Polsce), r→rz (w biurze) и исключение на -u (w domu).',
        options: [
          {
            id: 'opt-1',
            text: 'Mieszkam w Polsce, pracuję w biurze, a wieczorem jestem w domu.',
            isCorrect: true,
            feedbackRu: 'Верно! w Polsce, w biurze и w domu.',
          },
          {
            id: 'opt-2',
            text: 'Mieszkam w Polske, pracuję w biure, a wieczorem jestem w domie.',
            isCorrect: false,
            feedbackRu: 'Ошибки: пропущены чередования k→c, r→rz и исключение w domu.',
          },
        ],
      },
      {
        id: 'test-a1-04-2',
        type: 'cloze_input',
        skill: 'grammar',
        difficulty: 2,
        promptRu:
          'Вставьте правильные предлоги и формы существительных (DOKĄD vs GDZIE):',
        sentenceTemplate:
          'Rano idę na {{0}} (почта — куда?, poczta), potem jestem u {{1}} (врач — где?, lekarz), a wieczorem spaceruję w {{2}} (город — где?, miasto).',
        grammarTag: 'na pocztę / u lekarza / w mieście',
        explanationRu:
          'na pocztę (В.п. куда), u lekarza (u + Р.п. у кого), w mieście (П.п. где с чередованием st→ść).',
        blanks: [
          {
            acceptedAnswers: ['pocztę'],
            baseWordHint: 'poczta (куда?)',
          },
          {
            acceptedAnswers: ['lekarza'],
            baseWordHint: 'lekarz (у кого? — u ...)',
          },
          {
            acceptedAnswers: ['mieście'],
            baseWordHint: 'miasto (в городе)',
          },
        ],
      },
      {
        id: 'test-a1-04-3',
        type: 'cloze_input',
        skill: 'writing',
        difficulty: 2,
        promptRu:
          'Впишите названия стран и городов в Miejscowniku с нужным предлогом (w / we / na):',
        sentenceTemplate:
          'Moi rodzice mieszkają na {{0}} (Białoruś), brat mieszka we {{1}} (Wrocław), a ja pracuję w {{2}} (Warszawa).',
        grammarTag: 'na Białorusi / we Wrocławiu / w Warszawie',
        explanationRu:
          'С Беларусью используется na Białorusi; Wrocław требует предлога we и -iu (we Wrocławiu); Warszawa → w Warszawie.',
        blanks: [
          {
            acceptedAnswers: ['Białorusi', 'białorusi'],
            baseWordHint: 'Białoruś (где? — na ...)',
          },
          {
            acceptedAnswers: ['Wrocławiu', 'wrocławiu'],
            baseWordHint: 'Wrocław (где? — we ...)',
          },
          {
            acceptedAnswers: ['Warszawie', 'warszawie'],
            baseWordHint: 'Warszawa (где? — w ...)',
          },
        ],
      },
      {
        id: 'test-a1-04-4',
        type: 'multiple_choice',
        skill: 'vocabulary',
        difficulty: 2,
        promptRu:
          'В билете PKP указано: «Połączenie bezpośrednie, miejsce przy oknie, przodem do kierunku jazdy». Что это означает?',
        grammarTag: 'Słownictwo PKP: bezpośrednie, przodem do kierunku jazdy',
        explanationRu:
          'połączenie bezpośrednie = прямой поезд без пересадок, przy oknie = у окна, przodem do kierunku jazdy = лицом по ходу движения.',
        options: [
          {
            id: 'opt-1',
            text: 'Прямой поезд без пересадок, место у окна лицом по ходу движения.',
            isCorrect: true,
            feedbackRu: 'Точно! Всё совпало на 100%.',
          },
          {
            id: 'opt-2',
            text: 'Поезд с одной пересадкой, место у прохода спиной вперёд.',
            isCorrect: false,
            feedbackRu: 'С пересадкой — z przesiadką, у прохода — przy korytarzu, спиной вперёд — tyłem do kierunku jazdy.',
          },
        ],
      },
      {
        id: 'test-a1-04-5',
        type: 'word_bank',
        skill: 'grammar',
        difficulty: 2,
        promptRu:
          'Соберите фразу, не перепутав jadą (едут) и jedzą (едят), а также morze и morzem:',
        targetSentences: ['Oni jadą pociągiem nad morze, a my jesteśmy w górach.'],
        tokens: [
          'Oni',
          'jadą',
          'pociągiem',
          'nad',
          'morze,',
          'a',
          'my',
          'jesteśmy',
          'w',
          'górach.',
          'jedzą',
          'morzem,',
        ],
        grammarTag: 'oni jadą pociągiem nad morze + w górach',
        explanationRu:
          '«Они едут поездом на море» = Oni jadą pociągiem nad morze (nad + В.п.), а «мы в горах» = my jesteśmy w górach.',
      },
      {
        id: 'test-a1-04-6',
        type: 'free_translation',
        skill: 'writing',
        difficulty: 3,
        promptRu:
          'Переведите на польский язык: «Я еду на вокзал на трамвае, потому что мой поезд отправляется с третьего перрона».',
        acceptedAnswers: [
          'Jadę na dworzec tramwajem, bo mój pociąg odjeżdża z trzeciego peronu.',
          'Jadę na dworzec tramwajem, ponieważ mój pociąg odjeżdża z trzeciego peronu.',
          'Jadę na dworzec tramwajem, bo mój pociąg odjeżdża z peronu trzeciego.',
        ],
        hintTokens: [
          'Jadę',
          'na dworzec',
          'tramwajem,',
          'bo',
          'mój pociąg',
          'odjeżdża',
          'z trzeciego peronu.',
        ],
        grammarTag: 'Cumulative A1.4 Production: na dworzec + tramwajem + z peronu',
        explanationRu:
          'Jadę na dworzec (направление na + В.п.) tramwajem (Тв.п. без предлога), bo mój pociąg odjeżdża z trzeciego peronu (z + Р.п.).',
      },
    ],
  },

  errorClinic: [
    {
      tag: 'ERR_VERB_GOV',
      title: 'Чередования в Miejscowniku (w Polsce, w biurze, w domu)',
      wrongPl: 'Mieszkam w Polske, pracuję w biure i jestem w domie.',
      correctPl: 'Mieszkam w Polsce, pracuję w biurze i jestem w domu.',
      explanationRu:
        'Перед окончанием -e/-ie основа чередуется (k→c, r→rz, t→ci, d→dzi, st→ść, ł→l), а слово dom является строгим исключением на -u: всегда w domu!',
    },
    {
      tag: 'ERR_VERB_GOV',
      title: 'Ловушка предлогов w vs na (na dworcu, na pocztę, na Białorusi)',
      wrongPl: 'Idę do poczty, czekam w dworcu i mieszkam w Białorusi.',
      correctPl: 'Idę na pocztę, czekam na dworcu i mieszkam na Białorusi.',
      explanationRu:
        'Со словами dworzec, poczta, lotnisko, przystanek, uniwersytet, komisariat и с 6 странами (Białoruś, Ukraina, Litwa, Łotwa, Słowacja, Węgry) используется пара na → na (а не do / w)!',
    },
    {
      tag: 'ERR_FALSE_FRIEND',
      title: 'DOKĄD? vs GDZIE? у воды: nad morze (куда) vs nad morzem (где)',
      wrongPl: 'Jadę w morze / Odpoczywam na morzu.',
      correctPl: 'Jadę nad morze / Odpoczywam nad morzem (nad jeziorem, nad rzeką).',
      explanationRu:
        'По-польски к морю, озеру или реке едут «над воду» (nad + Biernik: nad morze), а отдыхают «над водой» (nad + Narzędnik: nad morzem).',
    },
    {
      tag: 'ERR_FALSE_FRIEND',
      title: 'Oni jadą (едут) vs Oni jedzą (едят) и транспорт в Narzędniku',
      wrongPl: 'Oni jedzą do pracy na pociągu.',
      correctPl: 'Oni jadą do pracy pociągiem (tramwajem, autobusem).',
      explanationRu:
        'Формы jadę / jadą относятся к глаголу jechać (ехать), а jem / jedzą — к jeść (кушать). Вид транспорта ставится в Творительный падеж без предлога!',
    },
  ],
};
