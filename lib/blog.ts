export interface BlogSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
  /** Optional paragraphs rendered after the list, so the reading order stays natural. */
  afterList?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  image: string;
  imageAlt: string;
  intro: string;
  sections: BlogSection[];
  cta: { text: string; links: { href: string; label: string }[] };
}

export const blogPosts: BlogPost[] = [
  {
    slug: "co-zostalo-w-pasiece-zima-2027",
    title: "Co jeszcze zostało w pasiece na zimę – miody z sezonu 2026",
    description: "Zima w pasiece w Topolnie i ostatnie miody z sezonu 2026: rzepakowo-mniszkowy, akacjowy i wielokwiatowy. Sprawdź, co jeszcze zostało na półkach.",
    date: "2027-01-02",
    image: "/images/pasieka/ramka-miod-hero.webp",
    imageAlt: "Ramka z plastrem miodu i pszczołami z Jankesowej Pasieki w Topolnie",
    intro: "Zima to w pasiece czas ciszy. Pszczoły siedzą zbite w kłąb i grzeją się nawzajem, a ja zaglądam do spiżarni i liczę, ile słoików z ubiegłego sezonu jeszcze stoi na półkach. W tym roku jest ich już niewiele.",
    sections: [
      {
        heading: "",
        paragraphs: [
          "Miód lipowy i nawłociowy rozeszły się jeszcze przed świętami. Plastrów miodu też już nie ma. Następne będą dopiero, gdy pszczoły zbiorą nowy nektar, czyli latem.",
          "Na półkach zostały jeszcze:",
        ],
        list: [
          "[miód rzepakowo-mniszkowy](/produkty/miod-rzepakowo-mniszkowy-900ml), kremowy i świetnie się smaruje na chlebie, w dużych i małych słoikach;",
          "[miód akacjowy](/produkty/miod-akacjowy-900ml), najdelikatniejszy i długo zostaje płynny, w dużych i małych słoikach;",
          "[miód wielokwiatowy](/produkty/miod-wielokwiatowy-900ml), ostatnie kilka dużych słoików.",
        ],
        afterList: [
          "Jeśli lubisz mieć w domu zapas na resztę zimy, to dobry moment. Najkorzystniej wychodzi [zestaw trzech dużych słoików](/produkty/zestaw-3-duzych-sloikow-miodu-900ml) za 135 zł, w którym sam wybierasz rodzaje. Przy zakupach od 60 zł wysyłka jest gratis.",
          "Zimą miody naturalnie się krystalizują i to dobry znak, że są prawdziwe. Jeśli wolisz miód płynny, wystarczy postawić słoik w ciepłej wodzie, najwyżej w 40°C.",
          "Dziękuję wszystkim, którzy w tym roku zamówili miód z naszej pasieki w Topolnie. Do zobaczenia przy nowym miodobraniu.",
        ],
      },
    ],
    cta: {
      text: "",
      links: [
        { href: "/produkty", label: "Zobacz dostępne miody" },
      ],
    },
  },
  {
    slug: "miod-na-dzien-babci-i-dziadka-prezent-z-pasieki",
    title: "Miód na Dzień Babci i Dziadka – praktyczny prezent z pasieki",
    description:
      "Naturalny miód z pasieki w Topolnie na Dzień Babci i Dziadka (21–22 stycznia). Którą odmianę wybrać, który zestaw sprawdzi się najlepiej i kiedy zamówić przesyłkę.",
    date: "2026-12-26",
    image: "/images/pasieka/ramka-miod.webp",
    imageAlt: "Ramka z plastrem miodu i pszczołami z Jankesowej Pasieki w Topolnie – miód na prezent na Dzień Babci i Dziadka",
    intro:
      "Zaraz po świętach i Nowym Roku przychodzi kolejna ważna okazja – 21 i 22 stycznia obchodzimy Dzień Babci i Dziadka. Wielu z nas szuka wtedy prezentu, który nie trafi na dno szuflady, tylko naprawdę się przyda każdego dnia. Słoik naturalnego miodu z małej pasieki ma tę zaletę, że smakuje, rozgrzewa w środku zimy i starcza na długie tygodnie. Poniżej podpowiadam, co z naszej pasieki w Topolnie, na Kujawach, najlepiej sprawdza się na tę okazję i kiedy złożyć zamówienie, żeby paczka zdążyła na czas.",
    sections: [
      {
        heading: "Którą odmianę miodu wybrać dla Babci i Dziadka?",
        paragraphs: [
          "Zimą nasze miody z tegorocznego sezonu są już naturalnie skrystalizowane – to najlepszy znak, że nie były przegrzewane ani filtrowane. Taki miód łatwo nabrać łyżeczką, nie kapie z pieczywa i świetnie rozpuszcza się w przestudzonej herbacie. Wybór zależy głównie od smaku:",
        ],
        list: [
          "[Miód akacjowy](/produkty/miod-akacjowy-900ml) – jasny, najłagodniejszy w smaku i bardzo delikatny. Świetnie sprawdza się do herbaty z cytryną albo owsianki, bo nie przytłacza smaku napoju.",
          "[Miód rzepakowo-mniszkowy](/produkty/miod-rzepakowo-mniszkowy-900ml) – dzięki drobnej krystalizacji jest gładki, kremowy i świetnie się smaruje na chlebku. Nie spływa z kromki ani z łyżeczki, co starsze osoby bardzo sobie cenią.",
          "[Miód wielokwiatowy](/produkty/miod-wielokwiatowy-900ml) – klasyczny, bogatszy smak kujawskich łąk nad Wisłą, idealny dla kogoś, kto lubi tradycyjny miód z dzieciństwa.",
        ],
      },
      {
        heading: "Gotowy zestaw prezentowy czy zapas na całą zimę?",
        paragraphs: [
          "Jeśli nie chcesz zgadywać jednej odmiany albo szukasz prezentu od razu gotowego do wręczenia, najwygodniej sięgnąć po zestaw:",
        ],
        list: [
          "[Zestaw w pudełku z kokardą (3 małe słoiki po 350 ml)](/produkty/zestaw-swiateczny-3-male-sloiki) – 89 zł – elegancki, gotowy prezent bez dodatkowego pakowania. Pozwala spróbować różnych smaków bez dużych, ciężkich słoików.",
          "[Zestaw 3 małych słoików 350 ml](/produkty/zestaw-3-malych-sloikow-miodu-350ml) – 80 zł – ten sam wybór trzech odmian w prostszym wydaniu, jeśli pakujesz prezent po swojemu.",
          "[Zestaw 2 dużych słoików 900 ml](/produkty/zestaw-2-sloikow-miodu-900ml) (2,4 kg miodu) – 95 zł – konkretny zapas dla domu, w którym miód stoi na stole codziennie.",
          "[Zestaw 3 dużych słoików 900 ml](/produkty/zestaw-3-duzych-sloikow-miodu-900ml) (3,6 kg miodu) – 135 zł zamiast 150 zł – największa oszczędność (15 zł mniej niż przy zakupie osobno) i solidny prezent dla obojga Dziadków na resztę zimy i przedwiośnie.",
        ],
        afterList: [
          "Wszystkie zestawy kompletujesz samodzielnie spośród odmian dostępnych w pasiece, a każdy z nich łapie się na darmową wysyłkę (od 60 zł). Jako drobny dodatek obok słoika można dorzucić ręcznie robione [świece z wosku pszczelego](/produkty#swiece), które dają ciepłe światło i delikatny, naturalny zapach miodu.",
        ],
      },
      {
        heading: "Kiedy zamówić, żeby zdążyć na 21 i 22 stycznia?",
        paragraphs: [
          "Paczki z Topolna wysyłamy paczkomatem lub kurierem w 1–3 dni robocze. Żeby prezent dotarł spokojnie przed Dniem Babci i Dziadka, najlepiej zamówić go najpóźniej między 15 a 17 stycznia – bez stresu na ostatnią chwilę.",
          "Jeśli jesteś z okolicy, możesz też umówić bezpłatny odbiór osobisty w Topolnie, Świeciu lub Bydgoszczy.",
        ],
      },
    ],
    cta: {
      text: "Zobacz zestawy i miody dostępne w sklepie – kompletujesz odmiany prosto z naszej pasieki, z darmową wysyłką od 60 zł.",
      links: [
        { href: "/produkty/zestaw-swiateczny-3-male-sloiki", label: "Zestaw prezentowy 3 × 350 ml (89 zł)" },
        { href: "/produkty/zestaw-3-duzych-sloikow-miodu-900ml", label: "Zestaw 3 dużych słoików (135 zł)" },
        { href: "/produkty", label: "Wszystkie miody z pasieki" },
      ],
    },
  },
  {
    slug: "miod-na-grudniowe-wieczory-i-pod-choinke",
    title: "Miód na grudniowe wieczory i pod choinkę",
    description:
      "Miód z pasieki na Kujawach na grudzień: zimowy stół, zestawy na prezent, darmowa wysyłka od 60 zł i wskazówka, kiedy zamówić, żeby zdążyć na święta.",
    date: "2026-11-23",
    image: "/images/pasieka/ramka-miod.webp",
    imageAlt: "Ramka z miodem z Jankesowej Pasieki w Topolnie – na grudniowy stół i pod choinkę",
    intro:
      "W grudniu w pasiece robi się cicho. Pszczoły siedzą już w kłębie zimowym, a tegoroczny miód dawno jest w słoikach. To spokojny czas, żeby pomyśleć o zimowym stole i o prezencie, z którego ktoś będzie korzystał jeszcze długo po świętach. W tym tekście podpowiadam, co z naszej pasieki w Topolnie, na Kujawach, dobrze sprawdza się zimą, jak złożyć zamówienie z darmową wysyłką od 60 zł i kiedy je wysłać, żeby zdążyło pod choinkę. O tym, jak dobrać odmianę do konkretnej osoby, pisałem już osobno – tu skupiam się na grudniu, zestawach i praktycznym zamówieniu.",
    sections: [
      {
        heading: "Zima w pasiece",
        paragraphs: [
          "Od późnej jesieni pszczoły nie wylatują po nektar. Trzymają się razem w ulu, żyją z zapasów, które zostawiłem im na zimę, i czekają na wiosnę. Nowego miodu nie będzie aż do kolejnego sezonu, zwykle do czerwca. To, co dzisiaj jest w słoikach, pochodzi z tegorocznych pożytków wokół Topolna: z rzepaku i mniszka, z akacji i z wielokwiatowych łąk nad Wisłą.",
          "Dlatego grudzień w pasiece to nie czas zbiorów, tylko czas korzystania z tego, co pszczoły już przyniosły. Słoik otwarty przy herbacie, plaster na desce albo zestaw odstawiony pod choinkę – to właśnie ten miód, z tego sezonu, z tego miejsca.",
        ],
      },
      {
        heading: "Na grudniowy stół i wieczór",
        paragraphs: [
          "Zimą miód najczęściej wraca na stół wieczorem. Do herbaty z cytryną albo lipy dodaję go dopiero wtedy, gdy napój trochę przestygnie – wrzątek psuje smak i to, co w miodzie najdelikatniejsze. Ta sama łyżeczka sprawdza się w owsiance, na pieczywie i przy pierniku. Nie trzeba wielkich przepisowych ceremonii: wystarczy słoik w zasięgu ręki.",
          "Jeśli ktoś lubi jasny, łagodny miód do napojów, naturalnym wyborem jest [akacjowy](/produkty/miod-akacjowy-900ml). Do codziennego smarowania lepiej pasuje [wielokwiatowy](/produkty/miod-wielokwiatowy-900ml) albo [rzepakowo-mniszkowy](/produkty/miod-rzepakowo-mniszkowy-900ml), który szybko nabiera kremowej konsystencji. Szerszy przewodnik po odmianach jest w artykule [Miód na prezent świąteczny – jak wybrać](/blog/miod-na-prezent-swiateczny-jak-wybrac).",
          "Na szczególny wieczór zostawiam jeszcze dwa produkty z pasieki. [Plaster miodu](/produkty/plastry-miodu) (ok. 450–500 g, 75 zł) je się prosto z woskiem, tak jak kiedyś przy stole. [Świece z wosku pszczelego](/produkty#swiece) palą się spokojnym, ciepłym światłem i ładnie pachną – bez dodatkowych olejków. Jedna i druga rzecz dobrze wygląda obok słoika, gdy za oknem jest już ciemno.",
        ],
      },
      {
        heading: "Zestawy na prezent i darmowa wysyłka od 60 zł",
        paragraphs: [
          "Najwygodniejszym prezentem z pasieki jest zwykle zestaw. Odmiany kompletujesz sam spośród tych, które właśnie mamy – można wziąć kilka takich samych albo wymieszać.",
          "[Zestaw dwóch dużych słoików](/produkty/zestaw-2-sloikow-miodu-900ml) (2 × 1,2 kg) kosztuje 95 zł i od razu łapie się na darmową wysyłkę. [Zestaw trzech dużych](/produkty/zestaw-3-duzych-sloikow-miodu-900ml) to już 3,6 kg miodu za 135 zł zamiast 150 zł – też z darmową przesyłką. [Zestaw trzech małych słoików](/produkty/zestaw-3-malych-sloikow-miodu-350ml) za 80 zł jest zręczny, gdy chcesz pokazać kilka smaków bez dużego zapasu. Na święta jest też [zestaw świąteczny](/produkty/zestaw-swiateczny-3-male-sloiki): trzy małe słoiki w pudełku z kokardą za 89 zł, gotowe do wręczenia.",
          "Od 60 zł wartości produktów wysyłka jest darmowa, niezależnie od tego, czy w koszyku jest zestaw, czy słoiki złożone osobno. Poniżej tego progu paczkomat InPost kosztuje 14 zł, a kurier 16 zł. Zestaw świąteczny za 89 zł i zestaw trzech małych za 80 zł już łapią się na darmową przesyłkę. Duży słoik rzepakowo-mniszkowy albo wielokwiatowy za 50 zł jest jeszcze 10 zł poniżej progu – wystarczy dodać na przykład [mały słoik](/produkty) albo [świecę z wosku](/produkty#swiece). Świece też wliczają się do tego progu.",
        ],
      },
      {
        heading: "Kiedy zamówić, żeby zdążyć na święta",
        paragraphs: [
          "Wysyłamy w ciągu 1–3 dni roboczych. W grudniu u przewoźników bywa tłoczno, dlatego spokojniej złożyć zamówienie w pierwszej połowie miesiąca, a najpóźniej na około tydzień przed Wigilią. Aktualny koszt dostawy i próg darmowej wysyłki zawsze widać w koszyku przed płatnością.",
          "Jeśli jesteś w okolicy, miód można odebrać osobiście: w pasiece w Topolnie (po umówieniu), w Bydgoszczy przy ul. Jagiellońskiej koło hotelu City (w dni robocze po 15:00, po wcześniejszym telefonie) oraz w Świeciu (zawsze po wcześniejszym kontakcie). Przy odbiorze nie płaci się za przesyłkę.",
          "Gdy wahasz się między odmianami albo terminem, napisz albo zadzwoń – powiem, co jeszcze jest w pracowni i czy zdążymy na wskazany dzień.",
        ],
      },
    ],
    cta: {
      text: "Zamów miód na grudniowy stół i pod choinkę w sklepie Jankesowej Pasieki. Wysyłka w całej Polsce, od 60 zł darmowa. Odbiór w Topolnie, w Bydgoszczy i w Świeciu.",
      links: [
        { href: "/produkty/zestaw-2-sloikow-miodu-900ml", label: "Zestaw 2 dużych słoików – 95 zł, z darmową wysyłką" },
        { href: "/produkty/zestaw-swiateczny-3-male-sloiki", label: "Zestaw świąteczny – 89 zł" },
        { href: "/produkty/zestaw-3-duzych-sloikow-miodu-900ml", label: "Zestaw 3 dużych słoików – 135 zł zamiast 150 zł" },
        { href: "/produkty", label: "Zobacz wszystkie miody i zestawy" },
        { href: "/kontakt", label: "Kontakt i odbiór osobisty" },
      ],
    },
  },
  {
    slug: "miod-na-prezent-swiateczny-jak-wybrac",
    title: "Miód na prezent świąteczny – jak wybrać",
    description:
      "Jak wybrać miód na prezent na święta: odmiany z pasieki na Kujawach, gotowe zestawy i praktyczne wskazówki. Miód naturalny z okolic Bydgoszczy i Torunia, z wysyłką w całej Polsce.",
    date: "2026-11-11",
    image: "/images/pasieka/ramka-miod-hero.webp",
    imageAlt: "Ramka z zasklepionym miodem z Jankesowej Pasieki w Topolnie – inspiracja na prezent świąteczny",
    intro:
      "Święta to czas, w którym chcemy wręczyć coś prostego i szczerego. Dobrze wybrany słoik miodu spełnia tę rolę lepiej niż niejedna ozdobna rzecz, która po kilku dniach ląduje w szafce. Miód z małej pasieki ma smak, historię i praktyczne zastosowanie przy stole – od śniadania po herbatę wieczorem. W tym tekście podpowiadam, jak wybrać miód na prezent świąteczny, żeby trafić w gust obdarowanej osoby. Piszę z perspektywy pszczelarza z Topolna, z pasieki na Kujawach, skąd wysyłamy miód naturalny do Bydgoszczy, Torunia i okolic, a także w całą Polskę.",
    sections: [
      {
        heading: "Dlaczego miód dobrze sprawdza się jako prezent na święta",
        paragraphs: [
          "Prezent na święta nie musi być drogi ani skomplikowany. Ma być przemyślany. Miód naturalny z niewielkiej pasieki różni się od tego, co często stoi na sklepowej półce: pochodzi z konkretnego miejsca i sezonu, nie jest pasteryzowany, a na etykiecie jasno widać, kto go odwirował.",
          "Taki słoik łatwo wkomponować w świąteczny stół. Można go postawić obok piernika, dodać do herbaty albo zostawić na później – miód, odpowiednio przechowywany, długo zachowuje swoje walory. Dla osób, które już „wszystko mają”, to prezent, z którego naprawdę korzystają.",
          "Ważne jest też opakowanie, które już jest: szklany słoik, czytelna etykieta i ewentualnie zestaw dwóch albo trzech odmian. Nie trzeba kombinować z wielkim pakowaniem. Wystarczy wstążka, kartka z życzeniami i tyle.",
        ],
      },
      {
        heading: "Miód z Kujaw – co oznacza „z naszej pasieki”",
        paragraphs: [
          "Nasze ule stoją w Topolnie, w gminie Pruszcz, na Kujawach nad Wisłą. To krajobraz pól, łąk i zadrzewień, z których pszczoły zbierają nektar. Miód z Kujaw, który trafia do słoików w Jankesowej Pasiece, powstaje tu, na miejscu: od wirowania po nalewanie.",
          "Kiedy ktoś szuka miodu naturalnego w Bydgoszczy, Toruniu i okolicach, często chce po prostu wiedzieć, skąd pochodzi to, co stawia na stole. W naszym sklepie nie pośredniczymy w sprzedaży cudzych partii. Opisuję odmiany tak, jak je znam z kolejnych pożytków. Jeśli którejś już nie ma – jak lipowego czy nawłociowego w tej chwili – mówię o tym wprost i wracam do niej, gdy pszczoły znów dadzą taki zbiór.",
          "To uczciwe założenie na prezent: obdarowana osoba dostaje konkretny miód z konkretnego sezonu, a nie uniwersalny produkt „miodopodobny”.",
        ],
      },
      {
        heading: "Jak dobrać odmianę do osoby, którą chcesz obdarować",
        paragraphs: [
          "Wybór odmiany to najważniejsza część decyzji. Nie ma jednej „najlepszej” – jest ta, która pasuje do smaku i sposobu, w jaki ktoś jada miód.",
          "Miód akacjowy jest jasny, delikatny i długo pozostaje płynny. To dobry wybór dla osób, które nie lubią intensywnego aromatu i chętnie słodzą nim herbatę albo naleśniki. Mamy go w [słoiku 900 ml (1,2 kg) za 60 zł](/produkty/miod-akacjowy-900ml) oraz w [mniejszym, 350 ml](/produkty/miod-akacjowy-350ml) – ten drugi wygodnie włożyć do koszyka prezentowego albo wręczyć samodzielnie, gdy chce się zostawić miejsce na coś jeszcze.",
          "Miód wielokwiatowy jest bardziej codzienny i uniwersalny. Jego smak zależy od tego, co w danym momencie kwitło na naszych pożytkach, dlatego każdy sezon ma trochę inny charakter. Osobie, która lubi klasyczny miód do kanapek, owsianki i wypieków, chętnie polecam [duży słoik wielokwiatowego](/produkty/miod-wielokwiatowy-900ml) za 50 zł.",
          "Miód rzepakowo-mniszkowy szybko krystalizuje i nabiera kremowej, łatwej do smarowania konsystencji. To nie wada, tylko cecha tych pożytków. Jeśli obdarowujesz kogoś, kto jada miód głównie na pieczywie, ta odmiana często wypada lepiej niż bardzo płynny miód. Dostępny jest w [słoiku 900 ml](/produkty/miod-rzepakowo-mniszkowy-900ml) za 50 zł i w [wersji 350 ml](/produkty/miod-rzepakowo-mniszkowy-350ml).",
          "Przy wyborze warto też pomyśleć o wielkości słoika. 900 ml to solidny zapas na kilka miesięcy w domu, w którym miód naprawdę się je. 350 ml jest lżejszym gestem – na przykład do biura, dla sąsiada albo jako dodatek do większego prezentu.",
        ],
      },
      {
        heading: "Zestawy – gdy nie chcesz stawiać na jedną odmianę",
        paragraphs: [
          "Najwygodniejszym prezentem na święta jest często zestaw. Zamiast zgadywać, czy ktoś woli akację, czy wielokwiatowy, można dać kilka mniejszych albo dwa lub trzy duże słoiki i pozwolić, żeby domownicy porównali smaki przy wspólnym stole.",
          "[Zestaw 3 dużych słoików miodu](/produkty/zestaw-3-duzych-sloikow-miodu-900ml) (3 × 1,2 kg) kosztuje 135 zł zamiast 150 zł – oszczędzasz 15 zł, a wysyłka jest już darmowa, bo wartość przekracza 60 zł. To 3,6 kg miodu: wyraźny prezent dla rodziny albo solidny zapas na zimę. [Zestaw dwóch słoików 900 ml](/produkty/zestaw-2-sloikow-miodu-900ml) (95 zł) jest trochę mniejszy, ale też rodzinny i również z darmową wysyłką. [Zestaw trzech małych słoików 350 ml](/produkty/zestaw-3-malych-sloikow-miodu-350ml) (80 zł) jest zręczny, gdy chcesz pokazać różnorodność bez dużego słoika. Na święta jest też [zestaw świąteczny](/produkty/zestaw-swiateczny-3-male-sloiki): trzy małe słoiki w pudełku z kokardą za 89 zł – gotowy prezent, bez dodatkowego pakowania.",
          "W sklepie zestaw kompletujesz z dostępnych odmian. Jeśli któregoś miodu chwilowo nie ma, wybierzesz spośród tych, które właśnie są w magazynie. To proste i uczciwe: prezent jedzie taki, jaki naprawdę mamy w pasiece, a nie na zamówienie z hurtowni.",
        ],
      },
      {
        heading: "Na co zwrócić uwagę przed zamówieniem",
        paragraphs: [
          "Kilka praktycznych rzeczy, o których warto pamiętać, zanim miód trafi pod choinkę.",
          "Po pierwsze, czas dostawy. Wysyłamy w ciągu 1–3 dni roboczych, do Paczkomatu InPost (14 zł) albo kurierem (16 zł), a przy zamówieniu za co najmniej 60 zł wysyłka jest darmowa. Przy zamówieniach świątecznych lepiej nie zostawiać tego na ostatnią chwilę – grudzień bywa intensywny zarówno w poczcie, jak i u przewoźników. Aktualne koszty i terminy zawsze widać w koszyku przed płatnością.",
          "Po drugie, odbiór osobisty. Miód można odebrać w pasiece w Topolnie (po umówieniu), w Bydgoszczy przy ul. Jagiellońskiej koło hotelu City (w dni robocze po 15:00, po wcześniejszym telefonie) oraz w Świeciu (zawsze po wcześniejszym kontakcie). To wygodne, jeśli prezent ma trafić do kogoś z Bydgoszczy, Torunia albo ze Świecia i chcesz uniknąć przesyłki.",
          "Po trzecie, krystalizacja. Miód naturalny z czasem gęstnieje – jedne odmiany szybciej, inne wolniej. To naturalny proces, nie oznaka zepsucia. Jeśli chcesz, żeby słoik w dniu wręczenia był bardziej płynny, akacja zwykle dłużej taka pozostaje. Rzepakowo-mniszkowy raczej będzie już kremowy, i właśnie tak go lubi wiele osób.",
          "Po czwarte, przechowywanie. Wystarczy suche, zacienione miejsce, bez silnych zapachów w pobliżu. Nie trzeba trzymać miodu w lodówce. Przy okazji wręczenia można dopisać na kartce tę jedną wskazówkę – bywa przydatna, zwłaszcza gdy obdarowujesz kogoś, kto bierze miód rzadziej.",
          "I jeszcze jedna, ważna sprawa: miodu nie podajemy niemowlętom poniżej 1. roku życia. Jeśli prezent ma trafić do rodziny z małym dzieckiem, warto o tym wspomnieć. Starsze dzieci i dorośli mogą spokojnie korzystać z miodu przy stole.",
        ],
      },
      {
        heading: "Krótka lista, która ułatwia decyzję",
        paragraphs: [
          "Na koniec kilka prostych podpowiedzi, gdy wciąż się wahasz.",
        ],
        list: [
          "Lubi delikatny, jasny miód do herbaty? Zacznij od akacjowego.",
          "Jada miód codziennie, do pieczywa i owsianki? Wielokwiatowy albo rzepakowo-mniszkowy będą trafione.",
          "Nie wiesz, którą odmianę wybrać? Weź [zestaw trzech małych słoików](/produkty/zestaw-3-malych-sloikow-miodu-350ml) albo [zestaw świąteczny w pudełku](/produkty/zestaw-swiateczny-3-male-sloiki) – to najbezpieczniejszy prezent na święta.",
          "Chcesz dać więcej miodu, z darmową wysyłką? [Zestaw 3 dużych słoików](/produkty/zestaw-3-duzych-sloikow-miodu-900ml) za 135 zł zamiast 150 zł.",
          "Szukasz mniejszego gestu? Słoik 350 ml albo trzy małe w komplecie.",
          "Chcesz wesprzeć lokalną pasiekę i dać miód z Kujaw, a nie anonimowy słoik z półki? Zamówienie w naszym sklepie właśnie to robi.",
        ],
      },
      {
        heading: "Zamówienie na czas świąt",
        paragraphs: [
          "Miód naturalny z okolic Bydgoszczy i Torunia, pozyskany w Topolnie, to prezent, który nie wymaga wielkich słów. Wystarczy dobry słoik, chwila na wybór odmiany i wysyłka albo odbiór na czas. Jeśli wahasz się między dwoma wariantami, napisz albo zadzwoń – chętnie podpowiem, co aktualnie mamy i co lepiej sprawdzi się u konkretnej osoby.",
        ],
      },
    ],
    cta: {
      text: "Zobacz miody i zestawy na prezent świąteczny w sklepie Jankesowej Pasieki. Wysyłka w całej Polsce, odbiór w Topolnie, w Bydgoszczy i w Świeciu.",
      links: [
        { href: "/produkty/zestaw-3-duzych-sloikow-miodu-900ml", label: "Zestaw 3 dużych słoików – 135 zł zamiast 150 zł" },
        { href: "/produkty/zestaw-swiateczny-3-male-sloiki", label: "Zestaw świąteczny – 89 zł" },
        { href: "/produkty", label: "Zobacz wszystkie miody i zestawy" },
        { href: "/kontakt", label: "Kontakt i odbiór osobisty" },
      ],
    },
  },
  {
    slug: "ostatnie-sloiki-miodu-z-sezonu-2026",
    title: "Ostatnie słoiki tegorocznego miodu – dlaczego warto zrobić zapas teraz",
    description:
      "Sezon pszczelarski 2026 się zakończył i nowego miodu nie będzie do czerwca. W Jankesowej Pasiece w Topolnie zostały ostatnie słoiki miodu akacjowego, mniszkowo-rzepakowego i wielokwiatowego.",
    date: "2026-11-08",
    image: "/images/ule-pasieka-topolno.webp",
    imageAlt: "Ule Jankesowej Pasieki w Topolnie jesienią",
    intro:
      "Sezon pszczelarski 2026 już się zakończył. Od jesieni do wiosny pszczoły nie zbierają nektaru, tylko zimują na własnych zapasach. Miód, który mamy dziś w pracowni, to cały tegoroczny zbiór – nowego nie będzie aż do czerwca przyszłego roku.",
    sections: [
      {
        heading: "Ostatnie słoiki z naszej pasieki",
        paragraphs: [
          "W naszej pasiece w Topolnie zostały ostatnie słoiki miodu akacjowego, mniszkowo-rzepakowego i wielokwiatowego. Miód wielokwiatowy jest już tylko w dużych słoikach 1,2 kg.",
          "Prawdziwego miodu prosto od pszczelarza jest zawsze tyle, ile pszczoły zebrały w sezonie. Jesienią i zimą wielu pszczelarzom kończą się zapasy, a na sklepowych półkach zostają głównie mieszanki miodów z różnych krajów.",
        ],
      },
      {
        heading: "Miód spokojnie przetrwa zimę",
        paragraphs: [
          "Miód się nie psuje, jeśli przechowujesz go w zakręconym słoiku, w suchym i ciemnym miejscu. Z czasem może się skrystalizować – to naturalny proces i znak, że miód jest prawdziwy. Wystarczy wstawić słoik do ciepłej wody, do około 40°C.",
        ],
      },
      {
        heading: "Na zimę i pod choinkę",
        paragraphs: [
          "Jeśli chcesz mieć naturalny miód na całą zimę, do herbaty z cytryną albo na prezent pod choinkę, to dobry moment, żeby go zamówić. W sklepie duży słoik wielokwiatowego albo rzepakowo-mniszkowego kosztuje 50 zł, akacjowego 60 zł. Wysyłamy paczkomatem (14 zł) lub kurierem (16 zł), a od 60 zł wartości produktów wysyłka jest darmowa.",
          "Można też odebrać osobiście: w pasiece w Topolnie (po umówieniu), w Bydgoszczy przy ul. Jagiellońskiej koło hotelu City (w dni robocze po 15:00, po telefonie) oraz w Świeciu (zawsze po wcześniejszym kontakcie). Dla mieszkańców Świecia, powiatu świeckiego oraz Chełmna i okolic duży słoik 1,2 kg kosztuje 45 zł przy odbiorze osobistym po umówieniu telefonicznym – do 31 grudnia 2026 r. Ta cena nie dotyczy zamówień przez sklep.",
          "Jeśli chcesz zrobić większy zapas, [zestaw 3 dużych słoików miodu](/produkty/zestaw-3-duzych-sloikow-miodu-900ml) (3 × 1,2 kg) jest za 135 zł zamiast 150 zł. Oszczędzasz 15 zł, a wysyłka jest już darmowa.",
        ],
      },
    ],
    cta: {
      text: "Zamów, póki są jeszcze słoiki z tegorocznego zbioru:",
      links: [
        { href: "/produkty/zestaw-3-duzych-sloikow-miodu-900ml", label: "Zestaw 3 dużych słoików – 135 zł zamiast 150 zł" },
        { href: "/produkty/miod-wielokwiatowy-900ml", label: "Miód wielokwiatowy 1,2 kg – 50 zł" },
        { href: "/produkty/miod-akacjowy-900ml", label: "Miód akacjowy 1,2 kg – 60 zł" },
        { href: "/produkty/miod-rzepakowo-mniszkowy-900ml", label: "Miód mniszkowo-rzepakowy 1,2 kg – 50 zł" },
        { href: "/produkty", label: "Cała oferta pasieki" },
      ],
    },
  },
  {
    slug: "miod-na-odpornosc-jesienia",
    title: "Miód na odporność jesienią – jak go jeść i który wybrać?",
    description:
      "Miód na odporność i na przeziębienie – co naprawdę wiadomo? Pszczelarz z Topolna podpowiada, jak jeść miód jesienią, dlaczego nie dodawać go do gorącej herbaty i który miód wybrać na chłodne dni.",
    date: "2026-11-07",
    image: "/images/miod-wielokwiatowy-1-2-kg.webp",
    imageAlt: "Słoik miodu wielokwiatowego 1,2 kg z Jankesowej Pasieki",
    intro:
      "Gdy za oknem robi się szaro, a w pracy i w szkole zaczyna się sezon kichania, w naszej kuchni słoik miodu stoi zawsze pod ręką. Jesienią najczęściej słyszę pytanie: „Który miód jest najlepszy na odporność?”. Odpowiem uczciwie, jak pszczelarz, a nie jak sprzedawca cudownych środków: miód nie jest lekarstwem, ale może być smacznym i wartościowym elementem jesiennej codzienności. Poniżej opowiem, co o nim wiadomo, jak go jeść, żeby nie stracił swoich zalet, i który miód z naszej pasieki wybrać na chłodne dni.",
    sections: [
      {
        heading: "Miód na odporność – co naprawdę wiadomo?",
        paragraphs: [
          "Naturalny miód to przede wszystkim cukry proste, ale zawiera też niewielkie ilości enzymów dodawanych przez pszczoły, kwasów organicznych, związków fenolowych i substancji pochodzących z pyłku. Część z tych składników ma właściwości przeciwutleniające, a sam miód od wieków jest obecny w domowych sposobach na chłodne dni.",
          "Trzeba jednak jasno powiedzieć: miód nie leczy przeziębienia ani grypy i nie zastąpi wizyty u lekarza. Na odporność najbardziej wpływają sen, ruch na świeżym powietrzu, zróżnicowana dieta z warzywami i owocami oraz ograniczenie stresu. Miód może być przyjemnym dodatkiem do takiego stylu życia – na przykład zamiast cukru w herbacie czy owsiance.",
        ],
      },
      {
        heading: "Miód na przeziębienie i kaszel – domowy sposób",
        paragraphs: [
          "Łyżeczka miodu powoli rozpuszczana w ustach albo ciepły napój z miodem to sposób, który wiele osób stosuje, gdy drapie w gardle. Miód jest gęsty i otula gardło, dlatego daje przyjemne uczucie ulgi. Badania sugerują, że u dzieci powyżej 1. roku życia miód może łagodzić nocny kaszel, ale to wciąż wsparcie, a nie terapia.",
          "Jeśli objawy się nasilają, pojawia się wysoka gorączka, duszność lub infekcja trwa dłużej niż kilka dni – nie czekaj, tylko skontaktuj się z lekarzem.",
        ],
      },
      {
        heading: "Nie dodawaj miodu do wrzątku",
        paragraphs: [
          "To najczęstszy błąd, jaki widzę. Wysoka temperatura niszczy enzymy i inne delikatne składniki miodu, a przy tym zmienia jego smak. Dlatego miód dodawaj do herbaty, naparu z lipy czy mleka dopiero wtedy, gdy napój przestygnie do temperatury około 40°C – czyli takiej, którą wygodnie się pije, bez dmuchania.",
          "Ta sama zasada dotyczy upłynniania skrystalizowanego miodu: tylko w ciepłej kąpieli wodnej, nigdy w mikrofalówce ani na gazie.",
        ],
      },
      {
        heading: "Jesienne sposoby na miód",
        paragraphs: [
          "Oto kilka prostych pomysłów, które u nas w domu sprawdzają się każdej jesieni:",
        ],
        list: [
          "ciepła (nie gorąca!) woda z cytryną, plastrem imbiru i łyżeczką miodu – najlepiej rano,",
          "herbata z lipy, malin lub rumianku osłodzona miodem po przestygnięciu,",
          "owsianka z jabłkiem, cynamonem, orzechami i miodem,",
          "jogurt naturalny z miodem i garścią pestek dyni,",
          "kawałek miodu w plastrze prosto z ramki – razem z woskiem, jak jedli nasi dziadkowie.",
        ],
      },
      {
        heading: "Który miód wybrać na jesień?",
        paragraphs: [
          "Każdy naturalny, niepodgrzewany miód będzie dobrym wyborem – najważniejsze, żeby smakował i był jedzony regularnie, w rozsądnych ilościach. Z naszej obecnej oferty polecam:",
        ],
        list: [
          "Miód wielokwiatowy – z letnich łąk i zadrzewień nad Wisłą, o bogatszym, wyrazistym smaku. Jesienią to mój osobisty faworyt do herbaty.",
          "Miód akacjowy – najłagodniejszy, długo płynny, chętnie jedzony przez dzieci (powyżej 1. roku życia) i osoby, które nie lubią intensywnych miodów.",
          "Miód mniszkowo-rzepakowy – kremowy, łagodny, idealny do smarowania pieczywa i do owsianki.",
          "Miód w plastrach – miód w najbardziej naturalnej postaci, prosto z ula, razem z woskiem pszczelim.",
        ],
      },
      {
        heading: "Ważne: kto powinien uważać?",
        paragraphs: [
          "Miodu nie podajemy dzieciom poniżej 1. roku życia – nawet w niewielkiej ilości, w kaszce czy na smoczku. Może on zawierać przetrwalniki bakterii, z którymi układ pokarmowy niemowlęcia jeszcze sobie nie radzi.",
          "Miód to nadal źródło cukrów, dlatego osoby z cukrzycą lub insulinoopornością powinny skonsultować jego spożycie z lekarzem lub dietetykiem. Ostrożność zachowują też alergicy, szczególnie uczuleni na pyłki lub produkty pszczele. Dla dorosłych rozsądną porcją jest jedna–dwie łyżeczki dziennie.",
        ],
      },
      {
        heading: "Jak przechowywać miód zimą?",
        paragraphs: [
          "W szczelnie zamkniętym słoiku, w suchym i ciemnym miejscu, w temperaturze pokojowej lub nieco niższej. Lodówka nie jest potrzebna. Nabieraj miód zawsze suchą łyżeczką. Jeśli miód skrystalizuje – to znak, że jest naturalny, a nie wada. Tak przechowywany miód spokojnie wystarczy na całą zimę.",
        ],
      },
    ],
    cta: {
      text: "Zrób jesienny zapas miodu prosto z pasieki w Topolnie. Zestawy słoików wychodzą taniej niż pojedyncze sztuki – możesz w nich dowolnie wybrać gatunki. Przy zestawie trzech dużych słoików wysyłka jest już darmowa.",
      links: [
        { href: "/produkty/zestaw-3-duzych-sloikow-miodu-900ml", label: "Zestaw 3 dużych słoików – 135 zł zamiast 150 zł" },
        { href: "/produkty/miod-wielokwiatowy-900ml", label: "Miód wielokwiatowy 1,2 kg – 50 zł" },
        { href: "/produkty/miod-akacjowy-900ml", label: "Miód akacjowy 1,2 kg – 60 zł" },
        { href: "/produkty/miod-rzepakowo-mniszkowy-900ml", label: "Miód mniszkowo-rzepakowy 1,2 kg – 50 zł" },
        { href: "/produkty/plastry-miodu", label: "Miód w plastrach" },
        { href: "/produkty/zestaw-2-sloikow-miodu-900ml", label: "Zestaw 2 słoików 2 × 1,2 kg – 95 zł" },
        { href: "/produkty/zestaw-3-malych-sloikow-miodu-350ml", label: "Zestaw 3 małych słoików 3 × 0,49 kg – 80 zł" },
      ],
    },
  },
  {
    slug: "dlaczego-miod-rzepakowy-sie-krystalizuje",
    title: "Dlaczego miód rzepakowy się krystalizuje i czy to dobrze?",
    description:
      "Miód rzepakowy (mniszkowo-rzepakowy) krystalizuje szybko – i to dobry znak. Pszczelarz z Topolna wyjaśnia, skąd bierze się krystalizacja miodu, czym jest kremowany miód i jak go przechowywać.",
    date: "2026-11-01",
    image: "/images/miod-rzepakowo-mniszkowy-1-2-kg.webp",
    imageAlt: "Słoik miodu mniszkowo-rzepakowego 1,2 kg z Jankesowej Pasieki",
    intro:
      "Co roku słyszę to samo pytanie: „Panie Krzysztofie, kupiłem płynny miód, a po kilku tygodniach zrobił się twardy i biały. Czy coś z nim nie tak?”. Odpowiadam zawsze z uśmiechem: wszystko jest w porządku, a nawet lepiej niż w porządku. Miód rzepakowy, a u nas w pasiece mniszkowo-rzepakowy, krystalizuje szybciej niż jakikolwiek inny. To jego naturalna cecha i jeden z najlepszych dowodów, że w słoiku jest prawdziwy miód prosto z ula.",
    sections: [
      {
        heading: "Skąd się bierze krystalizacja miodu?",
        paragraphs: [
          "Miód to w ogromnej większości roztwór cukrów – głównie glukozy i fruktozy – w niewielkiej ilości wody. Glukoza słabo rozpuszcza się w wodzie, więc z czasem zaczyna się z roztworu wytrącać i tworzy drobne kryształki. Te kryształki łączą się, rosną i po pewnym czasie cały słoik zmienia konsystencję z płynnej na stałą. Tak właśnie wygląda krystalizacja miodu, nazywana też potocznie scukrzeniem.",
          "Szybkość tego procesu zależy przede wszystkim od tego, z jakich kwiatów pszczoły zebrały nektar. Im więcej glukozy w stosunku do fruktozy, tym szybciej miód gęstnieje. Znaczenie ma też temperatura przechowywania, zawartość wody oraz drobinki pyłku, które są dla kryształków jakby „zarodkami”.",
        ],
      },
      {
        heading: "Dlaczego miód rzepakowy krystalizuje tak szybko?",
        paragraphs: [
          "Nektar rzepaku jest wyjątkowo bogaty w glukozę. Dlatego miód rzepakowy potrafi skrystalizować już po kilku dniach lub tygodniach od odwirowania – czasem jeszcze zanim trafi na półkę. Mniszek lekarski, który kwitnie wiosną w tym samym czasie co rzepak, dodaje miodowi złocistego koloru i delikatnej kwiatowej nuty, ale nie spowalnia tego procesu.",
          "Na kujawskich polach nad Wisłą, wokół Topolna, wiosną kwitnie i rzepak, i mniszek, więc pszczoły przynoszą do ula mieszankę obu nektarów. Z tego powstaje nasz miód mniszkowo-rzepakowy: jasny, bardzo słodki i łagodny, a po skrystalizowaniu – niemal biały i kremowy.",
        ],
      },
      {
        heading: "Czy skrystalizowany miód jest gorszy?",
        paragraphs: [
          "Nie. Krystalizacja to zmiana fizyczna, a nie chemiczna – miód nie traci przez nią swojego smaku ani wartości odżywczych. To wciąż ten sam miód, tylko w innej postaci. Wielu moich klientów wręcz woli go w formie stałej, bo łatwo rozsmarować go na pieczywie i nie spływa z łyżeczki.",
          "Warto też wiedzieć, że płynny miód, który przez wiele miesięcy w ogóle nie krystalizuje, powinien raczej wzbudzić naszą czujność. Niektóre gatunki – jak miód akacjowy – naturalnie długo pozostają płynne, ale miód rzepakowy, który po pół roku wciąż jest płynny jak syrop, mógł zostać mocno podgrzany albo nie jest w pełni naturalny.",
        ],
      },
      {
        heading: "Czym jest kremowany miód?",
        paragraphs: [
          "Kremowany miód to miód, który podczas krystalizacji jest regularnie mieszany. Dzięki temu kryształki pozostają bardzo drobne, a miód zamiast twardej bryły ma gładką, aksamitną konsystencję przypominającą masło. Nie dodaje się do niego niczego – to wciąż czysty miód, tylko inaczej „wychowany”.",
          "Miód rzepakowy, ze względu na drobne kryształki, nadaje się do kremowania idealnie. Nawet bez specjalnego mieszania często krystalizuje w bardzo przyjemną, kremową masę. Jeśli lubisz miód do smarowania, rzepakowy w tej postaci będzie strzałem w dziesiątkę.",
        ],
      },
      {
        heading: "Jak przywrócić miodowi płynną postać?",
        paragraphs: [
          "Jeżeli wolisz miód płynny, możesz go delikatnie upłynnić. Najważniejsza zasada brzmi: powoli i bez przegrzewania. Wysoka temperatura obniża jakość miodu, dlatego nigdy nie podgrzewaj go w mikrofalówce ani bezpośrednio na kuchence.",
        ],
        list: [
          "Odkręć wieczko i wstaw słoik do garnka z ciepłą wodą (około 40°C, czyli takiej, w której wygodnie trzymasz dłoń).",
          "Co jakiś czas zamieszaj miód i w razie potrzeby wymień wodę na ciepłą.",
          "Upłynniaj tylko tyle miodu, ile zużyjesz w najbliższym czasie – po ostygnięciu i tak ponownie skrystalizuje.",
        ],
      },
      {
        heading: "Jak przechowywać miód rzepakowy?",
        paragraphs: [
          "Najlepiej w szczelnie zamkniętym słoiku, w suchym i chłodnym miejscu, z dala od słońca – na przykład w szafce kuchennej z dala od piekarnika. Miód chłonie wilgoć i zapachy, dlatego zawsze nabieraj go suchą łyżeczką i dobrze zakręcaj wieczko. Lodówka nie jest potrzebna.",
          "Czasem na powierzchni skrystalizowanego miodu pojawiają się jasne, białe „kwiatki” lub smugi przy ściankach słoika. To drobne pęcherzyki powietrza i ślady krystalizacji – całkowicie naturalne zjawisko, które nie wpływa na jakość miodu.",
        ],
      },
      {
        heading: "Do czego najlepiej pasuje?",
        paragraphs: [
          "Łagodny, słodki smak sprawia, że miód mniszkowo-rzepakowy lubią nawet osoby, które zwykle za miodem nie przepadają. Świetnie sprawdza się na kanapkach, w owsiance, w jogurcie z owocami i jako dodatek do wypieków. Do herbaty dodawaj go dopiero, gdy napój nieco przestygnie – wtedy zachowasz pełnię smaku.",
        ],
      },
    ],
    cta: {
      text: "Nasz miód mniszkowo-rzepakowy pochodzi z wiosennych pożytków wokół Topolna nad Wisłą. Duży słoik 1,2 kg kosztuje 50 zł. Możesz zamówić z wysyłką (darmowa od 60 zł) albo odebrać w pasiece w Topolnie, w Bydgoszczy lub w Świeciu – zawsze po umówieniu.",
      links: [
        { href: "/produkty/miod-rzepakowo-mniszkowy-900ml", label: "Miód mniszkowo-rzepakowy 1,2 kg – 50 zł" },
        { href: "/produkty/miod-rzepakowo-mniszkowy-350ml", label: "Miód mniszkowo-rzepakowy 0,49 kg" },
        { href: "/produkty/zestaw-3-duzych-sloikow-miodu-900ml", label: "Zestaw 3 dużych słoików – 135 zł zamiast 150 zł" },
        { href: "/produkty", label: "Cała oferta pasieki" },
      ],
    },
  },
  {
    slug: "miod-akacjowy-wlasciwosci-smak-dla-kogo",
    title: "Miód akacjowy – właściwości, smak i dla kogo",
    description:
      "Miód akacjowy jest jasny, łagodny i długo pozostaje płynny. Sprawdź, jak smakuje, czym się wyróżnia, dla kogo jest najlepszy i od jakiego wieku można podawać miód dzieciom.",
    date: "2026-11-01",
    image: "/images/miod-akacjowy-1-2-kg.webp",
    imageAlt: "Słoik miodu akacjowego 1,2 kg z Jankesowej Pasieki",
    intro:
      "Gdy ktoś mówi mi, że nie lubi miodu, bo jest „za ostry” albo „drapie w gardle”, proponuję mu zawsze łyżeczkę miodu akacjowego. Najczęściej po chwili słyszę: „O, to zupełnie co innego!”. Akacjowy to jeden z najdelikatniejszych miodów, jakie znamy w Polsce. W tym wpisie opowiem, skąd się bierze, czym się wyróżnia i dla kogo będzie najlepszym wyborem.",
    sections: [
      {
        heading: "Skąd pochodzi miód akacjowy?",
        paragraphs: [
          "Nazwa jest trochę myląca, bo pszczoły nie zbierają go z prawdziwej akacji, lecz z robinii akacjowej, potocznie nazywanej właśnie akacją. To drzewo kwitnie późną wiosną, zwykle na przełomie maja i czerwca, obsypując się gronami białych, pachnących kwiatów. Kwitnienie trwa krótko, a pogoda w tym czasie bywa kapryśna, dlatego miód akacjowy nie każdego roku udaje się zebrać w dużej ilości.",
          "Na nadwiślańskich Kujawach robinia rośnie w zadrzewieniach, przy drogach i na skarpach, więc nasze pszczoły z Topolna mają gdzie pracować. Kiedy akacja kwitnie, w pasiece czuć jej słodki zapach – to jeden z najpiękniejszych momentów w roku.",
        ],
      },
      {
        heading: "Jak smakuje i wygląda miód akacjowy?",
        paragraphs: [
          "Miód akacjowy jest bardzo jasny – od niemal przezroczystego po jasnosłomkowy. Ma łagodny, słodki smak bez goryczki i delikatny, kwiatowy zapach. Nie dominuje nad potrawami, dlatego jest bardzo uniwersalny w kuchni.",
          "Jego najbardziej charakterystyczną cechą jest to, że bardzo długo pozostaje płynny. Zawiera więcej fruktozy niż glukozy, przez co krystalizuje powoli – często dopiero po wielu miesiącach, a i wtedy tylko częściowo. To przeciwieństwo miodu rzepakowego, który gęstnieje w kilka tygodni.",
        ],
      },
      {
        heading: "Czym wyróżnia się miód akacjowy?",
        paragraphs: [
          "Jak każdy naturalny miód, akacjowy zawiera cukry proste, niewielkie ilości enzymów, kwasów organicznych i związków pochodzących z nektaru i pyłku. Nie jest lekarstwem i nie zastąpi wizyty u lekarza – to przede wszystkim wartościowy, naturalny produkt spożywczy, który może być smaczną alternatywą dla cukru w codziennej diecie.",
          "Wiele osób sięga po niego dlatego, że jest łagodny dla podniebienia i dobrze komponuje się z innymi smakami. Warto pamiętać, że miód to nadal źródło cukrów, więc osoby z cukrzycą lub na diecie powinny włączać go do jadłospisu z umiarem i w porozumieniu z lekarzem lub dietetykiem.",
        ],
      },
      {
        heading: "Miód dla dzieci – od jakiego wieku?",
        paragraphs: [
          "Miód akacjowy często nazywa się „miodem dla dzieci”, bo maluchy zwykle chętnie go jedzą ze względu na łagodny smak. To prawda, ale jest jedna bardzo ważna zasada:",
          "Nie podawaj miodu dzieciom poniżej 1. roku życia. Miód – każdy, także najlepszej jakości – może zawierać przetrwalniki bakterii, z którymi układ pokarmowy niemowlęcia jeszcze sobie nie radzi. Dotyczy to również dodawania miodu do kaszek, herbatek czy smoczków.",
          "U starszych dzieci miód można wprowadzać stopniowo i w niewielkich ilościach, obserwując, czy nie pojawia się reakcja alergiczna. W razie wątpliwości – szczególnie u dzieci z alergiami – najlepiej zapytać pediatrę.",
        ],
      },
      {
        heading: "Jak jeść miód akacjowy?",
        paragraphs: [
          "Ponieważ jest płynny i łagodny, świetnie nadaje się do:",
        ],
        list: [
          "słodzenia herbaty, ziół i lemoniady (dodawaj do napoju, który już nieco przestygł),",
          "jogurtu naturalnego, owsianki, twarożku i naleśników,",
          "dressingów do sałatek, np. z musztardą i oliwą,",
          "polewania serów i owoców,",
          "domowych wypieków i marynat.",
        ],
      },
      {
        heading: "Jak przechowywać miód akacjowy?",
        paragraphs: [
          "Tak jak każdy miód: w szczelnie zamkniętym słoiku, w suchym, ciemnym i chłodnym miejscu, w temperaturze pokojowej lub niższej. Nie trzeba go trzymać w lodówce. Zawsze nabieraj go suchą łyżeczką, bo woda i wilgoć mogą sprawić, że zacznie fermentować.",
          "Jeśli po dłuższym czasie miód akacjowy zacznie lekko mętnieć lub gęstnieć – to naturalna krystalizacja, nie wada. Można go delikatnie upłynnić w kąpieli wodnej w temperaturze około 40°C.",
        ],
      },
      {
        heading: "Dla kogo miód akacjowy będzie najlepszy?",
        paragraphs: [
          "Polecam go wszystkim, którzy zaczynają przygodę z miodem, osobom lubiącym delikatne smaki, rodzinom z dziećmi (powyżej 1. roku życia) oraz każdemu, kto szuka uniwersalnego miodu do kuchni. To także bardzo dobry pomysł na prezent – mały słoik 0,49 kg jest idealny na upominek.",
        ],
      },
    ],
    cta: {
      text: "Miód akacjowy z Jankesowej Pasieki pochodzi z kwitnących robinii na Kujawach nad Wisłą. Duży słoik 1,2 kg kosztuje 60 zł, mniejszy 0,49 kg też jest w ofercie.",
      links: [
        { href: "/produkty/miod-akacjowy-900ml", label: "Miód akacjowy 1,2 kg – 60 zł" },
        { href: "/produkty/miod-akacjowy-350ml", label: "Miód akacjowy 0,49 kg" },
        { href: "/produkty", label: "Cała oferta pasieki" },
      ],
    },
  },
  {
    slug: "gdzie-kupic-prawdziwy-miod-od-pszczelarza-torun-bydgoszcz-swiecie",
    title: "Gdzie kupić prawdziwy miód od pszczelarza? Toruń, Bydgoszcz, Świecie",
    description:
      "Szukasz miodu prosto od pszczelarza w okolicach Torunia, Bydgoszczy lub Świecia? Dowiedz się, jak rozpoznać prawdziwy miód i jak kupić go w Jankesowej Pasiece – z odbiorem w Topolnie, w Bydgoszczy, w Świeciu lub z wysyłką.",
    date: "2026-11-01",
    image: "/images/ule-pasieka-topolno.webp",
    imageAlt: "Ule Jankesowej Pasieki w Topolnie nad Wisłą",
    intro:
      "W sklepach nie brakuje słoików z napisem „miód”, ale coraz więcej osób szuka miodu z konkretnej, lokalnej pasieki – od pszczelarza, którego można zapytać, skąd pochodzi miód i jak powstał. Bardzo mnie to cieszy. W tym wpisie podpowiem, jak rozpoznać prawdziwy miód, na co zwrócić uwagę przy zakupie i jak kupić miód z Jankesowej Pasieki, jeśli mieszkasz w Toruniu, Bydgoszczy, Świeciu lub okolicy.",
    sections: [
      {
        heading: "Dlaczego warto kupować miód od pszczelarza?",
        paragraphs: [
          "Kupując bezpośrednio od pszczelarza, wiesz, kto stoi za słoikiem. Możesz zapytać o gatunek miodu, okres zbioru, okolicę, w której stoją ule, i sposób przechowywania. Taki miód nie przebywa długiej drogi przez hurtownie i magazyny, a pszczelarz nie ma powodu mieszać go z miodami z innych krajów.",
          "Na etykietach miodów sklepowych często można przeczytać „mieszanka miodów pochodzących z UE i spoza UE”. To nie musi oznaczać złego produktu, ale nie wiadomo wtedy, skąd dokładnie pochodzi miód. U lokalnego pszczelarza ten problem nie istnieje – miód pochodzi z jego uli.",
        ],
      },
      {
        heading: "Jak rozpoznać prawdziwy miód?",
        paragraphs: [
          "Nie ma jednego domowego testu, który na sto procent potwierdzi autentyczność miodu – pewność dają tylko badania laboratoryjne. Jest jednak kilka wskazówek, które pomagają dokonać dobrego wyboru:",
        ],
        list: [
          "Krystalizacja jest naturalna. Większość miodów (szczególnie rzepakowy, mniszkowo-rzepakowy i wielokwiatowy) z czasem gęstnieje. Miód, który latami pozostaje płynny jak syrop, może budzić wątpliwości – wyjątkiem są akacjowy i spadziowy, które krystalizują bardzo wolno.",
          "Etykieta mówi wiele. Na miodzie od pszczelarza powinny być: nazwa i adres pasieki, gatunek miodu, masa i data minimalnej trwałości. Sprzedaż bezpośrednia wymaga też wpisu do rejestru u Powiatowego Lekarza Weterynarii.",
          "Smak i zapach są charakterystyczne. Każdy gatunek miodu ma swój aromat – kwiatowy, ziołowy, lekko gorzkawy lub bardzo łagodny. Miód bez zapachu i o „płaskim”, jedynie słodkim smaku to sygnał do zastanowienia.",
          "Cena też coś mówi. Utrzymanie pasieki to dużo pracy przez cały rok. Bardzo tani miód rzadko pochodzi od lokalnego pszczelarza.",
          "Możliwość rozmowy. Dobry pszczelarz chętnie opowie o swoim miodzie i odpowie na pytania.",
        ],
      },
      {
        heading: "Jankesowa Pasieka – miód z Kujaw nad Wisłą",
        paragraphs: [
          "Nasza rodzinna pasieka znajduje się w Topolnie, w gminie Pruszcz, niedaleko Świecia, Torunia i Bydgoszczy. Ule stoją na nadwiślańskich terenach, gdzie wiosną kwitną rzepak i mniszek, później robinia akacjowa, a przez całe lato łąki i zadrzewienia. Miód odwirowujemy z dojrzałych plastrów, nie pasteryzujemy go i nie mieszamy z miodami z zewnątrz.",
          "Prowadzimy sprzedaż bezpośrednią na podstawie wpisu do rejestru Powiatowego Lekarza Weterynarii w Świeciu. W ofercie mamy między innymi miód mniszkowo-rzepakowy i wielokwiatowy (duży słoik 1,2 kg za 50 zł) oraz akacjowy (1,2 kg za 60 zł), a także miód w plastrach i świece z wosku pszczelego. Lipowego i nawłociowego w tej chwili nie ma – wrócą, gdy pszczoły znów dadzą taki zbiór.",
        ],
      },
      {
        heading: "Odbiór osobisty w Topolnie",
        paragraphs: [
          "Jeśli mieszkasz w okolicy Świecia, Pruszcza, Chełmna czy Torunia, zapraszamy po miód prosto do pasieki w Topolnie (Topolno 45, 86-120 Pruszcz). Odbiór jest możliwy po umówieniu: od poniedziałku do piątku w godzinach 16:00–20:00 oraz w soboty w godzinach 8:00–13:00. Prosimy o wcześniejszy telefon pod numer +48 514 070 298, żebyśmy na pewno byli na miejscu i przygotowali zamówienie.",
          "Odbiór osobisty jest bezpłatny, a przy okazji można porozmawiać o miodzie i wybrać gatunek na miejscu.",
        ],
      },
      {
        heading: "Miód w Bydgoszczy – odbiór po umówieniu",
        paragraphs: [
          "Mieszkasz w Bydgoszczy? Miód można odebrać również tam, przy ul. Jagiellońskiej koło hotelu City. Odbiór jest możliwy w dni robocze po 15:00, po wcześniejszym telefonie pod numer +48 514 070 298. To wygodna opcja dla osób, które chcą kupić miód od pszczelarza bez jazdy na wieś.",
        ],
      },
      {
        heading: "Odbiór w Świeciu i okolice Torunia",
        paragraphs: [
          "W Świeciu miód można odebrać osobiście, zawsze po wcześniejszym kontakcie telefonicznym pod numer +48 514 070 298. Umówimy termin i miejsce przekazania.",
          "Dla mieszkańców Świecia, powiatu świeckiego oraz Chełmna i okolic duży słoik 1,2 kg kosztuje przy odbiorze osobistym 45 zł (do 31 grudnia 2026 r.), po umówieniu telefonicznym. Ta promocja nie dotyczy zamówień przez sklep internetowy.",
          "Z Torunia do Topolna jest niedaleko, więc wiele osób łączy zakup miodu z wycieczką nad Wisłę – okolice Topolna i Chełmna to piękne tereny na spacer czy rower. Jeśli nie masz czasu na przyjazd, wybierz odbiór w Bydgoszczy albo wysyłkę.",
        ],
      },
      {
        heading: "Wysyłka miodu w całej Polsce",
        paragraphs: [
          "Miód możesz zamówić przez nasz sklep internetowy i opłacić kartą, BLIK-iem lub Przelewy24. Wysyłamy do Paczkomatów InPost (14 zł) oraz kurierem na wskazany adres (16 zł). Od 60 zł wartości produktów wysyłka jest darmowa. Słoiki pakujemy starannie, żeby dotarły w całości.",
          "Jeśli chcesz większy zapas, w sklepie jest [zestaw 3 dużych słoików miodu](/produkty/zestaw-3-duzych-sloikow-miodu-900ml): 3 × 1,2 kg za 135 zł zamiast 150 zł. Oszczędzasz 15 zł, a wysyłka jest już darmowa. Rodzaje wybierasz sam spośród tych, które właśnie mamy.",
        ],
      },
      {
        heading: "Masz pytania? Zadzwoń",
        paragraphs: [
          "Chętnie doradzę, który miód wybrać – na prezent, dla dzieci (pamiętaj: nie dla niemowląt poniżej 1. roku życia), do herbaty czy na kanapki. Zadzwoń pod numer +48 514 070 298 lub napisz na kontakt@jankesowapasieka.pl.",
        ],
      },
    ],
    cta: {
      text: "Zamów miód prosto z pasieki w Topolnie – z wysyłką InPost lub kurierem, z odbiorem osobistym w pasiece, w Bydgoszczy albo w Świeciu.",
      links: [
        { href: "/produkty/zestaw-3-duzych-sloikow-miodu-900ml", label: "Zestaw 3 dużych słoików – 135 zł zamiast 150 zł" },
        { href: "/produkty", label: "Zobacz wszystkie miody" },
        { href: "/kontakt", label: "Kontakt i odbiór osobisty" },
      ],
    },
  },
];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
