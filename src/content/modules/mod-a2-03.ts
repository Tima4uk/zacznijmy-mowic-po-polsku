import { CourseModule } from '@/types/curriculum';

export const MODULE_A2_03: CourseModule = {
  id: 'mod-a2-03',
  releaseNumber: 9,
  level: 'A2',
  titlePl: 'Wynajem mieszkania, czynsz, awarie i czasowniki ruchu',
  titleRu: 'Аренда жилья, коммуналка, поломки, глаголы движения и Dopełniacz мн. ч.',
  subtitleRu:
    'Разбираем польскую аренду (umowa najmu, czynsz, kaucja, liczniki), учимся звонить арендодателю в вежливом Wołacz (Panie Marku!) при поломке (awaria pralki), уверенно разделяем глаголы движения (iść/chodzić, jechać/jeździć + wejść/wyjść/przyjść) и осваиваем Dopełniacz множественного числа (-ów / -y / -i / -∅).',
  estimatedHours: 4.5,
  learningGoalsRu: [
    'Чётко различать однонаправленные (iść, jechać — сейчас в одну сторону) и разнонаправленные/регулярные глаголы движения (chodzić, jeździć — туда-обратно, обычно, пешком vs транспортом).',
    'Свободно использовать приставочные пары движения (wchodzić/wejść, wychodzić/wyjść, przychodzić/przyjść, przeprowadzić się) и их сложные формы прошедшего времени (wszedłem/weszłam, wyszedłem/wyszłam).',
    'Образовывать Dopełniacz множественного числа (-ów, -y/-i, нулевое окончание -∅: mieszkań, okien, osób, pokoi, kluczy, rachunków) после числительных 5+, słów dużo/mało/kilka, упаковок (kawałek, paczka) и отрицания nie ma.',
    'Вежливо обращаться к владельцу квартиры и специалистам в звательном падеже Wołacz (Panie Marku, Pani Anno) и договариваться о ремонте и показаниях счётчиков.',
  ],
  lessons: [
    // =========================================================================
    // УРОК 9.1: Глаголы движения (iść/chodzić, jechać/jeździć, wejść/wyjść) и Wołacz
    // =========================================================================
    {
      id: 'les-a2-03-1',
      number: '9.1',
      titlePl: 'Iść czy chodzić? Wejść, wyjść, przeprowadzić się i Wołacz (Panie Marku!)',
      titleRu: 'Глаголы движения (iść/chodzić, jechać/jeździć, wejść/wyjść) и звательный падеж Wołacz',
      estimatedMinutes: 11,
      objectivesRu: [
        'Различать iść (иду сейчас туда) и chodzić (хожу регулярно / туда-обратно), jechać и jeździć',
        'Образовывать и спрягать приставочные глаголы движения (wejść, wyjść, przyjść — wszedłem / weszłam)',
        'Использовать вежливый Wołacz после Panie/Pani (Panie Marku, Panie Piotrze, Pani Anno, Pani Zofio)',
      ],
      theory: {
        title: 'Глаголы движения и обращение в Wołacz',
        summaryRu:
          'Как и в русском, польский язык строго делит движение на «однократное сейчас в одну сторону» (iść / jechać) и «регулярное / туда-обратно» (chodzić / jeździć). А когда вы добавляете приставки (we-, wy-, przy-), пара становится видовой: wchodzić/wejść, wychodzić/wyjść. Обратите внимание на женский род в прошлом: wszedłem, НО weszłam (без -d-)!',
        keyRules: [
          {
            ruleTitle: '1. Однократные vs регулярные глаголы движения + приставки',
            explanationRu:
              '• Пешком: iść (иду сейчас) vs chodzić (хожу обычно/пешком). Chodzę do pracy na piechotę, ale dzisiaj idę później.\n• Транспортом: jechać (еду сейчас) vs jeździć (езжу регулярно). Jeżdżę do centrum tramwajem.\n• Приставочные пары: wchodzić → wejść (входить/войти: wszedłem / weszłam), wychodzić → wyjść (выходить/выйти: wyszedłem / wyszłam), przychodzić → przyjść (приходить/прийти: przyszedłem / przyszłam).',
            wrongExample: 'Codziennie idę na kurs, a wczoraj weszłem do mieszkania i wyszłem.',
            correctExample: 'Codziennie chodzę na kurs, a wczoraj wszedłem (ж.р.: weszłam) do mieszkania i wyszedłem.',
            translationRu: 'Каждый день я хожу на курсы, а вчера вошёл в квартиру и вышел.',
          },
          {
            ruleTitle: '2. Вежливый Wołacz с именами (Panie Marku! Pani Anno!)',
            explanationRu:
              'Обращаясь к поляку по имени со словом Pan / Pani, имя ставят в Wołacz:\n• Мужчины (твёрдая основа -e или -u после k/g/ch): Piotr → Panie Piotrze!, Jan → Panie Janie!, Marek → Panie Marku!, Tomek → Panie Tomku! (после ch/k/g/c: -u).\n• Женщины: имена на -a (особенно в сочетании с Pani) обычно берут -o (Pani Anno!, Pani Zofio!), а уменьшительные — -u (Kasiu!, Basiu!).',
            wrongExample: 'Dzień dobry, Panie Marek! Czy jest Pani Anna w biurze?',
            correctExample: 'Dzień dobry, Panie Marku! Pani Anno, czy może Pani podejść?',
            translationRu: 'Добрый день, пан Марек! Пани Анна, можете подойти?',
          },
        ],
        table: {
          headers: ['Лицо', 'chodzić (ходить)', 'jeździć (ездить)', 'wejść (войти — прош. м./ж.)'],
          rows: [
            ['ja', 'chodzę', 'jeżdżę (!)', 'wszedłem / weszłam'],
            ['ty', 'chodzisz', 'jeździsz', 'wszedłeś / weszłaś'],
            ['on / ona / Pan / Pani', 'chodzi', 'jeździ', 'wszedł / weszła'],
            ['my', 'chodzimy', 'jeździmy', 'weszliśmy / weszłyśmy'],
            ['wy', 'chodzicie', 'jeździcie', 'weszliście / weszłyście'],
            ['oni / one / Państwo', 'chodzą', 'jeżdżą', 'weszli / weszły'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a2-03-1-1',
          type: 'conjugation_matrix',
          skill: 'grammar',
          difficulty: 1,
          promptRu: 'Заполните матрицу настоящего времени глагола JEŹDZIĆ (ездить регулярно):',
          verbInfinitivePl: 'JEŹDZIĆ',
          verbTranslationRu: 'ездить (регулярно, транспортом)',
          conjugationGroup: 'II спряжение с чередованием dź → dż (jeżdżę, jeździsz)',
          grammarTag: 'Koniugacja: jeździć (6 osób)',
          explanationRu:
            'ja jeżdżę (!), ty jeździsz, on/ona jeździ, my jeździmy, wy jeździcie, oni/one jeżdżą (!).',
          cells: [
            { personLabel: 'ja', acceptedAnswers: ['jeżdżę'], endingHint: '-dżę!' },
            { personLabel: 'ty', prefilledValue: 'jeździsz', endingHint: '-isz' },
            { personLabel: 'on / ona / Pan / Pani', acceptedAnswers: ['jeździ'], endingHint: '-i' },
            { personLabel: 'my', acceptedAnswers: ['jeździmy'], endingHint: '-imy' },
            { personLabel: 'wy', acceptedAnswers: ['jeździcie'], endingHint: '-icie' },
            { personLabel: 'oni / one / Państwo', acceptedAnswers: ['jeżdżą'], endingHint: '-dżą!' },
          ],
        },
        {
          id: 'ex-a2-03-1-2',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Выберите правильную фразу для регулярного маршрута на работу и сегодняшнего исключения:',
          grammarTag: 'jeździć (zwykle) vs iść (dzisiaj)',
          explanationRu:
            'Для регулярного («zwykle») транспортом — jeżdżę; для однократного «dzisiaj teraz» пешком — idę.',
          options: [
            {
              id: 'opt-1',
              text: 'Zwykle jeżdżę do pracy metrem, ale dzisiaj idę pieszo, bo jest ładna pogoda.',
              isCorrect: true,
              feedbackRu: 'Безупречно! «Jeżdżę» (обычно) и «idę» (сейчас иду пешком).',
            },
            {
              id: 'opt-2',
              text: 'Zwykle jadę do pracy metrem, ale dzisiaj chodzę pieszo, bo jest ładna pogoda.',
              isCorrect: false,
              feedbackRu: 'Наоборот: «jadę» и «idę» — сейчас в одну сторону, а «jeżdżę» и «chodzę» — регулярно!',
            },
            {
              id: 'opt-3',
              text: 'Zwykle chodzę do pracy metrem, ale dzisiaj jadę pieszo.',
              isCorrect: false,
              feedbackRu: 'На метро нельзя «chodzić» (ходить пешком), а пешком нельзя «jechać»!',
            },
          ],
        },
        {
          id: 'ex-a2-03-1-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Поставьте глаголы движения в прошедшее время (внимательно к мужскому и женскому роду!):',
          sentenceTemplate:
            'Fachowiec {{0}} (wejść — он) do łazienki o dziesiątej, sprawdził pralkę i {{1}} (wyjść — он) po kwadransie, a potem ja {{2}} (wyjść — она) do sklepu.',
          grammarTag: 'Czas przeszły: wszedł, wyszedł, wyszłam',
          explanationRu:
            'он: wszedł, wyszedł; она: weszłam, wyszłam (во мн. ч. и ж.р. буква «d» исчезает!).',
          blanks: [
            { acceptedAnswers: ['wszedł'], baseWordHint: 'wejść (он вошёл)' },
            { acceptedAnswers: ['wyszedł'], baseWordHint: 'wyjść (он вышел)' },
            { acceptedAnswers: ['wyszłam'], baseWordHint: 'wyjść (я — женщина)' },
          ],
        },
        {
          id: 'ex-a2-03-1-4',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите ошибку в вежливом обращении Wołacz к арендодателю Пану Мареку и исправьте имя:',
          words: ['Dzień', 'dobry,', 'Panie', 'Marek!', 'Kiedy', 'może', 'Pan', 'przyjść', 'po', 'czynsz?'],
          errorWordIndex: 3,
          acceptedCorrections: ['Marku', 'Marku!'],
          errorHintRu:
            'После «Panie» имя ставится в Wołacz! Marek заканчивается на -k → Marku (беглое e выпадает)!',
          grammarTag: 'Wołacz: Panie Marku!',
          explanationRu:
            'Panie + Marek = Panie Marku! (как Panie Tomku!, Panie Piotrze!).',
        },
        {
          id: 'ex-a2-03-1-5',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите фразу: «В прошлом месяце мы переехали в новую квартиру и пришли подписать договор».',
          targetSentences: ['W zeszłym miesiącu przeprowadziliśmy się do nowego mieszkania i przyszliśmy podpisać umowę.'],
          tokens: [
            'W',
            'zeszłym',
            'miesiącu',
            'przeprowadziliśmy',
            'się',
            'do',
            'nowego',
            'mieszkania',
            'i',
            'przyszliśmy',
            'podpisać',
            'umowę.',
            'przyszli',
            'przychodziliśmy',
          ],
          grammarTag: 'przeprowadziliśmy się + przyszliśmy',
          explanationRu:
            'мы (м.-л.): przeprowadziliśmy się, przyszliśmy (от przyjść).',
        },
        {
          id: 'ex-a2-03-1-6',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите: «Мастер придёт завтра в пять и войдёт в квартиру без проблем».',
          acceptedAnswers: [
            'Fachowiec przyjdzie jutro o piątej i wejdzie do mieszkania bez problemu.',
            'Fachowiec przyjdzie jutro o piątej i wejdzie do mieszkania bez problemów.',
            'Majster przyjdzie jutro o piątej i wejdzie do mieszkania bez problemu.',
          ],
          hintTokens: ['Fachowiec', 'przyjdzie jutro o piątej', 'i wejdzie', 'do mieszkania bez problemu.'],
          grammarTag: 'Czas przyszły prosty: przyjdzie + wejdzie',
          explanationRu:
            'придёт = przyjdzie (без «d»!), войдёт = wejdzie (+ do mieszkania).',
        },
      ],
    },

    // =========================================================================
    // УРОК 9.2: Dopełniacz liczby mnogiej (-ów / -y / -i / -∅) и количества/упаковки
    // =========================================================================
    {
      id: 'les-a2-03-2',
      number: '9.2',
      titlePl: 'Dopełniacz liczby mnogiej: dużo mieszkań, pięć pokoi i kawałek chleba',
      titleRu: 'Родительный падеж мн. ч. (-ów / -y / -i / -∅), счёт и упаковки (dużo, kilka, kawałek)',
      estimatedMinutes: 11,
      objectivesRu: [
        'Образовывать Dopełniacz множественного числа: -ów (твёрдый м.р.), -y/-i (мягкий м.р. и шипящие) и -∅ нулевое окончание (ж.р. и ср.р.)',
        'Запомнить частые бытовые формы: pięć pokoi, dużo mieszkań, kilka osób, brak kluczy, rachunków, złotych',
        'Правильно использовать счётные слова и упаковки с Dopełniacz: kawałek, paczka, butelka, pół kilo, kilka, wiele, nie ma / nie było',
      ],
      theory: {
        title: 'Dopełniacz множественного числа и количество (dużo / kilka / 5+)',
        summaryRu:
          'В русском языке мы привыкли, что после «много», «несколько», «5» и «нет» стоит родительный падеж множественного числа. В польском логика такая же: прилагательные всегда получают -ych/-ich, а существительные выбирают одно из трёх окончаний по простому правилу: твёрдый мужской род = -ów, мягкий мужской = -y/-i, женский и средний род = нулевое окончание (-∅)!',
        keyRules: [
          {
            ruleTitle: '1. Три главных окончания Dopełniacz мн. ч.',
            explanationRu:
              '• -ów (мужской род на твёрдый согласный): panów, rachunków, liczników, sąsiadów, domów, złotych.\n• -y / -i (мужской род на шипящий sz, cz, rz, ż, dż или мягкий согласный): lekarzy, kluczy, pokoi, gości, dni, ludzi.\n• -∅ (нулевое окончание — почти весь женский и средний род!): mieszkań, okien (появляется беглое -e-!), kobiet, osób, godzin, minut, spraw, prac.',
            wrongExample: 'W tym budynku nie ma wolnych mieszkaniów i brakuje kluczów.',
            correctExample: 'W tym budynku nie ma wolnych mieszkań i brakuje kluczy.',
            translationRu: 'В этом здании нет свободных квартир и не хватает ключей.',
          },
          {
            ruleTitle: '2. Партитив, упаковки и отрицание с людьми («nie ma / nie było»)',
            explanationRu:
              '• После числительных от 5 и слов dużo, mało, kilka, wiele, trochę, parę ВСЕГДА Dopełniacz мн. ч.: pięć pokoi, kilka mieszkań, dużo rachunków.\n• Порции и упаковки: kawałek sera (кусочек сыра), paczka kawy (пачка кофе), butelka wody, pół kilo jabłek.\n• Важно с людьми: «Nie ma sąsiada / sąsiadów. Wczoraj nie było fachowców w mieszkaniu» (в безличном «не было» глагол zawsze в среднем роде «było»!).',
            wrongExample: 'Wczoraj w biurze nie byli nasi koledzy (неверно со значением «отсутствовали»).',
            correctExample: 'Wczoraj w biurze nie było naszych kolegów.',
            translationRu: 'Вчера в офисе не было наших коллег.',
          },
        ],
        table: {
          headers: ['Группа (Mianownik)', 'Окончание D. l.mn.', 'Примеры (5 / dużo / nie ma...)'],
          rows: [
            ['Твёрдый мужской род', '-ów', 'pięć pokoi? НЕТ! → pięciu panów, dużo rachunków, sześć liczników'],
            ['Мягкий / шипящий м.р.', '-y / -i', 'dużo kluczy, pięć pokoi, kilku lekarzy, dużo gości, wiele dni'],
            ['Средний род (-o, -e)', '-∅ (нулевое)', 'dużo mieszkań, kilka okien, wiele pytań, pięć jabłek'],
            ['Женский род (-a)', '-∅ (нулевое)', 'kilka osób, pięć kobiet, dużo spraw, mało minut'],
          ],
        },
      },
      exercises: [
        {
          id: 'ex-a2-03-2-1',
          type: 'multiple_choice',
          skill: 'grammar',
          difficulty: 1,
          promptRu:
            'Вы читаете объявление об аренде. Где все существительные в Dopełniacz мн. ч. написаны правильно?',
          grammarTag: 'Dopełniacz l.mn.: mieszkań, pokoi, osób, złotych',
          explanationRu:
            'mieszkanie → mieszkań (-∅), pokój → pokoi (-i), osoba → osób (-∅ + o→ó), złoty → złotych.',
          options: [
            {
              id: 'opt-1',
              text: 'W ofercie jest mało tanich mieszkań — większość ma pięć pokoi i kosztuje kilka tysięcy złotych.',
              isCorrect: true,
              feedbackRu: 'Отлично! Все формы (mieszkań, pokoi, tysięcy, złotych) абсолютно точны!',
            },
            {
              id: 'opt-2',
              text: 'W ofercie jest mało tanich mieszkaniów — większość ma pięć pokojów i kosztuje kilka tysiąców złotych.',
              isCorrect: false,
              feedbackRu: 'Слишком много «-ów»! Средний род (mieszkań) берёт -∅, мягкий pokój → pokoi, tysiąc → tysięcy.',
            },
            {
              id: 'opt-3',
              text: 'W ofercie jest mało tanich mieszkania — większość ma pięć pokoje.',
              isCorrect: false,
              feedbackRu: 'После mało и pięć нужен Dopełniacz мн. ч., а не Mianownik!',
            },
          ],
        },
        {
          id: 'ex-a2-03-2-2',
          type: 'matching_pairs',
          skill: 'vocabulary',
          difficulty: 1,
          promptRu: 'Соедините слово в Mianownik (ед. ч.) с его формой в Dopełniacz мн. ч. (dużo / pięć...):',
          leftColumnLabel: 'Ед. число (Mianownik)',
          rightColumnLabel: 'Dużo / 5 ... (Dopełniacz l.mn.)',
          grammarTag: 'Dopełniacz l.mn.: -ów / -y / -∅',
          explanationRu:
            'rachunek → rachunków, klucz → kluczy, mieszkanie → mieszkań, osoba → osób.',
          pairs: [
            { id: 'p1', leftText: 'rachunek (счёт)', rightText: 'rachunków' },
            { id: 'p2', leftText: 'klucz (ключ)', rightText: 'kluczy' },
            { id: 'p3', leftText: 'mieszkanie (квартира)', rightText: 'mieszkań' },
            { id: 'p4', leftText: 'osoba (человек)', rightText: 'osób' },
          ],
        },
        {
          id: 'ex-a2-03-2-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Дополните объявление и список покупок правильными формами Dopełniacz:',
          sentenceTemplate:
            'W nowym biurze pracuje dużo {{0}} (lekarz — мн. ч.), a na stole leży kawałek {{1}} (ser) i paczka {{2}} (kawa).',
          grammarTag: 'Dopełniacz l.mn. + партитив (kawałek sera, paczka kawy)',
          explanationRu:
            'dużo lekarzy (-y после шипящего rz); kawałek sera; paczka kawy.',
          blanks: [
            { acceptedAnswers: ['lekarzy'], baseWordHint: 'lekarz (dużo — мн. ч.)' },
            { acceptedAnswers: ['sera'], baseWordHint: 'ser (kawałek czego?)' },
            { acceptedAnswers: ['kawy'], baseWordHint: 'kawa (paczka czego?)' },
          ],
        },
        {
          id: 'ex-a2-03-2-4',
          type: 'error_detector',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Найдите ошибку в безличном отрицании «Вчера не было соседей» и исправьте глагол:',
          words: ['Wczoraj', 'wieczorem', 'w', 'mieszkaniu', 'nie', 'byli', 'naszych', 'nowych', 'sąsiadów.'],
          errorWordIndex: 5,
          acceptedCorrections: ['było'],
          errorHintRu:
            'С отрицательным «nie» в значении отсутствия (кого? Dopełniacz) всегда ставится безличная форма среднего рода «nie było»!',
          grammarTag: 'Nie ma / nie było + Dopełniacz',
          explanationRu:
            'Только «Wczoraj nie było naszych nowych sąsiadów» (как «nie było + kogo? czego?»).',
        },
        {
          id: 'ex-a2-03-2-5',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите фразу о просмотре квартир: «Мы посмотрели несколько квартир, но у нас ещё нет ключей».',
          targetSentences: ['Obejrzeliśmy kilka mieszkań, ale nie mamy jeszcze kluczy.'],
          tokens: [
            'Obejrzeliśmy',
            'kilka',
            'mieszkań,',
            'ale',
            'nie',
            'mamy',
            'jeszcze',
            'kluczy.',
            'mieszkaniów',
            'klucze',
          ],
          grammarTag: 'kilka mieszkań + nie mamy kluczy',
          explanationRu:
            'kilka + mieszkań (-∅), nie mamy + kluczy (-y, Dopełniacz после отрицания).',
        },
        {
          id: 'ex-a2-03-2-6',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите: «В этом месяце у нас мало счетов и много свободных дней».',
          acceptedAnswers: [
            'W tym miesiącu mamy mało rachunków i dużo wolnych dni.',
            'W tym miesiącu mamy mało rachunków i wiele wolnych dni.',
          ],
          hintTokens: ['W tym miesiącu', 'mamy mało rachunków', 'i dużo wolnych dni.'],
          grammarTag: 'mało rachunków + dużo wolnych dni',
          explanationRu:
            'mało rachunków (-ów), dużo wolnych dni (Dopełniacz мн. ч. от dzień = dni!).',
        },
      ],
    },

    // =========================================================================
    // УРОК 9.3: Живой диалог — Аренда, czynsz, счётчики и поломка стиральной машины
    // =========================================================================
    {
      id: 'les-a2-03-3',
      number: '9.3',
      titlePl: 'Telefon do właściciela: awaria pralki, liczniki i czynsz',
      titleRu: 'Звонок арендодателю: поломка стиральной машины, счётчики и czynsz',
      estimatedMinutes: 13,
      objectivesRu: [
        'Понимать разницу между czynsz najmu (плата хозяину), czynsz administracyjny (коммуналка домкома) и opłaty według liczników (счётчики)',
        'Вежливо сообщать арендодателю о поломке (awaria) и согласовывать визит мастера (fachowiec)',
        'Воспринимать на слух бытовые условия аренды и показания счётчиков',
      ],
      theory: {
        title: 'Как устроена аренда жилья в Польше (умный словарь 2026)',
        summaryRu:
          'При аренде квартиры в Польше вы подписываете umowę najmu и вносите возвратный залог (kaucja — обычно в размере 1 месячной платы). Ежемесячные платежи почти всегда делятся на dwa-trzy elementy: odstępne (плата владельцу), czynsz do wspólnoty/spółdzielni (административный платёж за воду, отопление, вывоз мусора) и prąd/gaz według liczników (свет/газ по счётчикам). Если ломается техника владельца (awaria pralki, lodówki) — звоните хозяину!',
        keyRules: [
          {
            ruleTitle: 'Главные фразы для разговора с арендодателем',
            explanationRu:
              '• Dzień dobry, Panie Marku! Dzwonię w sprawie mieszkania. — Добрый день, пан Марек! Звоню по поводу квартиры.\n• Zepsuła się pralka i nie możemy wyprać ubrań. — Сломалась стиральная машина.\n• Przesyłam zdjęcia liczników prądu i wody. — Отправляю фото счётчиков света и воды.\n• Kiedy może przyjść fachowiec? — Когда сможет прийти мастер?',
            correctExample: 'Panie Marku, wysłałem Panu zdjęcia liczników i kwotę czynszu.',
            translationRu: 'Пан Марек, я отправил Вам фото счётчиков и сумму квартплаты.',
          },
        ],
      },
      dialogue: {
        title: 'Звонок арендодателю Пану Мареку',
        contextRu: 'Павел заметил поломку стиральной машины и заодно сверяет показания счётчиков.',
        lines: [
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Dzień dobry, Panie Marku! Przepraszam, że dzwonię wieczorem, ale mamy małą awarię w łazience.',
            ru: 'Добрый день, пан Марек! Извините, что звоню вечером, но у нас небольшая поломка в ванной.',
            audioUrl: '/audio/mod-a2-03/dlg-1.mp3',
            grammarNote: 'Panie Marku! — вежливый Wołacz от имени Marek',
          },
          {
            speaker: 'Pan Marek',
            role: 'npc',
            pl: 'Dobry wieczór, Panie Pawle! Co się stało? Czy coś przecieka?',
            ru: 'Добрый вечер, пан Павел! Что случилось? Что-то протекает?',
            audioUrl: '/audio/mod-a2-03/dlg-2.mp3',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Nie, wody na podłodze nie ma, ale zepsuła się pralka i w ogóle nie pobiera wody.',
            ru: 'Нет, воды на полу нет, но сломалась стиральная машина и вообще не набирает воду.',
            audioUrl: '/audio/mod-a2-03/dlg-3.mp3',
            grammarNote: 'wody nie ma — Dopełniacz после отрицания',
          },
          {
            speaker: 'Pan Marek',
            role: 'npc',
            pl: 'Rozumiem. Jutro rano zadzwonię do fachowca. Czy ktoś będzie w mieszkaniu między dziesiątą a dwunastą?',
            ru: 'Понимаю. Завтра утром я позвоню мастеру. Будет ли кто-то в квартире с десяти до двенадцати?',
            audioUrl: '/audio/mod-a2-03/dlg-4.mp3',
          },
          {
            speaker: 'Paweł',
            role: 'user',
            pl: 'Tak, jutro nie wychodzę z domu, więc otworzę mu drzwi. I od razu wyślę Panu zdjęcia liczników prądu i gazu.',
            ru: 'Да, завтра я не выхожу из дома, так что открою ему дверь. И заодно отправлю Вам фото счётчиков света и газа.',
            audioUrl: '/audio/mod-a2-03/dlg-5.mp3',
          },
          {
            speaker: 'Pan Marek',
            role: 'npc',
            pl: 'Świetnie, dziękuję za szybką informację! Przejrzę liczniki i potwierdzę kwotę czynszu na ten miesiąc.',
            ru: 'Отлично, спасибо за быструю информацию! Я проверю счётчики и подтвержу сумму квартплаты на этот месяц.',
            audioUrl: '/audio/mod-a2-03/dlg-6.mp3',
          },
        ],
      },
      exercises: [
        {
          id: 'ex-a2-03-3-1',
          type: 'multiple_choice',
          skill: 'listening',
          difficulty: 1,
          promptRu:
            'Прослушайте голосовое сообщение от арендодателя и отметьте, что он просит сделать:',
          audioUrl: '/audio/mod-a2-03/ex-awaria-czynsz.mp3',
          audioTranscriptPl:
            'Dzień dobry, Panie Pawle. Przypominam, że do dziesiątego czekam na czynsz oraz na zdjęcia liczników wody. Fachowiec od pralki przyjdzie w środę o piętnastej.',
          grammarTag: 'Rozumienie ze słuchu: czynsz, liczniki, fachowiec',
          explanationRu:
            'Владелец квартиры ждёт до 10-го числа оплату czynsz и фото счётчиков воды, а мастер придёт в среду в 15:00.',
          options: [
            {
              id: 'opt-1',
              text: 'До 10-го числа оплатить czynsz и прислать фото счётчиков воды; мастер придёт в среду в 15:00.',
              isCorrect: true,
              feedbackRu: 'Точно! Вы уловили и срок оплаты, и время визита мастера.',
            },
            {
              id: 'opt-2',
              text: 'В среду в 10:00 выехать из квартиры, так как закончился договор.',
              isCorrect: false,
              feedbackRu: 'Никакого выезда нет: do dziesiątego ждёт czynsz, а w środę o 15:00 придёт fachowiec.',
            },
            {
              id: 'opt-3',
              text: 'Самостоятельно купить новую стиральную машину вместо залога (kaucja).',
              isCorrect: false,
              feedbackRu: 'Мастер по стиральной машине (fachowiec od pralki) придёт в среду в 15:00.',
            },
          ],
        },
        {
          id: 'ex-a2-03-3-2',
          type: 'multiple_choice',
          skill: 'reading',
          difficulty: 1,
          promptRu:
            'Прочитайте диалог Павла и Пана Марека выше. Что именно сломалось в квартире?',
          grammarTag: 'Czytanie ze zrozumieniem: awaria w mieszkaniu',
          explanationRu:
            'Павел сказал: «wody na podłodze nie ma, ale zepsuła się pralka i w ogóle nie pobiera wody».',
          options: [
            {
              id: 'opt-1',
              text: 'Сломалась стиральная машина (не набирает воду), потопа на полу нет.',
              isCorrect: true,
              feedbackRu: 'Верно! Вы точно поняли все детали.',
            },
            {
              id: 'opt-2',
              text: 'Протекает труба и на полу в ванной много воды.',
              isCorrect: false,
              feedbackRu: 'Павел уточнил: «Nie, wody na podłodze nie ma».',
            },
            {
              id: 'opt-3',
              text: 'Сломался счётчик электроэнергии.',
              isCorrect: false,
              feedbackRu: 'Счётчики (liczniki) в порядке — Павел просто отправит их фото.',
            },
          ],
        },
        {
          id: 'ex-a2-03-3-3',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu:
            'Дополните сообщение арендодателю (Wołacz + Dopełniacz мн. ч. + глагол движения):',
          sentenceTemplate:
            'Panie {{0}} (Marek — звательный п.), przesyłam zdjęcia dwóch {{1}} (licznik — мн. ч.). Dzisiaj nie {{2}} (wychodzić — я) z mieszkania, więc mogę przyjąć fachowca.',
          grammarTag: 'Wołacz (Marku) + Dopełniacz l.mn. (liczników) + wychodzę',
          explanationRu:
            'Panie Marku (Wołacz); dwóch liczników (Dopełniacz мн. ч. -ów); nie wychodzę (регулярный процесс / пребывание дома).',
          blanks: [
            { acceptedAnswers: ['Marku'], baseWordHint: 'Marek (Panie ...!)' },
            { acceptedAnswers: ['liczników'], baseWordHint: 'licznik (dwóch ...)' },
            { acceptedAnswers: ['wychodzę'], baseWordHint: 'wychodzić (я выхожу)' },
          ],
        },
        {
          id: 'ex-a2-03-3-4',
          type: 'word_bank',
          skill: 'speaking',
          difficulty: 2,
          promptRu:
            'Соберите фразу по телефону: «Когда мастер сможет прийти в нашу квартиру?».',
          targetSentences: ['Kiedy fachowiec będzie mógł przyjść do naszego mieszkania?'],
          tokens: [
            'Kiedy',
            'fachowiec',
            'będzie',
            'mógł',
            'przyjść',
            'do',
            'naszego',
            'mieszkania?',
            'przychodzić',
            'w mieszkaniu?',
          ],
          grammarTag: 'będzie mógł przyjść do naszego mieszkania',
          explanationRu:
            'прийти один раз = przyjść, направление внутрь = do naszego mieszkania (Dopełniacz).',
        },
        {
          id: 'ex-a2-03-3-5',
          type: 'free_translation',
          skill: 'writing',
          difficulty: 3,
          promptRu:
            'Переведите: «В нашей квартире три комнаты, много окон, а в ванной сломалась стиральная машина».',
          acceptedAnswers: [
            'W naszym mieszkaniu są trzy pokoje, dużo okien, a w łazience zepsuła się pralka.',
            'Nasze mieszkanie ma trzy pokoje, dużo okien, a w łazience zepsuła się pralka.',
          ],
          hintTokens: [
            'W naszym mieszkaniu',
            'są trzy pokoje,',
            'dużo okien,',
            'a w łazience zepsuła się pralka.',
          ],
          grammarTag: 'trzy pokoje + dużo okien (D.l.mn.) + zepsuła się pralka',
          explanationRu:
            'trzy pokoje (2–4 = И.п. мн. ч.), dużo okien (-∅ с беглым «e»!), w łazience (c→z).',
        },
      ],
    },
  ],

  // ===========================================================================
  // СЛОВАРЬ МОДУЛЯ 9 (12 карточек SRS)
  // ===========================================================================
  vocabulary: [
    {
      id: 'voc-a2-03-czynsz',
      pl: 'czynsz',
      ru: 'арендная / коммунальная плата (квартплата)',
      pronunciationHint: 'чынш',
      audioUrl: '/audio/mod-a2-03/voc-czynsz.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'płacić czynsz (Вин. п.); wysokość czynszu (Род. п.)',
      examples: [
        {
          pl: 'Czynsz za to dwupokojowe mieszkanie wynosi trzy tysiące złotych.',
          ru: 'Квартплата за эту двухкомнатную квартиру составляет три тысячи злотых.',
        },
      ],
      srsPromptSentence: 'Co miesiąc dziesiątego dnia przelewam {{0}} na konto właściciela.',
      srsAcceptedAnswers: ['czynsz'],
      srsBaseHint: 'квартплата (Вин. п.)',
    },
    {
      id: 'voc-a2-03-kaucja',
      pl: 'kaucja',
      ru: 'возвратный залог / депозит при аренде',
      pronunciationHint: 'кауцья',
      audioUrl: '/audio/mod-a2-03/voc-kaucja.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'wpłacić kaucję (Вин. п.), zwrot kaucji (Род. п.)',
      examples: [
        {
          pl: 'Przy podpisaniu umowy trzeba wpłacić zwrotną kaucję.',
          ru: 'При подписании договора нужно внести возвратный залог.',
        },
      ],
      srsPromptSentence: 'Czy muszę zapłacić {{0}} w wysokości jednego miesiąca?',
      srsAcceptedAnswers: ['kaucję'],
      srsBaseHint: 'kaucja (Вин. п.)',
    },
    {
      id: 'voc-a2-03-licznik',
      pl: 'licznik',
      ru: 'счётчик (воды, света, газа)',
      pronunciationHint: 'личник',
      audioUrl: '/audio/mod-a2-03/voc-licznik.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'spisać liczniki; Dopełniacz мн. ч.: liczników',
      examples: [
        {
          pl: 'Pod koniec miesiąca robię zdjęcia wszystkich liczników.',
          ru: 'В конце месяца я делаю фото всех счётчиков.',
        },
      ],
      srsPromptSentence: 'Proszę spisać stan obu {{0}} — wody i prądu.',
      srsAcceptedAnswers: ['liczników'],
      srsBaseHint: 'licznik (Род. п. мн. ч.)',
    },
    {
      id: 'voc-a2-03-awaria',
      pl: 'awaria',
      ru: 'поломка / авария / сбой',
      pronunciationHint: 'аварья',
      audioUrl: '/audio/mod-a2-03/voc-awaria.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'zgłosić awarię (сообщить о поломке), usunąć awarię',
      examples: [
        {
          pl: 'W bloku była awaria windy i musieliśmy wchodzić po schodach.',
          ru: 'В доме сломался лифт, и нам пришлось подниматься по лестнице.',
        },
      ],
      srsPromptSentence: 'Dzwonię do właściciela, żeby zgłosić {{0}} ogrzewania.',
      srsAcceptedAnswers: ['awarię'],
      srsBaseHint: 'awaria (Вин. п.)',
    },
    {
      id: 'voc-a2-03-pralka',
      pl: 'pralka',
      ru: 'стиральная машина',
      pronunciationHint: 'пралька',
      audioUrl: '/audio/mod-a2-03/voc-pralka.mp3',
      partOfSpeech: 'noun',
      gender: 'f',
      governmentHint: 'zepsuła się pralka (сломалась стиральная машина)',
      examples: [
        {
          pl: 'W łazience stoi nowa pralka automatyczna.',
          ru: 'В ванной стоит новая стиральная машина-автомат.',
        },
      ],
      srsPromptSentence: 'Niestety {{0}} przestała działać i nie możemy wyprać rzeczy.',
      srsAcceptedAnswers: ['pralka'],
      srsBaseHint: 'стиральная машина (Им. п.)',
    },
    {
      id: 'voc-a2-03-fachowiec',
      pl: 'fachowiec',
      ru: 'мастер / специалист по ремонту',
      pronunciationHint: 'фаховец',
      audioUrl: '/audio/mod-a2-03/voc-fachowiec.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'wezwać fachowca (вызвать мастера), D. мн. ч.: fachowców',
      examples: [
        {
          pl: 'Dobry fachowiec szybko naprawił zepsutą pralkę.',
          ru: 'Хороший мастер быстро починил сломанную стиральную машину.',
        },
      ],
      srsPromptSentence: 'Właściciel obiecał, że jutro rano wezwie {{0}}.',
      srsAcceptedAnswers: ['fachowca'],
      srsBaseHint: 'fachowiec (одуш. м.р. Вин. п.)',
    },
    {
      id: 'voc-a2-03-chodzic',
      pl: 'chodzić (chodzę, chodzisz)',
      ru: 'ходить (пешком, регулярно / туда-обратно)',
      pronunciationHint: 'ходжич (ходзэ, ходжиш)',
      audioUrl: '/audio/mod-a2-03/voc-chodzic.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'chodzić na piechotę / do pracy / na zakupy',
      examples: [
        {
          pl: 'Codziennie wieczorem chodzę na krótki spacer po parku.',
          ru: 'Каждый вечер я хожу на короткую прогулку по парку.',
        },
      ],
      srsPromptSentence: 'Zawsze w sobotę rano {{0}} (я) na targ po świeże warzywa.',
      srsAcceptedAnswers: ['chodzę'],
      srsBaseHint: 'chodzić (я хожу)',
    },
    {
      id: 'voc-a2-03-jezdzic',
      pl: 'jeździć (jeżdżę, jeździsz)',
      ru: 'ездить (транспортом, регулярно)',
      pronunciationHint: 'ежьджич (ежджэ)',
      audioUrl: '/audio/mod-a2-03/voc-jezdzic.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'jeździć pociągiem / tramwajem / rowerem (Narzędnik!)',
      examples: [
        {
          pl: 'Latem często jeżdżę do biura rowerem.',
          ru: 'Летом я часто езжу в офис на велосипеде.',
        },
      ],
      srsPromptSentence: 'Moi znajomi rzadko {{0}} samochodem po centrum.',
      srsAcceptedAnswers: ['jeżdżą'],
      srsBaseHint: 'jeździć (они ездят — дж!)',
    },
    {
      id: 'voc-a2-03-wejsc',
      pl: 'wchodzić / wejść',
      ru: 'входить / войти',
      pronunciationHint: 'входжич / вэйшьч',
      audioUrl: '/audio/mod-a2-03/voc-wejsc.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'wejść do mieszkania / do pokoju; wszedłem / weszłam',
      examples: [
        {
          pl: 'Kiedy weszliśmy do salonu, zobaczyliśmy wielkie okno.',
          ru: 'Когда мы вошли в гостиную, мы увидели большое окно.',
        },
      ],
      srsPromptSentence: 'Wczoraj późno wieczorem {{0}} (я — жен. род) do nowego mieszkania.',
      srsAcceptedAnswers: ['weszłam'],
      srsBaseHint: 'wejść (я вошла — без «d»!)',
    },
    {
      id: 'voc-a2-03-wyjsc',
      pl: 'wychodzić / wyjść',
      ru: 'выходить / выйти',
      pronunciationHint: 'выходжич / выйшьч',
      audioUrl: '/audio/mod-a2-03/voc-wyjsc.mp3',
      partOfSpeech: 'verb',
      governmentHint: 'wyjść z domu / z pracy; wyszedłem / wyszłam',
      examples: [
        {
          pl: 'Muszę wyjść z domu o siódmej trzydzieści, żeby zdążyć na pociąg.',
          ru: 'Я должен выйти из дома в 7:30, чтобы успеть на поезд.',
        },
      ],
      srsPromptSentence: 'Właśnie {{0}} (я — муж. род) z biura i idę na przystanek.',
      srsAcceptedAnswers: ['wyszedłem'],
      srsBaseHint: 'wyjść (я вышел — м.р.)',
    },
    {
      id: 'voc-a2-03-kawalek',
      pl: 'kawałek',
      ru: 'кусок / кусочек (чего? — Dopełniacz)',
      pronunciationHint: 'кавалэк',
      audioUrl: '/audio/mod-a2-03/voc-kawalek.mp3',
      partOfSpeech: 'noun',
      gender: 'm',
      governmentHint: 'kawałek sera / chleba / ciasta / pizzy',
      examples: [
        {
          pl: 'Poproszę duży kawałek żółtego sera i paczkę kawy.',
          ru: 'Дайте, пожалуйста, большой кусок жёлтого сыра и пачку кофе.',
        },
      ],
      srsPromptSentence: 'Do herbaty kupiliśmy jeszcze {{0}} sernika.',
      srsAcceptedAnswers: ['kawałek'],
      srsBaseHint: 'кусочек (Вин. п.)',
    },
    {
      id: 'voc-a2-03-kilka',
      pl: 'kilka / kilkanaście',
      ru: 'несколько / больше десяти (+ Dopełniacz мн. ч.)',
      pronunciationHint: 'килька / кильканашьче',
      audioUrl: '/audio/mod-a2-03/voc-kilka.mp3',
      partOfSpeech: 'phrase',
      governmentHint: 'kilka mieszkań / kilka dni / kilka osób (люди часто: kilku kolegów)',
      examples: [
        {
          pl: 'W tym budynku jest kilka wolnych mieszkań na wynajem.',
          ru: 'В этом доме есть несколько свободных квартир в аренду.',
        },
      ],
      srsPromptSentence: 'Przed podpisaniem umowy obejrzeliśmy {{0}} mieszkań na Mokotowie.',
      srsAcceptedAnswers: ['kilka'],
      srsBaseHint: 'несколько (ср. р. мн. ч.)',
    },
  ],

  // =========================================================================
  // КВЕСТ МОДУЛЯ 9
  // =========================================================================
  quest: {
    id: 'quest-a2-03',
    title: 'Миссия 9: Договор аренды (umowa najmu) и вызов мастера при поломке',
    descriptionRu:
      'Вы снимаете квартиру в Польше. Поговорите с владельцем (Wołacz: Panie Marku!), разберитесь в количестве комнат/счётчиков (Dopełniacz мн. ч.) и организуйте визит мастера.',
    locationName: 'Mieszkanie na wynajem (Wrocław / Warszawa)',
    completionTitleRu: 'Квартирный вопрос решён на уровне A2!',
    completionMessageRu:
      'Вы уверенно владеете глаголами движения, звательным падежом Panie Marku и сложными формами Dopełniacz множественного числа.',
    steps: [
      {
        id: 'qstep-a2-03-1',
        stepTitle: 'Этап 1: Уточнение условий аренды',
        situationRu: 'Вы осматриваете квартиру и уточняете у владельца, сколько здесь комнат и включена ли коммуналка в цену.',
        npcSpeaker: 'Pan Marek (Właściciel)',
        npcLinePl: 'Zapraszam do środka! Jak się Państwu podoba to mieszkanie i czy mają Państwo jakieś pytania?',
        npcAudioUrl: '/audio/mod-a2-03/quest-npc-1.mp3',
        exercise: {
          id: 'ex-a2-03-q1',
          type: 'multiple_choice',
          skill: 'speaking',
          difficulty: 1,
          promptRu: 'Выберите вежливый вопрос без грамматических ошибок:',
          grammarTag: 'Wołacz (Panie Marku) + Dopełniacz l.mn. (czynsz, liczników)',
          explanationRu:
            '«Panie Marku» (Wołacz), «czynsz» (плата) и «opłaty według liczników» (счётчики в Dopełniacz мн. ч. -ów).',
          options: [
            {
              id: 'opt-1',
              text: 'Panie Marku, ile wynosi czynsz i czy płacimy osobno według liczników?',
              isCorrect: true,
              feedbackRu: 'Идеально! Точный Wołacz «Panie Marku» и правильный «liczników».',
            },
            {
              id: 'opt-2',
              text: 'Panie Marek, ile kosztuje czynszu i czy płacimy według liczniki?',
              isCorrect: false,
              feedbackRu: 'Ошибки: нужно «Panie Marku», «wynosi czynsz», и после «według» нужен Dopełniacz «liczników».',
            },
            {
              id: 'opt-3',
              text: 'Pan Marek, gdzie jest kaucja i dużo kluczów do mieszkaniów?',
              isCorrect: false,
              feedbackRu: 'Неверно: нужно обращение Panie Marku, а также «kluczy» и «mieszkań».',
            },
          ],
        },
      },
      {
        id: 'qstep-a2-03-2',
        stepTitle: 'Этап 2: Сообщение о поломке',
        situationRu: 'Через месяц сломалась стиральная машина. Сообщите об этом и скажите, когда пришли домой.',
        npcSpeaker: 'Pan Marek (Właściciel)',
        npcLinePl: 'Halo, słucham? Czy coś się zepsuło w mieszkaniu?',
        npcAudioUrl: '/audio/mod-a2-03/quest-npc-2.mp3',
        exercise: {
          id: 'ex-a2-03-q2',
          type: 'cloze_input',
          skill: 'grammar',
          difficulty: 2,
          promptRu: 'Заполните рассказ (глагол движения в прош. вр. + отсутствие в Dopełniacz):',
          sentenceTemplate:
            'Kiedy {{0}} (wejść — я м.р.) do łazienki, zobaczyłem, że zepsuła się pralka i w ogóle nie {{1}} (być — прош. ср.р.) ciepłej wody.',
          grammarTag: 'wszedłem + nie było ciepłej wody',
          explanationRu:
            'wejść (1 л. м.р.) = wszedłem; безличное отрицание «не было» = nie było.',
          blanks: [
            { acceptedAnswers: ['wszedłem'], baseWordHint: 'wejść (я вошёл — м.р.)' },
            { acceptedAnswers: ['było'], baseWordHint: 'nie ... (не было)' },
          ],
        },
      },
      {
        id: 'qstep-a2-03-3',
        stepTitle: 'Этап 3: Передача ключей и приход мастера',
        situationRu: 'Подтвердите в сообщении, что мастер может войти утром и у него есть комплект ключей.',
        exercise: {
          id: 'ex-a2-03-q3',
          type: 'word_bank',
          skill: 'writing',
          difficulty: 2,
          promptRu:
            'Соберите фразу: «Мастер придёт завтра и у нас есть несколько запасных ключей».',
          targetSentences: ['Fachowiec przyjdzie jutro i mamy kilka zapasowych kluczy.'],
          tokens: [
            'Fachowiec',
            'przyjdzie',
            'jutro',
            'i',
            'mamy',
            'kilka',
            'zapasowych',
            'kluczy.',
            'przychodzi',
            'kluczów',
          ],
          grammarTag: 'przyjdzie + kilka zapasowych kluczy',
          explanationRu:
            'придёт = przyjdzie; kilka + Dopełniacz мн. ч. (zapasowych kluczy).',
        },
      },
    ],
  },

  // ===========================================================================
  // ИТОГОВЫЙ ТЕСТ МОДУЛЯ 9
  // ===========================================================================
  finalTest: {
    id: 'test-a2-03',
    passingScorePercent: 80,
    exercises: [
      {
        id: 'test-a2-03-1',
        type: 'multiple_choice',
        skill: 'listening',
        difficulty: 2,
        promptRu:
          'Прослушайте сообщение мастера по ремонту и отметьте верный смысл:',
        audioUrl: '/audio/mod-a2-03/ex-a2-03-test-audio.mp3',
        audioTranscriptPl:
          'Dzień dobry, jestem już pod klatką, ale niestety nikogo nie ma w domu i nie mogę wejść. Wrócę za dwie godziny.',
        grammarTag: 'Test A2.3: rozumienie ze słuchu (nikogo nie ma, wejść, za dwie godziny)',
        explanationRu:
          'Мастер у подъезда, но никого нет дома («nikogo nie ma w domu»), поэтому он не может войти («nie mogę wejść») и вернётся через 2 часа («za dwie godziny»).',
        options: [
          {
            id: 'opt-1',
            text: 'Мастер уже у подъезда, но никого нет дома — он не может войти и вернётся через 2 часа.',
            isCorrect: true,
            feedbackRu: 'Точно! Вы уловили все ключевые конструкции уровня A2.',
          },
          {
            id: 'opt-2',
            text: 'Мастер уже вошёл в квартиру два часа назад и ждёт хозяина.',
            isCorrect: false,
            feedbackRu: 'Он сказал: «nie mogę wejść. Wrócę za dwie godziny».',
          },
        ],
      },
      {
        id: 'test-a2-03-2',
        type: 'cloze_input',
        skill: 'grammar',
        difficulty: 2,
        promptRu: 'Поставьте слова в скобках в Dopełniacz множественного числа:',
        sentenceTemplate:
          'W tym nowym bloku jest dużo {{0}} (mieszkanie), ale na razie brakuje wolnych {{1}} (miejsce) parkingowych i {{2}} (klucz).',
        grammarTag: 'Test A2.3: Dopełniacz l.mn. (mieszkań, miejsc, kluczy)',
        explanationRu:
          'mieszkanie → mieszkań (-∅); miejsce → miejsc (-∅); klucz → kluczy (-y).',
        blanks: [
          { acceptedAnswers: ['mieszkań'], baseWordHint: 'mieszkanie (dużo — мн. ч.)' },
          { acceptedAnswers: ['miejsc'], baseWordHint: 'miejsce (brakuje — мн. ч.)' },
          { acceptedAnswers: ['kluczy'], baseWordHint: 'klucz (brakuje — мн. ч.)' },
        ],
      },
      {
        id: 'test-a2-03-3',
        type: 'error_detector',
        skill: 'grammar',
        difficulty: 2,
        promptRu:
          'Найдите ошибку в глаголе движения «езжу регулярно на работу трамваем» и исправьте её:',
        words: ['Od', 'miesiąca', 'codziennie', 'jadę', 'do', 'pracy', 'tramwajem', 'numer', 'osiem.'],
        errorWordIndex: 3,
        acceptedCorrections: ['jeżdżę'],
        errorHintRu:
          'Маркер регулярности «codziennie» (каждый день) требует разнонаправленного глагола «jeżdżę» вместо «jadę».',
        grammarTag: 'Test A2.3: codziennie jeżdżę (nie jadę)',
        explanationRu:
          'Регулярное передвижение транспортом = jeździć (я: jeżdżę).',
      },
      {
        id: 'test-a2-03-4',
        type: 'multiple_choice',
        skill: 'vocabulary',
        difficulty: 1,
        promptRu: 'Как правильно сказать «пять комнат» по-польски?',
        grammarTag: 'Test A2.3: pięć pokoi (Dopełniacz l.mn.)',
        explanationRu:
          'Слово «pokój» во множественном числе родительного падежа имеет форму «pokoi» (НЕ «pokojów»!).',
        options: [
          {
            id: 'opt-1',
            text: 'pięć pokoi',
            isCorrect: true,
            feedbackRu: 'Верно! Исключение на -i: pięć pokoi, dużo pokoi.',
          },
          {
            id: 'opt-2',
            text: 'pięć pokojów',
            isCorrect: false,
            feedbackRu: 'Типичная ошибка! В современном польском используется форма «pięć pokoi».',
          },
        ],
      },
      {
        id: 'test-a2-03-5',
        type: 'word_bank',
        skill: 'speaking',
        difficulty: 2,
        promptRu:
          'Соберите фразу: «Вчера я вышла из дома рано утром и купила пачку кофе».',
        targetSentences: ['Wczoraj wyszłam z domu wcześnie rano i kupiłam paczkę kawy.'],
        tokens: [
          'Wczoraj',
          'wyszłam',
          'z',
          'domu',
          'wcześnie',
          'rano',
          'i',
          'kupiłam',
          'paczkę',
          'kawy.',
          'wyszedłam',
          'kawę.',
        ],
        grammarTag: 'Test A2.3: wyszłam z domu + paczkę kawy',
        explanationRu:
          'ж.р. от wyjść = wyszłam (без -e- и -d-), пачка чего? = paczkę kawy.',
      },
      {
        id: 'test-a2-03-6',
        type: 'free_translation',
        skill: 'writing',
        difficulty: 3,
        promptRu:
          'Переведите (от мужского или женского лица): «Пан Марек, я уже заплатил (заплатила) квартплату и отправил (отправила) фото счётчиков».',
        acceptedAnswers: [
          'Panie Marku, już zapłaciłem czynsz i wysłałem zdjęcia liczników.',
          'Panie Marku, już zapłaciłam czynsz i wysłałam zdjęcia liczników.',
          'Panie Marku, zapłaciłem już czynsz i wysłałem zdjęcia liczników.',
          'Panie Marku, zapłaciłam już czynsz i wysłałam zdjęcia liczników.',
        ],
        hintTokens: [
          'Panie Marku,',
          'już zapłaciłem / zapłaciłam',
          'czynsz',
          'i wysłałem / wysłałam zdjęcia liczników.',
        ],
        grammarTag: 'Test A2.3: Panie Marku + czynsz + zdjęcia liczników',
        explanationRu:
          'Panie Marku (Wołacz) + zapłaciłem/-łam czynsz + zdjęcia liczników (Dopełniacz мн. ч.).',
      },
    ],
  },

  errorClinic: [
    {
      tag: 'ERR_VERB_GOV',
      title: '«Jadę / idę» сейчас vs «jeżdżę / chodzę» регулярно',
      wrongPl: 'Codziennie idę na piechotę do biura i potem jadę metrem do sklepu.',
      correctPl: 'Codziennie chodzę na piechotę do biura i potem jeżdżę metrem do sklepu.',
      explanationRu:
        'При словах «codziennie, często, zwykle» всегда используйте chodzę (пешком) и jeżdżę (транспортом). Формы «idę / jadę» обозначают одно конкретное движение прямо сейчас.',
    },
    {
      tag: 'ERR_VERB_GOV',
      title: 'Прошедшее время глаголов wejść / wyjść / przyjść',
      wrongPl: 'Wczoraj weszłem do mieszkania, a moja żona wyszedła do pracy.',
      correctPl: 'Wczoraj wszedłem do mieszkania, a moja żona wyszła do pracy.',
      explanationRu:
        'Запомните чередование: в 1–3 л. ед. ч. мужского рода сохраняется «d» (wszedłem, wyszedłem, przyszedłem), а в женском роде и во всём множественном числе «d» исчезает (weszłam, wyszła, weszliśmy).',
    },
    {
      tag: 'ERR_PAN_INFLECTION',
      title: 'Wołacz в обращении «Panie Marku!» (не «Panie Marek!»)',
      wrongPl: 'Dzień dobry, Panie Marek! Czy otrzymał Pan czynsz?',
      correctPl: 'Dzień dobry, Panie Marku! Czy otrzymał Pan czynsz?',
      explanationRu:
        'После слова Panie имя обязательно ставится в звательный падеж (Wołacz): Marek → Panie Marku, Paweł → Panie Pawle, Piotr → Panie Piotrze.',
    },
    {
      tag: 'ERR_GENITIVE_NEGATION',
      title: 'Окончания Dopełniacz мн. ч.: mieszkań, okien, pokoi, kluczy',
      wrongPl: 'Obejrzeliśmy pięć pokojów, dużo mieszkaniów i nie mamy kluczów.',
      correctPl: 'Obejrzeliśmy pięć pokoi, dużo mieszkań i nie mamy kluczy.',
      explanationRu:
        'Не добавляйте -ów ко всем словам подряд! В среднем и женском роде обычно нулевое окончание (mieszkań, okien, osób), а мягкие мужские слова берут -i / -y (pokoi, kluczy, lekarzy).',
    },
  ],
};
