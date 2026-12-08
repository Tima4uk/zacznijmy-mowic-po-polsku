export interface RoleplayScenario {
  id: string;
  iconEmoji: string;
  titlePl: string;
  titleRu: string;
  npcName: string;
  npcRoleRu: string;
  voice: 'female' | 'male';
  defaultLevel: 'A1' | 'A2' | 'B1';
  openingLinePl: string;
  openingLineRu: string;
  goalsRu: string[];
  suggestedOpenersPl: string[];
}

export const ROLEPLAY_SCENARIOS: RoleplayScenario[] = [
  {
    id: 'rp-urzad',
    iconEmoji: '🏛️',
    titlePl: 'Urząd Wojewódzki • Karta pobytu',
    titleRu: 'Ужонд: подача на карту побыта и донос документов',
    npcName: 'Pani Katarzyna',
    npcRoleRu: 'Инспектор по делам иностранцев (Urząd Wojewódzki)',
    voice: 'female',
    defaultLevel: 'A1',
    openingLinePl:
      'Dzień dobry! Zapraszam do okienka numer cztery. W jakiej sprawie Pan lub Pani przychodzi?',
    openingLineRu:
      'Добрый день! Прошу к окошку номер четыре. По какому вопросу вы пришли?',
    goalsRu: [
      'Вежливо поздороваться с обращением Pani',
      'Назвать цель визита (подача / донос документов на карту побыта или PESEL)',
      'Уточнить сроки рассмотрения дела или недостающие бумаги',
    ],
    suggestedOpenersPl: [
      'Dzień dobry! Chciałbym złożyć wniosek o kartę pobytu.',
      'Dzień dobry Pani! Przyniosłem brakujące zaświadczenie z pracy.',
    ],
  },
  {
    id: 'rp-nfz',
    iconEmoji: '🩺',
    titlePl: 'Przychodnia NFZ • Wizyta u lekarza',
    titleRu: 'Поликлиника NFZ: запись на приём и жалоба на симптомы',
    npcName: 'Doktor Nowak',
    npcRoleRu: 'Семейный врач (lekarz rodzinny POZ)',
    voice: 'male',
    defaultLevel: 'A1',
    openingLinePl:
      'Dzień dobry! Proszę usiąść. Co Panu lub Pani dolega i od kiedy ma Pan te objawy?',
    openingLineRu:
      'Добрый день! Присаживайтесь. На что жалуетесь и с каких пор у вас эти симптомы?',
    goalsRu: [
      'Описать 2 симптома (температура, горло, кашель, голова)',
      'Сказать, сколько дней длится болезнь (od trzech dni / od wczoraj)',
      'Попросить электронный рецепт (e-recepta) и больничный (zwolnienie L4)',
    ],
    suggestedOpenersPl: [
      'Dzień dobry, Panie Doktorze! Od wczoraj bardzo boli mnie gardło i mam gorączkę.',
      'Czy może mi Pan wystawić e-receptę i zwolnienie L4 do piątku?',
    ],
  },
  {
    id: 'rp-najem',
    iconEmoji: '🔑',
    titlePl: 'Właściciel mieszkania • Awarie i czynsz',
    titleRu: 'Звонок арендодателю: поломка в квартире и оплата',
    npcName: 'Pan Marek',
    npcRoleRu: 'Владелец квартиры (właściciel mieszkania)',
    voice: 'male',
    defaultLevel: 'A2',
    openingLinePl:
      'Halo, słucham? Dzień dobry! Czy wszystko w porządku w mieszkaniu?',
    openingLineRu:
      'Алло, слушаю? Добрый день! Всё ли в порядке в квартире?',
    goalsRu: [
      'Сообщить о поломке (например, стиральная машина или отопление)',
      'Договориться о дне и времени прихода мастера (fachowiec)',
      'Уточнить счёт за коммуналку (czynsz / prąd) или показать счётчик',
    ],
    suggestedOpenersPl: [
      'Dzień dobry, Panie Marku! Dzwonię, bo w łazience zepsuła się pralka.',
      'Kiedy może przyjść fachowiec? Pracuję z domu i jestem dostępny po siedemnastej.',
    ],
  },
  {
    id: 'rp-apteka',
    iconEmoji: '💊',
    titlePl: 'W aptece • Lek bez recepty',
    titleRu: 'В аптеке: подбор лекарства без рецепта',
    npcName: 'Pani Zofia',
    npcRoleRu: 'Фармацевт (farmaceutka w aptece)',
    voice: 'female',
    defaultLevel: 'A1',
    openingLinePl:
      'Dzień dobry! W czym mogę pomóc? Szuka Pan czegoś konkretnego czy na receptę?',
    openingLineRu:
      'Добрый день! Чем могу помочь? Вы ищете что-то конкретное или по рецепту?',
    goalsRu: [
      'Объяснить, что нужно (от боли, простуды или кашля)',
      'Спросить дозировку (как часто принимать)',
      'Оплатить покупку картой и попросить чек (paragon)',
    ],
    suggestedOpenersPl: [
      'Dzień dobry! Poproszę coś na ból głowy i katar bez recepty.',
      'Jak często trzeba brać te tabletki? Zapłacę kartą.',
    ],
  },
  {
    id: 'rp-praca',
    iconEmoji: '💼',
    titlePl: 'Rozmowa kwalifikacyjna • Nowa praca',
    titleRu: 'Собеседование: рассказ об опыте, зарплате и графике',
    npcName: 'Pani Agnieszka',
    npcRoleRu: 'HR-менеджер польской компании',
    voice: 'female',
    defaultLevel: 'B1',
    openingLinePl:
      'Dzień dobry! Dziękujemy za przesłanie CV. Czy może Pan krótko opowiedzieć o swoim doświadczeniu zawodowym?',
    openingLineRu:
      'Добрый день! Спасибо за резюме. Можете коротко рассказать о своём профессиональном опыте?',
    goalsRu: [
      'Назвать свою профессию в Творительном падеже (Jestem...)',
      'Рассказать о прошлом опыте в Czas przeszły (Pracowałem/Pracowałam...)',
      'Спросить об условиях договора (umowa o pracę) и формате работы',
    ],
    suggestedOpenersPl: [
      'Dzień dobry! Z zawodu jestem programistą i przez trzy lata pracowałem w międzynarodowym zespole.',
      'Czy oferują Państwo umowę o pracę i pracę hybrydową?',
    ],
  },
  {
    id: 'rp-free',
    iconEmoji: '☕',
    titlePl: 'Rozmowa przy kawie • Wolny temat',
    titleRu: 'Свободный разговор по-польски с другом на любую тему',
    npcName: 'Piotr',
    npcRoleRu: 'Приятель из Вроцлава (неформальное общение на «ty»)',
    voice: 'male',
    defaultLevel: 'A2',
    openingLinePl:
      'Cześć! Jak minął Ci dzień i nad czym dzisiaj pracujesz albo jak uczysz się polskiego?',
    openingLineRu:
      'Привет! Как прошёл твой день, над чем сегодня работаешь или как учишь польский?',
    goalsRu: [
      'Потренировать живую разговорную речь без шаблонов',
      'Рассказать, что делал(а) вчера и какие планы на выходные',
      'Задать собеседнику встречный вопрос',
    ],
    suggestedOpenersPl: [
      'Cześć Piotr! Wczoraj dużo pracowałem, a w weekend jadę nad morze.',
      'Uczę się polskiego już od kilku miesięcy. A co Ty robisz w wolnym czasie?',
    ],
  },
];

export function getRoleplayScenarioById(id?: string): RoleplayScenario {
  return ROLEPLAY_SCENARIOS.find((s) => s.id === id) ?? ROLEPLAY_SCENARIOS[0];
}
