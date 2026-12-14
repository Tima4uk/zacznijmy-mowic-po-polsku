import { CourseModule } from '@/types/curriculum';

export const MODULE_A2_01: CourseModule = {
  id: 'mod-a2-01',
  releaseNumber: 7,
  level: 'A2',
  titlePl: 'Plany i rezultaty: Aspekt czasownika i Czas przyszły',
  titleRu: 'Планы и результат: Вид глагола и Будущее время',
  subtitleRu:
    'Переходим на уровень A2: учимся различать процесс и результат (aspekt niedokonany vs dokonany), строить простое и составное будущее время (zrobię vs będę robić / będę robił), использовать „za + czas”, условное „Jeżeli..., to...”, регистр Formalnie/Nieformalnie и двойное отрицание „nikt nie + Dopełniacz”.',
  estimatedHours: 4.5,
  learningGoalsRu: [
    'Точно выбирать вид глагола по маркерам ситуации: процесс/привычка (Jak długo? Jak często? codziennie) → niedokonany vs завершённый результат (już, w końcu, wreszcie, raz) → dokonany.',
    'Свободно использовать обе формы будущего времени: составную для процесса (będę robić / będę robił(-ła)) и простую для результата (zrobię, wezmę, pójdę, pojadę) — никогда не смешивая «będę + сов. вид».',
    'Планировать сроки на неделю через «za + Biernik» (za godzinę, za dwa dni, za tydzień) и условия «Jeżeli..., to...».',
    'Соблюдать вежливое согласование во множественном числе (Państwo będą, Panie będą) и правильно строить отрицание «nikt nie + Dopełniacz» (Nikt nie napisał raportu).',
  ],
  lessons: [
    // =========================================================================
    // УРОК 7.1: Вид глагола (Aspekt niedokonany vs dokonany)
    // =========================================================================
    {
      id: 'les-a2-01-1',
      number: '7.1',
      titlePl: 'Robić czy zrobić? Aspekt niedokonany i dokonany w praktyce',
      titleRu: 'Процесс или результат? Несовершенный и совершенный вид в польском языке',
      estimatedMinutes: 11,
      objectivesRu: [
        'Запомнить 10 самых нужных видовых пар (robić/zrobić, brać/wziąć, pisać/napisać, uczyć się/nauczyć się и др.)',
        'Уверенно выбирать вид по словам-подсказкам: zawsze / długo / często vs już / w końcu / wreszcie',
        'Понимать, что у совершенного вида НЕТ настоящего времени (jego forma typu «zrobię» oznacza przyszłość!)',
      ],
      theory: {
        title: 'Вид глагола (Aspekt): процесс vs результат',
        summaryRu:
          'Как и в русском языке, польские глаголы почти всегда живут парами: niedokonany (отвечает на pytanie: co robić? — процесс, регулярность, длительность) и dokonany (co zrobić? — единичный завершённый результат). Главное отличие: у глаголов совершенного вида вообще НЕТ настоящего времени — их форма с личным окончанием zawsze означает БУДУЩЕЕ (zrobię = сделаю, kupię = куплю)!',
        keyRules: [
          {
            ruleTitle: '1. Маркеры выбора вида в тексте и речи',
            explanationRu:
              '• Niedokonany (процесс / привычка): jak długo?, jak często?, zawsze, często, codziennie, zwykle, cały dzień, teraz (robimy, piszę, uczyłem się).\n• Dokonany (результат / факт): już, w końcu, wreszcie, nagle, raz, od razu, udało się (zrobiłem, w końcu napisałam, zaraz kupię).',
            wrongExample: 'Codziennie w pracy zrobiłem raport i w końcu pisałem maila.',
            correctExample: 'Codziennie w pracy robiłem raport, a w końcu napisałem ważnego maila.',
            translationRu: 'Каждый день на работе я делал отчёт, а в конце концов написал важное письмо.',
          },
          {
            ruleTitle: '2. Важные непарные по корню и чередования в парах',
            explanationRu:
              'Не все пары отличаются только приставкой! Запомните 4 частые «особые» пары уровня A2:\n• brać → wziąć (беру → возьму/взял)\n• oglądać → obejrzeć (смотрю → посмотрю)\n• odpoczywać → odpocząć (отдыхаю → отдохну)\n• mówić → powiedzieć (говорю → скажу).',
            wrongExample: 'Wczoraj wreszcie brałem urlop i oglądałem cały film do końca.',
            correctExample: 'Wczoraj wreszcie wziąłem urlop i obejrzałem cały film do końca.',
            translationRu: 'Вчера я наконец взял отпуск и досмотрел весь фильм до конца.',
          },
        ],
        table: {
          headers: ['Niedokonany (процесс)', 'Dokonany (результат)', 'Перевод и пример результата'],
          rows: [
            ['robić (robię)', 'zrobić (zrobię)', 'сделать: Już to zrobiłem.'],
            ['czytać (czytam)', 'przeczytać (przeczytam)', 'прочитать: Przeczytałam umowę.'],
            ['pisać (piszę)', 'napisać (napiszę)', 'написать: Napiszę do Pana jutro.'],
            ['brać (biorę)', 'wziąć (wezmę!)', 'взять: Wezmę ten dokument.'],
            ['kupować (kupuję)', 'kupić (kupię)', 'купить: Kupiliśmy nowy router.'],
            ['uczyć się', 'nauczyć się', 'научиться / выучить: Nauczyłem się tego.'],
            ['oglądać (oglądam)', 'obejrzeć (obejrzę)', 'посмотреть: Obejrzałem mieszkanie.'],
            ['odpoczywać', 'odpocząć (odpocznę)', 'отдохнуть: W weekend odpocznę.'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a2-01-1-1',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Выберите верный вид глагола в предложении с маркером привычки («często»):',
          grammarTag: 'Aspekt: codziennie / często -> niedokonany',
          explanationRu:
            'Маркер «często» (часто) указывает на регулярное повторяющееся действие, поэтому нужен niedokonany — «czytam» или «czytałem».',
          options: [
            {
              id: 'opt-1',
              text: 'Wieczorem często czytam artykuły po polsku, żeby lepiej znać język.',
              isCorrect: true,
              feedbackRu: 'Верно! Частое/регулярное действие — zawsze aspekt niedokonany (czytam).',
            },
            {
              id: 'opt-2',
              text: 'Wieczorem często przeczytam artykuły po polsku, żeby lepiej znać język.',
              isCorrect: false,
              feedbackRu: 'Осторожно: «przeczytam» — это однократный результат в будущем («прочитаю один раз»), с «często» это звучит неестественно.',
            },
            {
              id: 'opt-3',
              text: 'Wieczorem często przeczytałem artykuły po polsku, żeby lepiej znać język.',
              isCorrect: false,
              feedbackRu: '«Przeczytałem» обозначает завершённый факт (w końcu przeczytałem), а не регулярную привычку.',
            },
          ],
        },
        {
          id: 'ex-a2-01-1-2',
          type: 'matching_pairs',
          skill: 'vocabulary',
          difficulty: 1,
          promptRu: 'Соедините глагол процесса (niedokonany) с его парой результата (dokonany):',
          leftColumnLabel: 'Niedokonany (процесс)',
          rightColumnLabel: 'Dokonany (результат)',
          grammarTag: 'Pary aspektowe (брак/смотреть/отдыхать)',
          explanationRu:
            'brać ↔ wziąć, oglądać ↔ obejrzeć, odpoczywać ↔ odpocząć, kupować ↔ kupić.',
          pairs: [
            { id: 'p1', leftText: 'brać', rightText: 'wziąć' },
            { id: 'p2', leftText: 'oglądać', rightText: 'obejrzeć' },
            { id: 'p3', leftText: 'odpoczywać', rightText: 'odpocząć' },
            { id: 'p4', leftText: 'kupować', rightText: 'kupić' },
          ],
        },
        {
          id: 'ex-a2-01-1-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Вставьте нужную форму прошедшего времени (мужской род), опираясь на маркеры «cały wieczór» (процесс) и «wreszcie» (результат):',
          sentenceTemplate:
            'Wczoraj cały wieczór {{0}} (pisać — процесс) CV, ale wreszcie {{1}} (napisać — результат) je i wysłałem do firmy.',
          grammarTag: 'Aspekt w czasie przeszłym: cały wieczór vs wreszcie',
          explanationRu:
            'cały wieczór (длительность) → pisałem (niedokonany); wreszcie (наконец-то завершено!) → napisałem (dokonany).',
          blanks: [
            {
              acceptedAnswers: ['pisałem'],
              baseWordHint: 'pisać (процесс, я м.р.)',
            },
            {
              acceptedAnswers: ['napisałem'],
              baseWordHint: 'napisać (результат, я м.р.)',
            },
          ],
        },
        {
          id: 'ex-a2-01-1-4',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите глагол неверного вида после слова «w końcu» («в конце концов») и напишите правильную форму:',
          words: ['Długo', 'szukałam', 'dobrego', 'kursu', 'i', 'w', 'końcu', 'uczyłam', 'się', 'mówić', 'płynnie.'],
          errorWordIndex: 7,
          acceptedCorrections: ['nauczyłam'],
          errorHintRu:
            'После «w końcu» нужен завершённый результат («научилась» = nauczyłam się), а «uczyłam się» означает лишь сам процесс учёбы.',
          grammarTag: 'Aspekt: uczyć się vs nauczyć się',
          explanationRu:
            'uczyć się = учиться (процесс), nauczyć się = научиться / выучить (результат после «w końcu»).',
        },
        {
          id: 'ex-a2-01-1-5',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите фразу: «Я уже взял договор и в конце концов прочитал все условия».',
          targetSentences: ['Wziąłem już umowę i w końcu przeczytałem wszystkie warunki.'],
          tokens: [
            'Wziąłem',
            'już',
            'umowę',
            'i',
            'w',
            'końcu',
            'przeczytałem',
            'wszystkie',
            'warunki.',
            'brałem',
            'czytałem',
          ],
          grammarTag: 'Aspekt dokonany: wziąłem + przeczytałem',
          explanationRu:
            'Маркеры «już» и «w końcu» требуют совершенного вида: wziąłem (взял) и przeczytałem (прочитал).',
        },
        {
          id: 'ex-a2-01-1-6',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите (от мужского или женского лица): «Вчера я долго смотрел фильмы, но в конце концов отдохнул».',
          acceptedAnswers: [
            'Wczoraj długo oglądałem filmy, ale w końcu odpocząłem.',
            'Wczoraj długo oglądałam filmy, ale w końcu odpoczęłam.',
            'Wczoraj długo oglądałem filmy, ale wreszcie odpocząłem.',
            'Wczoraj długo oglądałam filmy, ale wreszcie odpoczęłam.',
          ],
          hintTokens: [
            'Wczoraj długo',
            'oglądałem / oglądałam',
            'filmy,',
            'ale w końcu',
            'odpocząłem / odpoczęłam.',
          ],
          grammarTag: 'Aspekt: długo oglądałem vs w końcu odpocząłem',
          explanationRu:
            'długo → niedokonany (oglądałem/-łam), w końcu → dokonany (odpocząłem / odpoczęłam — в ж.р. ą меняется на ę!).',
        },
      ],
    },

    // =========================================================================
    // УРОК 7.2: Будущее время, «za + czas», «Jeżeli..., to...» и «nikt nie + D»
    // =========================================================================
    {
      id: 'les-a2-01-2',
      number: '7.2',
      titlePl: 'Będę robić czy zrobię? Czas przyszły, „za tydzień” i „nikt nie + Dopełniacz”',
      titleRu: 'Будущее время (простое и составное), сроки через «za» и отрицание с «nikt»',
      estimatedMinutes: 11,
      objectivesRu: [
        'Освоить матрицу глагола BYĆ в будущем времени (będę, będziesz, będzie, będziemy, będziecie, będą)',
        'Понимать две равноправные формы составного будущего (będę robić = będę robił/robiła) и запрет на «będę + сов. вид»',
        'Использовать сроки «za + Biernik» (za tydzień, za godzinę), условное «Jeżeli..., to...», вежливое Państwo będą и «Nikt nie + Dopełniacz»',
      ],
      theory: {
        title: 'Как работает польское будущее время (Czas przyszły)',
        summaryRu:
          'В польском языке два будущих времени — ровно как в русском, но с двумя ловушками. Во-первых, составное будущее образуется ТОЛЬКО от глаголов несовершенного вида, причём поляки говорят и «będę pracować» (как в русском), и «będę pracował / pracowała» (с -ł-формой!). Во-вторых, никогда нельзя соединять «będę» с совершенным видом («będę zrobić» — грубая ошибка!).',
        keyRules: [
          {
            ruleTitle: '1. Czas przyszły złożony (процесс): będę + инфинитив ИЛИ będę + -ł/-ła/-li',
            explanationRu:
              'Обе формы абсолютно правильны и взаимозаменяемы (разговорный чаще выбирает -ł/-ła):\n• ja będę pracować = ja będę pracował / pracowała\n• ty będziesz mieszkać = ty będziesz mieszkał / mieszkała\n• my będziemy rozmawiać = my będziemy rozmawiali / rozmawiały\n• Państwo będą czekali / Państwo będą czekać (муж.-лич. согласование!), но Panie będą czekały!',
            wrongExample: 'Jutro będę zrobić ten projekt i Państwo będą zadowolone.',
            correctExample: 'Jutro zrobię ten projekt (или będę robił cały dzień), a Państwo będą zadowoleni.',
            translationRu: 'Завтра я сделаю этот проект (или буду делать целый день), а вы (Państwo) будете довольны.',
          },
          {
            ruleTitle: '2. Сроки «za + Biernik» и двойное отрицание «Nikt nie + Dopełniacz»',
            explanationRu:
              '• «Через сколько времени?» = za + Biernik: za minutę, za godzinę, za dwa dni, za tydzień, za miesiąc, za rok (сравни с прошлым: tydzień temu!).\n• Условие: «Jeżeli skończę pracę wcześniej, to zadzwonię do Ciebie.»\n• Вопрос «Kto? / Co?» с отрицанием: «Kto napisał raport?» → «Nikt nie napisał raportu» (прямое дополнение уходит в Dopełniacz!).',
            wrongExample: 'Przez tydzień pojadę do Gdańska, a tutaj nikt napisał list.',
            correctExample: 'Za tydzień pojadę do Gdańska. Kto napisał ten list? Nikt nie napisał listu.',
            translationRu: 'Через неделю я поеду в Гданьск. Кто написал это письмо? Никто не написал письма.',
          },
        ],
        table: {
          headers: ['Лицо', 'BYĆ (будущее)', 'Составное (niedok.)', 'Простое (dokon.)'],
          rows: [
            ['ja', 'będę', 'będę czytać / czytał(-łam)', 'przeczytam, zrobię, wezmę'],
            ['ty', 'będziesz', 'będziesz czytać / czytał(-łaś)', 'przeczytasz, zrobisz, weźmiesz'],
            ['on / ona / Pan / Pani', 'będzie', 'będzie czytać / czytał(-ła)', 'przeczyta, zrobi, weźmie'],
            ['my', 'będziemy', 'będziemy czytać / czytali(-ły)', 'przeczytamy, zrobimy, weźmiemy'],
            ['wy', 'będziecie', 'będziecie czytać / czytali(-ły)', 'przeczytacie, zrobicie, weźmiecie'],
            ['oni / one / Państwo / Panie', 'będą', 'będą czytać / czytali(-ły)', 'przeczytają, zrobią, wezmą'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a2-01-2-1',
          type: 'conjugation_matrix',
          skill: 'grammar',
          difficulty: 1,
          promptRu: 'Заполните матрицу будущего времени глагола BYĆ (6 лиц):',
          verbInfinitivePl: 'BYĆ (czas przyszły)',
          verbTranslationRu: 'быть (будущее время)',
          conjugationGroup: 'Основа będ- + окончания 1-го спряжения',
          grammarTag: 'Czas przyszły: być (6 osób)',
          explanationRu:
            'ja będę, ty będziesz, on/ona/Pan/Pani będzie, my będziemy, wy będziecie, oni/one/Państwo będą.',
          cells: [
            { personLabel: 'ja', prefilledValue: 'będę', endingHint: '-ę' },
            { personLabel: 'ty', acceptedAnswers: ['będziesz'], endingHint: '-esz' },
            { personLabel: 'on / ona / Pan / Pani', acceptedAnswers: ['będzie'], endingHint: '-e' },
            { personLabel: 'my', acceptedAnswers: ['będziemy'], endingHint: '-emy' },
            { personLabel: 'wy', acceptedAnswers: ['będziecie'], endingHint: '-ecie' },
            { personLabel: 'oni / one / Państwo', acceptedAnswers: ['będą'], endingHint: '-ą' },
          ],
        },
        {
          id: 'ex-a2-01-2-2',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите грубую ошибку в образовании будущего времени и замените слово правильной формой простого будущего:',
          words: ['Jutro', 'rano', 'będę', 'zrobić', 'ten', 'raport', 'i', 'wyślę', 'go', 'szefowi.'],
          errorWordIndex: 3,
          acceptedCorrections: ['robić', 'robił', 'robiła'],
          errorHintRu:
            'После «będę» НЕЛЬЗЯ ставить совершенный вид («zrobić»)! Нужно либо «robić / robił / robiła» (процесс), либо убрать «będę» и сказать «zrobię».',
          grammarTag: 'Czas przyszły: zakaz będę + dokonany',
          explanationRu:
            'После będę допустимы tylko czasownik niedokonany (robić / robił / robiła). Для результата говорим просто: «zrobię».',
        },
        {
          id: 'ex-a2-01-2-3',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Как правильно перевести: «Через час я возьму документы и поеду в центр»?',
          grammarTag: 'za + Biernik + czas przyszły prosty (wezmę, pojadę)',
          explanationRu:
            '«Через час» = za godzinę (Biernik). Будущее от wziąć = wezmę (через z, не wżę!), от pojechać = pojadę.',
          options: [
            {
              id: 'opt-1',
              text: 'Za godzinę wezmę dokumenty i pojadę do centrum.',
              isCorrect: true,
              feedbackRu: 'Идеально! «Za godzinę» + правильные формы «wezmę» и «pojadę».',
            },
            {
              id: 'opt-2',
              text: 'Przez godzinę będę wziąć dokumenty i będę jechać do centrum.',
              isCorrect: false,
              feedbackRu: 'Две ошибки: «przez godzinę» означает длительность («в течение часа»), а «będę wziąć» — запрещённая смесь będę с сов. видом.',
            },
            {
              id: 'opt-3',
              text: 'Godzinę temu wezmę dokumenty i pójdę do centrum.',
              isCorrect: false,
              feedbackRu: '«Godzinę temu» означает «час НАЗАД» (прошедшее время), а не «через час».',
            },
          ],
        },
        {
          id: 'ex-a2-01-2-4',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Дополните диалог в вежливом стиле (Państwo + nikt nie + Dopełniacz):',
          sentenceTemplate:
            '— Czy {{0}} (Państwo — będą / będzie) pracowali jutro z biura?\n— Nie, jutro nikt nie {{1}} (napisać — прост. буд.) żadnego raportu, bo mamy szkolenie.',
          grammarTag: 'Formalnie Państwo będą + Nikt nie + czasownik',
          explanationRu:
            'Państwo (уважаемые господа/супруги) всегда требуют 3 л. мн. ч. (będą); «nikt» требует глагола в 3 л. ед. ч. с частицей «nie» (nikt nie napisze).',
          blanks: [
            {
              acceptedAnswers: ['będą'],
              baseWordHint: 'być (3 л. мн. ч. для Państwo)',
            },
            {
              acceptedAnswers: ['napisze'],
              baseWordHint: 'napisać (3 л. ед. ч. для nikt)',
            },
          ],
        },
        {
          id: 'ex-a2-01-2-5',
          type: 'word_bank',
          skill: 'writing',
          difficulty: 2,
          promptRu:
            'Соберите сложное предложение с условием: «Если у меня будет время, то я позвоню Вам через два дня».',
          targetSentences: ['Jeżeli będę miał czas, to zadzwonię do Pana za dwa dni.'],
          tokens: [
            'Jeżeli',
            'będę',
            'miał',
            'czas,',
            'to',
            'zadzwonię',
            'do',
            'Pana',
            'za',
            'dwa',
            'dni.',
            'mam',
            'przez',
          ],
          grammarTag: 'Jeżeli..., to... + będę miał + za dwa dni',
          explanationRu:
            'После «Jeżeli» в польском ставится будущее время (będę miał czas), а «через два дня» = za dwa dni.',
        },
        {
          id: 'ex-a2-01-2-6',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Ответьте на вопрос «Kto kupił kawę?» фразой: «Никто не купил кофе» (не забудьте Dopełniacz после отрицания!).',
          acceptedAnswers: [
            'Nikt nie kupił kawy.',
            'Nikt nie kupił kawy',
          ],
          hintTokens: ['Nikt', 'nie kupił', 'kawy.'],
          grammarTag: 'Kto? -> Nikt nie + Dopełniacz',
          explanationRu:
            'В польском языке обязательна частица «nie» после «nikt», а объект после отрицания переходит в Dopełniacz: kawa → kawy.',
        },
      ],
    },

    // =========================================================================
    // УРОК 7.3: Живой диалог — Планируем неделю, созвон и интернет (2026)
    // =========================================================================
    {
      id: 'les-a2-01-3',
      number: '7.3',
      titlePl: 'Plan tygodnia: spotkanie na Teams i technik od internetu',
      titleRu: 'План на неделю: созвон в команде и визит мастера по интернету',
      estimatedMinutes: 13,
      objectivesRu: [
        'Совмещать планы на процесс (będę pracować zdalnie) и точечные задачи (zrobię, wezmę, podpiszę) в деловом разговоре',
        'Уточнять сроки через «za tydzień / za dwie godziny / w piątek» и перенос встречи',
        'Понимать на слух быструю польскую речь о планах на неделю',
      ],
      theory: {
        title: 'Как говорить о планах на работе и дома (современный польский быт)',
        summaryRu:
          'Когда поляки планируют неделю, они постоянно переключаются между «процессом в будущем» (W tym tygodniu będę pracował z domu — Я буду работать из дома) и «обещанием результата» (Prześlę fakturę do jutra — Я отправлю счёт до завтра). Обратите внимание также на полезные глаголы przełożyć spotkanie (перенести встречу) и załatwić sprawę (решить вопрос).',
        keyRules: [
          {
            ruleTitle: 'Полезные клише планирования недели',
            explanationRu:
              '• W tym tygodniu będę pracować / pracował zdalnie. — На этой неделе я буду работать удалённо.\n• Za dwie godziny mam ważne spotkanie online. — Через два часа у меня важный созвон.\n• Jeżeli zdążę, to zrobię to jeszcze dzisiaj. — Если успею, сделаю это ещё сегодня.\n• W końcu odpocznę w sobotę! — Наконец-то отдохну в субботу!',
            correctExample: 'Za chwilę wyślę projekt, a potem odpocznę.',
            translationRu: 'Через минуту отправлю проект, а потом отдохну.',
          },
        ],
      },
      dialogue: {
        title: 'Разговор коллег в понедельник утром перед созвоном',
        contextRu: 'Каролина и Павел обсуждают рабочую неделю, созвон с клиентом и визит техника.',
        lines: [
          {
            speaker: 'Karolina',
            role: 'npc',
            pl: 'Cześć, Paweł! Jakie masz plany na ten tydzień? Czy będziesz pracował w biurze?',
            ru: 'Привет, Павел! Какие у тебя планы на эту неделю? Будешь работать в офисе?',
            audioUrl: '/audio/mod-a2-01/dlg-1.mp3',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Cześć! Przez trzy dni będę pracował z domu, bo jutro przyjdzie technik i podłączy nowy internet.',
            ru: 'Привет! Три дня я буду работать из дома, потому что завтра придёт техник и подключит новый интернет.',
            audioUrl: '/audio/mod-a2-01/dlg-2.mp3',
            grammarNote: 'przez trzy dni (длительность) + będę pracował (процесс); przyjdzie i podłączy (однократный результат)',
          },
          {
            speaker: 'Karolina',
            role: 'npc',
            pl: 'Rozumiem. A czy zdążyłeś już przeczytać umowę od nowego klienta?',
            ru: 'Понимаю. А ты уже успел прочитать договор от нового клиента?',
            audioUrl: '/audio/mod-a2-01/dlg-3.mp3',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Jeszcze nie, ale za godzinę wezmę laptopa, przeczytam ją uważnie i napiszę do Ciebie na czacie.',
            ru: 'Ещё нет, но через час возьму ноутбук, внимательно его прочитаю и напишу тебе в чате.',
            audioUrl: '/audio/mod-a2-01/dlg-4.mp3',
            grammarNote: 'za godzinę + wezmę + przeczytam + napiszę (цепочка последовательных будущих действий)',
          },
          {
            speaker: 'Karolina',
            role: 'npc',
            pl: 'Super! Jeżeli skończymy raport do czwartku, to w piątek wszyscy odpoczniemy trochę wcześniej.',
            ru: 'Супер! Если закончим отчёт до четверга, то в пятницу все отдохнём немного пораньше.',
            audioUrl: '/audio/mod-a2-01/dlg-5.mp3',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Brzmi świetnie! W końcu będę miał spokojny weekend.',
            ru: 'Звучит отлично! Наконец-то у меня будут спокойные выходные.',
            audioUrl: '/audio/mod-a2-01/dlg-6.mp3',
          },
        ],
      },
      exercises: [
        {
          id: 'ex-a2-01-3-1',
          type: 'multiple_choice',
          skill: 'listening',
          difficulty: 1,
          promptRu:
            'Прослушайте аудиосообщение коллеги и отметьте, что он сделает через час и когда будет в офисе:',
          audioUrl: '/audio/mod-a2-01/ex-tydzien-plan.mp3',
          audioTranscriptPl:
            'Cześć, dziś pracuję z domu, bo czekam na kuriera. Za godzinę przeczytam Twój raport i zrobię poprawki, a w czwartek rano będę już w biurze.',
          grammarTag: 'Rozumienie ze słuchu: plany (za godzinę, w czwartek)',
          explanationRu:
            'В сообщении чётко прозвучало: «Za godzinę przeczytam Twój raport i zrobię poprawki, a w czwartek rano będę już w biurze».',
          options: [
            {
              id: 'opt-1',
              text: 'Через час прочитает отчёт и внесёт правки, а в четверг утром уже будет в офисе.',
              isCorrect: true,
              feedbackRu: 'Точно! Вы уловили и срок «za godzinę», и день выхода в офис.',
            },
            {
              id: 'opt-2',
              text: 'Через четверг прочитает договор, а сегодня весь день будет в офисе.',
              isCorrect: false,
              feedbackRu: 'Он сказал: «dziś pracuję z domu», а в офисе будет в четверг («w czwartek rano»).',
            },
            {
              id: 'opt-3',
              text: 'Час назад прочитал отчёт, но забыл сделать правки.',
              isCorrect: false,
              feedbackRu: 'Было «za godzinę przeczytam» (будущее время — через час), а не «godzinę temu».',
            },
          ],
        },
        {
          id: 'ex-a2-01-3-2',
          type: 'multiple_choice',
          skill: 'reading',
          difficulty: 1,
          promptRu:
            'Прочитайте диалог Каролины и Павла выше. Почему Павел три дня будет работать из дома?',
          grammarTag: 'Czytanie ze zrozumieniem: dialog biznesowy',
          explanationRu:
            'Павел сказал: «jutro przyjdzie technik i podłączy nowy internet».',
          options: [
            {
              id: 'opt-1',
              text: 'Завтра к нему придёт техник подключать новый интернет.',
              isCorrect: true,
              feedbackRu: 'Верно! Вы точно поняли причину из диалога.',
            },
            {
              id: 'opt-2',
              text: 'Никто в офисе не написал отчёт.',
              isCorrect: false,
              feedbackRu: 'Такого в диалоге не было — они обсуждали договор клиента и отчёт к четвергу.',
            },
            {
              id: 'opt-3',
              text: 'Он уже взял отпуск на всю неделю.',
              isCorrect: false,
              feedbackRu: 'Нет, он работает три дня из дома и обещает прочитать договор через час.',
            },
          ],
        },
        {
          id: 'ex-a2-01-3-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu: 'Выберите правильный вид в будущем времени (процесс vs результат):',
          sentenceTemplate:
            'Jutro cały dzień {{0}} (uczyć się — процесс) polskiego, a wieczorem {{1}} (obejrzeć — результат) polski film.',
          grammarTag: 'Будущее составное vs простое в одном предложении',
          explanationRu:
            '«cały dzień» (весь день = процесс) → będę się uczyć / będę się uczył(-ła); «wieczorem» (результат — посмотрю фильм) → obejrzę.',
          blanks: [
            {
              acceptedAnswers: ['będę się uczyć', 'będę się uczył', 'będę się uczyła'],
              baseWordHint: 'uczyć się (будущее, процесс)',
            },
            {
              acceptedAnswers: ['obejrzę'],
              baseWordHint: 'obejrzeć (будущее, я посмотрю)',
            },
          ],
        },
        {
          id: 'ex-a2-01-3-4',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Ответьте клиенту по-польски (формально): «Мы сделаем это через неделю и отправим Вам отчёт».',
          targetSentences: ['Zrobimy to za tydzień i wyślemy Panu raport.'],
          tokens: [
            'Zrobimy',
            'to',
            'za',
            'tydzień',
            'i',
            'wyślemy',
            'Panu',
            'raport.',
            'będziemy',
            'zrobić',
            'tydzień temu',
          ],
          grammarTag: 'Obietnica biznesowa: zrobimy + za tydzień + wyślemy',
          explanationRu:
            'Для обещания результата используем prosty czas przyszły (zrobimy, wyślemy) и «za tydzień» (через неделю).',
        },
        {
          id: 'ex-a2-01-3-5',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Напишите фразу целиком: «В конце концов мы выучили новые слова и теперь будем говорить по-польски».',
          acceptedAnswers: [
            'W końcu nauczyliśmy się nowych słów i teraz będziemy mówić po polsku.',
            'W końcu nauczyliśmy się nowych słów i teraz będziemy mówili po polsku.',
            'Wreszcie nauczyliśmy się nowych słów i teraz będziemy mówić po polsku.',
            'W końcu nauczyłyśmy się nowych słów i teraz będziemy mówić po polsku.',
          ],
          hintTokens: [
            'W końcu',
            'nauczyliśmy się',
            'nowych słów',
            'i teraz',
            'będziemy mówić po polsku.',
          ],
          grammarTag: 'Синтез: w końcu + nauczyć się + będziemy mówić',
          explanationRu:
            '«выучили» (результат) = nauczyliśmy się (+ Dopełniacz nowych słów), а «будем говорить» (процесс) = będziemy mówić / mówili.',
        },
      ],
    },
  ],

  // ===========================================================================
  // СЛОВАРЬ МОДУЛЯ 7 (12 карточек SRS)
  // ===========================================================================
  vocabulary: [
    {
      id: 'voc-a2-01-zrobic',
      pl: 'robić / zrobić',
      ru: 'делать / сделать (несов. / сов.)',
      pronunciationHint: 'робич / зробич',
      audioUrl: '/audio/mod-a2-01/voc-zrobic.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'kogo? co? (Biernik); po przeczeniu: Dopełniacz',
      examples: [
        {
          pl: 'Codziennie robię zakupy, ale dzisiaj zrobię je szybciej.',
          ru: 'Каждый день я делаю покупки, но сегодня сделаю их быстрее.',
        },
      ],
      srsPromptSentence: 'Obiecuję, że na pewno {{0}} to zadanie przed piątkiem.',
      srsAcceptedAnswers: ['zrobię'],
      srsBaseHint: 'zrobić (я сделаю — результат в будущем)',
    },
    {
      id: 'voc-a2-01-wziac',
      pl: 'brać / wziąć',
      ru: 'брать / взять (несов. / сов.)',
      pronunciationHint: 'брач / взёньч',
      audioUrl: '/audio/mod-a2-01/voc-wziac.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'biorę → wezmę / wziąłem / wzięła',
      examples: [
        {
          pl: 'Zawsze biorę plecak, a jutro wezmę też dokumenty.',
          ru: 'Я всегда беру рюкзак, а завтра возьму ещё и документы.',
        },
      ],
      srsPromptSentence: 'Za chwilę {{0}} telefon i zadzwonię do technika.',
      srsAcceptedAnswers: ['wezmę'],
      srsBaseHint: 'wziąć (я возьму — будущее простое)',
    },
    {
      id: 'voc-a2-01-przeczytac',
      pl: 'czytać / przeczytać',
      ru: 'читать / прочитать',
      pronunciationHint: 'чытач / пшэчытач',
      audioUrl: '/audio/mod-a2-01/voc-przeczytac.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'kogo? co? (Biernik)',
      examples: [
        {
          pl: 'Wieczorem będę czytać książkę i może przeczytam cały rozdział.',
          ru: 'Вечером я буду читать книгу и, может быть, прочитаю целую главу.',
        },
      ],
      srsPromptSentence: 'W końcu {{0}} (жен. род) całą umowę od początku do końca.',
      srsAcceptedAnswers: ['przeczytałam'],
      srsBaseHint: 'przeczytać (я прочитала)',
    },
    {
      id: 'voc-a2-01-nauczyc-sie',
      pl: 'nauczyć się',
      ru: 'научиться / выучить (результат)',
      pronunciationHint: 'научыч ще',
      audioUrl: '/audio/mod-a2-01/voc-nauczyc-sie.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'czego? (Dopełniacz! nauczyć się języka polskiego)',
      examples: [
        {
          pl: 'W tym roku nauczę się swobodnie mówić po polsku.',
          ru: 'В этом году я научусь свободно говорить по-польски.',
        },
      ],
      srsPromptSentence: 'Wreszcie {{0}} (мы м.р.) wszystkich nowych słów na test.',
      srsAcceptedAnswers: ['nauczyliśmy się'],
      srsBaseHint: 'nauczyć się (мы научились / выучили)',
    },
    {
      id: 'voc-a2-01-odpoczac',
      pl: 'odpocząć (odpocznę)',
      ru: 'отдохнуть (от odpoczywać)',
      pronunciationHint: 'одпочоньч',
      audioUrl: '/audio/mod-a2-01/voc-odpoczac.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'odpocznę, odpoczniesz; odpocząłem / odpoczęła',
      examples: [
        {
          pl: 'Po ciężkim tygodniu w końcu spokojnie odpocznę.',
          ru: 'После тяжёлой недели я наконец спокойно отдохну.',
        },
      ],
      srsPromptSentence: 'W sobotę nigdzie nie idę — po prostu {{0}} w domu.',
      srsAcceptedAnswers: ['odpocznę'],
      srsBaseHint: 'odpocząć (я отдохну)',
    },
    {
      id: 'voc-a2-01-obejrzec',
      pl: 'obejrzeć (obejrzę)',
      ru: 'посмотреть / осмотреть (от oglądać)',
      pronunciationHint: 'обэйжэч',
      audioUrl: '/audio/mod-a2-01/voc-obejrzec.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'co? (Biernik: obejrzeć mieszkanie, obejrzeć film)',
      examples: [
        {
          pl: 'Jutro o piątej obejrzymy nowe mieszkanie na wynajem.',
          ru: 'Завтра в пять мы посмотрим новую квартиру в аренду.',
        },
      ],
      srsPromptSentence: 'Czy możemy dzisiaj wieczorem {{0}} ten polski serial?',
      srsAcceptedAnswers: ['obejrzeć'],
      srsBaseHint: 'obejrzeć (инфинитив: посмотреть)',
    },
    {
      id: 'voc-a2-01-zostac',
      pl: 'zostać (zostanę)',
      ru: 'остаться / стать (кем? — Narzędnik)',
      pronunciationHint: 'зостач (зостанэ)',
      audioUrl: '/audio/mod-a2-01/voc-zostac.mp3',
      partOfSpeech: 'verb',
      falseFriendWarning:
        'Ложная ассоциация с «достать»: zostać = ОСТАТЬСЯ (или стать кем-то в будущем), а «достать/получить» = dostać!',
      examples: [
        {
          pl: 'Jutro zostanę w domu, bo czekam na ważną przesyłkę.',
          ru: 'Завтра я останусь дома, потому что жду важную посылку.',
        },
      ],
      srsPromptSentence: 'W weekend nie jedziemy nad morze — {{0}} we Wrocławiu.',
      srsAcceptedAnswers: ['zostaniemy'],
      srsBaseHint: 'zostać (мы останемся)',
    },
    {
      id: 'voc-a2-01-za',
      pl: 'za (godzinę / tydzień)',
      ru: 'через (час / неделю)',
      pronunciationHint: 'за годзинэ / тыджень',
      audioUrl: '/audio/mod-a2-01/voc-za.mp3',
      partOfSpeech: 'phrase',
      governmentHint: 'za + Biernik (za minutę, za dwa dni, za miesiąc)',
      examples: [
        {
          pl: 'Pociąg do Warszawy odjeżdża za piętnaście minut.',
          ru: 'Поезд в Варшаву отправляется через пятнадцать минут.',
        },
      ],
      srsPromptSentence: 'Spotkanie zaczyna się {{0}} pół godziny.',
      srsAcceptedAnswers: ['za'],
      srsBaseHint: 'через (предлог будущего времени)',
    },
    {
      id: 'voc-a2-01-w-koncu',
      pl: 'w końcu / wreszcie',
      ru: 'в конце концов / наконец-то',
      pronunciationHint: 'в коньцу / врэшче',
      audioUrl: '/audio/mod-a2-01/voc-w-koncu.mp3',
      partOfSpeech: 'adv',
      governmentHint: 'Сигнальный маркер совершенного вида (aspekt dokonany)',
      examples: [
        {
          pl: 'Wreszcie udało mi się zapisać na egzamin B1!',
          ru: 'Наконец-то мне удалось записаться на экзамен B1!',
        },
      ],
      srsPromptSentence: 'Szukałem kluczy przez dziesięć minut i w {{0}} je znalazłem.',
      srsAcceptedAnswers: ['końcu'],
      srsBaseHint: 'w końcu (конец в П.п.)',
    },
    {
      id: 'voc-a2-01-jezeli',
      pl: 'jeżeli / jeśli',
      ru: 'если',
      pronunciationHint: 'ежэли / ешьли',
      audioUrl: '/audio/mod-a2-01/voc-jezeli.mp3',
      partOfSpeech: 'phrase',
      governmentHint: 'Jeżeli + czas przyszły ..., to + czas przyszły ...',
      examples: [
        {
          pl: 'Jeżeli będziesz miał czas, to przyjdź do nas na kawę.',
          ru: 'Если у тебя будет время, то приходи к нам на кофе.',
        },
      ],
      srsPromptSentence: '{{0}} zdążysz przed osiemnastą, to zrobimy zakupy razem.',
      srsAcceptedAnswers: ['Jeżeli', 'jeżeli', 'Jeśli', 'jeśli'],
      srsBaseHint: 'Если (условный союз)',
    },
    {
      id: 'voc-a2-01-nikt',
      pl: 'nikt (nie)',
      ru: 'никто (не)',
      pronunciationHint: 'никт не',
      audioUrl: '/audio/mod-a2-01/voc-nikt.mp3',
      partOfSpeech: 'phrase',
      governmentHint: 'nikt nie + 3 л. ед.ч. + Dopełniacz (Nikt nie ma czasu)',
      examples: [
        {
          pl: 'Kto był wczoraj w biurze? Nikt nie był w biurze.',
          ru: 'Кто был вчера в офисе? Никто не был в офисе.',
        },
      ],
      srsPromptSentence: 'Przepraszam, ale dzisiaj {{0}} nie ma wolnego czasu.',
      srsAcceptedAnswers: ['nikt'],
      srsBaseHint: 'никто',
    },
    {
      id: 'voc-a2-01-spotkanie',
      pl: 'spotkanie',
      ru: 'встреча / созвон',
      pronunciationHint: 'споткане',
      audioUrl: '/audio/mod-a2-01/voc-spotkanie.mp3',
      partOfSpeech: 'noun',
      gender: 'n',
      governmentHint: 'przełożyć spotkanie (перенести встречу), mieć spotkanie online',
      examples: [
        {
          pl: 'Musimy przełożyć nasze spotkanie na następny tydzień.',
          ru: 'Мы должны перенести нашу встречу на следующую неделю.',
        },
      ],
      srsPromptSentence: 'Za dziesięć minut mamy ważne {{0}} z naszym zespołem.',
      srsAcceptedAnswers: ['spotkanie'],
      srsBaseHint: 'встреча (ср. р.)',
    },
  ],

  // ===========================================================================
  // КВЕСТ МОДУЛЯ 7
  // ===========================================================================
  quest: {
    id: 'quest-a2-01',
    title: 'Миссия 7: Согласование дедлайна и перенос встречи с HR/коллегой',
    descriptionRu:
      'Вы договариваетесь о графике на следующую неделю: уточните, что ещё в процессе (będę robić), когда будет результат (zrobię za dwa dni) и вежливо согласуйте время в форме Państwo.',
    locationName: 'Biuro i Teams (Польская IT-компания)',
    completionTitleRu: 'План на неделю успешно согласован!',
    completionMessageRu:
      'Вы чётко разделили процесс и результат, не попались в ловушку «będę + сов. вид» и правильно указали сроки через «za».',
    steps: [
      {
        id: 'qstep-a2-01-1',
        stepTitle: 'Этап 1: Уточнение планов на неделю',
        situationRu: 'Коллега спрашивает на стендапе, чем вы будете заниматься до среды и когда завершите отчёт.',
        npcSpeaker: 'Pani Agnieszka (PM)',
        npcLinePl: 'Dzień dobry! Kiedy dokładnie skończy Pan ten raport i czy będzie Pan w biurze?',
        npcAudioUrl: '/audio/mod-a2-01/quest-npc-1.mp3',
        exercise: {
          id: 'ex-a2-01-q1',
          type: 'multiple_choice',
          skill: 'speaking',
          difficulty: 1,
          promptRu: 'Выберите грамматически правильный и точный ответ руководителю:',
          grammarTag: 'Czas przyszły: będę pracować vs skończę za dwa dni',
          explanationRu:
            'Для процесса («работать из дома») — «będę pracować z domu»; для результата («закончу через два дня») — «skończę go za dwa dni».',
          options: [
            {
              id: 'opt-1',
              text: 'Dzisiaj i jutro będę pracować z domu, a raport skończę za dwa dni.',
              isCorrect: true,
              feedbackRu: 'Прекрасный баланс несовершенного процесса и совершенного результата!',
            },
            {
              id: 'opt-2',
              text: 'Dzisiaj i jutro będę zrobić z domu, a raport będę skończyć przez dwa dni.',
              isCorrect: false,
              feedbackRu: 'Сочетания «będę zrobić / będę skończyć» невозможны в польском, а «przez dwa dni» не означает «через два дня».',
            },
            {
              id: 'opt-3',
              text: 'Dzisiaj pracowałem z domu, a raport skończyłem za dwa dni.',
              isCorrect: false,
              feedbackRu: 'Нельзя сочетать прошедшее «skończyłem» с будущим сроком «za dwa dni».',
            },
          ],
        },
      },
      {
        id: 'qstep-a2-01-2',
        stepTitle: 'Этап 2: Проверка команды (Nikt nie + D)',
        situationRu: 'Выясняется, что презентация ещё не готова. Ответьте руководителю, что никто пока не подготовил файл.',
        npcSpeaker: 'Pani Agnieszka (PM)',
        npcLinePl: 'Czy ktoś już przygotował prezentację na nasze spotkanie?',
        npcAudioUrl: '/audio/mod-a2-01/quest-npc-2.mp3',
        exercise: {
          id: 'ex-a2-01-q2',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu: 'Завершите вежливый ответ (отрицание + обещание результата):',
          sentenceTemplate:
            'Niestety jeszcze nikt nie {{0}} (przygotować — прош. м.р.) prezentacji, ale jeżeli będę miał godzinę, to od razu {{1}} (napisać — буд. 1 л.) tekst.',
          grammarTag: 'Nikt nie + Dopełniacz + Jeżeli..., to + czas przyszły prosty',
          explanationRu:
            'Nikt nie przygotował (+ D. prezentacji); od razu napiszę (будущее простое от napisać).',
          blanks: [
            {
              acceptedAnswers: ['przygotował'],
              baseWordHint: 'przygotować (3 л. м.р. для nikt)',
            },
            {
              acceptedAnswers: ['napiszę'],
              baseWordHint: 'napisać (я напишу)',
            },
          ],
        },
      },
      {
        id: 'qstep-a2-01-3',
        stepTitle: 'Этап 3: Финальная договорённость с клиентами',
        situationRu: 'Напишите короткое сообщение в чат для всей команды и клиентов (Państwo).',
        exercise: {
          id: 'ex-a2-01-q3',
          type: 'word_bank',
          skill: 'writing',
          difficulty: 2,
          promptRu:
            'Соберите вежливую фразу: «В пятницу вы (Państwo) в конце концов получите все документы».',
          targetSentences: ['W piątek w końcu dostaną Państwo wszystkie dokumenty.'],
          tokens: [
            'W',
            'piątek',
            'w',
            'końcu',
            'dostaną',
            'Państwo',
            'wszystkie',
            'dokumenty.',
            'dostaniecie',
            'zostaną',
          ],
          grammarTag: 'Państwo + 3 os. lm. (dostaną) + w końcu',
          explanationRu:
            'Для Państwo используем 3-е лицо мн. ч. — «dostaną Państwo» (получат), а не «zostaną» (останутся).',
        },
      },
    ],
  },

  // ===========================================================================
  // ИТОГОВЫЙ ТЕСТ МОДУЛЯ 7
  // ===========================================================================
  finalTest: {
    id: 'test-a2-01',
    passingScorePercent: 80,
    exercises: [
      {
        id: 'test-a2-01-1',
        type: 'multiple_choice',
        skill: 'listening',
        difficulty: 2,
        promptRu:
          'Прослушайте короткое объявление в коворкинге и выберите верный вывод:',
        audioUrl: '/audio/mod-a2-01/ex-a2-01-test-audio.mp3',
        audioTranscriptPl:
          'Uwaga, za pół godziny zaczynamy szkolenie z języka polskiego. Jeżeli Państwo nie mają jeszcze notatek, proszę wziąć zeszyt z recepcji.',
        grammarTag: 'Test A2.1: rozumienie ze słuchu (za pół godziny, wziąć)',
        explanationRu:
          'Диктор сказал: «za pół godziny zaczynamy szkolenie» (начинаем через полчаса) и попросил «wziąć zeszyt z recepcji».',
        options: [
          {
            id: 'opt-1',
            text: 'Тренинг начнётся через полчаса; тетрадь можно взять на ресепшене.',
            isCorrect: true,
            feedbackRu: 'Верно! Вы точно поняли время начала и просьбу.',
          },
          {
            id: 'opt-2',
            text: 'Тренинг начался полчаса назад, и тетрадей больше нет.',
            isCorrect: false,
            feedbackRu: '«Za pół godziny» — это будущее («через полчаса»), а не прошлое.',
          },
        ],
      },
      {
        id: 'test-a2-01-2',
        type: 'cloze_input',
        skill: 'grammar',
        difficulty: 2,
        promptRu: 'Поставьте глаголы в нужное будущее время:',
        sentenceTemplate:
          'Jutro rano {{0}} (wziąć — я) urlop na jeden dzień i nareszcie spokojnie {{1}} (odpocząć — я).',
        grammarTag: 'Test A2.1: wezmę + odpocznę',
        explanationRu:
          'От wziąć → wezmę; от odpocząć → odpocznę.',
        blanks: [
          { acceptedAnswers: ['wezmę'], baseWordHint: 'wziąć (я возьму)' },
          { acceptedAnswers: ['odpocznę'], baseWordHint: 'odpocząć (я отдохну)' },
        ],
      },
      {
        id: 'test-a2-01-3',
        type: 'error_detector',
        skill: 'grammar',
        difficulty: 2,
        promptRu: 'Найдите ошибку после отрицания «nikt nie» и исправьте существительное:',
        words: ['Wczoraj', 'nikt', 'w', 'biurze', 'nie', 'kupił', 'świeży', 'chleb', 'na', 'śniadanie.'],
        errorWordIndex: 7,
        acceptedCorrections: ['chleba'],
        errorHintRu:
          'После «nikt nie» прямое дополнение уходит в Dopełniacz: chleb → świeżego chleba.',
        grammarTag: 'Test A2.1: Nikt nie + Dopełniacz',
        explanationRu:
          'В отрицательном предложении chleb меняется на chleba (не забудьте при переводе также świeżego!).',
      },
      {
        id: 'test-a2-01-4',
        type: 'multiple_choice',
        skill: 'vocabulary',
        difficulty: 1,
        promptRu: 'Какое слово означает «остаться» (а не «достать/получить»)?',
        grammarTag: 'Test A2.1: zostać vs dostać',
        explanationRu:
          'zostać = остаться (или стать кем-то); dostać = получить.',
        options: [
          {
            id: 'opt-1',
            text: 'zostać (Zostanę jutro w domu)',
            isCorrect: true,
            feedbackRu: 'Верно! Zostanę w domu = останусь дома.',
          },
          {
            id: 'opt-2',
            text: 'dostać (Dostanę jutro list)',
            isCorrect: false,
            feedbackRu: 'Dostać означает «получить» (dostałem list = я получил письмо).',
          },
        ],
      },
      {
        id: 'test-a2-01-5',
        type: 'word_bank',
        skill: 'speaking',
        difficulty: 2,
        promptRu:
          'Соберите фразу: «В субботу я буду отдыхать целый день, а вечером посмотрю фильм».',
          targetSentences: ['W sobotę będę odpoczywać cały dzień, a wieczorem obejrzę film.'],
        tokens: [
          'W',
          'sobotę',
          'będę',
          'odpoczywać',
          'cały',
          'dzień,',
          'a',
          'wieczorem',
          'obejrzę',
          'film.',
          'odpocząć',
          'oglądać',
        ],
        grammarTag: 'Test A2.1: będę odpoczywać + obejrzę',
        explanationRu:
          '«odpoczywać» (процесс) ставится после «będę», а «obejrzę» (результат) — простое будущее.',
      },
      {
        id: 'test-a2-01-6',
        type: 'free_translation',
        skill: 'writing',
        difficulty: 3,
        promptRu:
          'Переведите: «Через неделю мы наконец научимся хорошо говорить по-польски».',
        acceptedAnswers: [
          'Za tydzień w końcu nauczymy się dobrze mówić po polsku.',
          'Za tydzień wreszcie nauczymy się dobrze mówić po polsku.',
          'Za tydzień nareszcie nauczymy się dobrze mówić po polsku.',
        ],
        hintTokens: ['Za tydzień', 'w końcu', 'nauczymy się', 'dobrze mówić po polsku.'],
        grammarTag: 'Test A2.1: za tydzień + w końcu + nauczymy się',
        explanationRu:
          '«Через неделю» = za tydzień; «научимся» (будущее простое сов. вида) = nauczymy się.',
      },
    ],
  },

  errorClinic: [
    {
      tag: 'ERR_VERB_GOV',
      title: 'Нельзя соединять «będę» с совершенным видом',
      wrongPl: 'Jutro będę zrobić raport i będę przeczytać umowę.',
      correctPl: 'Jutro zrobię raport (или będę robić) i przeczytam umowę.',
      explanationRu:
        'Глаголы совершенного вида (zrobić, przeczytać, kupić, wziąć) сами образуют простое будущее: zrobię, przeczytam, kupię, wezmę. После «będę» может стоять ТОЛЬКО несовершенный вид (będę robić / będę robił).',
    },
    {
      tag: 'ERR_FALSE_FRIEND',
      title: 'Ловушка «zostać» («остаться») vs «dostać» («получить»)',
      wrongPl: 'Jutro nareszcie zostanę nowy paszport w urzędzie.',
      correctPl: 'Jutro nareszcie dostanę nowy paszport, a wieczorem zostanę w domu.',
      explanationRu:
        '«Получить» = dostać (dostanę paszport). Слово «zostać» означает «остаться» (zostanę w domu) или «стать кем-то» (zostałem programistą).',
    },
    {
      tag: 'ERR_GENITIVE_NEGATION',
      title: '«Nikt nie» требует глагола с «nie» и Родительного падежа',
      wrongPl: 'Kto kupił mleko? Nikt kupił mleko.',
      correctPl: 'Kto kupił mleko? Nikt nie kupił mleka.',
      explanationRu:
        'В польском двойное отрицание обязательно (nikt + nie), а прямой объект переходит из Biernik в Dopełniacz: mleko → mleka, raport → raportu.',
    },
    {
      tag: 'ERR_MESKOOSOBOWY',
      title: 'Państwo / Panowie (będą pracowali) vs Panie (będą pracowały)',
      wrongPl: 'Czy Państwo będzie jutro pracowało w biurze?',
      correctPl: 'Czy Państwo będą jutro pracowali (или pracować) w biurze?',
      explanationRu:
        'Слово Państwo (уважаемые коллеги / супруги) — множественного мужско-личного рода, поэтому требует формы 3 л. мн. ч. «będą pracowali» или инфинитива «będą pracować».',
    },
  ],
};
