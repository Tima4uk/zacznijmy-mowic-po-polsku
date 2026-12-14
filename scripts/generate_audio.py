import asyncio
import os
import re
import sys
import edge_tts

sys.stdout.reconfigure(encoding="utf-8")

ROOT_DIR = os.path.join(os.path.dirname(__file__), "..")
PUBLIC_AUDIO_DIR = os.path.join(ROOT_DIR, "public", "audio")
VOCAB_PACKS_TS = os.path.join(ROOT_DIR, "src", "content", "vocab-packs.ts")

VOICE_FEMALE = "pl-PL-ZofiaNeural"
VOICE_MALE = "pl-PL-MarekNeural"

AUDIO_MODULES = {
    "mod-a0-01": [
        ("ex-kurier-jutro.mp3", VOICE_MALE, "Będę u Pana jutro rano pod sklepem."),
        (
            "ex-urzad-telefon.mp3",
            VOICE_FEMALE,
            "Dzwonię z Urzędu Wojewódzkiego w sprawie Pana wniosku. Proszę jutro rano o dziewiątej przynieść oryginał paszportu.",
        ),
        ("dlg-1.mp3", VOICE_FEMALE, "Dzień dobry! W czym mogę Panu pomóc?"),
        ("dlg-2.mp3", VOICE_MALE, "Dzień dobry! Chcę złożyć wniosek o numer PESEL."),
        (
            "dlg-3.mp3",
            VOICE_FEMALE,
            "Proszę bardzo. Czy ma Pan przy sobie paszport i wypełniony formularz?",
        ),
        ("dlg-4.mp3", VOICE_MALE, "Tak, proszę. Oto mój paszport i formularz."),
        ("dlg-5.mp3", VOICE_FEMALE, "Dziękuję. Jak ma Pan na imię i skąd Pan jest?"),
        (
            "dlg-6.mp3",
            VOICE_MALE,
            "Mam na imię Paweł, nazywam się Kowalczyk. Jestem z Białorusi, ale teraz mieszkam we Wrocławiu.",
        ),
        (
            "dlg-7.mp3",
            VOICE_FEMALE,
            "Czy to Pana aktualny numer telefonu i adres zamieszkania?",
        ),
        ("dlg-8.mp3", VOICE_MALE, "Tak, wszystko się zgadza."),
        (
            "dlg-9.mp3",
            VOICE_FEMALE,
            "Proszę podpisać tutaj na dole. Numer PESEL jest już gotowy. Do widzenia!",
        ),
        (
            "quest-npc-1.mp3",
            VOICE_FEMALE,
            "Dzień dobry! Zapraszam do stanowiska numer cztery. W czym mogę pomóc?",
        ),
        ("voc-byc.mp3", VOICE_MALE, "być. Jestem, jesteś, jest. Jestem z Białorusi, z Mińska."),
        ("voc-nazywac-sie.mp3", VOICE_MALE, "nazywać się. Nazywam się Paweł Kowalczyk."),
        ("voc-miec-na-imie.mp3", VOICE_FEMALE, "mieć na imię. Jak ma Pani na imię?"),
        ("voc-wniosek.mp3", VOICE_MALE, "wniosek. Chcę złożyć wniosek o numer PESEL."),
        ("voc-sklep.mp3", VOICE_FEMALE, "sklep. Ten sklep jest czynny do dwudziestej drugiej."),
        ("voc-jutro.mp3", VOICE_MALE, "jutro. Zobaczymy się jutro rano."),
        ("voc-rano.mp3", VOICE_FEMALE, "rano. Codziennie rano piję kawę."),
        ("voc-tydzien.mp3", VOICE_MALE, "tydzień. Jestem w Polsce już jeden tydzień."),
        (
            "voc-parter.mp3",
            VOICE_FEMALE,
            "parter, pierwsze piętro. Kasa urzędu jest na parterze, a pokój numer dwanaście na pierwszym piętrze.",
        ),
        (
            "voc-adres.mp3",
            VOICE_FEMALE,
            "adres zamieszkania. Proszę wpisać aktualny adres zamieszkania.",
        ),
        ("voc-zgadza-sie.mp3", VOICE_MALE, "zgadza się. Tak, wszystko się zgadza."),
        ("voc-mieszkac.mp3", VOICE_MALE, "mieszkać. Teraz mieszkam w Polsce."),
    ],
    "mod-a1-01": [
        (
            "ex-zawod-pensja.mp3",
            VOICE_FEMALE,
            "Jaki ma Pan zawód i jakiej pensji Pan oczekuje?",
        ),
        (
            "ex-kanapa-dywan.mp3",
            VOICE_MALE,
            "W dużym pokoju stoi nowa kanapa, a na podłodze leży szary dywan.",
        ),
        (
            "dlg-1.mp3",
            VOICE_MALE,
            "Dzień dobry! Widzę, że jest Pan naszym nowym sąsiadem. Nazywam się Marek Kamiński, mieszkam obok.",
        ),
        (
            "dlg-2.mp3",
            VOICE_MALE,
            "Dzień dobry, Panie Marku! Bardzo mi miło. Mam na imię Paweł, jestem z Białorusi.",
        ),
        (
            "dlg-3.mp3",
            VOICE_MALE,
            "Witamy we Wrocławiu! Czym się Pan zajmuje zawodowo?",
        ),
        (
            "dlg-4.mp3",
            VOICE_MALE,
            "Z zawodu jestem programistą. Pracuję zdalnie w polskiej firmie.",
        ),
        (
            "dlg-5.mp3",
            VOICE_MALE,
            "Świetnie! A co Pan teraz niesie? Czy to nowa kanapa?",
        ),
        (
            "dlg-6.mp3",
            VOICE_MALE,
            "Nie, kanapa już stoi w pokoju. To jest tylko duży dywan na podłogę.",
        ),
        (
            "dlg-7.mp3",
            VOICE_MALE,
            "Rozumiem! Gdyby potrzebował Pan pomocy, proszę śmiało pukać.",
        ),
        (
            "quest-npc-1.mp3",
            VOICE_FEMALE,
            "Dzień dobry! Czy to Pan jest nowym lokatorem spod ósemki?",
        ),
        (
            "quest-npc-2.mp3",
            VOICE_FEMALE,
            "Bardzo mi miło! A czym się Pan zajmuje zawodowo i gdzie Pan pracuje?",
        ),
        ("voc-pracowac.mp3", VOICE_MALE, "pracować. Pracuję zdalnie w polskiej firmie."),
        ("voc-rozumiec.mp3", VOICE_FEMALE, "rozumieć. Przepraszam, jeszcze nie wszystko rozumiem."),
        ("voc-kupowac.mp3", VOICE_FEMALE, "kupować. Codziennie rano kupuję świeży chleb."),
        (
            "voc-bialorusin.mp3",
            VOICE_MALE,
            "Białorusin, Białorusinka. Jestem Białorusinem, a moja żona jest Białorusinką.",
        ),
        ("voc-programista.mp3", VOICE_MALE, "programista. Z zawodu jestem programistą."),
        ("voc-sasiad.mp3", VOICE_MALE, "sąsiad, sąsiadka. Pan Marek jest naszym nowym sąsiadem."),
        ("voc-zawod.mp3", VOICE_FEMALE, "zawód. Kim jest Pani z zawodu?"),
        ("voc-pensja.mp3", VOICE_FEMALE, "pensja. W tej firmie jest wysoka pensja."),
        ("voc-dywan.mp3", VOICE_MALE, "dywan. Na podłodze w pokoju leży miękki dywan."),
        ("voc-kanapa.mp3", VOICE_FEMALE, "kanapa. W salonie stoi wygodna kanapa."),
        (
            "voc-interesowac.mp3",
            VOICE_MALE,
            "interesować się. Interesuję się sportem i muzyką.",
        ),
        (
            "voc-zajmowac.mp3",
            VOICE_FEMALE,
            "zajmować się. Czym się Pani zajmuje zawodowo?",
        ),
    ],
    "mod-a1-02": [
        (
            "ex-kasa-24-zlote.mp3",
            VOICE_FEMALE,
            "Poproszę czarną kawę i świeżą bułkę. Razem płaci Pan dwadzieścia cztery złote.",
        ),
        ("dlg-1.mp3", VOICE_FEMALE, "Dzień dobry! Co dla Pana?"),
        (
            "dlg-2.mp3",
            VOICE_MALE,
            "Dzień dobry! Poproszę dużą czarną kawę i dwie świeże bułki. Po ile są dzisiaj te jabłka?",
        ),
        (
            "dlg-3.mp3",
            VOICE_FEMALE,
            "Jabłka są po cztery złote za kilogram. Za kawę i bułki płaci Pan razem piętnaście złotych.",
        ),
        (
            "dlg-4.mp3",
            VOICE_MALE,
            "Proszę, oto dwadzieścia złotych. Przepraszam, czy wie Pani, którędy najszybciej dojdę na dworzec i która jest teraz godzina?",
        ),
        (
            "dlg-5.mp3",
            VOICE_FEMALE,
            "Teraz jest ósma dziesięć. Proszę iść prosto, a z przystanku obok jedzie tramwajowa ósemka prosto pod dworzec. Oto Pana reszta — pięć złotych!",
        ),
        (
            "quest-npc-1.mp3",
            VOICE_FEMALE,
            "Dzień dobry! Co dla Pana dzisiaj podać?",
        ),
        (
            "quest-npc-2.mp3",
            VOICE_FEMALE,
            "Razem płaci Pan dwadzieścia dwa złote. Płaci Pan kartą czy gotówką?",
        ),
        (
            "voc-kosztowac.mp3",
            VOICE_FEMALE,
            "kosztować. Ile kosztuje ten bilet miesięczny?",
        ),
        (
            "voc-zloty.mp3",
            VOICE_MALE,
            "złoty, dwa złote, pięć złotych. Chleb kosztuje cztery złote, a kawa piętnaście złotych.",
        ),
        (
            "voc-pietnascie.mp3",
            VOICE_FEMALE,
            "piętnaście. Pociąg odjeżdża za piętnaście minut.",
        ),
        (
            "voc-czterdziesci.mp3",
            VOICE_MALE,
            "czterdzieści. Podróż trwa czterdzieści minut.",
        ),
        (
            "voc-osiemdziesiat.mp3",
            VOICE_FEMALE,
            "osiemdziesiąt. Autobus numer sto osiemdziesiąt jedzie do centrum.",
        ),
        (
            "voc-dwudziesty-pierwszy.mp3",
            VOICE_MALE,
            "dwudziesty pierwszy. Dzisiaj jest dwudziesty pierwszy października.",
        ),
        (
            "voc-osemka.mp3",
            VOICE_FEMALE,
            "ósemka. Jadę do pracy tramwajową ósemką.",
        ),
        (
            "voc-dokad.mp3",
            VOICE_MALE,
            "dokąd. Dokąd idziesz tak późno?",
        ),
        (
            "voc-ktoredy.mp3",
            VOICE_FEMALE,
            "którędy. Którędy iść na dworzec?",
        ),
        (
            "voc-po-ile.mp3",
            VOICE_MALE,
            "po ile. Po ile są te jabłka?",
        ),
        (
            "voc-ktory.mp3",
            VOICE_FEMALE,
            "który, która, które. Która jest godzina? Który samochód jest lepszy?",
        ),
        (
            "voc-czyj.mp3",
            VOICE_MALE,
            "czyj, czyja, czyje. Czyj dom stoi nad rzeką? Czyje to dziecko?",
        ),
    ],
    "mod-a1-03": [
        (
            "ex-apteka-recepta.mp3",
            VOICE_FEMALE,
            "Przepraszam, ale dzisiaj nie ma tego antybiotyku w naszej aptece, a ponadto nie można go kupić bez recepty od lekarza.",
        ),
        (
            "dlg-1.mp3",
            VOICE_FEMALE,
            "Dzień dobry! Sprawdzam Pana wniosek o kartę pobytu. Widzę oryginał paszportu i umowę o pracę, ale niestety brakuje jeszcze dwóch dokumentów.",
        ),
        (
            "dlg-2.mp3",
            VOICE_MALE,
            "Przepraszam, jakich dokładnie dokumentów brakuje w mojej teczce?",
        ),
        (
            "dlg-3.mp3",
            VOICE_FEMALE,
            "Po pierwsze, nie ma tutaj kserokopii umowy najmu mieszkania. Po drugie, na załączniku numer jeden brakuje podpisu i pieczątki pracodawcy.",
        ),
        (
            "dlg-4.mp3",
            VOICE_MALE,
            "Rozumiem. Punkt ksero jest blisko urzędu, więc zaraz zrobię kopię umowy najmu. A załącznik z podpisem szefa przyniosę w poniedziałek rano.",
        ),
        (
            "dlg-5.mp3",
            VOICE_FEMALE,
            "Dobrze, ma Pan siedem dni na uzupełnienie braków formalnych. Czekam na Pana dokumenty!",
        ),
        (
            "quest-npc-1.mp3",
            VOICE_FEMALE,
            "W Pana wniosku nie ma kserokopii paszportu i brakuje jednego podpisu.",
        ),
        (
            "quest-npc-2.mp3",
            VOICE_FEMALE,
            "Dzień dobry! Czego Pan dzisiaj potrzebuje?",
        ),
        (
            "voc-potrzebowac.mp3",
            VOICE_FEMALE,
            "potrzebować. Potrzebuję zaświadczenia z urzędu skarbowego.",
        ),
        (
            "voc-uczyc-sie.mp3",
            VOICE_MALE,
            "uczyć się. Codziennie uczę się języka polskiego.",
        ),
        (
            "voc-brakowac.mp3",
            VOICE_FEMALE,
            "brakować, brakuje. We wniosku brakuje jednego podpisu.",
        ),
        (
            "voc-nie-ma.mp3",
            VOICE_MALE,
            "nie ma. Niestety dzisiaj nie ma tego leku w aptece.",
        ),
        (
            "voc-czas.mp3",
            VOICE_FEMALE,
            "czas, nie mam czasu. Przepraszam, ale dzisiaj nie mam wolnego czasu.",
        ),
        (
            "voc-pomoc.mp3",
            VOICE_MALE,
            "pomoc, potrzebuję pomocy. Dziękuję za szybką pomoc w urzędzie.",
        ),
        (
            "voc-bez.mp3",
            VOICE_FEMALE,
            "bez. Poproszę czarną kawę bez cukru i bez mleka.",
        ),
        (
            "voc-blisko.mp3",
            VOICE_MALE,
            "blisko. Apteka znajduje się blisko naszego domu.",
        ),
        (
            "voc-obok.mp3",
            VOICE_FEMALE,
            "obok. Punkt ksero jest tuż obok urzędu.",
        ),
        (
            "voc-kopia.mp3",
            VOICE_MALE,
            "kopia, kserokopia. Do wniosku trzeba dołączyć kopię paszportu.",
        ),
        (
            "voc-lek.mp3",
            VOICE_FEMALE,
            "lek, lekarstwo. W tej aptece nie ma tego leku.",
        ),
        (
            "voc-duzo.mp3",
            VOICE_MALE,
            "dużo, mało. W tym tygodniu mam dużo pracy i mało czasu.",
        ),
    ],
    "mod-a1-04": [
        (
            "ex-pkp-komunikat.mp3",
            VOICE_FEMALE,
            "Uwaga, pasażerowie! Pociąg Intercity ze stacji Wrocław Główny do Krakowa Głównego wjedzie na peron trzeci, tor drugi, z opóźnieniem piętnastu minut.",
        ),
        ("dlg-1.mp3", VOICE_FEMALE, "Dzień dobry! W czym mogę Panu pomóc?"),
        (
            "dlg-2.mp3",
            VOICE_MALE,
            "Dzień dobry! Poproszę jeden bilet normalny na pociąg do Krakowa na dzisiaj po południu. Czy jest połączenie bezpośrednie?",
        ),
        (
            "dlg-3.mp3",
            VOICE_FEMALE,
            "Tak, pociąg Intercity odjeżdża o czternastej piętnaście z peronu trzeciego, tor drugi. Czy woli Pan miejsce przy oknie czy przy korytarzu?",
        ),
        (
            "dlg-4.mp3",
            VOICE_MALE,
            "Poproszę miejsce przy oknie, przodem do kierunku jazdy. Ile kosztuje ten bilet i czy pociąg nie ma opóźnienia?",
        ),
        (
            "dlg-5.mp3",
            VOICE_FEMALE,
            "Bilet kosztuje sześćdziesiąt osiem złotych. Pociąg jedzie zgodnie z rozkładem. Proszę, oto Pana bilet i paragon. Szerokiej drogi!",
        ),
        (
            "quest-npc-1.mp3",
            VOICE_FEMALE,
            "Dzień dobry! Dokąd Pan jedzie i jaki bilet Pan wybiera?",
        ),
        (
            "quest-npc-2.mp3",
            VOICE_MALE,
            "Przepraszam, czy wie Pan, skąd odjeżdża autobus na lotnisko i gdzie kupię bilet?",
        ),
        (
            "voc-jechac.mp3",
            VOICE_FEMALE,
            "jechać. Jadę pociągiem do Krakowa, a oni jadą nad morze.",
        ),
        (
            "voc-isc.mp3",
            VOICE_MALE,
            "iść. Idę na dworzec pieszo, bo mieszkam bardzo blisko.",
        ),
        (
            "voc-polaczenie.mp3",
            VOICE_FEMALE,
            "połączenie bezpośrednie. Czy na tej trasie jest połączenie bezpośrednie do Gdańska?",
        ),
        (
            "voc-przesiadka.mp3",
            VOICE_MALE,
            "przesiadka, z przesiadką. Ten pociąg jedzie niestety z przesiadką w Poznaniu.",
        ),
        (
            "voc-peron.mp3",
            VOICE_FEMALE,
            "peron, tor. Pociąg odjeżdża z peronu trzeciego przy torze drugim.",
        ),
        (
            "voc-rozklad.mp3",
            VOICE_MALE,
            "rozkład jazdy. Na przystanku wisi nowy rozkład jazdy autobusów.",
        ),
        (
            "voc-kasownik.mp3",
            VOICE_FEMALE,
            "kasownik, skasować bilet. Po wejściu do tramwaju trzeba od razu skasować bilet w kasowniku.",
        ),
        (
            "voc-ulgowy.mp3",
            VOICE_MALE,
            "bilet normalny, bilet ulgowy. Studenci kupują bilet ulgowy, a dorośli bilet normalny.",
        ),
        (
            "voc-kierunek.mp3",
            VOICE_FEMALE,
            "kierunek, przodem do kierunku jazdy. Zawsze wybieram w pociągu miejsce przodem do kierunku jazdy.",
        ),
        (
            "voc-rondo.mp3",
            VOICE_MALE,
            "rondo. Na rondzie trzeba skręcić w drugi zjazd w prawo.",
        ),
        (
            "voc-poczta.mp3",
            VOICE_FEMALE,
            "poczta, na poczcie. Muszę wysłać list polecony na poczcie głównej.",
        ),
        (
            "voc-biuro.mp3",
            VOICE_MALE,
            "biuro, w biurze. Od poniedziałku do środy pracuję w biurze w centrum.",
        ),
    ],
    "mod-a1-05": [
        (
            "ex-przeprowadzka-story.mp3",
            VOICE_FEMALE,
            "Rok temu przeprowadziłam się z Mińska do Gdańska. Na początku nie mówiłam dobrze po polsku, ale dużo się uczyłam. W zeszłym tygodniu poszłam sama do urzędu i bez problemu odebrałam swój numer PESEL.",
        ),
        (
            "ex-exam-a1-audio.mp3",
            VOICE_MALE,
            "Pięć minut temu kupiłem w automacie bilet normalny do Poznania, ale zapomniałem zapytać, z którego peronu odjeżdża pociąg. Czy może mi Pani powiedzieć? Oczywiście, z peronu drugiego, tor czwarty.",
        ),
        (
            "dlg-1.mp3",
            VOICE_MALE,
            "Panie Pawle, a kiedy właściwie przeprowadziliście się Państwo do Wrocławia?",
        ),
        (
            "dlg-2.mp3",
            VOICE_MALE,
            "Przyjechaliśmy do Polski dwa lata temu. Najpierw mieszkaliśmy przez miesiąc u znajomych w Warszawie.",
        ),
        (
            "dlg-3.mp3",
            VOICE_MALE,
            "A jak znalazł Pan tutaj pracę i mieszkanie?",
        ),
        (
            "dlg-4.mp3",
            VOICE_MALE,
            "Zacząłem szukać pracy jeszcze przed wyjazdem. W końcu znalazłem dobrą ofertę we Wrocławiu i wynajęliśmy to mieszkanie.",
        ),
        (
            "dlg-5.mp3",
            VOICE_MALE,
            "Czy mieli Państwo na początku dużo kłopotów z językiem polskim?",
        ),
        (
            "dlg-6.mp3",
            VOICE_MALE,
            "Trochę tak, ale codziennie rozmawialiśmy po polsku i w zeszłym tygodniu złożyłem już wniosek o kartę pobytu bez tłumacza!",
        ),
        (
            "quest-npc-1.mp3",
            VOICE_FEMALE,
            "Dzień dobry! Kiedy przyjechał Pan do Polski i gdzie Pan wcześniej pracował?",
        ),
        (
            "quest-npc-2.mp3",
            VOICE_FEMALE,
            "Rozumiem! A co udało się Panu załatwić w zeszłym tygodniu?",
        ),
        (
            "voc-wczoraj.mp3",
            VOICE_FEMALE,
            "wczoraj, przedwczoraj. Wczoraj byliśmy w kinie, a przedwczoraj pracowaliśmy w domu.",
        ),
        (
            "voc-temu.mp3",
            VOICE_MALE,
            "dwa lata temu. Przeprowadziliśmy się do Polski dwa lata temu.",
        ),
        (
            "voc-zeszly.mp3",
            VOICE_FEMALE,
            "w zeszłym tygodniu, w zeszłym roku. W zeszłym tygodniu zaczęliśmy nowy kurs języka polskiego.",
        ),
        (
            "voc-przeprowadzic.mp3",
            VOICE_MALE,
            "przeprowadzić się. W zeszłym roku przeprowadziliśmy się z Białorusi do Gdańska.",
        ),
        (
            "voc-przyjechac.mp3",
            VOICE_MALE,
            "przyjechać. Przyjechałem pociągiem rano i od razu poszedłem na kawę.",
        ),
        (
            "voc-wynajac.mp3",
            VOICE_FEMALE,
            "wynająć. W końcu wynajęliśmy ciche mieszkanie blisko parku.",
        ),
        (
            "voc-znalezc.mp3",
            VOICE_MALE,
            "znaleźć. Szukałem długo kluczy i w końcu znalazłem je pod stołem.",
        ),
        (
            "voc-zaczac.mp3",
            VOICE_FEMALE,
            "zacząć. Kiedy zacząłeś uczyć się języka polskiego?",
        ),
        (
            "voc-wziac.mp3",
            VOICE_MALE,
            "wziąć. Czy wziąłeś paszport i wniosek do urzędu?",
        ),
        (
            "voc-moc.mp3",
            VOICE_FEMALE,
            "móc. Przepraszam, ale wczoraj nie mogłem zadzwonić.",
        ),
        (
            "voc-zapomniec.mp3",
            VOICE_MALE,
            "zapomnieć. Niestety zapomniałem dokumentów w domu.",
        ),
        (
            "voc-zlozyc.mp3",
            VOICE_FEMALE,
            "złożyć wniosek. W zeszłym tygodniu złożyłem wniosek o kartę pobytu.",
        ),
    ],
    "mod-a2-01": [
        (
            "ex-tydzien-plan.mp3",
            VOICE_MALE,
            "Cześć, dziś pracuję z domu, bo czekam na kuriera. Za godzinę przeczytam Twój raport i zrobię poprawki, a w czwartek rano będę już w biurze.",
        ),
        (
            "ex-a2-01-test-audio.mp3",
            VOICE_FEMALE,
            "Uwaga, za pół godziny zaczynamy szkolenie z języka polskiego. Jeżeli Państwo nie mają jeszcze notatek, proszę wziąć zeszyt z recepcji.",
        ),
        (
            "dlg-1.mp3",
            VOICE_FEMALE,
            "Cześć, Paweł! Jakie masz plany na ten tydzień? Czy będziesz pracował w biurze?",
        ),
        (
            "dlg-2.mp3",
            VOICE_MALE,
            "Cześć! Przez trzy dni będę pracował z domu, bo jutro przyjdzie technik i podłączy nowy internet.",
        ),
        (
            "dlg-3.mp3",
            VOICE_FEMALE,
            "Rozumiem. A czy zdążyłeś już przeczytać umowę od nowego klienta?",
        ),
        (
            "dlg-4.mp3",
            VOICE_MALE,
            "Jeszcze nie, ale za godzinę wezmę laptopa, przeczytam ją uważnie i napiszę do Ciebie na czacie.",
        ),
        (
            "dlg-5.mp3",
            VOICE_FEMALE,
            "Super! Jeżeli skończymy raport do czwartku, to w piątek wszyscy odpoczniemy trochę wcześniej.",
        ),
        (
            "dlg-6.mp3",
            VOICE_MALE,
            "Brzmi świetnie! W końcu będę miał spokojny weekend.",
        ),
        (
            "quest-npc-1.mp3",
            VOICE_FEMALE,
            "Dzień dobry! Kiedy dokładnie skończy Pan ten raport i czy będzie Pan w biurze?",
        ),
        (
            "quest-npc-2.mp3",
            VOICE_FEMALE,
            "Czy ktoś już przygotował prezentację na nasze spotkanie?",
        ),
        (
            "voc-zrobic.mp3",
            VOICE_MALE,
            "robić, zrobić. Codziennie robię zakupy, ale dzisiaj zrobię je szybciej.",
        ),
        (
            "voc-wziac.mp3",
            VOICE_FEMALE,
            "brać, wziąć. Zawsze biorę plecak, a jutro wezmę też dokumenty.",
        ),
        (
            "voc-przeczytac.mp3",
            VOICE_MALE,
            "czytać, przeczytać. Wieczorem będę czytać książkę i może przeczytam cały rozdział.",
        ),
        (
            "voc-nauczyc-sie.mp3",
            VOICE_FEMALE,
            "nauczyć się. W tym roku nauczę się swobodnie mówić po polsku.",
        ),
        (
            "voc-odpoczac.mp3",
            VOICE_MALE,
            "odpocząć, odpocznę. Po ciężkim tygodniu w końcu spokojnie odpocznę.",
        ),
        (
            "voc-obejrzec.mp3",
            VOICE_FEMALE,
            "obejrzeć, obejrzę. Jutro o piątej obejrzymy nowe mieszkanie na wynajem.",
        ),
        (
            "voc-zostac.mp3",
            VOICE_MALE,
            "zostać, zostanę. Jutro zostanę w domu, bo czekam na ważną przesyłkę.",
        ),
        (
            "voc-za.mp3",
            VOICE_FEMALE,
            "za godzinę, za tydzień. Pociąg do Warszawy odjeżdża za piętnaście minut.",
        ),
        (
            "voc-w-koncu.mp3",
            VOICE_MALE,
            "w końcu, wreszcie. Wreszcie udało mi się zapisać na egzamin B1!",
        ),
        (
            "voc-jezeli.mp3",
            VOICE_FEMALE,
            "jeżeli, jeśli. Jeżeli będziesz miał czas, to przyjdź do nas na kawę.",
        ),
        (
            "voc-nikt.mp3",
            VOICE_MALE,
            "nikt nie. Kto był wczoraj w biurze? Nikt nie był w biurze.",
        ),
        (
            "voc-spotkanie.mp3",
            VOICE_FEMALE,
            "spotkanie. Musimy przełożyć nasze spotkanie na następny tydzień.",
        ),
    ],
    "mod-a2-02": [
        (
            "ex-nfz-wizyta.mp3",
            VOICE_FEMALE,
            "Dzień dobry, dzwonię z przychodni POZ. Doktor Nowak wystawił już Pani e-receptę. Kod przyszedł SMS-em, a w aptece proszę podać swój numer PESEL.",
        ),
        (
            "ex-a2-02-test-audio.mp3",
            VOICE_FEMALE,
            "Oto Pana leki z e-recepty. Ten syrop musi Pan brać trzy razy dziennie po jedzeniu, a tabletki na gardło tylko wtedy, gdy bardzo boli.",
        ),
        (
            "dlg-1.mp3",
            VOICE_MALE,
            "Dzień dobry! Proszę usiąść. Co Panu dolega i od kiedy czuje się Pan źle?",
        ),
        (
            "dlg-2.mp3",
            VOICE_MALE,
            "Dzień dobry, Panie Doktorze! Od przedwczoraj mam wysoką gorączkę, bardzo boli mnie gardło i bolą mnie też plecy.",
        ),
        (
            "dlg-3.mp3",
            VOICE_MALE,
            "To wygląda na infekcję wirusową. Zaraz wystawię Panu e-receptę na leki i zwolnienie L4 do końca tygodnia.",
        ),
        (
            "dlg-4.mp3",
            VOICE_MALE,
            "Bardzo Panu dziękuję! Czy muszę brać te tabletki trzy razy dziennie?",
        ),
        (
            "dlg-5.mp3",
            VOICE_MALE,
            "Tak, po jedzeniu. Proszę też dużo odpoczywać i wypić co najmniej dwa litry wody dziennie.",
        ),
        (
            "dlg-6.mp3",
            VOICE_MALE,
            "Rozumiem, już dostałem SMS z kodem recepty. Do widzenia!",
        ),
        (
            "quest-npc-1.mp3",
            VOICE_FEMALE,
            "Dzień dobry, przychodnia POZ. W czym mogę Panu pomóc? Co się stało?",
        ),
        (
            "quest-npc-2.mp3",
            VOICE_MALE,
            "Widzę, że ma Pan anginę. Czy potrzebuje Pan e-recepty oraz zwolnienia L4?",
        ),
        (
            "voc-lekarz.mp3",
            VOICE_MALE,
            "lekarz rodzinny. Muszę zapisać się na wizytę do lekarza rodzinnego.",
        ),
        (
            "voc-przychodnia.mp3",
            VOICE_FEMALE,
            "przychodnia. Nasza przychodnia jest otwarta od ósmej rano.",
        ),
        (
            "voc-e-recepta.mp3",
            VOICE_MALE,
            "e-recepta. Lekarz wystawił mi e-receptę i kod przyszedł SMS-em.",
        ),
        (
            "voc-zwolnienie.mp3",
            VOICE_FEMALE,
            "zwolnienie lekarskie, L4. Jestem teraz na zwolnieniu lekarskim do piątku.",
        ),
        (
            "voc-bolec.mp3",
            VOICE_MALE,
            "boleć, boli, bolą. Od rana bardzo bolą mnie plecy i gardło.",
        ),
        (
            "voc-goraczka.mp3",
            VOICE_FEMALE,
            "gorączka. Dziecko ma wysoką gorączkę i kaszel.",
        ),
        (
            "voc-gardlo.mp3",
            VOICE_MALE,
            "gardło. Poproszę tabletki do ssania na ból gardła.",
        ),
        (
            "voc-pomoc.mp3",
            VOICE_FEMALE,
            "pomagać, pomóc. Czy mogę Panu jakoś pomóc?",
        ),
        (
            "voc-podziekowac.mp3",
            VOICE_MALE,
            "dziękować, podziękować. Chcę serdecznie podziękować Pani doktor za opiekę.",
        ),
        (
            "voc-pozyczyc.mp3",
            VOICE_FEMALE,
            "pożyczyć. Sąsiad pożyczył mi wczoraj termometr.",
        ),
        (
            "voc-czuc-sie.mp3",
            VOICE_MALE,
            "czuć się. Po dwóch dniach odpoczynku czuję się znacznie lepiej.",
        ),
        (
            "voc-skierowanie.mp3",
            VOICE_FEMALE,
            "skierowanie. Dostałem od lekarza rodzinnego skierowanie na badanie krwi.",
        ),
    ],
    "mod-a2-03": [
        (
            "ex-awaria-czynsz.mp3",
            VOICE_MALE,
            "Dzień dobry, Panie Pawle. Przypominam, że do dziesiątego czekam na czynsz oraz na zdjęcia liczników wody. Fachowiec od pralki przyjdzie w środę o piętnastej.",
        ),
        (
            "ex-a2-03-test-audio.mp3",
            VOICE_MALE,
            "Dzień dobry, jestem już pod klatką, ale niestety nikogo nie ma w domu i nie mogę wejść. Wrócę za dwie godziny.",
        ),
        (
            "dlg-1.mp3",
            VOICE_MALE,
            "Dzień dobry, Panie Marku! Przepraszam, że dzwonię wieczorem, ale mamy małą awarię w łazience.",
        ),
        (
            "dlg-2.mp3",
            VOICE_MALE,
            "Dobry wieczór, Panie Pawle! Co się stało? Czy coś przecieka?",
        ),
        (
            "dlg-3.mp3",
            VOICE_MALE,
            "Nie, wody na podłodze nie ma, ale zepsuła się pralka i w ogóle nie pobiera wody.",
        ),
        (
            "dlg-4.mp3",
            VOICE_MALE,
            "Rozumiem. Jutro rano zadzwonię do fachowca. Czy ktoś będzie w mieszkaniu między dziesiątą a dwunastą?",
        ),
        (
            "dlg-5.mp3",
            VOICE_MALE,
            "Tak, jutro nie wychodzę z domu, więc otworzę mu drzwi. I od razu wyślę Panu zdjęcia liczników prądu i gazu.",
        ),
        (
            "dlg-6.mp3",
            VOICE_MALE,
            "Świetnie, dziękuję za szybką informację! Przejrzę liczniki i potwierdzę kwotę czynszu na ten miesiąc.",
        ),
        (
            "quest-npc-1.mp3",
            VOICE_MALE,
            "Zapraszam do środka! Jak się Państwu podoba to mieszkanie i czy mają Państwo jakieś pytania?",
        ),
        (
            "quest-npc-2.mp3",
            VOICE_MALE,
            "Halo, słucham? Czy coś się zepsuło w mieszkaniu?",
        ),
        (
            "voc-czynsz.mp3",
            VOICE_FEMALE,
            "czynsz. Czynsz za to dwupokojowe mieszkanie wynosi trzy tysiące złotych.",
        ),
        (
            "voc-kaucja.mp3",
            VOICE_MALE,
            "kaucja. Przy podpisaniu umowy trzeba wpłacić zwrotną kaucję.",
        ),
        (
            "voc-licznik.mp3",
            VOICE_FEMALE,
            "licznik. Pod koniec miesiąca robię zdjęcia wszystkich liczników.",
        ),
        (
            "voc-awaria.mp3",
            VOICE_MALE,
            "awaria. W bloku była awaria windy i musieliśmy wchodzić po schodach.",
        ),
        (
            "voc-pralka.mp3",
            VOICE_FEMALE,
            "pralka. W łazience stoi nowa pralka automatyczna.",
        ),
        (
            "voc-fachowiec.mp3",
            VOICE_MALE,
            "fachowiec. Dobry fachowiec szybko naprawił zepsutą pralkę.",
        ),
        (
            "voc-chodzic.mp3",
            VOICE_FEMALE,
            "chodzić, chodzę, chodzisz. Codziennie wieczorem chodzę na krótki spacer po parku.",
        ),
        (
            "voc-jezdzic.mp3",
            VOICE_MALE,
            "jeździć, jeżdżę, jeździsz. Latem często jeżdżę do biura rowerem.",
        ),
        (
            "voc-wejsc.mp3",
            VOICE_FEMALE,
            "wchodzić, wejść. Kiedy weszliśmy do salonu, zobaczyliśmy wielkie okno.",
        ),
        (
            "voc-wyjsc.mp3",
            VOICE_MALE,
            "wychodzić, wyjść. Muszę wyjść z domu o siódmej trzydzieści, żeby zdążyć na pociąg.",
        ),
        (
            "voc-kawalek.mp3",
            VOICE_FEMALE,
            "kawałek. Poproszę duży kawałek żółtego sera i paczkę kawy.",
        ),
        (
            "voc-kilka.mp3",
            VOICE_MALE,
            "kilka, kilkanaście. W tym budynku jest kilka wolnych mieszkań na wynajem.",
        ),
    ],
    "mod-a2-04": [
        (
            "ex-librus-szkola.mp3",
            VOICE_MALE,
            "Drodzy rodzice, przypominam, że w środę o osiemnastej odbędzie się wywiadówka w sali numer dwanaście. Nauczyciele rozdadzą też wyniki próbnych egzaminów.",
        ),
        (
            "ex-a2-04-test-audio.mp3",
            VOICE_FEMALE,
            "Wszyscy nasi uczniowie i nauczyciele świetnie przygotowali się do konkursu, a pięciu chłopców zdobyło pierwsze miejsce w mieście.",
        ),
        (
            "dlg-1.mp3",
            VOICE_FEMALE,
            "Dzień dobry, Panie Tomaszu! Dziękuję za wiadomość w Librusie. Jak moi synowie radzą sobie w tym semestrze?",
        ),
        (
            "dlg-2.mp3",
            VOICE_MALE,
            "Dzień dobry, Pani Olgo! Obaj chłopcy bardzo się starają. W zeszłym tygodniu wszyscy uczniowie dobrze napisali sprawdzian z matematyki.",
        ),
        (
            "dlg-3.mp3",
            VOICE_FEMALE,
            "Cieszę się! W poniedziałek młodszy syn był przeziębiony — wysłałam już Panu usprawiedliwienie w systemie.",
        ),
        (
            "dlg-4.mp3",
            VOICE_MALE,
            "Tak, widziałem i od razu zatwierdziłem. A czy chłopcy chcieliby chodzić na dodatkowe zajęcia z programowania?",
        ),
        (
            "dlg-5.mp3",
            VOICE_FEMALE,
            "Chętnie! Nasi znajomi rodzice też mówili, że te zajęcia są świetne. O której godzinie się zaczynają?",
        ),
        (
            "dlg-6.mp3",
            VOICE_MALE,
            "W każdy czwartek o piętnastej trzydzieści. Wyślę jeszcze dzisiaj wszystkie szczegóły przez dziennik elektroniczny.",
        ),
        (
            "quest-npc-1.mp3",
            VOICE_MALE,
            "Dzień dobry! Widziałem, że syna nie było dwa dni w szkole. Czy wszystko w porządku?",
        ),
        (
            "quest-npc-2.mp3",
            VOICE_MALE,
            "Tak, klasa jest bardzo zdolna! A czy rodzice i dzieci dostali już informację o wycieczce?",
        ),
        (
            "voc-wychowawca.mp3",
            VOICE_FEMALE,
            "wychowawca, wychowawczyni. Wychowawca naszej klasy zawsze szybko odpowiada w Librusie.",
        ),
        (
            "voc-wywiadowka.mp3",
            VOICE_MALE,
            "wywiadówka. W ten czwartek o osiemnastej idziemy na wywiadówkę.",
        ),
        (
            "voc-librus.mp3",
            VOICE_FEMALE,
            "dziennik elektroniczny. Wszystkie oceny i zadania domowe sprawdzamy w dzienniku elektronicznym.",
        ),
        (
            "voc-usprawiedliwienie.mp3",
            VOICE_MALE,
            "usprawiedliwienie. Po chorobie dziecka trzeba wysłać usprawiedliwienie przez Librus.",
        ),
        (
            "voc-ocena.mp3",
            VOICE_FEMALE,
            "ocena. Moja córka dostała wczoraj świetną ocenę z matematyki.",
        ),
        (
            "voc-sprawdzian.mp3",
            VOICE_MALE,
            "sprawdzian, egzamin. W piątek cała klasa pisze trudny sprawdzian z historii.",
        ),
        (
            "voc-uczniowie.mp3",
            VOICE_FEMALE,
            "uczniowie, uczeń. Wszyscy uczniowie przyszli dzisiaj na lekcję na czas.",
        ),
        (
            "voc-nauczyciele.mp3",
            VOICE_MALE,
            "nauczyciele, nauczyciel. Nasi polscy nauczyciele zawsze cierpliwie tłumaczą nowe tematy.",
        ),
        (
            "voc-koledzy.mp3",
            VOICE_FEMALE,
            "koledzy, kolega. Moi nowi koledzy ze szkoły zaprosili mnie na urodziny.",
        ),
        (
            "voc-rodzice.mp3",
            VOICE_MALE,
            "rodzice. Drodzy rodzice, dziękujemy za udział w spotkaniu.",
        ),
        (
            "voc-zdac.mp3",
            VOICE_FEMALE,
            "zdawać, zdać. W maju nasi uczniowie na pewno zdadzą egzamin z języka polskiego.",
        ),
        (
            "voc-zajecia.mp3",
            VOICE_MALE,
            "zajęcia dodatkowe. Po lekcjach dzieci często chodzą na zajęcia sportowe lub muzyczne.",
        ),
    ],
    "mod-a2-05": [
        (
            "ex-bank-reklamacja.mp3",
            VOICE_FEMALE,
            "Konto Młodych jest tańsze niż Konto Standard, bo nie płacisz żadnej prowizji za zwykłe przelewy ani za wypłaty z bankomatów BLIK-iem.",
        ),
        (
            "ex-a2-05-test-audio.mp3",
            VOICE_MALE,
            "Uznaliśmy Pana reklamację. Zwrot pieniędzy wyślemy szybciej niż zwykle — jeszcze dzisiaj przelewem na konto bankowe bez żadnej prowizji.",
        ),
        (
            "dlg-1.mp3",
            VOICE_MALE,
            "Dzień dobry! Kupiłem u Państwa te słuchawki trzy miesiące temu, ale lewa słuchawka już nie działa. Chcę złożyć reklamację.",
        ),
        (
            "dlg-2.mp3",
            VOICE_FEMALE,
            "Dzień dobry! Oczywiście, proszę pokazać paragon albo fakturę. Czy woli Pan naprawę, wymianę na nowe czy zwrot pieniędzy?",
        ),
        (
            "dlg-3.mp3",
            VOICE_MALE,
            "Oto paragon w aplikacji. Wolałbym zwrot pieniędzy, bo planuję kupić droższy, ale lepszy model.",
        ),
        (
            "dlg-4.mp3",
            VOICE_FEMALE,
            "Rozumiem. Zgłosimy reklamację z tytułu rękojmi. Odpowiedź wyślemy Panu SMS-em najpóźniej za czternaście dni.",
        ),
        (
            "dlg-5.mp3",
            VOICE_MALE,
            "Świetnie. Czy w razie zwrotu pieniądze wrócą bezpośrednio na moje konto bankowe?",
        ),
        (
            "dlg-6.mp3",
            VOICE_FEMALE,
            "Tak, przelew na kartę, którą Pan płacił, przyjdzie jeszcze szybciej niż gotówka — zwykle w trzy dni robocze bez żadnej prowizji.",
        ),
        (
            "quest-npc-1.mp3",
            VOICE_MALE,
            "Mamy Konto Zwykłe i Konto Premium. Czym dokładnie jest Pan zainteresowany?",
        ),
        (
            "quest-npc-2.mp3",
            VOICE_FEMALE,
            "Widzę usterkę. Czy ma Pan paragon i w jaki sposób chce Pan załatwić reklamację?",
        ),
        (
            "voc-konto.mp3",
            VOICE_MALE,
            "konto bankowe. Otworzyłem darmowe konto bankowe przez internet w pięć minut.",
        ),
        (
            "voc-przelew.mp3",
            VOICE_FEMALE,
            "przelew. Zaraz zrobię przelew BLIK-iem na Twój numer telefonu.",
        ),
        (
            "voc-prowizja.mp3",
            VOICE_MALE,
            "prowizja. Ten bank pobiera wysoką prowizję za wypłatę gotówki z obcego bankomatu.",
        ),
        (
            "voc-paragon.mp3",
            VOICE_FEMALE,
            "paragon, faktura. Zawsze warto zachować paragon na wypadek reklamacji.",
        ),
        (
            "voc-reklamacja.mp3",
            VOICE_MALE,
            "reklamacja. Sklep ma czternaście dni na odpowiedź na moją reklamację.",
        ),
        (
            "voc-rekojmia.mp3",
            VOICE_FEMALE,
            "rękojmia, gwarancja. W Polsce rękojmia na nowe produkty trwa przez dwa lata.",
        ),
        (
            "voc-zwrot.mp3",
            VOICE_MALE,
            "zwrot pieniędzy. Zwrot pieniędzy za zakupy online przyszedł w dwa dni.",
        ),
        (
            "voc-doradca.mp3",
            VOICE_FEMALE,
            "doradca. Nasz doradca bankowy zaproponował nam tańszy kredyt.",
        ),
        (
            "voc-korzystny.mp3",
            VOICE_MALE,
            "korzystny, bardziej korzystny. Wymiana euro w kantorze internetowym jest znacznie bardziej korzystna.",
        ),
        (
            "voc-tanszy.mp3",
            VOICE_FEMALE,
            "tańszy, droższy. Ten bilet jest tańszy niż bilet kupiony w pociągu.",
        ),
        (
            "voc-lepszy.mp3",
            VOICE_MALE,
            "lepszy, gorszy. Nowa aplikacja bankowa jest o wiele lepsza niż stara wersja.",
        ),
        (
            "voc-niz.mp3",
            VOICE_FEMALE,
            "niż, od. Płatność BLIK-iem jest szybsza niż tradycyjny przelew.",
        ),
    ],
    "mod-a2-06": [
        (
            "ex-podroz-majowka.mp3",
            VOICE_FEMALE,
            "Dzień dobry, potwierdzam Państwa rezerwację w Zakopanem od drugiego do piątego maja. Zameldowanie zaczyna się o piętnastej, a przy recepcji polecamy kupić pamiątki z gór.",
        ),
        (
            "ex-a2-06-test-audio.mp3",
            VOICE_MALE,
            "Chociaż na Majówkę w Gdańsku było mało tanich hoteli, moi znajomi zarezerwowali świetny nocleg blisko morza i za tydzień wracają do domu.",
        ),
        (
            "dlg-1.mp3",
            VOICE_MALE,
            "Dzień dobry! Dzwonię, ponieważ chcemy zarezerwować nocleg na Majówkę od pierwszego do czwartego maja.",
        ),
        (
            "dlg-2.mp3",
            VOICE_FEMALE,
            "Dzień dobry! Mamy jeszcze jeden większy apartament z balkonem, chociaż na ten termin zostało już mało miejsc.",
        ),
        (
            "dlg-3.mp3",
            VOICE_MALE,
            "Świetnie! A czy ten apartament jest blisko morza i czy cena obejmuje śniadanie?",
        ),
        (
            "dlg-4.mp3",
            VOICE_FEMALE,
            "Tak, do plaży idzie się pięć minut pieszo, a śniadanie jest w cenie. Polecam też wycieczkę do Starego Miasta.",
        ),
        (
            "dlg-5.mp3",
            VOICE_MALE,
            "Dziękuję Pani za radę! Bierzemy ten apartament, żeby spokojnie odpocząć nad morzem.",
        ),
        (
            "dlg-6.mp3",
            VOICE_FEMALE,
            "Już zapisałam rezerwację i wysłałam Panu potwierdzenie mailem. Do zobaczenia w maju!",
        ),
        (
            "quest-npc-1.mp3",
            VOICE_FEMALE,
            "Dzień dobry! Bardzo się cieszę z Państwa rezerwacji. Dlaczego zdecydowali się Państwo na Zakopane?",
        ),
        (
            "quest-npc-2.mp3",
            VOICE_FEMALE,
            "Jak minęła Państwu podróż i czy podobał się pobyt w naszym mieście?",
        ),
        (
            "voc-rezerwacja.mp3",
            VOICE_MALE,
            "rezerwacja. Zrobiłem rezerwację hotelu przez internet miesiąc temu.",
        ),
        (
            "voc-nocleg.mp3",
            VOICE_FEMALE,
            "nocleg. Szukamy spokojnego noclegu blisko centrum Krakowa.",
        ),
        (
            "voc-zwiedzac.mp3",
            VOICE_MALE,
            "zwiedzać, zwiedzić. Kiedy pojedziemy do Gdańska, zwiedzimy Stare Miasto i muzeum.",
        ),
        (
            "voc-polecac.mp3",
            VOICE_FEMALE,
            "polecać, polecić. Bardzo polecam tę restaurację blisko rynku.",
        ),
        (
            "voc-pamiatka.mp3",
            VOICE_MALE,
            "pamiątka. Z każdej podróży przywozimy małe pamiątki dla przyjaciół.",
        ),
        (
            "voc-majowka.mp3",
            VOICE_FEMALE,
            "Majówka. Na Majówkę miliony Polaków wyjeżdżają nad morze lub w góry.",
        ),
        (
            "voc-wigilia.mp3",
            VOICE_MALE,
            "Wigilia, Boże Narodzenie. W Wigilię cała rodzina siada razem do uroczystej kolacji.",
        ),
        (
            "voc-wielkanoc.mp3",
            VOICE_FEMALE,
            "Wielkanoc. Na Wielkanoc często odwiedzamy rodzinę i jemy żurek.",
        ),
        (
            "voc-zyczenia.mp3",
            VOICE_MALE,
            "życzenia. Przed świętami składamy kolegom w biurze serdeczne życzenia.",
        ),
        (
            "voc-poniewaz.mp3",
            VOICE_FEMALE,
            "ponieważ, dlatego że. Kupiliśmy bilety wcześniej, ponieważ na weekend brakuje miejsc.",
        ),
        (
            "voc-chociaz.mp3",
            VOICE_MALE,
            "chociaż, mimo że. Chociaż podróż była długa, wszyscy byli w świetnym humorze.",
        ),
        (
            "voc-zeby.mp3",
            VOICE_FEMALE,
            "żeby. Uczę się polskiego codziennie, żeby bez problemu zdać egzamin.",
        ),
    ],
}


def extract_vocab_packs_items() -> list[tuple[str, str, str]]:
    """Автоматически извлекает все слова и примеры из src/content/vocab-packs.ts."""
    with open(VOCAB_PACKS_TS, "r", encoding="utf-8") as f:
        content = f.read()

    pattern = re.compile(
        r"id:\s*'([^']+)'\s*,\s*pl:\s*'([^']+)'[\s\S]*?exPl:\s*'([^']+)'",
        re.MULTILINE,
    )
    matches = pattern.findall(content)
    items: list[tuple[str, str, str]] = []
    for idx, (item_id, pl_word, ex_pl) in enumerate(matches):
        clean_pl = re.sub(r"\s*\([^)]*\)", "", pl_word).strip()
        voice = VOICE_FEMALE if idx % 2 == 0 else VOICE_MALE
        text = f"{clean_pl}. {ex_pl}"
        items.append((f"{item_id}.mp3", voice, text))
    return items


async def generate_one(
    sem: asyncio.Semaphore, mod_id: str, mod_dir: str, filename: str, voice: str, text: str
) -> None:
    filepath = os.path.join(mod_dir, filename)
    if os.path.exists(filepath) and os.path.getsize(filepath) > 1000:
        return
    async with sem:
        communicate = edge_tts.Communicate(text=text, voice=voice, rate="-5%")
        await communicate.save(filepath)
        print(f"  [+] Создан {mod_id}/{filename} ({voice})")


async def generate_all() -> None:
    all_modules = dict(AUDIO_MODULES)
    all_modules["vocab-packs"] = extract_vocab_packs_items()

    sem = asyncio.Semaphore(8)

    for mod_id, items in all_modules.items():
        mod_dir = os.path.join(PUBLIC_AUDIO_DIR, mod_id)
        os.makedirs(mod_dir, exist_ok=True)
        print(f"Проверка и генерация {len(items)} аудиофайлов для {mod_id}...")
        tasks = [
            generate_one(sem, mod_id, mod_dir, filename, voice, text)
            for filename, voice, text in items
        ]
        await asyncio.gather(*tasks)
    print("Готово! Все аудиофайлы всех модулей и словарных пакетов созданы.")


if __name__ == "__main__":
    asyncio.run(generate_all())
