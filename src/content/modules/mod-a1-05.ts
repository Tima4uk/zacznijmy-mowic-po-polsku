import { CourseModule } from '@/types/curriculum';

export const MODULE_A1_05: CourseModule = {
  id: 'mod-a1-05',
  releaseNumber: 6,
  level: 'A1',
  titlePl: 'Co robiłeś wczoraj? Czas przeszły + Egzamin A1',
  titleRu: 'Вчера и раньше: Прошедшее время + Рубежный экзамен A1',
  subtitleRu:
    'Осваиваем польское прошедшее время (Czas przeszły) во всех родах и лицах (-łem/-łam, -liśmy/-łyśmy), правило 3-го слога при ударении, чередования (miałem/mieliśmy, wziąłem/wzięliśmy, poszedłem/poszłam), маркеры времени (... temu, w zeszłym tygodniu) и сдаём итоговый срез уровня A1.',
  estimatedHours: 5.0,
  learningGoalsRu: [
    'Свободно спрягать польские глаголы в прошедшем времени с личными окончаниями (-łem/-łam, -łeś/-łaś, -liśmy/-łyśmy) — без типичной русской ошибки безличного «ja pracował»',
    'Различать мужско-личный род (oni byli / mieli) и женско-вещный род (one były / miały) во множественном числе, правильно ставить ударение на 3-й слог с конца в формах my/wy',
    'Безошибочно употреблять глаголы с чередованиями и исключения (mieć → miałem/mieliśmy, wziąć → wziąłem/wzięłam, iść → szedłem/szłam, pójść → poszedłem/poszłam, móc → mogłem/mogłam, znaleźć → znalazłem/znalazłam)',
    'Рассказывать о переезде в Польшу с маркерами времени (dwa lata temu — «temu» всегда ПОСЛЕ срока!) и уверенно закрыть рубежный экзамен A1',
  ],
  lessons: [
    // =========================================================================
    // УРОК 6.1: Базовые формы Czas przeszły и глагол BYĆ
    // =========================================================================
    {
      id: 'les-a1-05-1',
      number: '6.1',
      titlePl: 'Byłem, byłam, byliśmy: Czas przeszły czasowników regularnych i czasownika BYĆ',
      titleRu: 'Был, была, были: Прошедшее время регулярных глаголов и глагола BYĆ',
      estimatedMinutes: 25,
      objectivesRu: [
        'Понять главный принцип польского прошедшего времени: личные окончания -em/-eś/-śmy/-ście приклеиваются прямо к глаголу!',
        'Усвоить формы мужско-личного (byliśmy, byli) и женско-вещного (byłyśmy, były) множественного числа',
        'Запомнить, куда падает ударение в формах my/wy (3-й слог с конца: ro-BI-li-śmy) и куда ставится частица się',
      ],
      theory: {
        title: 'Прошедшее время (Czas przeszły): личные окончания и глагол BYĆ',
        summaryRu:
          'В русском и белорусском мы говорим просто «я делал, ты делал, мы делали» (личного окончания у глагола нет). В польском языке прошедшее время ОБЯЗАТЕЛЬНО выражает и род (м./ж./ср.), и лицо (-m, -ś, -śmy, -ście): trzeba powiedzieć «pracowałem», а не «ja pracował»!',
        keyRules: [
          {
            ruleTitle: '1. Как строятся формы единственного числа (-łem / -łam)',
            explanationRu:
              'Берём инфинитив, убираем -ć, добавляем -ł- и окончание рода/лица:\n• Мужской род: ja -łem (byłem, robiłem), ty -łeś (byłeś, robiłeś), on/Pan -ł (był, robił).\n• Женский род: ja -łam (byłam, robiłam), ty -łaś (byłaś, robiłaś), ona/Pani -ła (była, robiła).\n• Средний род (3 л.): ono -ło (dziecko było, okno było otwarte).\n• Местоимения ja, ty, my, wy обычно опускаются, потому что лицо уже видно в окончании глагола!',
            wrongExample: 'Wczoraj ja był w urzędzie i pracował długo.',
            correctExample: 'Wczoraj byłem w urzędzie i pracowałem długo. (ж.р.: byłam / pracowałam)',
            translationRu: 'Вчера я был(а) в ужонде и долго работал(а).',
          },
          {
            ruleTitle: '2. Множественное число: byli (мужчины) vs były (женщины / дети / вещи)',
            explanationRu:
              'Во множественном числе польский язык различает две группы:\n• Мужско-личный род (rodzaj męskoosobowy — группа мужчин или смешанная компания, где есть хотя бы один мужчина, oraz Państwo): гласная меняется на -li-: my byliśmy, wy byliście, oni/Państwo byli (robiliśmy, mieszkali).\n• Немужско-личный род (только женщины, дети, животные, предметы): остаётся -ły-: my byłyśmy, wy byłyście, one były (robiłyśmy, mieszkały).',
            wrongExample: 'Wszyscy przyjaciele (муж. и жен.) były wczoraj u nas.',
            correctExample: 'Wszyscy przyjaciele byli wczoraj u nas, a koleżanki były w kinie.',
            translationRu: 'Все друзья были вчера у нас, а подруги были в кино.',
          },
          {
            ruleTitle: '3. Ударение на 3-й слог с конца и место частицы SIĘ',
            explanationRu:
              '• В формах множественного числа на -śmy / -ście ударение остаётся на слоге перед окончанием (то есть на 3-м слоге с конца): BY-li-śmy, ro-BI-li-śmy, miesz-KA-li-ście (НЕ «robili-ŚMY»!).\n• Возвратная частица się НИКОГДА не склеивается с глаголом: uczyłem się, nazywała się, widzieliśmy się wczoraj.',
            wrongExample: 'Wczoraj dużo uczyłemsię po polsku.',
            correctExample: 'Wczoraj długo uczyłem się po polsku, a potem spotkaliśmy się na kawie.',
            translationRu: 'Вчера я долго учился польскому, а потом мы встретились на кофе.',
          },
        ],
        table: {
          headers: ['Лицо и число', 'Мужской / мужско-личный род', 'Женский / немужско-личный род'],
          rows: [
            ['1 л. ед. ч. (ja)', 'byłem, robiłem', 'byłam, robiłam'],
            ['2 л. ед. ч. (ty)', 'byłeś, robiłeś', 'byłaś, robiłaś'],
            ['3 л. ед. ч. (on/ona/Pan/Pani)', 'był, robił (ср.р. było)', 'była, robiła'],
            ['1 л. мн. ч. (my)', 'byliśmy, robiliśmy', 'byłyśmy, robiłyśmy'],
            ['2 л. мн. ч. (wy)', 'byliście, robiliście', 'byłyście, robiłyście'],
            ['3 л. мн. ч. (oni / one / Państwo)', 'oni / Państwo byli, robili', 'one były, robiły'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a1-05-1-1',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Женщина рассказывает о вчерашнем дне. Выберите грамматически верное предложение:',
          grammarTag: 'Czas przeszły 1 os. r.ż. (-łam)',
          explanationRu:
            'В 1-м лице женского рода прошедшего времени глагол имеет окончание -łam: byłam, kupiłam, ugotowałam.',
          options: [
            {
              id: 'opt-1',
              text: 'Wczoraj byłam w pracy, a potem kupiłam chleb i ugotowałam obiad.',
              isCorrect: true,
              feedbackRu: 'Отлично! Везде точные женские формы 1-го лица (-łam).',
            },
            {
              id: 'opt-2',
              text: 'Wczoraj ja była w pracy, a potem kupiła chleb i ugotowała obiad.',
              isCorrect: false,
              feedbackRu: 'Калька с русского! Без личного окончания -m (была) фраза звучит как «она была».',
            },
            {
              id: 'opt-3',
              text: 'Wczoraj byłem w pracy, a potem kupił chleb i ugotowałem obiad.',
              isCorrect: false,
              feedbackRu: 'Окончание -łem — для мужского рода, а во втором глаголе «kupił» вообще забыто лицо.',
            },
          ],
        },
        {
          id: 'ex-a1-05-1-2',
          type: 'conjugation_matrix',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Заполните матрицу прошедшего времени глагола BYĆ (мужской и мужско-личный род — mówi Marek):',
          verbInfinitivePl: 'BYĆ (czas przeszły)',
          verbTranslationRu: 'быть (прошедшее время, м.р.)',
          conjugationGroup: 'Неправильная основа był- / byl- + личные окончания',
          grammarTag: 'Czas przeszły: być (6 osób r.m./mo)',
          explanationRu:
            'ja byłem, ty byłeś, on/Pan był, my byliśmy, wy byliście, oni/Państwo byli.',
          cells: [
            {
              personLabel: '1 л. ед. ч. (ja — м.р.)',
              acceptedAnswers: ['byłem'],
              endingHint: 'окончание -łem',
            },
            {
              personLabel: '2 л. ед. ч. (ty — м.р.)',
              acceptedAnswers: ['byłeś'],
              endingHint: 'окончание -łeś',
            },
            {
              personLabel: '3 л. ед. ч. (on / Pan)',
              prefilledValue: 'był',
              endingHint: 'без окончания лица',
            },
            {
              personLabel: '1 л. мн. ч. (my — смеш./муж.)',
              acceptedAnswers: ['byliśmy'],
              endingHint: 'чередование ł→l: byliśmy',
            },
            {
              personLabel: '2 л. мн. ч. (wy — смеш./муж.)',
              prefilledValue: 'byliście',
              endingHint: 'окончание -liście',
            },
            {
              personLabel: '3 л. мн. ч. (oni / Państwo)',
              acceptedAnswers: ['byli'],
              endingHint: 'окончание -li',
            },
          ],
          interferenceChecks: [
            {
              patternRegex: '^by[lł]$',
              tag: 'ERR_MISSING_COPULA_BYC',
              feedbackRu: 'Не забывайте личное окончание для ja (-łem) и ty (-łeś)!',
            },
            {
              patternRegex: 'bylimy|byly$',
              tag: 'ERR_MESKOOSOBOWY',
              feedbackRu: 'В мужско-личном множественном числе всегда «byliśmy / byli» (через li)!',
            },
          ],
        },
        {
          id: 'ex-a1-05-1-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Вставьте глаголы в прошедшем времени с правильными личными окончаниями:',
          sentenceTemplate:
            'W sobotę wieczorem {{0}} (мы с женой — oglądać) polski film, a ty, Kasiu, co {{1}} (ты — ж.р. robić)? Ja wtedy długo {{2}} (я — м.р. czytać) książkę.',
          grammarTag: 'Czas przeszły: -liśmy / -łaś / -łem',
          explanationRu:
            'Мы с женой (смешанная пара → м.-л. род) = oglądaliśmy; ты (Кася, ж.р.) = robiłaś; я (м.р.) = czytałem.',
          blanks: [
            {
              acceptedAnswers: ['oglądaliśmy'],
              baseWordHint: 'my (смеш.) + oglądać',
            },
            {
              acceptedAnswers: ['robiłaś'],
              baseWordHint: 'ty (ж.р.) + robić',
            },
            {
              acceptedAnswers: ['czytałem'],
              baseWordHint: 'ja (м.р.) + czytać',
            },
          ],
        },
        {
          id: 'ex-a1-05-1-4',
          type: 'matching_pairs',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Соедините местоимение с правильной формой глагола MIESZKAĆ (жить) в прошедшем времени:',
          leftColumnLabel: 'Кто действовал',
          rightColumnLabel: 'Форма глагола mieszkać',
          grammarTag: 'Czas przeszły: rodzaje i osoby',
          explanationRu:
            'ja (м.р.) mieszkałem, ty (ж.р.) mieszkałaś, ona mieszkała, my (смеш.) mieszkaliśmy, one (подруги) mieszkały, oni (коллеги) mieszkali.',
          pairs: [
            {
              id: 'm-1',
              leftText: 'ja (Marek)',
              rightText: 'mieszkałem',
            },
            {
              id: 'm-2',
              leftText: 'ty (Anna)',
              rightText: 'mieszkałaś',
            },
            {
              id: 'm-3',
              leftText: 'ona (Pani Ewa)',
              rightText: 'mieszkała',
            },
            {
              id: 'm-4',
              leftText: 'my (rodzina)',
              rightText: 'mieszkaliśmy',
            },
            {
              id: 'm-5',
              leftText: 'one (koleżanki)',
              rightText: 'mieszkały',
            },
            {
              id: 'm-6',
              leftText: 'oni (studenci)',
              rightText: 'mieszkali',
            },
          ],
        },
        {
          id: 'ex-a1-05-1-5',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите восточнославянскую ошибку-кальку (забытое личное окончание глагола) и исправьте слово:',
          words: ['Wczoraj', 'cały', 'dzień', 'ja', 'pracował', 'w', 'biurze', 'w', 'centrum.'],
          errorWordIndex: 4,
          acceptedCorrections: ['pracowałem', 'pracowałam'],
          errorHintRu:
            'В польском нельзя говорить «ja pracował»! Нужно личное окончание: pracowałem (м.р.) или pracowałam (ж.р.).',
          grammarTag: 'Błąd: ja pracował → pracowałem / pracowałam',
          explanationRu:
            'Форма «pracował» относится только к 3-му лицу (on pracował). Для «я» обязательно pracowałem / pracowałam.',
        },
        {
          id: 'ex-a1-05-1-6',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите фразу: «Вчера вечером мы долго учились польскому языку дома».',
          targetSentences: ['Wczoraj wieczorem długo uczyliśmy się języka polskiego w domu.'],
          tokens: [
            'Wczoraj',
            'wieczorem',
            'długo',
            'uczyliśmy',
            'się',
            'języka',
            'polskiego',
            'w',
            'domu.',
            'uczyłyśmy',
            'domie.',
          ],
          grammarTag: 'uczyliśmy się + języka polskiego + w domu',
          explanationRu:
            '«Мы учились» = uczyliśmy się (частица się отдельно!), «польскому языку» = języka polskiego (uczyć się + Р.п.), «дома» = w domu.',
        },
      ],
    },

    // =========================================================================
    // УРОК 6.2: Чередования (miałem/mieliśmy, wziąłem/wzięliśmy) и исключения
    // =========================================================================
    {
      id: 'les-a1-05-2',
      number: '6.2',
      titlePl: 'Miałem, szedłem, poszłam: wymiany e↔a, ó↔o i główne wyjątki',
      titleRu: 'Имел, шёл, пошла: чередования и главные исключения прошедшего времени',
      estimatedMinutes: 25,
      objectivesRu: [
        'Освоить чередование -a- / -e- у глаголов на -eć (miałem / miała / mieliśmy / miały)',
        'Научиться спрягать глаголы на -ąć (wziąłem / wzięłam / wzięliśmy, zacząłem / zaczęła)',
        'Запомнить 5 самых нужных исключений прошедшего времени: iść, pójść, móc, jeść и znaleźć',
      ],
      theory: {
        title: 'Чередования в основе и главные исключения Czas przeszły',
        summaryRu:
          'Большинство польских глаголов меняются в прошедшем времени очень предсказуемо, но у нескольких сверхчастотных глаголов меняется гласная в основе перед -ł / -l (miał → mieli) или появляется беглая гласная (szedł → szła). Выучив эту семёрку, вы закроете 95% всей разговорной речи в прошлом времени.',
        keyRules: [
          {
            ruleTitle: '1. Глаголы на -eć: чередование a (в ед.ч. и -ły) ↔ e (в -li-)',
            explanationRu:
              'У глаголов mieć, chcieć, musieć, wiedzieć, rozumieć, widzieć, siedzieć гласная -e- инфинитива переходит в -a- везде, КРОМЕ мужско-личного множественного числа (-li-):\n• mieć: miałem, miałaś, miał, miała, miało, one miały — НО my mieliśmy, wy mieliście, oni/Państwo mieli!\n• chcieć: chciałem, chciała — НО chcieliśmy, chcieli.\n• musieć: musiałem, musiała — НО musieliśmy, musieli.\n• wiedzieć / rozumieć: wiedziałem / mieliśmy; rozumiałem / rozumieli.',
            wrongExample: 'Oni mieliśmy czas, a ja miałem? Nie — my miałaliśmy!',
            correctExample: 'Ja miałem dużo pracy, oni też mieli dużo pracy, a dziewczyny miały wolne.',
            translationRu: 'У меня было много работы, у них тоже было много работы, а у девушек был выходной.',
          },
          {
            ruleTitle: '2. Глаголы на -ąć (wziąć, zacząć, wynająć): чередование ą ↔ ę',
            explanationRu:
              'Буква ą сохраняется ТОЛЬКО в мужском роде единственного числа (-ąłem, -ąłeś, -ął). Во всех остальных формах (женский, средний и всё множественное число) пишется ę!\n• wziąć (взять): wziąłem, wziąłeś, wziął — НО wzięłam, wzięła, wzięło, wzięliśmy, wzięły!\n• zacząć (начать): zacząłem, zaczął — НО zaczęłam, zaczęliśmy, zaczęły.\n• wynająć (арендовать): wynająłem, wynajął — НО wynajęłam, wynajęliśmy.',
            wrongExample: 'Ona wziąła paszport, a my wynająliśmy mieszkanie.',
            correctExample: 'Wziąłem paszport (ж.р.: wzięłam) i w końcu wynajęliśmy ładne mieszkanie.',
            translationRu: 'Я взял(а) паспорт, и в конце концов мы сняли хорошую квартиру.',
          },
          {
            ruleTitle: '3. Топ-5 неправильных глаголов: iść, pójść, móc, jeść, znaleźć',
            explanationRu:
              '• iść (идти): szedłem / szłam / szedł / szła / szliśmy / szłyśmy.\n• pójść (пойти): poszedłem / poszłam / poszedł / poszła / poszliśmy / poszły.\n• móc (мочь — ó ↔ o): mogłem / mogłam / mógł (!) / mogła / mogliśmy / mogły.\n• jeść (есть): jadłem / jadłam / jadł / jedliśmy / jadły.\n• znaleźć (найти): znalazłem / znalazłam / znalazł / znaleźliśmy (чередование z→ź!).',
            wrongExample: 'Wczoraj ja poszedł do sklepu i nic nie mógł kupić.',
            correctExample: 'Wczoraj poszedłem do sklepu, ale nic nie mogłem kupić (ж.р.: poszłam / nie mogłam).',
            translationRu: 'Вчера я пошёл (пошла) в магазин, но ничего не смог(ла) купить.',
          },
        ],
        table: {
          headers: ['Инфинитив', 'Он / Я (м.р.)', 'Она / Я (ж.р.)', 'Они (муж.-лич.)'],
          rows: [
            ['mieć (иметь)', 'miał / miałem', 'miała / miałam', 'mieli / mieliśmy'],
            ['wziąć (взять)', 'wziął / wziąłem', 'wzięła / wzięłam', 'wzięli / wzięliśmy'],
            ['zacząć (начать)', 'zaczął / zacząłem', 'zaczęła / zaczęłam', 'zaczęli / zaczęliśmy'],
            ['iść (идти)', 'szedł / szedłem', 'szła / szłam', 'szli / szliśmy'],
            ['pójść (пойти)', 'poszedł / poszedłem', 'poszła / poszłam', 'poszli / poszliśmy'],
            ['móc (мочь)', 'mógł / mogłem', 'mogła / mogłam', 'mogli / mogliśmy'],
            ['znaleźć (найти)', 'znalazł / znalazłem', 'znalazła / znalazłam', 'znaleźli / znaleźliśmy'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a1-05-2-1',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Выберите предложение БЕЗ ошибок в чередованиях ą ↔ ę и a ↔ e:',
          grammarTag: 'wziąć / mieć w czasie przeszłym',
          explanationRu:
            'В 1 л. ж.р. от wziąć = wzięłam (через ę), в муж.-лич. мн.ч. от mieć = mieliśmy (через e), а в ж.р. от znaleźć = znalazłam.',
          options: [
            {
              id: 'opt-1',
              text: 'Rano wzięłam klucze, ale potem nie mieliśmy czasu i nic nie znaleźliśmy.',
              isCorrect: true,
              feedbackRu: 'Идеально! wzięłam, mieliśmy и znaleźliśmy без единой ошибки.',
            },
            {
              id: 'opt-2',
              text: 'Rano wziąłam klucze, ale potem nie miałaliśmy czasu i nic nie znależliśmy.',
              isCorrect: false,
              feedbackRu: 'Три ошибки: в ж.р. — wzięłam (ę), в мн.ч. муж.-лич. — mieliśmy и znaleźliśmy (ź).',
            },
            {
              id: 'opt-3',
              text: 'Rano wzięłem klucze, ale potem nie mieli czas i nic nie znalazli.',
              isCorrect: false,
              feedbackRu: 'Для мужского рода «я взял» пишется через ą (wziąłem), а во множественном числе нужны -śmy и родительный падеж czasu.',
            },
          ],
        },
        {
          id: 'ex-a1-05-2-2',
          type: 'conjugation_matrix',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Заполните матрицу прошедшего времени глагола MIEĆ (мужской и мужско-личный род). Следите за сменой a → e во множественном числе!',
          verbInfinitivePl: 'MIEĆ (czas przeszły)',
          verbTranslationRu: 'иметь (прошедшее время, м.р.)',
          conjugationGroup: 'Глаголы на -eć (чередование a ↔ e)',
          grammarTag: 'Czas przeszły: mieć (6 osób)',
          explanationRu:
            'ja miałem, ty miałeś, on miał, my mieliśmy, wy mieliście, oni/Państwo mieli.',
          cells: [
            {
              personLabel: '1 л. ед. ч. (ja — м.р.)',
              acceptedAnswers: ['miałem'],
              endingHint: 'буква a: miałem',
            },
            {
              personLabel: '2 л. ед. ч. (ty — м.р.)',
              acceptedAnswers: ['miałeś'],
              endingHint: 'буква a: miałeś',
            },
            {
              personLabel: '3 л. ед. ч. (on / Pan)',
              prefilledValue: 'miał',
              endingHint: 'miał (ж.р. miała)',
            },
            {
              personLabel: '1 л. мн. ч. (my — муж.-лич.)',
              acceptedAnswers: ['mieliśmy'],
              endingHint: 'смена a→e: mieliśmy',
            },
            {
              personLabel: '2 л. мн. ч. (wy — муж.-лич.)',
              prefilledValue: 'mieliście',
              endingHint: 'mieliście',
            },
            {
              personLabel: '3 л. мн. ч. (oni / Państwo)',
              acceptedAnswers: ['mieli'],
              endingHint: 'смена a→e: mieli',
            },
          ],
          interferenceChecks: [
            {
              patternRegex: 'miałli|mielam|miałymy',
              tag: 'ERR_MESKOOSOBOWY',
              feedbackRu: 'Во множественном числе мужско-личного рода буква a меняется на e: mieliśmy, mieli!',
            },
          ],
        },
        {
          id: 'ex-a1-05-2-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Поставьте неправильные глаголы в прошедшее время (рассказывает мужчина):',
          sentenceTemplate:
            'Wczoraj {{0}} (pójść — я, м.р.) do urzędu, ale niestety nie {{1}} (móc — я, м.р.) złożyć dokumentów, bo {{2}} (zapomnieć — я, м.р.) paszportu.',
          grammarTag: 'Czas przeszły: poszedłem, mogłem, zapomniałem',
          explanationRu:
            'pójść (1 л. м.р.) = poszedłem; móc = mogłem (о без чередования у 1 л.!); zapomnieć = zapomniałem (+ Dopełniacz paszportu).',
          interferenceChecks: [
            {
              patternRegex: 'posz[eę]d[lł]$',
              tag: 'ERR_VERB_GOV',
              feedbackRu: 'От «pójść» 1-е лицо м.р. — poszedłem (а ж.р. — poszłam). Не забудьте окончание -em!',
            },
            {
              patternRegex: 'móg[lł]em',
              tag: 'ERR_VERB_GOV',
              feedbackRu: 'Буква ó пишется только в 3-м лице «on mógł»! Для я/ты/мы пишется обычное o: mogłem, mogliśmy.',
            },
          ],
          blanks: [
            {
              acceptedAnswers: ['poszedłem'],
              baseWordHint: 'pójść (я пошёл — м.р.)',
            },
            {
              acceptedAnswers: ['mogłem'],
              baseWordHint: 'móc (я мог — без ó!)',
            },
            {
              acceptedAnswers: ['zapomniałem'],
              baseWordHint: 'zapomnieć (я забыл — м.р.)',
            },
          ],
        },
        {
          id: 'ex-a1-05-2-4',
          type: 'matching_pairs',
          skill: 'vocabulary',
          difficulty: 1,
          promptRu:
            'Соедините инфинитив с правильной формой женского рода (она / 3 л. ед. ч.) в прошедшем времени:',
          leftColumnLabel: 'Инфинитив',
          rightColumnLabel: 'Форма (ona)',
          grammarTag: 'Czas przeszły wyjątków (ona)',
          explanationRu:
            'iść → szła, pójść → poszła, wziąć → wzięła, móc → mogła, znaleźć → znalazła, jeść → jadła.',
          pairs: [
            {
              id: 'w-1',
              leftText: 'iść (идти)',
              rightText: 'szła',
            },
            {
              id: 'w-2',
              leftText: 'pójść (пойти)',
              rightText: 'poszła',
            },
            {
              id: 'w-3',
              leftText: 'wziąć (взять)',
              rightText: 'wzięła',
            },
            {
              id: 'w-4',
              leftText: 'móc (мочь)',
              rightText: 'mogła',
            },
            {
              id: 'w-5',
              leftText: 'znaleźć (найти)',
              rightText: 'znalazła',
            },
            {
              id: 'w-6',
              leftText: 'jeść (есть)',
              rightText: 'jadła',
            },
          ],
        },
        {
          id: 'ex-a1-05-2-5',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите ошибку в прошедшем времени глагола wziąć у женщины и исправьте её:',
          words: ['Moja', 'siostra', 'wziąła', 'wczoraj', 'zaświadczenie', 'z', 'urzędu', 'pracy.'],
          errorWordIndex: 2,
          acceptedCorrections: ['wzięła'],
          errorHintRu:
            'У глагола wziąć буква «ą» бывает только в мужском роде единственного числа (wziął). Для женщины пишется «ę»: wzięła!',
          grammarTag: 'Błąd: wziąła → wzięła',
          explanationRu:
            'Запоминаем: on wziął, НО ona wzięła, oni wzięli, one wzięły.',
        },
        {
          id: 'ex-a1-05-2-6',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите на польский (от лица мужчины или женщины): «Вчера я не смог / не смогла пойти на работу, потому что у меня не было времени».',
          acceptedAnswers: [
            'Wczoraj nie mogłem pójść do pracy, bo nie miałem czasu.',
            'Wczoraj nie mogłam pójść do pracy, bo nie miałam czasu.',
            'Wczoraj nie mogłem pójść do pracy, ponieważ nie miałem czasu.',
            'Wczoraj nie mogłam pójść do pracy, ponieważ nie miałam czasu.',
            'Wczoraj nie mogłem iść do pracy, bo nie miałem czasu.',
            'Wczoraj nie mogłam iść do pracy, bo nie miałam czasu.',
          ],
          hintTokens: [
            'Wczoraj',
            'nie mogłem',
            'pójść',
            'do pracy,',
            'bo',
            'nie miałem',
            'czasu.',
          ],
          grammarTag: 'nie mogłem pójść + nie miałem czasu (Dopełniacz)',
          explanationRu:
            'nie mogłem/mogłam pójść do pracy + bo nie miałem/miałam czasu (Dopełniacz после отрицания nie!).',
        },
      ],
    },

    // =========================================================================
    // УРОК 6.3: Переезд в Польшу (маркеры времени) + живой диалог
    // =========================================================================
    {
      id: 'les-a1-05-3',
      number: '6.3',
      titlePl: 'Jak przeprowadziliśmy się do Polski? Dwa lata temu i podsumowanie A1',
      titleRu: 'Как мы переехали в Польшу? Маркеры времени и итоги уровня A1',
      estimatedMinutes: 25,
      objectivesRu: [
        'Правильно использовать слово «temu» (назад): dwa lata temu, tydzień temu — ВСЕГДА после срока и без предлога!',
        'Употреблять конструкции «w zeszłym tygodniu / miesiącu / roku» и «przedwczoraj»',
        'Повторить ключевые конструкции A0–A1 (Pan/Pani, падежи, czas przeszły) в одном диалоге о переезде',
      ],
      theory: {
        title: 'Рассказ о прошлом и маркеры времени (... temu, w zeszłym roku)',
        summaryRu:
          'Чтобы свободно рассказать на экзамене или собеседовании о своём переезде в Польшу, о смене работы или об отпуске, достаточно связать глаголы прошедшего времени с правильными указателями времени.',
        keyRules: [
          {
            ruleTitle: '1. Слово TEMU («назад») ставится ПОСЛЕ промежутка времени',
            explanationRu:
              '• Формула: [срок в В.п. или И.п.] + temu (без «w», без «do» и не в начале!).\n• rok temu (год назад), miesiąc temu (месяц назад), tydzień temu (неделю назад), dwa dni temu (два дня назад), trzy lata temu (три года назад — после 2, 3, 4 пишется lata, а после 5+ пишется lat: pięć lat temu!).',
            wrongExample: 'Temu dwa lata przyjechałem w Polskę.',
            correctExample: 'Dwa lata temu przyjechałem do Polski i wynająłem mieszkanie.',
            translationRu: 'Два года назад я приехал в Польшу и снял квартиру.',
          },
          {
            ruleTitle: '2. W zeszłym tygodniu / miesiącu / roku (Miejscownik времени)',
            explanationRu:
              'Для указания на прошлый период используется предлог w + Miejscownik:\n• w zeszłym tygodniu (на прошлой неделе — НЕ «na zeszłej niedziele»!)\n• w zeszłym miesiącu (в прошлом месяце)\n• w zeszłym roku (в прошлом году)\n• wczoraj (вчера), przedwczoraj (позавчера — НЕ «poza wczoraj»!).',
            wrongExample: 'Na zeszłym tygodniu złożyłem wniosek o kartę pobytu.',
            correctExample: 'W zeszłym tygodniu złożyłem wniosek o kartę pobytu w urzędzie.',
            translationRu: 'На прошлой неделе я подал заявление на карту побыта в ужонде.',
          },
        ],
      },
      dialogue: {
        title: 'Rozmowa przy kawie: Jak przeprowadziliście się do Polski?',
        contextRu:
          'Сосед Марек спрашивает Павла, давно ли они с семьёй переехали во Вроцлав и как прошёл первый год в Польше.',
        lines: [
          {
            speaker: 'Marek',
            role: 'npc',
            pl: 'Panie Pawle, a kiedy właściwie przeprowadziliście się Państwo do Wrocławia?',
            ru: 'Пан Павел, а когда, собственно, вы переехали во Вроцлав?',
            pronunciationHint: 'па́-не па́в-ле, а ке́-ды пшэ-про-ва-джи́-ли-щче ще па́нь-ство до вро-цва́-вя?',
            audioUrl: '/audio/mod-a1-05/dlg-1.mp3',
            grammarNote: 'Пане Павел + Państwo + глагол на -liście: уважительное обращение к паре/семье.',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Przyjechaliśmy do Polski dwa lata temu. Najpierw mieszkaliśmy przez miesiąc u znajomych w Warszawie.',
            ru: 'Мы приехали в Польшу два года назад. Сначала мы жили месяц у знакомых в Варшаве.',
            pronunciationHint: 'пшы-е-ха́-ли-щмы до по́ль-ски два ла́-та тэ́-му.',
            audioUrl: '/audio/mod-a1-05/dlg-2.mp3',
            grammarNote: 'dwa lata temu («temu» всегда после срока!); u znajomych (u + Р.п.).',
          },
          {
            speaker: 'Marek',
            role: 'npc',
            pl: 'A jak znalazł Pan tutaj pracę i mieszkanie?',
            ru: 'А как вы нашли здесь работу и квартиру?',
            pronunciationHint: 'а як зна́-лазв пан ту́-тай пра́-цэ и ме-шка́-не?',
            audioUrl: '/audio/mod-a1-05/dlg-3.mp3',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Zacząłem szukać pracy jeszcze przed wyjazdem. W końcu znalazłem dobrą ofertę we Wrocławiu i wynajęliśmy to mieszkanie.',
            ru: 'Я начал искать работу ещё до отъезда. В итоге я нашёл хорошее предложение во Вроцлаве, и мы сняли эту квартиру.',
            pronunciationHint: 'за-чо́-вэм шу́-качь пра́-цы... зна́-лаз-вэм... вы-на-е́-ли-щмы то ме-шка́-не.',
            audioUrl: '/audio/mod-a1-05/dlg-4.mp3',
            grammarNote: 'zacząłem (м.р. ą), ale wynajęliśmy (мн.ч. ę!); znaleźć → znalazłem.',
          },
          {
            speaker: 'Marek',
            role: 'npc',
            pl: 'Czy mieli Państwo na początku dużo kłopotów z językiem polskim?',
            ru: 'Было ли у вас в начале много трудностей с польским языком?',
            pronunciationHint: 'чы ме́-ли па́нь-ство на по-чо́нт-ку ду́-жо кво-по́-туф з ен-зы́-кем по́ль-ским?',
            audioUrl: '/audio/mod-a1-05/dlg-5.mp3',
            grammarNote: 'Państwo mieli (чередование a→e); dużo kłopotów (Р.п. мн.ч.).',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Trochę tak, ale codziennie rozmawialiśmy po polsku i w zeszłym tygodniu złożyłem już wniosek o kartę pobytu bez tłumacza!',
            ru: 'Немного да, но мы каждый день говорили по-польски, и на прошлой неделе я уже подал заявление на карту побыта без переводчика!',
            pronunciationHint: 'в зэ́-швым ты-го́д-ню зво-жы́-вэм юж внё́-сэк о ка́р-тэ по-бы́-ту бэс тву-ма́-ча!',
            audioUrl: '/audio/mod-a1-05/dlg-6.mp3',
            grammarNote: 'w zeszłym tygodniu; złożyłem wniosek o + В.п.; bez tłumacza (bez + Р.п.).',
          },
        ],
      },
      exercises: [
        {
          id: 'ex-a1-05-3-1',
          type: 'multiple_choice',
          skill: 'listening',
          difficulty: 1,
          promptRu:
            'Прослушайте короткий рассказ Елены о её переезде и выберите, что именно произошло на прошлой неделе:',
          audioUrl: '/audio/mod-a1-05/ex-przeprowadzka-story.mp3',
          audioTranscriptPl:
            'Rok temu przeprowadziłam się z Mińska do Gdańska. Na początku nie mówiłam dobrze po polsku, ale dużo się uczyłam. W zeszłym tygodniu poszłam sama do urzędu i bez problemu odebrałam swój numer PESEL.',
          grammarTag: 'Słuchanie: opowiadanie w czasie przeszłym',
          explanationRu:
            'В записи звучит: «W zeszłym tygodniu poszłam sama do urzędu i bez problemu odebrałam swój numer PESEL» — получила номер PESEL без проблем.',
          options: [
            {
              id: 'opt-1',
              text: 'Она сама пошла в ужонд и без проблем получила номер PESEL.',
              isCorrect: true,
              feedbackRu: 'Верно! «poszłam sama do urzędu i bez problemu odebrałam swój numer PESEL».',
            },
            {
              id: 'opt-2',
              text: 'Она только приехала из Минска в Гданьск с переводчиком.',
              isCorrect: false,
              feedbackRu: 'Из Минска в Гданьск она переехала rok temu (год назад), а в ужонд ходила sama (одна).',
            },
            {
              id: 'opt-3',
              text: 'Она забыла паспорт дома и не смогла забрать документ.',
              isCorrect: false,
              feedbackRu: 'Наоборот — «bez problemu odebrałam» (без проблем забрала).',
            },
          ],
        },
        {
          id: 'ex-a1-05-3-2',
          type: 'multiple_choice',
          skill: 'reading',
          difficulty: 1,
          promptRu:
            'Прочитайте сообщение от арендодателя: «Dzień dobry, Panie Piotrze! W zeszłym miesiącu nie dostałem od Pana rachunku za prąd. Czy wysłał Pan już przelew dwa dni temu?» Что хочет узнать арендодатель?',
          grammarTag: 'Czytanie: czas przeszły w e-mailu',
          explanationRu:
            'nie dostałem rachunku = не получил оплату/счёт, czy wysłał Pan już przelew dwa dni temu = отправили ли вы уже перевод два дня назад.',
          options: [
            {
              id: 'opt-1',
              text: 'Отправил ли Пётр перевод за электричество два дня назад (за прошлый месяц оплата не пришла).',
              isCorrect: true,
              feedbackRu: 'Точно! rachunek za prąd = счёт за свет, przelew = банковский перевод.',
            },
            {
              id: 'opt-2',
              text: 'Починил ли Пётр электричество на кухне позавчера.',
              isCorrect: false,
              feedbackRu: 'В письме речь об оплате (rachunek, przelew), а не о ремонте.',
            },
            {
              id: 'opt-3',
              text: 'Переедет ли Пётр в новую квартиру в следующем месяце.',
              isCorrect: false,
              feedbackRu: 'w zeszłym miesiącu = в прошлом месяце.',
            },
          ],
        },
        {
          id: 'ex-a1-05-3-3',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите фразу: «Три года назад мы приехали в Польшу и сразу начали работать».',
          targetSentences: ['Trzy lata temu przyjechaliśmy do Polski i od razu zaczęliśmy pracować.'],
          tokens: [
            'Trzy',
            'lata',
            'temu',
            'przyjechaliśmy',
            'do',
            'Polski',
            'i',
            'od',
            'razu',
            'zaczęliśmy',
            'pracować.',
            'lat',
            'zaczęłam',
          ],
          grammarTag: 'Trzy lata temu + przyjechaliśmy + zaczęliśmy',
          explanationRu:
            'После 2, 3, 4 ставится lata (trzy lata temu), а в 1-м лице мн.ч. муж.-лич. глагол zaczęliśmy пишется через ę.',
        },
        {
          id: 'ex-a1-05-3-4',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите на польский (от лица мужчины или женщины): «На прошлой неделе я снял(а) хорошую квартиру в центре и забыл(а) купить кофе».',
          acceptedAnswers: [
            'W zeszłym tygodniu wynająłem ładne mieszkanie w centrum i zapomniałem kupić kawę.',
            'W zeszłym tygodniu wynajęłam ładne mieszkanie w centrum i zapomniałam kupić kawę.',
            'W zeszłym tygodniu wynająłem dobre mieszkanie w centrum i zapomniałem kupić kawy.',
            'W zeszłym tygodniu wynajęłam dobre mieszkanie w centrum i zapomniałam kupić kawy.',
            'W zeszłym tygodniu wynająłem ładne mieszkanie w centrum i zapomniałem kupić kawy.',
            'W zeszłym tygodniu wynajęłam ładne mieszkanie w centrum i zapomniałam kupić kawę.',
          ],
          hintTokens: [
            'W zeszłym tygodniu',
            'wynająłem',
            'ładne mieszkanie',
            'w centrum',
            'i zapomniałem',
            'kupić kawę.',
          ],
          grammarTag: 'W zeszłym tygodniu + wynająłem/wynajęłam + zapomniałem',
          explanationRu:
            'w zeszłym tygodniu (неделя — tydzień, м.р.!), wynająłem (м.р. ą) / wynajęłam (ж.р. ę), zapomnieć (забыть — не «zamówić»!).',
        },
      ],
    },
  ],

  // ===========================================================================
  // 12 КАРТОЧЕК SRS (МОРФОЛОГИЯ И КОНТЕКСТ В ПРЕДЛОЖЕНИИ)
  // ===========================================================================
  vocabulary: [
    {
      id: 'voc-a1-05-wczoraj',
      pl: 'wczoraj / przedwczoraj',
      ru: 'вчера / позавчера',
      pronunciationHint: 'фчо́-рай / пшэт-фчо́-рай',
      audioUrl: '/audio/mod-a1-05/voc-wczoraj.mp3',
      partOfSpeech: 'adv',
      examples: [
        {
          pl: 'Wczoraj byliśmy w kinie, a przedwczoraj pracowaliśmy w domu.',
          ru: 'Вчера мы были в кино, а позавчера работали дома.',
        },
      ],
      srsPromptSentence: 'Rozmawiałem z nim {{0}} (позавчера — 1 слово), czyli dwa dni temu.',
      srsAcceptedAnswers: ['przedwczoraj'],
      srsBaseHint: 'позавчера (1 слово)',
    },
    {
      id: 'voc-a1-05-temu',
      pl: '... temu (dwa lata temu)',
      ru: '... назад (два года назад)',
      pronunciationHint: 'два ла́-та тэ́-му',
      audioUrl: '/audio/mod-a1-05/voc-temu.mp3',
      partOfSpeech: 'adv',
      governmentHint: 'Слово temu ВСЕГДА ставится ПОСЛЕ срока и без предлога: rok temu, tydzień temu, dwa lata temu.',
      examples: [
        {
          pl: 'Przeprowadziliśmy się do Polski dwa lata temu.',
          ru: 'Мы переехали в Польшу два года назад.',
        },
      ],
      srsPromptSentence: 'Byłem w tym urzędzie tydzień {{0}} (назад — слово после срока).',
      srsAcceptedAnswers: ['temu'],
      srsBaseHint: 'назад (после срока)',
    },
    {
      id: 'voc-a1-05-zeszly',
      pl: 'w zeszłym tygodniu / roku',
      ru: 'на прошлой неделе / в прошлом году',
      pronunciationHint: 'в зэ́-швым ты-го́д-ню / ро́-ку',
      audioUrl: '/audio/mod-a1-05/voc-zeszly.mp3',
      partOfSpeech: 'phrase',
      governmentHint: 'Всегда с предлогом w + Miejscownik: w zeszłym tygodniu, w zeszłym miesiącu, w zeszłym roku.',
      examples: [
        {
          pl: 'W zeszłym tygodniu zaczęliśmy nowy kurs języka polskiego.',
          ru: 'На прошлой неделе мы начали новый курс польского языка.',
        },
      ],
      srsPromptSentence: 'W {{0}} (прошлом — П.п., zeszłym) miesiącu znalazłem nową pracę.',
      srsAcceptedAnswers: ['zeszłym'],
      srsBaseHint: 'прошлый (в прошлом — П.п.)',
    },
    {
      id: 'voc-a1-05-przeprowadzic',
      pl: 'przeprowadzić się',
      ru: 'переехать (сменить место жительства)',
      pronunciationHint: 'пшэ-про-ва́-джичь ще',
      audioUrl: '/audio/mod-a1-05/voc-przeprowadzic.mp3',
      partOfSpeech: 'verb',
      examples: [
        {
          pl: 'W zeszłym roku przeprowadziliśmy się z Białorusi do Gdańska.',
          ru: 'В прошлом году мы переехали из Беларуси в Гданьск.',
        },
      ],
      srsPromptSentence: 'Rok temu {{0}} (мы переехали — муж.-лич., przeprowadziliśmy) się do Polski.',
      srsAcceptedAnswers: ['przeprowadziliśmy'],
      srsBaseHint: 'przeprowadzić się (мы — м.-л.)',
    },
    {
      id: 'voc-a1-05-przyjechac',
      pl: 'przyjechać (przyjechałem / przyjechaliśmy)',
      ru: 'приехать (приехал / мы приехали)',
      pronunciationHint: 'пшы-е́-хачь',
      audioUrl: '/audio/mod-a1-05/voc-przyjechac.mp3',
      partOfSpeech: 'verb',
      examples: [
        {
          pl: 'Przyjechałem pociągiem rano i od razu poszedłem na kawę.',
          ru: 'Я приехал поездом утром и сразу пошёл на кофе.',
        },
      ],
      srsPromptSentence: 'Moja żona {{0}} (приехала — ж.р., przyjechała) do Krakowa w zeszłą sobotę.',
      srsAcceptedAnswers: ['przyjechała'],
      srsBaseHint: 'приехать (она — прош. вр.)',
    },
    {
      id: 'voc-a1-05-wynajac',
      pl: 'wynająć (wynająłem / wynajęliśmy)',
      ru: 'снять / арендовать (квартиру)',
      pronunciationHint: 'вы-на́-ёнчь (вы-на-ё́-вэм / вы-на-е́-ли-щмы)',
      audioUrl: '/audio/mod-a1-05/voc-wynajac.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'wynająć + Biernik (co?): wynająłem mieszkanie / pokój. Чередование ą ↔ ę!',
      examples: [
        {
          pl: 'W końcu wynajęliśmy ciche mieszkanie blisko parku.',
          ru: 'В конце концов мы сняли тихую квартиру рядом с парком.',
        },
      ],
      srsPromptSentence: 'Wczoraj {{0}} (мы сняли — м.-л., wynajęliśmy) duże mieszkanie w centrum.',
      srsAcceptedAnswers: ['wynajęliśmy', 'wynająłem', 'wynajęłam'],
      srsBaseHint: 'wynająć (прош. вр., мы — ę!)',
    },
    {
      id: 'voc-a1-05-znalezc',
      pl: 'znaleźć (znalazłem / znaleźliśmy)',
      ru: 'найти (нашёл / мы нашли)',
      pronunciationHint: 'зна́-лещьч (зна́-лаз-вэм / зна-ле́жь-ли-щмы)',
      audioUrl: '/audio/mod-a1-05/voc-znalezc.mp3',
      partOfSpeech: 'verb',
      examples: [
        {
          pl: 'Szukałem długo kluczy i w końcu znalazłem je pod stołem.',
          ru: 'Я долго искал ключи и в итоге нашёл их под столом.',
        },
      ],
      srsPromptSentence: 'Bardzo się cieszę, bo w końcu {{0}} (я нашёл / нашла) dobrą pracę.',
      srsAcceptedAnswers: ['znalazłem', 'znalazłam'],
      srsBaseHint: 'znaleźć (я нашёл / нашла)',
    },
    {
      id: 'voc-a1-05-zaczac',
      pl: 'zacząć (zacząłem / zaczęła)',
      ru: 'начать (начал / начала)',
      pronunciationHint: 'за́-чончь (за-чо́-вэм / за-чэ́-ва)',
      audioUrl: '/audio/mod-a1-05/voc-zaczac.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'Буква ą только в м.р. ед.ч. (zacząłem, zaczął), иначе ę (zaczęła, zaczęliśmy).',
      examples: [
        {
          pl: 'Kiedy zacząłeś uczyć się języka polskiego?',
          ru: 'Когда ты начал учить польский язык?',
        },
      ],
      srsPromptSentence: 'Moja córka {{0}} (начала — ж.р., zaczęła) chodzić do polskiej szkoły we wrześniu.',
      srsAcceptedAnswers: ['zaczęła'],
      srsBaseHint: 'zacząć (она начала)',
    },
    {
      id: 'voc-a1-05-wziac',
      pl: 'wziąć (wziąłem / wzięła)',
      ru: 'взять (взял / взяла)',
      pronunciationHint: 'вжёнчь (вжё́-вэм / вжэ́-ва)',
      audioUrl: '/audio/mod-a1-05/voc-wziac.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'Обратите внимание: NIE «wziąść» и NIE «wziąła»! Правильно: wziąć → wziąłem / wzięła.',
      examples: [
        {
          pl: 'Czy wziąłeś paszport i wniosek do urzędu?',
          ru: 'Ты взял паспорт и заявление в ужонд?',
        },
      ],
      srsPromptSentence: 'Anna {{0}} (взяла — ж.р., через ę!) paragon i wyszła ze sklepu.',
      srsAcceptedAnswers: ['wzięła'],
      srsBaseHint: 'wziąć (она взяла — через ę)',
    },
    {
      id: 'voc-a1-05-moc',
      pl: 'móc (mogłem / mógł / mogliśmy)',
      ru: 'мочь (мог / мы могли)',
      pronunciationHint: 'муц (мо́г-вэм / мугв / мо-гли́-щмы)',
      audioUrl: '/audio/mod-a1-05/voc-moc.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'Пишется móc / mógł (ó), но в остальных формах прошедшего времени — o (mogłem, mogła, mogliśmy).',
      examples: [
        {
          pl: 'Przepraszam, ale wczoraj nie mogłem zadzwonić.',
          ru: 'Извините, но вчера я не смог позвонить.',
        },
      ],
      srsPromptSentence: 'Niestety nie {{0}} (мы смогли — м.-л., mogliśmy) przyjść wczoraj na spotkanie.',
      srsAcceptedAnswers: ['mogliśmy', 'mogłem', 'mogłam'],
      srsBaseHint: 'móc (прош. вр., без ó!)',
    },
    {
      id: 'voc-a1-05-zapomniec',
      pl: 'zapomnieć (zapomniałem / zapomniała)',
      ru: 'забыть (НЕ «запомнить»!)',
      pronunciationHint: 'за-по́м-нечь (за-по́м-ня-вэм)',
      audioUrl: '/audio/mod-a1-05/voc-zapomniec.mp3',
      partOfSpeech: 'verb',
      falseFriendWarning: 'Ложный друг! По-польски «zapomnieć» = ЗАБЫТЬ (zapomniałem + o kimś / czegoś), а «запомнить» = zapamiętać!',
      examples: [
        {
          pl: 'Niestety zapomniałem dokumentów w domu.',
          ru: 'К сожалению, я забыл документы дома.',
        },
      ],
      srsPromptSentence: 'Przepraszam, {{0}} (я забыл / забыла) dzisiaj kluczy do biura!',
      srsAcceptedAnswers: ['zapomniałem', 'zapomniałam'],
      srsBaseHint: 'zapomnieć (я забыл / забыла)',
    },
    {
      id: 'voc-a1-05-zlozyc',
      pl: 'złożyć wniosek (złożyłem / złożyłam)',
      ru: 'подать заявление (подал / подала)',
      pronunciationHint: 'зво́-жычь внё́-сэк',
      audioUrl: '/audio/mod-a1-05/voc-zlozyc.mp3',
      partOfSpeech: 'phrase',
      examples: [
        {
          pl: 'W zeszłym tygodniu złożyłem wniosek o kartę pobytu.',
          ru: 'На прошлой неделе я подал заявление на карту побыта.',
        },
      ],
      srsPromptSentence: 'Dwa tygodnie temu {{0}} (я подал / подала) komplet dokumentów w urzędzie.',
      srsAcceptedAnswers: ['złożyłem', 'złożyłam'],
      srsBaseHint: 'złożyć (я подал / подала)',
    },
  ],

  // ===========================================================================
  // ПРАКТИЧЕСКАЯ МИССИЯ 6: РАССКАЗ О ПЕРЕЕЗДЕ В ПОЛЬШУ И СОБЕСЕДОВАНИЕ
  // ===========================================================================
  quest: {
    id: 'quest-a1-05',
    title: 'Миссия 6: Рассказ о переезде в Польшу (подготовка к собеседованию A1)',
    descriptionRu:
      'Ответьте на вопросы инспектора и нового знакомого о том, когда вы приехали в Польшу, как нашли жильё и что сделали на прошлой неделе.',
    locationName: 'Urząd i Kawiarnia • Rozmowa o przeprowadzce',
    completionTitleRu: 'Миссия выполнена: Вы уверенно говорите о прошлом по-польски!',
    completionMessageRu:
      'Вы рассказали о переезде без калек вроде «ja był» и «temu dwa lata», грамотно применили wziąć/wynająć/znaleźć и готовы к рубежному экзамену A1!',
    steps: [
      {
        id: 'q-a1-05-step-1',
        stepTitle: 'Шаг 1 из 3: Когда вы приехали в Польшу? (dwa lata temu)',
        situationRu:
          'На встрече HR-менеджер спрашивает вас, когда вы переехали в Польшу и где раньше работали.',
        npcSpeaker: 'Rekruterka (HR-специалист)',
        npcLinePl: 'Dzień dobry! Kiedy przyjechał Pan do Polski i gdzie Pan wcześniej pracował?',
        npcAudioUrl: '/audio/mod-a1-05/quest-npc-1.mp3',
        exercise: {
          id: 'ex-q-a1-05-1',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Ответьте: «Я приехал в Польшу два года назад, а раньше я работал в Минске».',
          targetSentences: ['Przyjechałem do Polski dwa lata temu, a wcześniej pracowałem w Mińsku.'],
          tokens: [
            'Przyjechałem',
            'do',
            'Polski',
            'dwa',
            'lata',
            'temu,',
            'a',
            'wcześniej',
            'pracowałem',
            'w',
            'Mińsku.',
            'temu',
            'pracował',
          ],
          grammarTag: 'Quest: Przyjechałem + dwa lata temu + pracowałem',
          explanationRu:
            'У глаголов обязательны личные окончания -łem (przyjechałem, pracowałem), а temu стоит после dwa lata.',
        },
      },
      {
        id: 'q-a1-05-step-2',
        stepTitle: 'Шаг 2 из 3: Что вы сделали на прошлой неделе?',
        situationRu:
          'Собеседник уточняет, как прошли ваши первые дела с квартирой и документами на прошлой неделе.',
        npcSpeaker: 'Rekruterka (HR-специалист)',
        npcLinePl: 'Rozumiem! A co udało się Panu załatwić w zeszłym tygodniu?',
        npcAudioUrl: '/audio/mod-a1-05/quest-npc-2.mp3',
        exercise: {
          id: 'ex-q-a1-05-2',
          type: 'cloze_input',
          skill: 'writing',
          difficulty: 2,
          promptRu:
            'Дополните рассказ (от мужского или женского лица): «На прошлой неделе я снял(а) квартиру (wynająć), подал(а) заявление на PESEL (złożyć) и начал(а) ходить на курсы (zacząć)»:',
          sentenceTemplate:
            'W zeszłym tygodniu {{0}} (wynająć) mieszkanie, {{1}} (złożyć) wniosek o numer PESEL i {{2}} (zacząć) chodzić na kurs polskiego.',
          grammarTag: 'Quest: wynająłem / złożyłem / zacząłem (ą vs ę)',
          explanationRu:
            'М.р.: wynająłem, złożyłem, zacząłem. Ж.р.: wynajęłam, złożyłam, zaczęłam.',
          blanks: [
            {
              acceptedAnswers: ['wynająłem', 'wynajęłam'],
              baseWordHint: 'wynająć (я снял / сняла)',
            },
            {
              acceptedAnswers: ['złożyłem', 'złożyłam'],
              baseWordHint: 'złożyć (я подал / подала)',
            },
            {
              acceptedAnswers: ['zacząłem', 'zaczęłam'],
              baseWordHint: 'zacząć (я начал / начала)',
            },
          ],
        },
      },
      {
        id: 'q-a1-05-step-3',
        stepTitle: 'Шаг 3 из 3: Поиски и случайность в ужонде',
        situationRu:
          'По дороге домой вы рассказываете другу о вчерашнем визите в ужонд.',
        exercise: {
          id: 'ex-q-a1-05-3',
          type: 'free_translation',
          skill: 'speaking',
          difficulty: 3,
          promptRu:
            'Переведите на польский: «Вчера я пошёл (или пошла) в ужонд, но забыл(а) паспорт дома».',
          acceptedAnswers: [
            'Wczoraj poszedłem do urzędu, ale zapomniałem paszportu w domu.',
            'Wczoraj poszłam do urzędu, ale zapomniałam paszportu w domu.',
            'Wczoraj poszedłem do urzędu, ale zapomniałem paszport w domu.',
            'Wczoraj poszłam do urzędu, ale zapomniałam paszport w domu.',
          ],
          hintTokens: [
            'Wczoraj',
            'poszedłem',
            'do urzędu,',
            'ale',
            'zapomniałem',
            'paszportu',
            'w domu.',
          ],
          grammarTag: 'Quest: poszedłem/poszłam + zapomniałem + w domu',
          explanationRu:
            'pójść → poszedłem (м.р.) / poszłam (ж.р.); zapomnieć = забыть (с Р.п. paszportu); дома = w domu.',
        },
      },
    ],
  },

  // ===========================================================================
  // РУБЕЖНЫЙ ЭКЗАМЕН УРОВНЯ A1 (МОДУЛЬ 6 + СИНТЕЗ A0–A1, 8 ЗАДАНИЙ, ПОРОГ 80%)
  // ===========================================================================
  finalTest: {
    id: 'test-a1-05',
    passingScorePercent: 80,
    exercises: [
      {
        id: 'test-a1-05-1',
        type: 'multiple_choice',
        skill: 'grammar',
        difficulty: 1,
        promptRu: 'Выберите предложение БЕЗ ошибок в прошедшем времени (мн. ч. и женский род):',
        grammarTag: 'Egzamin A1: czas przeszły (rodzaje)',
        explanationRu:
          'Państwo / смешанная группа = mieli, dziewczyny = wzięły, wczoraj = byłam w domu.',
        options: [
          {
            id: 'opt-1',
            text: 'Wczoraj byłam w domu, a koledzy mieli spotkanie i wzięli dokumenty.',
            isCorrect: true,
            feedbackRu: 'Безупречно! byłam (1 л. ж.р.), mieli (a→e), wzięli (ą→ę).',
          },
          {
            id: 'opt-2',
            text: 'Wczoraj była w domie, a koledzy miałli spotkanie i wziąli dokumenty.',
            isCorrect: false,
            feedbackRu: 'Ошибки: нужно byłam w domu, mieli и wzięli.',
          },
        ],
      },
      {
        id: 'test-a1-05-2',
        type: 'cloze_input',
        skill: 'grammar',
        difficulty: 2,
        promptRu:
          'Поставьте глаголы в прошедшее время (рассказывает мужчина):',
        sentenceTemplate:
          'Rano {{0}} (iść — м.р.) szybko na przystanek, ale niestety nie {{1}} (móc — м.р.) kupić biletu, bo {{2}} (zapomnieć — м.р.) portfela.',
        grammarTag: 'Egzamin A1: szedłem, mogłem, zapomniałem',
        explanationRu:
          'iść (1 л. м.р.) = szedłem; móc = mogłem (без ó); zapomnieć = zapomniałem (+ Р.п. portfela).',
        blanks: [
          {
            acceptedAnswers: ['szedłem'],
            baseWordHint: 'iść (я шёл — м.р.)',
          },
          {
            acceptedAnswers: ['mogłem'],
            baseWordHint: 'móc (я мог — м.р.)',
          },
          {
            acceptedAnswers: ['zapomniałem'],
            baseWordHint: 'zapomnieć (я забыл — м.р.)',
          },
        ],
      },
      {
        id: 'test-a1-05-3',
        type: 'cloze_input',
        skill: 'writing',
        difficulty: 2,
        promptRu:
          'Синтез A1 (предлоги и падежи): вставьте правильные формы существительных в родительном, творительном и предложном падежах:',
        sentenceTemplate:
          'Z zawodu jestem {{0}} (programista — кем? Тв.п.), pracuję we {{1}} (Wrocław — где? П.п.), ale dzisiaj nie mam {{2}} (czas — нет чего? Р.п.).',
        grammarTag: 'Egzamin A1 (синтез): Narzędnik + Miejscownik + Dopełniacz',
        explanationRu:
          'jestem programistą (Narzędnik), we Wrocławiu (Miejscownik + we), nie mam czasu (Dopełniacz после nie).',
        blanks: [
          {
            acceptedAnswers: ['programistą'],
            baseWordHint: 'programista (Тв.п.)',
          },
          {
            acceptedAnswers: ['Wrocławiu', 'wrocławiu'],
            baseWordHint: 'Wrocław (П.п.)',
          },
          {
            acceptedAnswers: ['czasu'],
            baseWordHint: 'czas (Р.п. после nie)',
          },
        ],
      },
      {
        id: 'test-a1-05-4',
        type: 'multiple_choice',
        skill: 'vocabulary',
        difficulty: 1,
        promptRu:
          'Как перевести на польский фразу «два года назад на прошлой неделе мы встретились с врачом»?',
        grammarTag: 'Egzamin A1: dwa lata temu / w zeszłym tygodniu',
        explanationRu:
          '«два года назад» = dwa lata temu, «на прошлой неделе» = w zeszłym tygodniu.',
        options: [
          {
            id: 'opt-1',
            text: 'dwa lata temu / w zeszłym tygodniu',
            isCorrect: true,
            feedbackRu: 'Верно! temu стоит после dwa lata, а tydzień — мужского рода (w zeszłym tygodniu).',
          },
          {
            id: 'opt-2',
            text: 'temu dwa lat / na zeszłej tygodni',
            isCorrect: false,
            feedbackRu: 'Две кальки: «temu» всегда ПОСЛЕ срока, и правильно «w zeszłym tygodniu».',
          },
        ],
      },
      {
        id: 'test-a1-05-5',
        type: 'error_detector',
        skill: 'grammar',
        difficulty: 2,
        promptRu:
          'Срез A0–A1 (вежливость и глагол): найдите типичную восточнославянскую ошибку и исправьте её:',
        words: ['Przepraszam,', 'czy', 'wy', 'wiecie', 'Panie', 'Marku,', 'którą', 'mamy', 'godzinę?'],
        errorWordIndex: 2,
        acceptedCorrections: ['Pan'],
        errorHintRu:
          'К одному человеку (Пану Мареку) нельзя обращаться на «wy»! Здесь вежливое «Pan» + 3 л. ед.ч. (или в предложении ошибка начинается с «wy»).',
        grammarTag: 'Egzamin A1: ошибка кальки «wy» вместо Pan',
        explanationRu:
          'Вежливое обращение к одному собеседнику — только Pan / Pani (без «wy»!).',
      },
      {
        id: 'test-a1-05-6',
        type: 'word_bank',
        skill: 'speaking',
        difficulty: 2,
        promptRu:
          'Соберите фразу: «Вчера она пошла на почту, взяла посылку и вернулась домой на автобусе».',
        targetSentences: ['Wczoraj poszła na pocztę, wzięła paczkę i wróciła do domu autobusem.'],
        tokens: [
          'Wczoraj',
          'poszła',
          'na',
          'pocztę,',
          'wzięła',
          'paczkę',
          'i',
          'wróciła',
          'do',
          'domu',
          'autobusem.',
          'wziąła',
          'do poczty,',
        ],
        grammarTag: 'Egzamin A1: poszła na pocztę + wzięła + autobusem',
        explanationRu:
          'на почту = na pocztę, взяла = wzięła (через ę), домой = do domu, на автобусе = autobusem (без предлога).',
      },
      {
        id: 'test-a1-05-7',
        type: 'multiple_choice',
        skill: 'listening',
        difficulty: 2,
        promptRu:
          'Аудирование A1: прослушайте диалог на стойке информации и отметьте, что сделал пассажир и куда он едет:',
        audioUrl: '/audio/mod-a1-05/ex-exam-a1-audio.mp3',
        audioTranscriptPl:
          'Pięć minut temu kupiłem w automacie bilet normalny do Poznania, ale zapomniałem zapytać, z którego peronu odjeżdża pociąg. Czy może mi Pani powiedzieć? — Oczywiście, z peronu drugiego, tor czwarty.',
        grammarTag: 'Egzamin A1: rozumienie ze słuchu (czas przeszły + PKP)',
        explanationRu:
          'Пассажир сказал: «Pięć minut temu kupiłem... bilet normalny do Poznania», а диспетчер ответила: «z peronu drugiego, tor czwarty».',
        options: [
          {
            id: 'opt-1',
            text: 'Он 5 минут назад купил полный билет до Познани; поезд отправляется со 2-го перрона, 4-й путь.',
            isCorrect: true,
            feedbackRu: 'Браво! Вы без труда поняли время, билет, направление и номер перрона с путём.',
          },
          {
            id: 'opt-2',
            text: 'Он забыл купить билет на поезд до Вроцлава и должен подойти в кассу на 4-м перроне.',
            isCorrect: false,
            feedbackRu: 'Он już kupił bilet (уже купил билет в автомате), а забыл только спросить про перрон (zapomniałem zapytać).',
          },
          {
            id: 'opt-3',
            text: 'Он купил льготный билет 15 минут назад; поезд ушёл со 2-го пути 4-го перрона.',
            isCorrect: false,
            feedbackRu: 'Было «pięć minut temu», «bilet normalny» и «z peronu drugiego, tor czwarty».',
          },
        ],
      },
      {
        id: 'test-a1-05-8',
        type: 'free_translation',
        skill: 'writing',
        difficulty: 3,
        promptRu:
          'Финальное задание уровня A1: переведите на польский: «Месяц назад мы приехали в Польшу, нашли хорошую квартиру и уже начали учиться по-польски».',
        acceptedAnswers: [
          'Miesiąc temu przyjechaliśmy do Polski, znaleźliśmy dobre mieszkanie i już zaczęliśmy uczyć się po polsku.',
          'Miesiąc temu przyjechaliśmy do Polski, znaleźliśmy ładne mieszkanie i już zaczęliśmy uczyć się po polsku.',
          'Miesiąc temu przyjechałyśmy do Polski, znalazłyśmy dobre mieszkanie i już zaczęłyśmy uczyć się po polsku.',
          'Miesiąc temu przyjechaliśmy do Polski, znaleźliśmy dobre mieszkanie i zaczęliśmy już uczyć się po polsku.',
        ],
        hintTokens: [
          'Miesiąc temu',
          'przyjechaliśmy',
          'do Polski,',
          'znaleźliśmy',
          'dobre mieszkanie',
          'i już zaczęliśmy',
          'uczyć się po polsku.',
        ],
        grammarTag: 'Cumulative A1 Production: czas przeszły + do Polski + po polsku',
        explanationRu:
          'Miesiąc temu (temu в конце!) + przyjechaliśmy do Polski + znaleźliśmy (ź!) + zaczęliśmy uczyć się po polsku.',
      },
    ],
  },

  errorClinic: [
    {
      tag: 'ERR_MISSING_COPULA_BYC',
      title: 'Пропуск личных окончаний в прошлом (-łem/-łam/-liśmy)',
      wrongPl: 'Wczoraj ja pracował, a potem my byli w sklepie.',
      correctPl: 'Wczoraj pracowałem (ж.р.: pracowałam), a potem byliśmy w sklepie.',
      explanationRu:
        'В польском языке окончания лица -em/-am/-eś/-aś/-śmy/-ście приклеиваются прямо к глаголу. Без них форма «pracował» относится только к 3-му лицу (он).',
    },
    {
      tag: 'ERR_MESKOOSOBOWY',
      title: 'Чередования a↔e и ą↔ę: miał/mieli и wziął/wzięła',
      wrongPl: 'Ona wziąła dokumenty, a oni miałli mało czasu.',
      correctPl: 'Ona wzięła dokumenty, a oni mieli mało czasu.',
      explanationRu:
        'Буква «ą» у глаголов wziąć/zacząć/wynająć пишется только в муж. роде ед. ч. (wziął). В мн. ч. муж.-лич. гласные меняются: mieliśmy/mieli, wzięliśmy/wzięli.',
    },
    {
      tag: 'ERR_FALSE_FRIEND',
      title: '«Temu» («назад») и «zapomnieć» («забыть»)',
      wrongPl: 'Temu rok zapomniałem kupić kawę — zapamiętałem portfel w domu!',
      correctPl: 'Rok temu nie zapomniałem kupić kawy, tylko zapomniałem portfela w domu!',
      explanationRu:
        'Слово «temu» всегда ставится ПОСЛЕ срока (rok temu, dwa lata temu). «Zapomnieć» означает ЗАБЫТЬ (а «запомнить» по-польски = zapamiętać).',
    },
    {
      tag: 'ERR_VERB_GOV',
      title: 'Ударение на 3-й слог и раздельное «się»',
      wrongPl: 'Wczoraj uczyłemsię i rozmawiali-ŚMY po polsku.',
      correctPl: 'Wczoraj uczyłem się i roz-ma-WIA-li-śmy po polsku.',
      explanationRu:
        'Частица się всегда пишется отдельно, а в формах на -śmy/-ście ударение не сдвигается на конец слова — оно падает на 3-й слог с конца (by-LI-śmy → БЫ-ли-шмы, ro-BI-li-śmy).',
    },
  ],
};
