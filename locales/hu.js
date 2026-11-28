/* Magyar (hu) */
window.DL_LOCALES = window.DL_LOCALES || {};
window.DL_LOCALES.hu = {
 "ui": {
  "langName": "Magyar",
  "dec": ",",
  "thou": " ",
  "appTitle": "Mélytanulás kattan: 16 architektúra egy macska nyomában",
  "summary": "Interaktív magyar tananyag egy videó alapján: perceptrontól a Mambáig, hat kérdés mentén, labor-kísérletekkel, kvízekkel, kártyákkal, idővonallal és záróteszttel.",
  "langLabel": "Nyelv",
  "tabs": {
   "overview": "Áttekintés",
   "lessons": "Leckék",
   "cards": "Kártyák",
   "timeline": "Idővonal",
   "test": "Záróteszt"
  },
  "progressHeading": "Haladásod",
  "mDone": "befejezett lecke-kvíz",
  "mSeen": "megnyitott lecke",
  "mGood": "jó válasz a kvízekben",
  "mBest": "legjobb záróteszt",
  "progressNote": "Egy lecke akkor számít befejezettnek, ha a kvíz minden kérdésére válaszoltál. A haladás ebben a böngészőben mentődik (localStorage). A tanulás menete: nyisd meg a leckéket sorban, próbáld ki a laborokat, tedd próbára magad a kvízekkel, gyakorolj a kártyákkal, végül írd meg a zárótesztet.",
  "resetProgress": "Haladás törlése",
  "resetConfirm": "Biztosan törlöd a teljes haladásodat?",
  "prev": "Előző",
  "next": "Következő",
  "prevLesson": "Előző lecke",
  "nextLesson": "Következő: {t}",
  "toTest": "Irány a záróteszt",
  "lessonOf": "lecke {i}/{n}",
  "keyIdea": "Kulcsgondolat",
  "selfQuiz": "Önellenőrző kvíz",
  "correct": "Helyes. ",
  "wrong": "Nem egészen. A helyes válasz: {a}. ",
  "quizResult": "Eredményed: {s}/{n}.",
  "quizBest": " Legjobb eddigi: {b}/{n}.",
  "quizRetry": "Kvíz újra",
  "cardsHeading": "Kártyák: kifejezés és jelentés",
  "topic": "Téma",
  "allCards": "Minden kártya",
  "onlyUnknown": "Csak amit még nem tudok",
  "shuffle": "Keverés",
  "cardStats": "Megtanult kártyák: {k} / {n}. Ebben a szűrőben: {d} kártya.",
  "cardSideMeaning": "jelentés",
  "cardSideTerm": "kifejezés (kattints a megfordításhoz)",
  "termIs": "Kifejezés: {t}",
  "flip": "Megfordít",
  "flipBack": "Vissza a kifejezéshez",
  "know": "Tudom",
  "practice": "Még gyakorlom",
  "openLesson": "Lecke megnyitása",
  "allKnown": "Ebben a szűrőben minden kártyát tudsz. Kapcsold ki a szűrőt, vagy válassz másik témát.",
  "timelineHeading": "Idővonal: 1958–2023 (és a videó 2024-es említései)",
  "testHeading": "Záróteszt: {n} vegyes kérdés",
  "testIntro": "A teszt {n} kérdést húz véletlenszerűen a leckék kvízkérdéseiből (összesen {t}), így minden indításkor más a kérdéssor. Minden kérdésre azonnali visszajelzést kapsz, a végén pontszámot és a hibás válaszok listáját.",
  "testBest": "Legjobb eddigi eredményed: {b}/{n}.",
  "testStart": "Teszt indítása",
  "tScore": "pontszám",
  "tRate": "találati arány",
  "verdictHigh": "Kiváló: a videó fő gondolatai nagyon jól ülnek.",
  "verdictMid": "Jó alap. A hibás válaszoknál nézd át a megfelelő leckét.",
  "verdictLow": "Még érdemes átnézni a leckéket és a kártyákat, aztán újra próbálni.",
  "reviewThese": "Ezeket nézd át",
  "yourAnswer": "A te válaszod: {y}. Helyes: {c}.",
  "lessonBtn": "Lecke: {t}",
  "perfect": "Hibátlan teszt, nincs mit átnézni.",
  "newTest": "Új teszt",
  "qOf": "{i}. kérdés a {n}-ből · eddigi pontszám: {s}/{a} · téma: {t}",
  "showResult": "Eredmény megtekintése",
  "nextQ": "Következő kérdés",
  "footer": "Forrás: egy angol nyelvű YouTube-videó átirata, amely 16 mélytanulási architektúrát mutat be (1958–2023) egy macska fényképe és a „the cat sat on the mat” mondat segítségével. A tartalom az átiratra és a videó képanyagára épül (az ábrák saját újrarajzolások); a laborok számításai és illusztrációi ahol jelölve, saját kiegészítések. Kód: MIT-licenc.",
  "labs": {
   "perc": {
    "titleSet": "Labor: állítsd be a súlyokat",
    "titleTrain": "Labor: tanítsd a perceptront gradiensereszkedéssel",
    "and": "ÉS (AND)",
    "xor": "XOR",
    "step1": "1 lépés",
    "step13": "13 lépés",
    "step100": "100 lépés",
    "restart": "Újrakezdés",
    "videoVals": "A videó értékei (3,1; 3,1; −4,9)",
    "wrongPts": "Hibás pontok: {w} a 4-ből.",
    "stepsLoss": " Lépés: {s}, veszteség: {l}.",
    "cols": [
     "x₁, x₂",
     "összeg",
     "válasz",
     "elvárt"
    ],
    "yes": "igen",
    "no": "nem",
    "plotNote": "Pont színe: elvárt válasz (zöld = igen, piros = nem). A szám a perceptron válasza. Szaggatott gyűrű: hibás pont. A háttér a perceptron igen/nem tartománya.",
    "xorNote": "XOR-nál nincs olyan egyenes, amely mind a négy pontot jól osztályozza. Próbáld meg!",
    "bias": "b (torzítás)",
    "aria": "A perceptron döntési egyenese"
   },
   "act": {
    "title": "Labor: négy aktivációs függvény",
    "names": {
     "step": "Lépcső",
     "sigmoid": "Szigmoid",
     "tanh": "tanh",
     "relu": "ReLU"
    },
    "info": {
     "step": "Lépcső: ha az összeg nulla fölött van, igen (1), különben nem (0). Mindenhol lapos, így nincs gradiens.",
     "sigmoid": "Szigmoid: sima lépcső nullától egyig. A tanításhoz ezen át olvassa az összegeket a videó kódja.",
     "tanh": "tanh: ugyanúgy S alakú, de −1 és 1 között. Az XOR-t megoldó MLP rejtett rétege ezt használja.",
     "relu": "ReLU: a pozitív számot megtartja, a negatívat nullára cseréli. Egyszerű törés nullánál, a CNN-ben és a nagyobb MLP-ben használatos."
    },
    "slider": "Összeg (x)",
    "axis": "bemenet (összeg): −4 … 4",
    "colFn": "Függvény",
    "colOut": "Kimenet x = {x} esetén"
   },
   "mlp": {
    "title": "Diagram: az MLP, amely a (0, 1) pontot dolgozza fel",
    "input": "bemenet",
    "hidden": "rejtett réteg (tanh)",
    "output": "kimenet",
    "above": "nulla fölött: 1 (igen)",
    "xor": "XOR(0,1) = 1",
    "note": "Minden neuron össze van kötve a következő réteg minden neuronjával (teljesen kapcsolt). A rejtett réteg számai a videó (0,1) példájából származnak."
   },
   "pix": {
    "title": "Számoló: hány súly kell az első rétegben?",
    "side": "A kép oldala (pixel)",
    "neurons": "Neuronok az első rétegben",
    "videoBtn": "Videó értékei (256 és 1000)",
    "pInputs": "Bemeneti számok (oldal × oldal × 3 szín)",
    "pMlp": "MLP első rétegének súlyai és torzításai",
    "pCnn": "CNN: 16 szűrő, 3×3×3 súly és 1 torzítás szűrőnként",
    "pRatio": "Az MLP hányszor több súlyt igényel",
    "times": "{n}-szor",
    "note": "Videó: 256×256-os képnél és 1000 neuronnál 196 608 bemenet, több mint 196 millió súly az MLP-ben, a CNN-ben 448. Az eltolt macskánál (8 pixel) az MLP bemeneteinek 34%-a változik."
   },
   "conv": {
    "title": "Labor: egy 3×3-as szűrő csúszik a képen (8×8-as kép, él-szűrő)",
    "stConv": "Konvolúció",
    "stRelu": "+ ReLU",
    "stPool": "+ Max pool (2×2)",
    "imgNote": "Kép (1 = világos). A keret a szűrő helye.",
    "filtNote": "Szűrő: bal oszlop negatív, jobb pozitív.",
    "outConv": "Élkép: kék = sötétből világosba, piros = világosból sötétbe.",
    "outRelu": "ReLU: a negatív (piros) élek nullára esnek.",
    "outPool": "Max pool: 2×2-es foltokból a legnagyobb. A 6×6 térkép 3×3 lett.",
    "row": "A szűrő sora",
    "col": "A szűrő oszlopa",
    "shift": "A macska eltolása jobbra (oszlop)",
    "inBox": "A keretben: {e} = {r}",
    "note": "Mozgasd el a macskát: az élkép vele együtt mozog, mert ugyanaz a szűrő néz mindenhová. A kép és a szűrő számai a magyarázathoz készült, kicsinyített illusztráció."
   },
   "fade": {
    "titleRes": "Labor: az elhalványuló gradiens rétegeken át",
    "titleRnn": "Labor: az elhalványuló gradiens szavakon át",
    "titleLstm": "Labor: mennyi marad egy szó emlékéből, ha a felejtőkapu nem teljesen nyitott?",
    "sliderRes": "Rétegenkénti tényező",
    "sliderRnn": "Szavankénti tényező",
    "sliderLstm": "Felejtőkapu értéke",
    "unitLayer": "réteg",
    "unitWord": "szó",
    "colDist": "Távolság ({u})",
    "colLeft": "Mennyi marad",
    "note": "Illusztráció: minden lépés a tényezővel szoroz, így k lépés után tényező^k marad. 1,0-nál semmi sem halványul, ez a skip-kapcsolat és az LSTM hosszú távú vonalának lényege."
   },
   "res": {
    "title": "Labor: semmittevő blokk skippel és anélkül (a bemenet x = 3)",
    "skip": "Skip-kapcsolat",
    "off": "ki",
    "on": "be",
    "slider": "Amit a két súlyréteg kiszámol: f(x)",
    "pOut": "A blokk kimenete",
    "pSame": "Semmit sem változtatott a bemeneten (kimenet = 3)?",
    "yes": "Igen",
    "no": "Nem",
    "txtOn": "Skippel a semmittevéshez elég f = 0-t megtanulni (csúszka a nullán), ami könnyű.",
    "txtOff": "Skip nélkül a rétegeknek pontosan x-et kell kiszámolniuk (f(x) = 3), minden súlynak pontosan jónak kell lennie.",
    "barsTitle": "Teszt-hiba a ResNet-cikkben (skippel, %)",
    "l20": "20 réteg",
    "l56": "56 réteg",
    "attrNote": "Megjegyzés: az átirat csak annyit mond, hogy skippel „56 réteg nyer: 6,97% rossz teszt-fotó a 8,75% ellen”. Hogy a 8,75% a 20 rétegű skippes hálóé, az ebből kikövetkeztetett hozzárendelés, nem szó szerinti idézet."
   },
   "alex": {
    "title": "AlexNet az ImageNeten (öt tipp, a hibák aránya, %)",
    "second": "A második legjobb"
   },
   "emb": {
    "diagTitle": "Diagram: szó, azonosító, tábla sora, vektor",
    "bWord": "szó",
    "bId": "token-azonosító",
    "bRow": "a tábla 3797. sora (GPT-2)",
    "bRowV": "768 szám",
    "bVec": "a szó vektora",
    "bVecV": "másolat a sorról",
    "simTitle": "Hasonlóság a cat szóhoz (a videó kódjából)",
    "arithTitle": "Szóaritmetika: king − man + woman (vázlat egy lapos metszeten)",
    "s1": "1. man → woman nyíl",
    "s2": "2. nyíl a king-től",
    "s3": "3. a nyíl vége",
    "note": "A videó szerint a lapos metszet csak vázlat a 768 számból: a teljes vektorokban a king − man + woman legközelebbi szava (a három szót kihagyva) a queen, 0,71 hasonlósággal."
   },
   "rnn": {
    "title": "Labor: az RNN szavanként olvas, és újraírja az emlékét",
    "cur": "Épp olvasott szó: „{w}” ({i}/{n}). Az új emlék: H = tanh(X·W + H_régi·U + B). Az emlék minden szónál újraíródik, mérete (32 szám) nem nő.",
    "prevW": "Előző szó",
    "nextW": "Következő szó",
    "again": "Újra",
    "note": "A 32 cella illusztráció: a színeket mi választottuk, nem a videó számai. A lényeg: ugyanaz a cella, ugyanazok a W és U súlyok minden szónál."
   },
   "sm": {
    "sum": "A súlyok összege: {s}.",
    "weight": "súly: {w}",
    "skipped": "kimaradt",
    "reset": "Alaphelyzet",
    "unitScore": "pont",
    "unitExpert": "szakértő"
   },
   "att": {
    "title": "Labor: a dekódoló a „chat” szót írja, és pontozza az angol szavakat (H1–H8)",
    "note": "Illusztráció: a pontszámokat mi adtuk meg (a cat-é magas), a softmax számolja ki belőlük a figyelemsúlyokat. A videóban a valódi Marian fordító a chat-nál 0,70-et ad a cat-nek, a tapis-nál 0,75-öt a mat-nak."
   },
   "self": {
    "title": "Labor: az „it” szó lekérdezése az eddigi szavak kulcsaival",
    "note": "Illusztráció: a pontszámokat úgy állítottuk be, hogy a cat súlya a videó GPT-2-jének 0,84-jéhez közeli legyen. Mozgasd a csúszkákat, és nézd, hogyan oszlik el a figyelem."
   },
   "moe": {
    "title": "Labor: az útválasztó pontozza a 8 szakértőt, a legjobb kettő fut",
    "note": "Illusztráció: a pontszámokat mi adtuk meg úgy, hogy a videóbeli the szónál a 0. és 7. szakértő nyerjen. A softmax csak a legjobb két pontszámból csinál keverési súlyokat. Egy szó a szakértő-súlyok negyedét használja."
   },
   "s2s": {
    "title": "Diagram és labor: a szűk keresztmetszet",
    "bEnc": "kódoló (RNN)",
    "bVec": "egyetlen vektor",
    "bVecV": "128 szám",
    "bDec": "dekódoló (RNN)",
    "slider": "A bemenet hossza (szó)",
    "pSize": "A vektor mérete",
    "pSizeV": "128 szám, mindig",
    "pWpn": "Egy számra jutó szavak száma",
    "pNpw": "Egy szóra jutó szám",
    "note": "A videó példái: egy hatszavas mondat és egy 60 szavas bekezdés is 128 számba préselődik. Minél hosszabb a bemenet, annál kevesebb hely jut egy szóra. A kiszámolt hányadosok egyszerű osztások, nem a videó mérései.",
    "bleuTitle": "BLEU-pontszám, angol–francia fordítás",
    "bleuS2s": "Seq2seq, 4 réteg LSTM",
    "bleuPhrase": "Frázisalapú rendszer"
   },
   "mask": {
    "title": "Labor: merre nézhet a figyelem? (kattints egy sorra)",
    "gpt": "GPT: csak visszafelé",
    "bert": "BERT: mindkét irányba",
    "sees": "A(z) „{w}” szó ezeket a szavakat látja: {l}.",
    "note": "Világító cella: a sor szava látja az oszlop szavát. Az átló fölötti szürke rész az okozati maszk (causal mask)."
   },
   "bert": {
    "title": "Labor: a hézag utáni szó megfordítja a BERT tippjét",
    "best": "A BERT legjobb tippje a [MASK] helyére",
    "note": "A videó kódjának két kimenete: purred esetén cat 0,35, barked esetén dog 0,55. A hézag mindkét oldalát olvassa."
   },
   "tf": {
    "title": "Diagram: egy Transformer-torony alulról felfelé (kattints egy elemre)",
    "parts": [
     [
      "Lineáris réteg + softmax",
      "Teljesen kapcsolt réteg és softmax: minden tokenhez egy tipp a következő szóra."
     ],
     [
      "Skip + norm (add & norm)",
      "A feed-forward hálózat eredményét visszaadja a bemenethez (mint a ResNet), a norm egyenletesen tartja a számokat."
     ],
     [
      "Feed-forward hálózat (kis MLP)",
      "Minden szó egyedül gondolkodik: egy kis MLP dolgozza fel külön-külön."
     ],
     [
      "Skip + norm (add & norm)",
      "A figyelem eredményét visszaadja a bemenethez, így a figyelemnek csak szerkesztenie kell."
     ],
     [
      "Többfejű figyelem (multi-head attention)",
      "A szavak beszélgetnek egymással: query, key, value, több fejjel. GPT-2: 12 fej."
     ],
     [
      "Token-beágyazás + pozíció",
      "A tokenek azonosítójából táblakereséssel vektor lesz, és hozzáadják a pozíciót, hogy a szórend számítson."
     ]
    ],
    "note": "A beljebb húzott, árnyékolt elemek egy blokkot alkotnak, amelyet N-szer egymásra rakunk (GPT-2: 12-szer).",
    "m1": "blokk a GPT-2-ben",
    "m2": "fej egy blokkban",
    "m3": "szám egy tokenre",
    "m4": "súly (valamivel fölötte)",
    "m4v": "124 millió"
   },
   "mamba": {
    "title": "Labor: a GPT-2 KV-cache-e és a Mamba emléke (hány számot kell tárolni)",
    "slider": "A szöveg hossza (token)",
    "pGpt": "GPT-2 KV-cache",
    "pMamba": "Mamba emléke",
    "pWhich": "Melyik kisebb?",
    "aGpt": "A GPT-2 cache-e",
    "aEq": "Egyenlő",
    "aMamba": "A Mamba emléke",
    "sGpt": "GPT-2 KV-cache",
    "sMamba": "Mamba emléke",
    "axis": "token",
    "chartTitle": "Tárolt számok a szöveg hosszának függvényében",
    "note": "A videó mérései: 10 tokennél 184 320 a GPT-2-nél és 737 280 a Mambánál, 1000 tokennél 18 432 000 és 737 280. A tokenenkénti 18 432 szám ezekből osztással adódik (saját számítás, nem a videó állítása), így 40 tokennél a két érték egyenlő."
   }
  },
  "tables": {
   "intro": {
    "cols": [
     "#",
     "Architektúra",
     "Év",
     "Melyik kérdésre válaszol"
    ],
    "rows": [
     [
      "1",
      "Perceptron",
      "1958",
      "1. Mit tud egy neuron?"
     ],
     [
      "2",
      "MLP",
      "1986",
      "1. Mit tud egy neuron?"
     ],
     [
      "3",
      "CNN",
      "1998",
      "2. Képek"
     ],
     [
      "4",
      "ResNet",
      "2015",
      "2. Képek"
     ],
     [
      "5",
      "Szóbeágyazás (word2vec)",
      "2013",
      "3. Mondat olvasása"
     ],
     [
      "6",
      "RNN",
      "1990",
      "3. Mondat olvasása"
     ],
     [
      "7",
      "LSTM",
      "1997",
      "3. Mondat olvasása"
     ],
     [
      "8",
      "GRU",
      "2014",
      "3. Mondat olvasása"
     ],
     [
      "9",
      "Seq2seq",
      "2014",
      "4. Mondatból mondat"
     ],
     [
      "10",
      "Figyelem (attention)",
      "2014",
      "4. Mondatból mondat"
     ],
     [
      "11",
      "Önfigyelem (self-attention)",
      "—",
      "5. Minden szó minden szóra néz"
     ],
     [
      "12",
      "Transformer",
      "2017",
      "5. Minden szó minden szóra néz"
     ],
     [
      "13",
      "BERT",
      "2018",
      "5. Minden szó minden szóra néz"
     ],
     [
      "14",
      "GPT",
      "2018–2020",
      "5. Minden szó minden szóra néz"
     ],
     [
      "15",
      "Szakértők keveréke (MoE)",
      "1991 / 2017 / 2023",
      "6. Nagyobb és hosszabb"
     ],
     [
      "16",
      "Mamba",
      "2023",
      "6. Nagyobb és hosszabb"
     ]
    ]
   },
   "lstm": {
    "cols": [
     "",
     "RNN",
     "LSTM",
     "GRU"
    ],
    "rows": [
     [
      "Év",
      "1990",
      "1997",
      "2014"
     ],
     [
      "Emlékek",
      "1",
      "2: rövid és hosszú távú",
      "1"
     ],
     [
      "Kapuk",
      "0",
      "3: felejtő, bemeneti, kimeneti",
      "2: frissítő, visszaállító"
     ],
     [
      "Az emlék frissítése",
      "Teljes újraírás minden szónál",
      "A hosszú távú vonalat szerkeszti",
      "Régi emlék és új tipp keveréke"
     ],
     [
      "Egyenes út a mondaton át",
      "Nincs",
      "Van (hosszú távú vonal)",
      "Van (alacsony frissítőkapunál)"
     ],
     [
      "Súly",
      "Egy réteg szavanként",
      "Négy réteg szavanként",
      "Körülbelül egynegyeddel kevesebb, mint az LSTM"
     ]
    ]
   },
   "bert": {
    "cols": [
     "Mondat (finomhangolt BERT)",
     "Címke",
     "Biztosság"
    ],
    "rows": [
     [
      "The cat loved this mat.",
      "pozitív",
      "0,999"
     ],
     [
      "The cat hated this mat.",
      "negatív",
      "0,998"
     ]
    ]
   },
   "gpt": {
    "cols": [
     "",
     "Transformer (2017)",
     "BERT (2018)",
     "GPT"
    ],
    "rows": [
     [
      "Felépítés",
      "Kódoló és dekódoló",
      "Csak kódoló",
      "Csak dekódoló, keresztfigyelem nélkül"
     ],
     [
      "Játék",
      "Fordítás",
      "Kitöltés",
      "A következő szó jóslása"
     ],
     [
      "Merre néz a figyelem?",
      "Kódoló: mindkét irányba, dekódoló: visszafelé, és keresztfigyelemmel a kódolóra",
      "Mindkét irányba",
      "Csak visszafelé"
     ],
     [
      "Mire jó?",
      "Fordítás",
      "Megértés: keresés, kritikák, kérdések",
      "Írás"
     ]
    ]
   },
   "ideas": {
    "cols": [
     "Alapötlet",
     "Hol találkoztunk vele"
    ],
    "rows": [
     [
      "Rétegeket rakunk egymásra aktivációkkal, hogy görbéket tanuljunk, ne csak egyeneseket",
      "MLP"
     ],
     [
      "Súlyt megosztó szűrőket csúsztatunk, hogy egy mintázatot a kép bárhol megtaláljunk",
      "CNN"
     ],
     [
      "Skipekkel továbbvisszük a bemenetet, hogy a több réteg segítsen, ne ártson",
      "ResNet"
     ],
     [
      "Kódolót és dekódolót párosítunk: az egyik mondatot olvassa, a másikat írja",
      "Seq2seq"
     ],
     [
      "Memóriát és kapukat használunk, hogy emlékezzünk a hosszú mondat korábbi szavaira",
      "RNN, LSTM, GRU, Mamba"
     ],
     [
      "Figyelemmel megnézzük a bemenet minden részét, és eldöntjük, mi számít",
      "Attention, Transformer, BERT, GPT"
     ]
    ]
   },
   "cat": {
    "cols": [
     "Modell",
     "Hogyan látta a macskát"
    ],
    "rows": [
     [
      "MLP",
      "196 608 szám listája"
     ],
     [
      "CNN",
      "Élkép, amelyet cirmosnak (tabby) nevezett"
     ],
     [
      "Szóbeágyazás",
      "A cat szó a tábla 3797. sora"
     ],
     [
      "GPT-2",
      "Olvasta: „The cat sat on the”, és írt hozzá: „floor, and the cat was still asleep”"
     ]
    ]
   }
  }
 },
 "groups": [
  "Bevezetés",
  "1. kérdés: Mit tud megtanulni egy neuron?",
  "2. kérdés: Hogyan nézzünk meg egy képet?",
  "3. kérdés: Hogyan olvassunk el egy mondatot?",
  "4. kérdés: Hogyan fordítsunk egy mondatot egy másikba?",
  "5. kérdés: Mi van, ha minden szó minden szóra néz?",
  "6. kérdés: Hogyan legyen a modell nagyobb, és olvasson hosszabbat?",
  "Összegzés"
 ],
 "lessons": [
  {
   "id": "bev",
   "t": "A macska és a hat kérdés",
   "y": "1958–2023",
   "b": [
    "A videó 16 mélytanulási (deep learning) architektúrát mutat be 1958-tól 2023-ig. Hogy ne különálló dobozokként tanuljuk őket, végig ugyanazt a macskát követjük: egy fényképet róla és a „the cat sat on the mat” (a macska a szőnyegen ült) mondatot. Minden hálózat vagy a fényképet nézi, vagy a mondatot olvassa.",
    "A 16 architektúra hat kérdésre válaszol. Ez a tananyag is ezt a hat kérdést követi. A diagramok jelölése a videóban: a kékeszöld (teal) doboz tanult réteg, amelynek súlyait a tanítás változtatja; a rózsaszín doboznak nincs súlya (például az összeg vagy a lépcsőfüggvény); a nyíl vektort, azaz számlistát visz; az elágazás pontja másolatot jelent."
   ],
   "p": [
    "Mit tud megtanulni egy neuron?",
    "Hogyan nézzünk meg egy képet?",
    "Hogyan olvassunk el egy mondatot?",
    "Hogyan alakítsunk át egy mondatot egy másikká?",
    "Mi van, ha minden szó minden szóra néz?",
    "Hogyan legyen a modell nagyobb, és hogyan olvasson hosszabb szöveget?"
   ],
   "k": "16 architektúra, 6 kérdés, egy macska: mindegyik modell vagy a képet nézi, vagy a mondatot olvassa.",
   "qz": [
    [
     "Hány architektúrát mutat be a videó, és milyen időszakot fog át?",
     [
      "10-et, 1990–2020",
      "16-ot, 1958–2023",
      "16-ot, 1986–2024",
      "6-ot, 1958–2023"
     ],
     1,
     "A videó 16 architektúrát mutat be 1958-tól 2023-ig, hat kérdés köré rendezve."
    ],
    [
     "Mit jelent a kékeszöld (teal) doboz a videó diagramjain?",
     [
      "Tanult réteg, amelynek súlyait a tanítás módosítja",
      "Súly nélküli művelet, például az összeg",
      "A bemeneti kép",
      "Egy másolat"
     ],
     0,
     "A teal doboz tanult réteg. A rózsaszín dobozoknak nincs súlyuk, például az összegnek és a lépcsőfüggvénynek."
    ],
    [
     "Mi a két bemenet, amelyet a videó végig követ?",
     [
      "Egy hangfelvétel és egy videó",
      "Egy macska fényképe és a „the cat sat on the mat” mondat",
      "Egy táblázat és egy térkép",
      "Egy e-mail és egy weboldal"
     ],
     1,
     "Ugyanaz a macska szerepel fényképként és mondatként, minden hálózat az egyiket nézi vagy olvassa."
    ],
    [
     "Melyik NEM a videó hat kérdésének egyike?",
     [
      "Hogyan nézzünk meg egy képet?",
      "Hogyan olvassunk el egy mondatot?",
      "Hogyan rajzoljunk új macskát?",
      "Hogyan legyen a modell nagyobb?"
     ],
     2,
     "Új macska rajzolása a videó szerint egyik bemutatott modellnek sem megy, ez a következő, multimodális videó témája."
    ]
   ]
  },
  {
   "id": "perc",
   "t": "Perceptron",
   "y": "1958",
   "b": [
    "A perceptron (Rosenblatt, 1958) egyetlen mesterséges neuron, a legegyszerűbb hálózat. Rosenblatt képek megkülönböztetésére építette: a fény egy érzékelőrácsra esett (ő ezt „retinának” hívta), és a perceptron megtanulta, melyik mintázat melyik. Egy IBM 704 számítógépen próbálta ki. Ma is gyakori első próbálkozás egyszerű igen/nem feladatra, például egy e-mail spamként jelölésére.",
    "Működés: két bemenet (x₁ és x₂), mindkettő csak 0 vagy 1 lehet. Minden bemenetet megszoroz a saját súlyával (weight: w₁, w₂), összeadja őket, és hozzáad még egy számot, a torzítást (bias: b). Ez a súlyozott összeg. Az aktivációs függvény (activation function) alakítja a neuron válaszává. A perceptronnál ez a lépcsőfüggvény (step): ha az összeg nulla fölött van, a válasz igen, különben nem.",
    "A példakérdés az ÉS (AND): mindkét bemenet 1? Csak az (1,1) pont igen. Ha x₁ és x₂ a négyzet bármely számát felveheti, azok a pontok, ahol az összeg pontosan nulla, egyenest alkotnak: az egyik oldalán igen, a másikon nem. A perceptron tehát egyetlen egyenes, és a tanítás ennek az egyenesnek a mozgatása."
   ],
   "p": [
    "A videó betanított értékei: w₁ = 3,1, w₂ = 3,1, b = −4,9. Az (1,1) pontra: 3,1 + 3,1 − 4,9 = 1,3, ez nulla fölött van, tehát igen.",
    "A súlyozott összeg lineáris, a nemlineáris rész az aktivációs függvény, ezért gyakran csak nemlinearitásnak (non-linearity) hívják."
   ],
   "k": "Egy perceptron egyetlen egyenes: a súlyozott összeg nulla-vonala választja el az „igen” és a „nem” oldalt.",
   "qz": [
    [
     "Mi a perceptron?",
     [
      "Egyetlen mesterséges neuron",
      "Egy többrétegű hálózat",
      "Egy képfelismerő szűrő",
      "Egy szóbeágyazási tábla"
     ],
     0,
     "A perceptron egyetlen mesterséges neuron, a legegyszerűbb hálózat (Rosenblatt, 1958)."
    ],
    [
     "Mit számol ki a perceptron a lépcsőfüggvény előtt?",
     [
      "x₁ + x₂",
      "x₁·w₁ + x₂·w₂ + b, azaz a súlyozott összeget",
      "Csak a legnagyobb bemenetet",
      "A veszteséget"
     ],
     1,
     "Minden bemenetet megszoroz a súlyával, összeadja őket, és hozzáadja a torzítást."
    ],
    [
     "A videó betanított súlyaival (w₁ = 3,1; w₂ = 3,1; b = −4,9) mit válaszol az (1,1) pontra?",
     [
      "Nem, mert az összeg negatív",
      "Igen, mert az összeg 1,3, ami nulla fölött van",
      "Igen, mert az összeg 0",
      "Nem tud válaszolni"
     ],
     1,
     "3,1 + 3,1 − 4,9 = 1,3 > 0, ezért a lépcsőfüggvény igent mond."
    ],
    [
     "Geometriailag mit jelent egyetlen perceptron?",
     [
      "Egy kört",
      "Egy egyenest, amely az igen és a nem pontokat elválasztja",
      "Egy parabolát",
      "Egy ponthalmazt"
     ],
     1,
     "Azok a pontok, ahol az összeg nulla, egyenest adnak, és az egyik oldalán igen, a másikon nem a válasz."
    ],
    [
     "Mi a torzítás (bias) a perceptronban?",
     [
      "Egy bemenet",
      "Egy hibaszám",
      "Egy plusz szám, amelyet a súlyozott összeghez adunk",
      "A tanulási ráta másik neve"
     ],
     2,
     "A torzítás a súlyozott összeghez adott további szám."
    ]
   ]
  },
  {
   "id": "akt",
   "t": "Aktivációs függvények",
   "b": [
    "A lépcsőfüggvény csak az egyik választás, vannak simább társai. A szigmoid (sigmoid) egy sima lépcső nullától egyig. A tanh ugyanilyen S alakú, de −1 és 1 között mozog. A ReLU (rectified linear unit, egyenirányított lineáris egység) a pozitív számot megtartja, a negatívat nullára cseréli: egyszerűen egy törés nullánál.",
    "Miért kell a sima változat? A lépcső mindenhol lapos: ha egy súlyt kicsit megmozdítunk, egyik válasz sem változik, így nincs merre haladni. A videó PyTorch-kódja ezért a tanítás közben a szigmoidon át olvassa az összegeket, és csak a végén használ lépcsőt."
   ],
   "p": [
    "A szigmoid és a tanh a következő hálózatokban újra feltűnik, a ReLU a CNN-ben és a nagyobb MLP-ben."
   ],
   "k": "Az aktivációs függvény a nemlineáris rész: a sima változat tanítható, és a nemlinearitás teszi lehetővé a görbe határokat.",
   "qz": [
    [
     "Melyik függvény S alakú, de −1 és 1 között ad értéket?",
     [
      "Szigmoid",
      "ReLU",
      "tanh",
      "Lépcső"
     ],
     2,
     "A tanh −1 és 1 közé szorítja az összeget, a szigmoid 0 és 1 közé."
    ],
    [
     "Mit csinál a ReLU egy negatív számmal?",
     [
      "Mínusz eggyé alakítja",
      "Nullára cseréli",
      "Négyzetre emeli",
      "Változatlanul hagyja"
     ],
     1,
     "A ReLU a pozitív számot megtartja, a negatívat nullára cseréli."
    ],
    [
     "Miért nem lehet közvetlenül a lépcsőfüggvénnyel tanítani?",
     [
      "Túl lassú",
      "Mindenhol lapos: egy súly kis megmozdítására nem változik válasz, így nincs irány",
      "Csak negatív számokat kezel",
      "Nem létezik PyTorchban"
     ],
     1,
     "A lépcső lapos, ezért a gradiense nulla, nincs mit követni. A videó ezért szigmoidon át tanít."
    ],
    [
     "Mekkora értékek között mozog a szigmoid?",
     [
      "−1 és 1",
      "0 és 1",
      "0 és végtelen",
      "−∞ és ∞"
     ],
     1,
     "A szigmoid egy sima lépcső nullától egyig."
    ],
    [
     "A neuron melyik része a „nemlineáris” rész?",
     [
      "A súlyozott összeg",
      "A bemenetek",
      "Az aktivációs függvény",
      "A torzítás"
     ],
     2,
     "A súlyozott összeg lineáris, az aktivációs függvény a nemlinearitás."
    ]
   ]
  },
  {
   "id": "back",
   "t": "Visszaterjesztés és gradiensereszkedés",
   "y": "1986",
   "b": [
    "A betanítást a PyTorch-kódban két sor végzi: `loss.backward` és `opt.step`. A veszteség (loss) egyetlen szám arról, mennyire hibásak a válaszok, a videóban bináris keresztentrópia (binary cross-entropy). A kiindulási tipp (w₁ = 1, w₂ = 0, b = 0) veszteségét a videó 0,75-nek mutatja.",
    "A `loss.backward` a visszaterjesztést (backpropagation, 1986-os cikk) futtatja: a hibát a veszteségtől visszafelé küldi minden súlyhoz, és kiszámolja a súly gradiensét (gradient): mennyivel nő a veszteség, ha az a súly egy kicsit nő. A videó példájában mindhárom gradiens pozitív, ezért a nyilak lefelé mutatnak, abba az irányba, amerre a súlynak mozognia kell.",
    "Az `opt.step` elvégzi a lépést: minden súly = önmaga − tanulási ráta (learning rate) × gradiens. A videó tanulási rátája 1, így w₁ 1-ről 0,88-ra változik. Ez a gradiensereszkedés (gradient descent). 100 lépés után a veszteség 0,75-ről 0,14-re csökken. A videó összes hálózata így tanul, csak több súllyal."
   ],
   "p": [
    "Próbáld ki az ÉS feladaton: a videó szerint a 13. lépéstől minden pont jó, 100 lépés után w₁ és w₂ körülbelül 3,1, b körülbelül −4,9, a veszteség 0,14.",
    "A labor ugyanezt a számítást végzi el a böngészőben, a videó kiindulási értékeivel és 1-es tanulási rátával."
   ],
   "k": "A tanítás: a hibát visszafelé visszük, majd minden súlyt kicsit lefelé mozgatunk a lejtőn (gradiensereszkedés).",
   "qz": [
    [
     "Mit számol ki a visszaterjesztés?",
     [
      "Az összes bemenetet",
      "Minden súly gradiensét",
      "A lépcsőfüggvény értékét",
      "A pixelek számát"
     ],
     1,
     "A visszaterjesztés a veszteségtől visszafelé minden súlyhoz eljuttatja a hibát, és kiszámolja a gradienseket."
    ],
    [
     "Mi egy súly gradiense?",
     [
      "A súly értéke",
      "Mennyivel nő a veszteség, ha a súly egy kicsit nő",
      "A bemenetek összege",
      "A tanulási ráta"
     ],
     1,
     "A gradiens megmutatja, merre és mennyire érzékeny a veszteség a súlyra."
    ],
    [
     "Hogyan frissül egy súly egy gradiensereszkedési lépésben?",
     [
      "új = régi + gradiens",
      "új = régi − tanulási ráta × gradiens",
      "új = régi × gradiens",
      "új = tanulási ráta"
     ],
     1,
     "Minden súly önmaga mínusz a tanulási ráta és a gradiens szorzata."
    ],
    [
     "A videóban az első lépés után w₁ 1-ről mennyi lesz?",
     [
      "0,88",
      "2",
      "0",
      "3,1"
     ],
     0,
     "1 − 1 × gradiens = 0,88, mert a tanulási ráta 1."
    ],
    [
     "Mi a veszteség (loss)?",
     [
      "A súlyok száma",
      "Egyetlen szám arról, mennyire hibásak a válaszok",
      "A tanítóképek száma",
      "A kimenet értéke"
     ],
     1,
     "A veszteség a válaszok hibásságát egyetlen számmal méri, a tanítás célja ennek csökkentése."
    ]
   ]
  },
  {
   "id": "xor",
   "t": "XOR-probléma és az MLP",
   "y": "1986",
   "b": [
    "Új kérdés: kizáró vagy (exclusive or, XOR): pontosan az egyik bemenet 1? Most a két „igen” pont átellenes sarkon van. Próbáld meg: húzz egy egyenest úgy, hogy mindkét zöld pont az egyik, mindkét piros pont a másik oldalon legyen. Nem megy. A gradiensereszkedés megpróbálja, de a veszteség 0,69-nél, egy pénzfeldobás veszteségénél ragad, a súlyok nulla felé zsugorodnak, és 100 lépés után három pont még rossz. Egy neuron egy egyenest húz, az XOR-hoz több kell.",
    "A megoldás a többrétegű perceptron (multi-layer perceptron, MLP, 1986): a bemenet és a kimenet közé rejtett réteget (hidden layer) teszünk, a videóban négy neuronnal. Mindegyik saját egyenest húz, és saját tanh aktivációja van. A kimeneti neuron a négy számból újabb súlyozott összeget számol: nulla fölött 1 (igen), különben 0 (nem).",
    "Itt számít a nemlinearitás: nélküle minden réteg lineáris, és lineáris rétegek egymásra rakása is lineáris, vagyis egyetlen egyenes, ami nem tud XOR-t. Az MLP minden neuronja össze van kötve a következő réteg minden neuronjával, ezt hívják teljesen kapcsoltnak (fully connected)."
   ],
   "p": [
    "A (0,1) pont példája: a rejtett réteg négy száma +1; −0,97; −0,91; −0,89. A kimeneti neuron összege 6,59, ez nulla fölött van, tehát a válasz 1.",
    "300 tanítási lépés után a veszteség 0,70-ről majdnem nullára esik, és a kimenet 0 1 1 0, pontosan XOR (a videóban Adam optimalizálóval, amely minden súlynak saját tanulási rátát ad).",
    "Nagyobb próba: két 64 neuronos, ReLU-s réteg egy macskafej alakú tartományt tanult meg 4000 pontból. A soha nem látott 4000 új pontból 21-et tévesztett el, ez 99,5%.",
    "Hol használják? Ha minden példa már egy rövid számlista, például egy kártyás fizetés összege, ideje és helye alapján csalásgyanút jelezni. Az MLP a CNN végén és minden Transformer-blokkban is ott van."
   ],
   "k": "Egy perceptron csak lineáris határt tanul. A rejtett rétegek nemlineáris aktivációval nemlineáris határokat is.",
   "qz": [
    [
     "Miért nem tudja egyetlen perceptron megoldani az XOR-t?",
     [
      "Túl sok bemenete van",
      "Nincs olyan egyenes, amely mindkét „igen” pontot elválasztaná a „nem” pontoktól",
      "Nincs bias-a",
      "Csak 0-t tud kimondani"
     ],
     1,
     "Az XOR igen pontjai átellenes sarkon vannak, egyetlen egyenes nem választja el őket."
    ],
    [
     "Hol ragad el a veszteség XOR-nál egyetlen neuronnal?",
     [
      "0,00-nál",
      "0,14-nél",
      "0,69-nél, egy pénzfeldobás veszteségénél",
      "1,00-nál"
     ],
     2,
     "A súlyok nulla felé zsugorodnak, minden válasz 50/50 felé tart, a veszteség 0,69."
    ],
    [
     "Mi történik, ha egymás után rakunk lineáris rétegeket aktiváció nélkül?",
     [
      "Az eredmény nemlineáris lesz",
      "Az eredmény továbbra is lineáris, egyetlen egyenes",
      "A hálózat gyorsabban tanul",
      "Az XOR megoldódik"
     ],
     1,
     "Lineáris rétegek egymásra rakása is lineáris. Ezért kell a nemlineáris aktiváció."
    ],
    [
     "Mi az MLP lényege?",
     [
      "Egy neuron sok bemenettel",
      "Rejtett réteg(ek) nemlineáris aktivációval, minden neuron kapcsolódik a következő réteghez",
      "Csak képekre használható",
      "Szavanként olvas"
     ],
     1,
     "Az MLP bemenet, rejtett réteg(ek) és kimenet teljesen kapcsolt sorozata."
    ],
    [
     "Mennyire volt pontos a macskafej-alakot tanuló MLP az új pontokon?",
     [
      "50%",
      "75%",
      "99,5%",
      "100%"
     ],
     2,
     "4000 új pontból 21 hibás, ez 99,5%."
    ]
   ]
  },
  {
   "id": "pix",
   "t": "A kép mint számok, és miért kevés az MLP",
   "b": [
    "A számítógép számára a fénykép apró négyzetek, pixelek (pixels) rácsa. A videó képe 256×256. Minden pixel három szám: mennyi piros, zöld és kék (RGB) fényt kell keverni, mindegyik 0 és 255 között. A szőrön látható narancs pixel 198 piros, 137 zöld, 71 kék. Három szín azért van, mert a szemünknek háromféle színérzékelője van, és három fény a megfelelő arányban szinte bármely színt kiadja.",
    "A fotó tehát három, egymásra rakott rács. PyTorchban ez egy tenzor (tensor), vagyis számokból álló tömb, alakja 3×256×256, az értékek 0 és 1 közé skálázva.",
    "Miért ne adnánk ezt az MLP-nek? Az MLP egy lapos számlistát vár, ezért a pixelsorokat egymás után fűzzük: 256×256×3 = 196 608 szám. Ha ezt egy 1000 neuronos első réteghez kötjük, 196 608 × 1000 súly és 1000 torzítás kell, vagyis több mint 196 millió súly csak az első rétegben.",
    "A második gond: ha a macskát 8 pixellel jobbra csúsztatjuk, a bemenetek 34%-a megváltozik. Minden bemenetnek külön súlya van, ezért amit az MLP a macska egyik helyzetéről megtanult, nem vihető át a másikra. Neki ez egy teljesen új kép."
   ],
   "k": "Az MLP-nek túl sok súly kell, és az eltolt macska új képnek látszik. Kell egy hálózat, amely kevés súllyal is felismeri a mozgó macskát.",
   "qz": [
    [
     "Hány számból áll a 256×256-os színes fotó, ha lapos listává fűzzük?",
     [
      "65 536",
      "196 608",
      "256",
      "1 000 000"
     ],
     1,
     "256 × 256 × 3 színcsatorna = 196 608."
    ],
    [
     "Körülbelül hány súly kell az első rétegben, ha a kép 1000 neuronos teljesen kapcsolt réteghez csatlakozik?",
     [
      "Pár ezer",
      "Pár százezer",
      "Több mint 196 millió",
      "Pontosan 1000"
     ],
     2,
     "196 608 × 1000 súly és 1000 torzítás, vagyis több mint 196 millió."
    ],
    [
     "A macskát 8 pixellel jobbra csúsztatva a bemenetek hány százaléka változik meg?",
     [
      "3%",
      "12%",
      "34%",
      "99%"
     ],
     2,
     "A videó szerint a bemenetek 34%-a változik, és minden bemenetnek külön súlya van."
    ],
    [
     "Mit jelent az RGB?",
     [
      "Három neurális réteget",
      "Mennyi piros, zöld és kék fényt kell keverni, mindegyik 0–255",
      "Három szűrőt",
      "A kép méretét"
     ],
     1,
     "Minden pixel három szám: piros, zöld és kék fény mennyisége 0 és 255 között."
    ],
    [
     "Miért gond az eltolás az MLP-nek?",
     [
      "Mert az MLP csak fekete-fehér képet kezel",
      "Mert minden bemenetnek saját súlya van, így az egyik helyen tanultak nem vihetők át a másikra",
      "Mert az MLP-nek nincs bias-a",
      "Mert túl kicsi a kép"
     ],
     1,
     "Az MLP-nél pozíciónként külön súly van, ezért az eltolt macska új képnek számít."
    ]
   ]
  },
  {
   "id": "cnn",
   "t": "CNN és az AlexNet",
   "y": "1998 / 2012",
   "b": [
    "A konvolúciós neurális hálózat (convolutional neural network, CNN, 1998) mindkét gondot egyetlen ötlettel oldja meg: a képet kétdimenziósan tartja, és egy kis szűrőt (filter) csúsztat rajta végig. Pixelenkénti súly helyett a szűrő egy 3×3-as súlyablak: szürke képen mindössze kilenc súly.",
    "A szűrő ráül kilenc pixelre, mindegyiket megszorozza a súlyával, összeadja, és az eredményt az élképbe (edge map) írja. Aztán egy pixellel odébb lép, soronként végig az egész képen. Ez a kétdimenziós konvolúció. Ugyanaz a kilenc súly néz minden helyet, ezt hívják súlymegosztásnak (weight sharing). Azért működik, mert a fül éle ugyanolyan, mint a szőnyeg éle.",
    "A színes képen 16 szűrőt használva mindegyik 3 sor × 3 oszlop × 3 szín plusz 1 torzítás, összesen 448 súly, szemben az MLP 196 milliójával. Ha a macskát eltoljuk, az élkép vele együtt mozog, mert ugyanaz a szűrő néz mindenhová."
   ],
   "p": [
    "Egy CNN-blokk: konvolúció, ReLU (a negatívak nullára esnek), max pool (max pooling: minden 2×2-es foltból csak a legnagyobb számot tartja meg, így a 256×256-os térkép 128×128-ra zsugorodik, a számok negyedére).",
    "A blokk ismétlődik: a térképek egyre kisebbek, de egyre többen vannak, míg 256 darab 8×8-as térkép marad. A végén kilapítás (flatten): 16 384 szám, ez 12-szer kevesebb, mint a fotó. Egy teljesen kapcsolt réteg (az MLP) ad belőle címkét.",
    "Hogyan lát egy kilenc pixeles szűrő egész macskát? Minden blokk az előző blokk térképeit szűri, és a poolok miatt egyre szélesebb foltot lát: élek, textúrák (szőr), részek (szem, fül), végül macska. A videó betanított CNN-je a macskát cirmosnak (tabby) látta, 0,63 valószínűséggel.",
    "Tanítás: címkézett fotókat mutatunk, a veszteség méri a hibát, a visszaterjesztés és a gradiensereszkedés minden súlyt, a szűrőket is, hangol. 1998-ra egy kis CNN naponta több millió bankcsekket olvasott.",
    "2012-ben az AlexNet (Krizhevsky és társai) megnyerte az ImageNet versenyt, ahol a hálózat a fotókat 1000 kategóriába sorolta. Öt tippel a helyes címkét az esetek 15,3%-ában tévesztette el, a második legjobb versenyző 26,2%-ával szemben. A többiek kézzel tervezett mintákat kerestek, az AlexNet 1,2 millió címkézett fotóból tanulta meg a saját szűrőit, és gyorsan tanult GPU-n (videójátékokhoz készült grafikus chip). Utána a CNN-ek mindenhol megjelentek, a telefonok fotóitól az orvosi felvételekig."
   ],
   "k": "Egy kicsi szűrő mindenhol végigcsúszik, ugyanazokat a súlyokat használja. Blokkokat egymásra rakva egész macskát lát.",
   "qz": [
    [
     "Hány súlya van egy 3×3-as szűrőnek szürke képen?",
     [
      "3",
      "9",
      "27",
      "196 608"
     ],
     1,
     "Egy 3×3-as ablak kilenc súlyból áll."
    ],
    [
     "Hány súlya van összesen a 16 szűrőnek a videó színes képén (torzításokkal)?",
     [
      "16",
      "144",
      "448",
      "196 millió"
     ],
     2,
     "Szűrőnként 3×3×3 súly és 1 torzítás, ez 28, 16 szűrővel 448."
    ],
    [
     "Mit csinál a max pool egy 2×2-es folton?",
     [
      "Összeadja a számokat",
      "Csak a legnagyobb számot tartja meg",
      "Nullázza az egészet",
      "Megduplázza a méretét"
     ],
     1,
     "A max pool a legnagyobb számot tartja meg, így a térkép negyedére zsugorodik."
    ],
    [
     "Mi a súlymegosztás előnye?",
     [
      "Ugyanaz a szűrő bárhol megtalálja a mintázatot, kevés súllyal",
      "Minden pixel külön súlyt kap",
      "A kép színes lesz",
      "A tanítás felesleges"
     ],
     0,
     "Ugyanaz a kilenc súly néz minden helyet, ezért kevés súly kell, és az eltolt macska is felismerhető."
    ],
    [
     "Mekkora volt az AlexNet hibája 2012-ben az ImageNeten, és mekkora a következő legjobbé?",
     [
      "15,3% és 26,2%",
      "26,2% és 15,3%",
      "6,97% és 8,75%",
      "1,2% és 15,3%"
     ],
     0,
     "Öt tippel az AlexNet 15,3%-ban tévedett, a második legjobb 26,2%-ban."
    ],
    [
     "Melyik NEM tartozik az AlexNet győzelmének okai közé?",
     [
      "1,2 millió címkézett fotóból tanult szűrők",
      "Gyors tanítás GPU-n",
      "Kézzel tervezett minták használata",
      "Mély hálózat"
     ],
     2,
     "A kézzel tervezett mintákat a többi versenyző használta, az AlexNet a szűrőit tanulta."
    ]
   ]
  },
  {
   "id": "res",
   "t": "ResNet",
   "y": "2015",
   "b": [
    "A CNN-eket nagyobbra akarták növeszteni, mert a mélyebb eddig jobbat jelentett: az AlexNet 8 rétegű, utódai 16–30 rétegűek voltak. A kérdés: olyan könnyű-e jobb hálót tanítani, mint több réteget egymásra rakni? Kaiming He csapata (Microsoft, 2015) kipróbálta: két CNN ugyanazokon a kis fotókon, az egyik 20, a másik 56 rétegű. A mélyebb rosszabb lett, méghozzá már a tanítóképeken is, tehát ez nem túltanulás (overfitting). Ez a degradációs probléma (degradation problem).",
    "Furcsa, mert az 56 rétegű háló lemásolhatná a 20 réteget, a 36 többletréteg pedig átengedhetné a bemenetet (azonosság, identity mapping), és akkor ugyanolyan jó lenne. Csakhogy egy rétegsornak nehéz megtanulnia, hogy ne csináljon semmit: minden súlynak pontosan jónak kell lennie.",
    "A ResNet (residual network, 2015) ötlete: ne bízzuk a blokkra, hogy a bemenetet nulláról újrarajzolja. Adjunk neki egy ingyen másolatot, és csak a szerkesztést tanulja meg. A blokk két súlyrétege f(x), a skip-kapcsolat (skip connection) pedig x-et viszi körülöttük, így a kimenet f(x) + x. A semmittevéshez elég f = 0-t megtanulni, ami könnyű.",
    "Mellékhaszon: a visszaterjesztés a láncszabállyal rétegenként szoroz egy tényezőt, és ezek gyakran 1 alattiak. Minél több a réteg, annál kisebb lesz a gradiens, míg az első rétegek alig tanulnak: ez az elhalványuló gradiens (vanishing gradients). A skipen a gradiens egyenesen lefolyhat, ezért nem halványul el."
   ],
   "p": [
    "Eredmény: skip nélkül az 56 réteg veszít a 20 réteg ellen, skippel az 56 réteg nyer: 6,97% rossz teszt-fotó a 8,75% ellen.",
    "A ResNet-18: konvolúció és pool, nyolc reziduális blokk (mindegyikben egy skip két konvolúció körül), majd egy teljesen kapcsolt réteg. 2015-ben akár 152 rétegű ResNet nyerte az ImageNetet, és évekig ez volt a képek szabványos hálója.",
    "Mai használat: veszünk egy ImageNeten már betanított ResNetet, kicseréljük az utolsó rétegét a saját feladatunkra, és egy kicsit tovább tanítjuk. A PyTorch saját oktatóanyaga így különít el hangyát a méhtől körülbelül 120–120 fotóból."
   ],
   "k": "Add vissza a bemenetet (f(x) + x), és sok blokkot egymásra lehet rakni úgy, hogy a mélyebb ne legyen rosszabb.",
   "qz": [
    [
     "Mi a degradációs probléma?",
     [
      "A kép elmosódik",
      "Egy bizonyos mélység után a több réteg rosszabb hálót ad, már a tanítóképeken is",
      "Túl kevés a tanítókép",
      "A ReLU nullára cseréli a számokat"
     ],
     1,
     "A 56 rétegű háló a tanítóképeken is rosszabb volt a 20 rétegűnél, ezért nem túltanulásról van szó."
    ],
    [
     "Mi a ResNet blokk kimenete?",
     [
      "f(x)",
      "x",
      "f(x) + x",
      "f(x) · x"
     ],
     2,
     "A skip-kapcsolat x-et viszi a súlyrétegek körül, a kimenet a kettő összege."
    ],
    [
     "Mit kell megtanulnia egy ResNet blokknak, hogy semmit se változtasson a bemeneten?",
     [
      "f = 0-t",
      "f = x-et",
      "Minden súlyt 1-re",
      "Semmit, ez lehetetlen"
     ],
     0,
     "Ha f = 0, akkor a kimenet 0 + x = x, ami könnyű."
    ],
    [
     "Mi az elhalványuló gradiens (vanishing gradients)?",
     [
      "A gradiens rétegenként 1 alatti tényezőkkel szorzódik, és az első rétegek alig tanulnak",
      "A kép egyre sötétebb lesz",
      "A tanulási ráta nő",
      "A veszteség nulla lesz"
     ],
     0,
     "Minél több a réteg, annál kisebb lesz a gradiens az elejére, a skip viszont egyenes utat ad."
    ],
    [
     "Mekkora lett az 56 rétegű ResNet hibája a 20 rétegűhöz képest (skippel)?",
     [
      "8,75% az 6,97% ellen",
      "6,97% a 8,75% ellen",
      "15,3% a 26,2% ellen",
      "34% a 0,63% ellen"
     ],
     1,
     "A skippes 56 réteg 6,97%-ban tévedett, a skippes 20 réteg 8,75%-ban."
    ]
   ]
  },
  {
   "id": "emb",
   "t": "Tokenek és szóbeágyazás (word2vec)",
   "y": "2013",
   "b": [
    "A mondat olvasásához előbb számok kellenek. A fotó már szám (pixelek), de a szó csak szimbólum. Ezért a szöveget tokenekre vágjuk (a token egy szó vagy szódarab), és mindegyiknek adunk egy azonosítót: a cat például a 3797-es. Ez az azonosító önmagában semmit nem jelent: a 3797 nem áll közelebb a kitten (kiscica) tokenhez, mint a car (autó) tokenhez.",
    "A megoldás a szóbeágyazás (word embedding, a híres cikk neve: word2vec, 2013). Minden tokennek saját számlistája, vektora van, úgy tanítva, hogy a hasonló szavak hasonló vektort kapjanak. A tanulás jóslással megy: a word2vec rengeteg szövegen minden szónál megpróbálja megjósolni a körülötte lévő szavakat. A GPT-2 (2019) a következő tokent jósolja, és annak a táblája látható a videóban. Akárhogy is, a hasonló mondatokban szereplő szavak (cat és kitten) hasonló jóslatokat kell adjanak, ezért hasonló vektorokat kapnak.",
    "Diagramon az embedding egy nagy tábla (tanult, ezért teal), a token azonosítója kiválaszt egy sort, és annak másolata a szó vektora. A GPT-2 táblájában soronként egy token van, a cat sora 768 szám. A térképen a cat szomszédai: cats, kitten és dog."
   ],
   "p": [
    "Hasonlóság a cat-hez a videó kódjában (magasabb szám = közelebbi): dog 0,55, mat 0,26.",
    "Szóaritmetika: king − man + woman. A legközelebbi sor a king, man és woman kizárásával a queen, 0,71 értékkel. Senki sem tanította a modellnek a nemet vagy a királyi rangot, ezeket az irányokat magától vette ki a szavak jóslásából.",
    "Mire jó? A word2vec cikk szerint javíthat gépi fordítást, információkeresést (keresés) és kérdésmegválaszolást: a kitten keresése így találhat olyan oldalt, ahol csak a cat áll. Minden szövegmodell, a GPT-2 is, a szavak ilyen táblában való felkeresésével indul."
   ],
   "k": "A szó egy tanult számlista (vektor) egy táblából, és a hasonló szavak vektorai közel esnek egymáshoz.",
   "qz": [
    [
     "Mit jelent önmagában egy token azonosítója (pl. cat = 3797)?",
     [
      "A szó jelentését",
      "Semmit, a 3797 nem áll közelebb a kitten-hez, mint a car-hoz",
      "A szó gyakoriságát",
      "A szó hosszát"
     ],
     1,
     "Az azonosító csak egy sorszám, jelentést a szóbeágyazás ad."
    ],
    [
     "Hány számból áll a cat sora a GPT-2 szóbeágyazási táblájában?",
     [
      "32",
      "128",
      "768",
      "3797"
     ],
     2,
     "A videó szerint a cat sora 768 szám."
    ],
    [
     "Hogyan tanulódnak a szóbeágyazások?",
     [
      "Kézzel írják őket",
      "Szavak jóslásával: a környező vagy a következő szót kell megjósolni",
      "Képekből",
      "Fordításból, szótárral"
     ],
     1,
     "A hasonló szövegkörnyezetű szavak hasonló jóslatokat adnak, ezért hasonló vektort kapnak."
    ],
    [
     "Mi a king − man + woman legközelebbi szava (a három szó kizárásával), és mekkora a hasonlóság?",
     [
      "princess, 0,25",
      "queen, 0,71",
      "kingdom, 0,55",
      "dog, 0,26"
     ],
     1,
     "A videó kódja szerint a legközelebbi sor a queen, 0,71."
    ],
    [
     "Melyik szám tartozik a cat tokenhez a videóban?",
     [
      "3797",
      "256",
      "196 608",
      "6,59"
     ],
     0,
     "A cat azonosítója 3797."
    ]
   ]
  },
  {
   "id": "rnn",
   "t": "RNN",
   "y": "1990",
   "b": [
    "Gond: eddig minden hálózat fix méretet várt (az MLP számlistát, a CNN fix méretű képet), a mondat viszont lehet öt vagy 500 szó, és a szavak sorrendje számít. A szóvektorokat átlagolhatnánk, de az eldobja a sorrendet: a „not bad, really good” és a „not good, really bad” pontosan ugyanazt a négy szót használja, azonos átlagot kapnának, ellentétes jelentéssel.",
    "A rekurrens neurális hálózat (recurrent neural network, RNN, 1990) úgy olvas, mint te: egyszerre egy szót, és közben emléket visz magával az eddigiekről. Ez az emlék egy rövid számlista, a rejtett állapot (hidden state), a videóban 32 szám, amit minden szó után újraír. Egyetlen cella egyetlen súlykészlettel dolgozik minden szónál, ezért bármilyen hosszú mondatra működik, és az emlék sosem nő. A végére az utolsó emlék az egész mondat tömörített összefoglalója.",
    "A cella: az új emlék H = tanh(X·W + H_régi·U + B). W és U tanult súlyok, és szóról szóra ugyanazok, csak H változik. Mi jön ki belőle? Amire tanítjuk. Ha minden emlékre kimeneti réteget teszünk, és a következő szó jóslására tanítjuk, nyelvi modellt (language model) kapunk: a „the cat sat on the” után mat-ot kell mondania. Ha csak az utolsó emlékre teszünk egy réteget, az egész mondatot címkézheti, például egy filmkritikát pozitívnak vagy negatívnak.",
    "A baj: minden szónál az emlék újra átmegy U-n és a tanh-n, ezért amit egy korai szó hagyott benne, lépésről lépésre halványul. Olyan, mint a süketszoba (telephone) játék: egy szót hat ember sorában suttogva a végére eltűnik. Hosszú bekezdés fordítása vagy az, hogy ki volt „ő” három mondattal korábban, nehéz az RNN-nek. A tanítás is falba ütközik: a gradiens visszafelé a szavakon át elhalványul, ez ugyanaz a vanishing gradient, csak rétegek helyett szavakon át."
   ],
   "p": [
    "A videó mérése egy kitalált 50 szavas mondaton: az utolsó emlékből visszaküldött gradiens az 50. szóhoz körülbelül 2, a 40.-hez egy ezred körüli, a 20.-hoz néhány milliárdod, az 1.-hez kisebb mint egy tízbilliomod. Minden lépés visszafelé 1 alatti számmal szoroz (láncszabály), ezért egy hosszú mondat elejének szavai alig tanítanak valamit a hálóra. Ezért felejti el az RNN a hosszú bekezdés elejét."
   ],
   "k": "Az RNN szavanként olvas, és egy fix méretű emléket ír újra. Hosszú szövegnél az elejét elfelejti (elhalványuló gradiens).",
   "qz": [
    [
     "Miért nem elég a szóvektorok átlaga egy mondat leírására?",
     [
      "Mert túl nagy lesz",
      "Mert elveszik a szavak sorrendje: a „not bad, really good” és a „not good, really bad” ugyanazt az átlagot adná",
      "Mert a szavaknak nincs vektora",
      "Mert csak képekre jó"
     ],
     1,
     "Ugyanazt a négy szót használó, de ellentétes jelentésű mondatok azonos átlagot adnának."
    ],
    [
     "Mi az RNN rejtett állapota (hidden state)?",
     [
      "A bemeneti szó",
      "A hálózat fix méretű emléke, amelyet minden szó után újraír",
      "A veszteség",
      "A kimeneti címke"
     ],
     1,
     "A rejtett állapot egy rövid számlista (a videóban 32 szám), amely az eddig olvasottak összefoglalója."
    ],
    [
     "Mi marad ugyanaz az RNN-ben szóról szóra?",
     [
      "Az emlék",
      "A W és U súlyok",
      "A bemenet",
      "A jóslat"
     ],
     1,
     "Egy cella egy súlykészlettel dolgozik minden szónál, csak az emlék (H) változik."
    ],
    [
     "Miért felejti el az RNN a hosszú szöveg elejét?",
     [
      "Mert nincs elég memória a gépben",
      "Mert az emlék minden lépésben fakul, és a gradiens 1 alatti tényezőkkel szorzódva elhalványul",
      "Mert a szavak túl hosszúak",
      "Mert a tanh 0-t ad"
     ],
     1,
     "A korai szavak hatása lépésenként fakul, a gradiens a láncszabály miatt eltűnik."
    ],
    [
     "Mi a nyelvi modell (language model) feladata?",
     [
      "Fordítás francia nyelvre",
      "A következő szó megjóslása",
      "Képfelismerés",
      "A mondat hosszának mérése"
     ],
     1,
     "Az RNN nyelvi modellként a „the cat sat on the” után a mat szót jósolja."
    ]
   ]
  },
  {
   "id": "lstm",
   "t": "LSTM és GRU",
   "y": "1997 / 2014",
   "b": [
    "Az LSTM (long short-term memory, hosszú rövid távú memória, 1997) két emléket tart. Az RNN emléke minden szónál újraíródik, ezért az utolsó pár szó elnyomja a többit: ez a rövid távú memória (H). Az LSTM mellé ad egy hosszú távú memóriát (C) is: egy vonalat, amely egyenesen végigfut a mondaton, és csak akkor változik, ha a kapuk (gates) úgy döntenek.",
    "Példa: a cat szónál egy kapu kinyílik, és beírja a macskát a hosszú távú memóriába. Amikor az ige jön, egy másik kapu kinyílik, és kiolvassa: egy macska, tehát was, nem were.",
    "A cella: négy tanult réteg kapja a szót és a rövid távú memóriát. A felejtőkapu (forget gate) kihagyja az elavultat, például a régi alanyt, ha újat kapunk. Az új emlék réteg javasolja, mit írjon be, a bemeneti kapu (input gate) dönti el, mennyi kerüljön be. A kimeneti kapu (output gate) a hosszú távú memóriából olvas, ebből lesz az új rövid távú memória. A három kapu szigmoidon megy át, így mindegyik 0 és 1 közötti szám, mint egy tárcsa a zárttól a nyitottig.",
    "A hosszú távú memóriát csak egy szorzás és egy összeadás érinti: tartsd meg, amit a felejtőkapu átenged, és add hozzá, amit a bemeneti kapu beenged. Ez szerkesztés, nem újraírás. Ez az LSTM-nek ugyanazt jelenti a mondaton át, mint a ResNet skipje a rétegeken át (18 évvel később): egy rövidítő út. Ezért állt évekig LSTM a gépi fordítás és a beszédfelismerés mögött.",
    "Az ára: három kapu, két emlék, négy súlyréteg szavanként, ahol az RNN-nek egy volt. Ez négyszeres súly és négyszeres munka. Kell ez mind? A GRU (gated recurrent unit, 2014, Cho és társai) megtartja a nagy ötletet kevesebb alkatrésszel: egy emlék kettő helyett, két kapu három helyett: a frissítőkapu (update gate, Z) és a visszaállítókapu (reset gate, R).",
    "A frissítőkapu azt dönti el, mennyit változtasson az emléken: a régi emléket keveri egy új tippel. Ez az egy tárcsa elvégzi az LSTM felejtő és bemeneti kapujának munkáját együtt. Ahol alacsony, a régi emlék egyenesen átmegy: ez a GRU rövidítő útja. A visszaállítókapu azt dönti el, mennyit használjon a múltból az új tipp készítéséhez, így új kifejezésnél félreteheti a múltat. A GRU körülbelül egynegyeddel kevesebb súllyal dolgozik, mint az LSTM. A saját cikke angolról franciára fordító rendszerben használta, és a következő leckék kódolója is GRU."
   ],
   "k": "A kapuk megtanulják, mit tartson meg a hálózat: az emlék szerkesztődik, nem íródik újra.",
   "qz": [
    [
     "Mi a hosszú távú memória (C) szerepe az LSTM-ben?",
     [
      "A rövid távú memória másolata",
      "Egy egyenes vonal a mondaton át, amelyet csak a kapuk szerkesztenek",
      "A szó azonosítója",
      "A veszteség tárolása"
     ],
     1,
     "A hosszú távú memóriát csak szorzás és összeadás érinti, ezért a cat szó eljuthat az igéig fakulás nélkül."
    ],
    [
     "Hány kapuja van az LSTM-nek a videó szerint?",
     [
      "Kettő",
      "Három: felejtő, bemeneti, kimeneti",
      "Négy",
      "Egy"
     ],
     1,
     "Felejtőkapu, bemeneti kapu és kimeneti kapu. (A négy tanult réteg a három kapu és az új emlék rétege.)"
    ],
    [
     "Mit jelent az, hogy a kapu értéke 0 és 1 közötti?",
     [
      "A kapu hibás",
      "Tárcsa a zárttól a nyitottig: mennyit enged át",
      "A kapu kétszer nyílik",
      "Csak igen vagy nem lehet"
     ],
     1,
     "A kapuk szigmoidon mennek át, ezért az értékük 0 (zárt) és 1 (nyitott) között folyamatos."
    ],
    [
     "Mit hagy el a GRU az LSTM-hez képest?",
     [
      "Az összes kaput",
      "Egy emléket és egy kaput (egy emlék, két kapu)",
      "A tanh-t",
      "A szavak olvasását"
     ],
     1,
     "A GRU egy memóriával és két kapuval (frissítő, visszaállító) dolgozik."
    ],
    [
     "Mivel rokon a videó szerint az LSTM hosszú memóriavonala?",
     [
      "Az AlexNet poolingjával",
      "A ResNet skip-kapcsolatával",
      "A szóbeágyazással",
      "A BLEU-val"
     ],
     1,
     "Mindkettő rövidítő út: az LSTM-é a mondaton, a ResNeté a rétegeken át."
    ],
    [
     "Mi a GRU két kapuja?",
     [
      "Felejtő és kimeneti",
      "Frissítő és visszaállító",
      "Bemeneti és kimeneti",
      "Router és expert"
     ],
     1,
     "A frissítőkapu (Z) és a visszaállítókapu (R)."
    ]
   ]
  },
  {
   "id": "s2s",
   "t": "Szekvencia–szekvencia (seq2seq)",
   "y": "2014",
   "b": [
    "A fordítás egy teljesen új mondat, saját hosszal és szórenddel. Az RNN a kimenetét a bemenetével lépésben írja, szavanként egyet, a francia mondat azonban lehet hosszabb vagy rövidebb, és a szavai más sorrendben jönnek. Ezért az egész mondatot el kell olvasni, mielőtt írni kezdenénk.",
    "A seq2seq (sequence to sequence, 2014) két RNN-t használ. A kódoló (encoder) beolvassa az angol mondatot, és az utolsó emléke egyetlen, 128 számból álló vektorrá préselődik. A dekódoló (decoder) ebből indul, és szavanként írja a franciát: minden megírt szót visszatáplál, hogy kiválassza a következőt, míg egy mondatvég-tokent nem ír. Eredmény: „Le chat était assis sur le tapis.” Olyan, mint egy tolmács, aki végighallgatja a mondatot, fejben tartja a jelentését, és csak azután szólal meg.",
    "A tanításhoz angol mondatokat adunk a francia fordításukkal, és a dekódoló megtanulja kitalálni minden következő francia szót, mint az RNN nyelvi modell. A név megmondja, mire jó: minden feladatra, amely egy sorozatból másikat csinál, például e-mailből rövid választ vagy beszédből szöveget."
   ],
   "p": [
    "Működött: Sutskever, Vinyals és Le (Google) egy nagy, négyrétegű LSTM-ekből álló változattal angolról franciára 34,8 BLEU-t ért el (a BLEU szabványos pontszám arra, mennyire egyezik egy fordítás az emberivel), a hagyományos frázisalapú rendszer 33,3-ja ellen. Egyetlen, végpontig betanított hálózat verte a sok külön részből álló rendszert. Két éven belül a Google Translate erre a felépítésre épült.",
    "A cikk ábrája szerint az egyetlen vektorban az azonos jelentésű mondatok közel kerülnek egymáshoz, akkor is, ha a szavak átrendeződnek („I gave her a card in the garden” és „In the garden I gave her a card”), a jelentést megfordító mondat pedig messzire esik.",
    "Gyenge pont: a dekódoló mindent az angolról ezen az egyetlen vektoron át tud, és a vektor mérete fix, bármilyen hosszú a bemenet. Egy hatszavas mondat és egy 60 szavas bekezdés egyaránt 128 számba préselődik, ezért minél hosszabb a bemenet, annál több vész el. Bahdanau és társai 2014-es cikkében körülbelül 20 szó fölött a sima kódoló–dekódoló szétesik: minél hosszabb a mondat, annál rosszabb a francia. A cikk neve erre az egy fix méretű vektorra: szűk keresztmetszet (bottleneck)."
   ],
   "k": "Az egyik RNN olvas, a másik ír, és egyetlen vektor viszi a jelentést kettejük között. Ez a vektor lesz a szűk keresztmetszet.",
   "qz": [
    [
     "Mi a kódoló (encoder) feladata a seq2seq-ben?",
     [
      "A francia mondat megírása",
      "Az angol mondat beolvasása és egyetlen vektorba sűrítése",
      "A BLEU kiszámítása",
      "A szavak felcserélése"
     ],
     1,
     "A kódoló RNN végigolvassa az angol mondatot, az utolsó emléke a 128 számos vektor."
    ],
    [
     "Hány számos az az egyetlen vektor a videó példájában?",
     [
      "32",
      "128",
      "768",
      "1000"
     ],
     1,
     "A vektor 128 számból áll, akár hatszavas mondatról, akár 60 szavas bekezdésről van szó."
    ],
    [
     "Mi a BLEU?",
     [
      "Egy aktivációs függvény",
      "Szabványos pontszám arra, mennyire egyezik egy fordítás egy emberivel",
      "Egy típusú RNN",
      "A kódoló mérete"
     ],
     1,
     "A seq2seq 34,8 BLEU-t ért el a hagyományos, 33,3 BLEU-s frázisalapú rendszer ellen."
    ],
    [
     "Mi a bottleneck (szűk keresztmetszet) a seq2seq-ben?",
     [
      "A tanítóadat hiánya",
      "Az egyetlen fix méretű vektor, amelyen át a dekódoló mindent tud az angolról",
      "A GPU lassúsága",
      "A túl sok réteg"
     ],
     1,
     "Minél hosszabb a bemenet, annál több információ vész el a fix méretű vektorban."
    ],
    [
     "Körülbelül mekkora mondathossz fölött esik szét a sima kódoló–dekódoló Bahdanau ábrája szerint?",
     [
      "5 szó",
      "20 szó",
      "200 szó",
      "Soha"
     ],
     1,
     "Körülbelül 20 szó fölött a minőség leromlik."
    ]
   ]
  },
  {
   "id": "att",
   "t": "Figyelem (attention)",
   "y": "2014",
   "b": [
    "A Bahdanau-cikk megoldása a figyelem (attention): ne préseljünk. Tartsuk meg a kódoló minden emlékét, szavanként egyet. Amikor a dekódoló egy francia szót ír, visszanézhet minden angol szóra, és eldöntheti, melyek számítanak most. A videó ábráján a chat főleg a cat-re néz, az assis a sat-re, a tapis a mat-ra. Senki nem mondta meg a hálónak, hogy a chat a cat-hez tartozik.",
    "Egy lépés részletesen: a kódoló (egy RNN, benne nincs figyelem) minden szó után lejegyzi az emlékét: H1 a the után, H2 a cat után, és így tovább, H8 a végjel után. A sima seq2seq csak az utolsót őrizte, itt mind a nyolcat megtartjuk. A dekódoló saját emlékét most állapotnak (state, S) hívják. Egy kis tanult pontozó réteg minden H-val összeveti az S-t, és minden angol szónak ad egy pontszámot.",
    "A softmax a nyolc pontszámot figyelemsúlyokká (attention weights) alakítja, amelyek összege 1, és a cat kapja a legtöbbet. Ezek nem tanult súlyok, és nem adódnak tovább: minden francia szóhoz frissen számolódnak ki. Egy súlyozott összeg a nyolc emléket a súlyokkal keveri, így főleg H2-t, a cat emlékét hordozza. Ez a keverék a kontextus (context, C). A kontextus a dekódoló bemenetéhez csatlakozik a most megírt szó mellett, és kijön a chat. A következő francia szónál S megváltozott, ezért a súlyok és a C újra számolódnak."
   ],
   "p": [
    "Nem robban-e fel a modell a hosszal? Nem: a tanult súlyok nem nőnek, egy kis pontozó réteg újrahasznosul minden angol szónál, akár hat, akár 60 szóból áll a mondat. Ami nő, az a megőrzött emlékek száma (szavanként egy) és a munka (minden francia szó minden angol szót pontoz). Egy mondatnál olcsó, egy egész könyvnél drága.",
    "Honnan tudja, hova nézzen? Nem mondják meg neki. A pontozó réteg a többivel együtt tanul visszaterjesztéssel, és megtanul a chat-nál a cat-re nézni, mert így lesz jó a fordítás.",
    "Valódi fordító (Marian, angol–francia, körülbelül 75 millió súly) a mondatunkra kiírja: „le chat était assis sur le tapis”. Figyelme egyik rétegében a chat 0,70-et tesz a cat-re, a tapis 0,75-öt a mat-ra. Mivel a néző szó az egyik mondatból, a megnézett szavak a másikból jönnek, ez a keresztfigyelem (cross-attention).",
    "A figyelem a fordítókat hosszú mondatokon is használhatóvá tette (Bahdanau ábráján a folytonos vonal lapos marad), ezért gyorsan a fordítók szabványos részévé vált. Az említett 2016-os Google Translate rendszer is használta."
   ],
   "k": "Ne préselj egy emlékbe: nézz vissza minden szóra, és súlyozd őket.",
   "qz": [
    [
     "Mit őriz meg a kódoló a figyelemmel dolgozó rendszerben?",
     [
      "Csak az utolsó emlékét",
      "Minden szó emlékét (H1, H2, …)",
      "Csak a legfontosabb szót",
      "Semmit"
     ],
     1,
     "A figyelem lényege, hogy minden emlék megmarad, szavanként egy."
    ],
    [
     "Mi a kontextus (C) a figyelem diagramján?",
     [
      "A kódoló utolsó emléke",
      "A nyolc emlék figyelemsúlyokkal vett súlyozott összege",
      "A francia szó azonosítója",
      "A veszteség"
     ],
     1,
     "Az emlékeket a figyelemsúlyokkal keverjük össze, így a cat esetén főleg H2 jön ki."
    ],
    [
     "Mennyi a figyelemsúlyok összege egy francia szó esetén?",
     [
      "0",
      "1",
      "A szavak száma",
      "Tetszőleges"
     ],
     1,
     "A softmax a pontszámokat úgy alakítja súlyokká, hogy az összegük 1."
    ],
    [
     "Mit jelent a keresztfigyelem (cross-attention)?",
     [
      "Egy mondat szavai egymásra néznek",
      "A néző szó az egyik mondatból van, a megnézett szavak a másikból",
      "Két kép egymásra néz",
      "Két réteg összeadódik"
     ],
     1,
     "A fordítóban a francia szó az angol mondat szavaira néz."
    ],
    [
     "Honnan tudja a háló, hogy a chat-nál a cat-re kell néznie?",
     [
      "Beprogramozták",
      "A pontozó réteg a többivel együtt tanul visszaterjesztéssel, mert így lesz jó a fordítás",
      "Egy szótárból",
      "Véletlenül"
     ],
     1,
     "Senki nem mondta meg: a tanítás során tanulja meg."
    ]
   ]
  },
  {
   "id": "self",
   "t": "Önfigyelem (self-attention)",
   "b": [
    "Bővítsük a mondatot négy szóval: „The cat sat on the mat because it was tired.” Ki fáradt? A macska, természetesen. Ennek kitalálásához az it szónak vissza kell néznie a korábbi szavak címkéire, és az „állat” címke világít fel. A fordítóban csak a francia nézhetett vissza az angolra. A mondaton belül az RNN a cat-et csak az emlékén át, szóról szóra adná tovább, mint a süketszoba-játékban. Láthatják-e a mondat szavai közvetlenül egymást?",
    "Igen: az önfigyelem (self-attention) ugyanaz a figyelem, de egyetlen mondat szavai néznek egymásra. Hogyan pontozza az egyik szó a másikat? A számlisták közvetlen összehasonlítása nem jó, mert mindegyik önmagával egyezik a legjobban, így minden szó főleg magára nézne.",
    "Ezért minden szó három dolgot kap, és mindegyik egy kérdésre felel. A lekérdezés (query, Q): „mit keresek?”, az it esetében valamit, ami fáradt lehet. A kulcs (key, K): „mi van nálam?”, a címke, amelyet a szó visel, a cat azt mondja: állat. Az érték (value, V): „ha engem választasz, ezt adom át”, a cat esetén azt, amit a cat szó jelent. Minden szerepnek saját tanult rétege van.",
    "A GPT-2-ben a szó csak visszafelé néz: a lekérdezését az eddigi szavak kulcsaival veti össze. Minél jobb az egyezés, annál nagyobb a súly. A videóban a GPT-2 saját figyelemsúlya a cat-re 0,84, és az összes súly összege 1. Ezután az értékekből súlyozott keveréket gyűjt, így egyetlen lépés után főleg a macskát hordozza, süketszoba nélkül."
   ],
   "p": [
    "Egy fej (head) felépítése: a szavak (X) három tanult rétegen át adják a Q-t, K-t és V-t. A Q-k és K-k összevetéséből minden szópárra pontszám lesz. GPT-2-ben egy maszk elrejti a későbbi szavakat. A softmax minden sor pontszámait figyelemsúllyá alakítja. A súlyok keverik az értékeket, így minden szó számlistaként megy be, és új, a megnézett szavakból kevert számlistaként jön ki.",
    "Többfejű figyelem (multi-head attention): a GPT-2 minden blokkban 12 fejet futtat egymás mellett, és mindegyik mást keres. Egy fej egyetlen keveréket készít, ezért egyszerre csak egyfajta kapcsolatot követ. Az it megértéséhez viszont több kell: mire utal (a cat), mi áll közvetlenül előtte (a because), és hol kezdődik a mondat (a The). Minden fej saját Q-t, K-t és V-t kap, és saját feladatot talál a tanítás alatt, senki sem osztja ki. A fejek kimenetét összefűzik, így a szó mind a három kapcsolatot hordozza.",
    "Gradiens-teszt: az RNN-nél a gradiens szavanként halványult. Az önfigyelemben az utolsó szó közvetlenül néz minden szóra, ezért a gradiens egyetlen lépésben ér el mindegyikhez, nincs min elhalványulnia. A videó szerint az 1. szó majdnem annyit mozdít a kimeneten, mint a 40., míg az RNN-nél kisebb mint egy tízbilliomod volt. A távolság már nem számít."
   ],
   "k": "Minden szó közvetlenül néz a többire: a Q kérdez, a K címkéz, a V átad. Több fej több kapcsolatot követ egyszerre.",
   "qz": [
    [
     "Mit kérdez a lekérdezés (query)?",
     [
      "„Mit keresek?”",
      "„Mi van nálam?”",
      "„Mennyi a veszteség?”",
      "„Hol vagyok a mondatban?”"
     ],
     0,
     "A Q azt fejezi ki, mit keres a szó, az it esetében valamit, ami fáradt lehet. A K azt, hogy mi van nála, a V azt, hogy mit ad át."
    ],
    [
     "Miért nem hasonlítják össze közvetlenül a szavak számlistáit?",
     [
      "Túl lassú lenne",
      "Mindegyik önmagával egyezik a legjobban, így minden szó főleg magára nézne",
      "A számlisták különböző hosszúak",
      "Nem lehet számokat összevetni"
     ],
     1,
     "Ezért kap minden szó külön Q, K és V szerepet."
    ],
    [
     "Mekkora figyelemsúlyt adott a GPT-2 a videóban az it szónál a cat-nek?",
     [
      "0,12",
      "0,5",
      "0,84",
      "1,00"
     ],
     2,
     "A GPT-2 saját súlya a cat-re 0,84, az összes súly összege 1."
    ],
    [
     "Miért jó a többfejű figyelem (multi-head attention)?",
     [
      "Gyorsabb a GPU-nak",
      "Egy fej egyfajta kapcsolatot követ, több fej egyszerre többfélét",
      "Kevesebb súlyt igényel",
      "Nincs szükség pozíciókra"
     ],
     1,
     "Az it megértéséhez több kapcsolat kell, mindegyik fej mást keres."
    ],
    [
     "Mit mutatott a gradiens-teszt az önfigyelemről az RNN-hez képest?",
     [
      "Az 1. szó gradiense is megmarad, a távolság már nem számít",
      "Rosszabb, mint az RNN",
      "Pontosan ugyanaz",
      "A gradiens mindenhol nulla"
     ],
     0,
     "Az utolsó szó közvetlenül néz minden szóra, a gradiens egy lépésben ér el hozzájuk."
    ]
   ]
  },
  {
   "id": "tf",
   "t": "Transformer",
   "y": "2017",
   "b": [
    "Az eddigi fordító mondatát még RNN olvasta, szóról szóra, és minden szónak meg kellett várnia az előzőt. Egy GPU ezernyi összeget végezne egyszerre, de az RNN nem kezdhet el egy szót, míg az előző nincs kész, ezért a kapacitás nagy része tétlen. A Transformer-cikk (2017, „Attention Is All You Need”) kimondja: a szavankénti munka kizárja a mondat szavainak párhuzamos feldolgozását. A Transformer teljesen elhagyja az RNN-t: mind a hét token egyszerre megy át, várakozás nélkül.",
    "Egy blokk két dolgot tesz. Először a szavak beszélgetnek egymással figyeléssel, azután minden szó egyedül gondolkodik egy kis MLP-vel. Mindkét rész után a blokk visszaadja az eredményt egy összeadásnál, mint a ResNet, így mindegyik résznek csak a szerkesztést kell megtanulnia.",
    "A figyelem magában nem veszi észre a szórendet. A „The cat sat on the mat.” és a „The mat sat on the cat.” ugyanazokat a szavakat keveri, ezért minden szó mindkét mondatban ugyanúgy jönne ki. Ezért minden szóhoz hozzáadják a pozícióját is: a második és a hatodik helyen álló cat már különböző számokból indul, így a két mondat különbözik."
   ],
   "p": [
    "A torony alulról felfelé: token-beágyazás és pozíció (összeadva), majd egy blokk (többfejű figyelem és feed-forward hálózat, azaz a kis MLP, mindkettőhöz skip és norm lépés, ez utóbbi a számokat tartja egyenletesen), amelyet N-szer egymásra rakunk. A tetején lineáris réteg és softmax: minden tokenhez egy tipp a következő szóra.",
    "A 2017-es cikk ábráján két torony van: a kódoló (encoder) az egész mondatot olvassa, minden szó mindkét irányba néz. A dekódoló (decoder) egy mondatot ír szavanként. Az általunk rajzolt torony a jobb oldali félnek felel meg.",
    "A GPT-2 12 ilyen blokk. Kódban egy blokk: két rétegnorma, 12 fejes figyelem és az MLP. Hét token mindegyike 768 számként jön ki, ahogy bement, ezért a blokkok egymásra rakhatók. 12 blokk plusz a szó- és pozíciótáblák valamivel 124 millió fölé jönnek ki, ez egyezik a GPT-2 saját számával.",
    "Az első feladata a fordítás volt: a kódoló olvassa az angolt, a dekódoló írja a franciát, és keresztfigyelemmel néz vissza a kódolóra. Legyőzte az RNN-fordítókat, és gyorsabban is tanult, mert minden szó egyszerre megy át. 2020-ban a Google azt írta, hogy régi RNN-fordítóját olyan modellekre cserélte, amelyek Transformer-kódolóval olvasnak, és még RNN-dekódolóval írnak.",
    "2017-ben két dolog még hiányzott. Egyrészt a legtöbb feladat nem fordítás, hanem kritikák rendezése, kérdések megválaszolása, találatok rangsorolása: ezekhez olyan modell kell, amely megért egy mondatot, anélkül hogy újat írna. Másrészt a szóvektorokon kívül minden feladatot nulláról tanítottak a saját, drága címkézett példáin, miközben az internet végtelen címke nélküli szöveget tartalmaz. A megoldás az előtanítás és finomhangolás (pre-training and fine-tuning): a Transformer egyik felét előbb sima szövegen tanítják, aztán adaptálják feladatokra, mint a hangyákat és méheket tanuló ResNetet."
   ],
   "k": "A Transformer figyelem plusz MLP, egymásra rakva. Minden szó egyszerre halad át, a pozíciót hozzáadjuk.",
   "qz": [
    [
     "Miért tétlen a GPU nagy része RNN-nél?",
     [
      "Mert az RNN túl nagy",
      "Mert egy szó feldolgozása nem kezdődhet el, míg az előző nincs kész",
      "Mert nincs memória",
      "Mert az RNN nem tanul"
     ],
     1,
     "A szavankénti munka kizárja a párhuzamos feldolgozást, a Transformer ezt oldja meg."
    ],
    [
     "Miért kell pozíciót hozzáadni a szavakhoz?",
     [
      "Mert a figyelem magában nem veszi észre a szórendet",
      "Mert a szavak különböző hosszúak",
      "Mert a GPU ezt kéri",
      "Hogy a fordítás gyorsabb legyen"
     ],
     0,
     "A „The cat sat on the mat” és a „The mat sat on the cat” ugyanazokat a szavakat keveri, pozíció nélkül azonosak lennének."
    ],
    [
     "Mi van egy Transformer-blokkban?",
     [
      "Konvolúció és pool",
      "Többfejű figyelem és kis MLP, mindkettőhöz skip és norm",
      "Két RNN",
      "Router és nyolc szakértő"
     ],
     1,
     "A figyelem a szavak közötti beszélgetés, az MLP az egyéni gondolkodás, a skip a ResNet-féle összeadás."
    ],
    [
     "Hány súlya van a GPT-2-nek a videó szerint?",
     [
      "Kb. 11 millió",
      "Valamivel több mint 124 millió",
      "175 milliárd",
      "47 milliárd"
     ],
     1,
     "12 blokk, plusz a szó- és pozíciótáblák: valamivel 124 millió fölött. (A GPT-3-é 175 milliárd.)"
    ],
    [
     "A Transformer két tornya közül melyik felel meg a GPT-nek?",
     [
      "A kódoló",
      "A dekódoló",
      "Mindkettő",
      "Egyik sem"
     ],
     1,
     "A GPT csak a dekódolót tartja meg, mert ír."
    ]
   ]
  },
  {
   "id": "bert",
   "t": "BERT",
   "y": "2018",
   "b": [
    "A BERT (bidirectional encoder representations from transformers, azaz kétirányú kódoló-reprezentációk Transformerekből, 2018) csak a kódolót tartja meg, dekódoló nincs: olvas, de sosem ír. Sima szövegen előtanítják egy kitöltős játékkal: elrejtenek egy szót, és a BERT a hézag mindkét oldalát olvasva tölti ki. Ez azért megy, mert a figyelme kétirányú: minden szó nézi az előtte és az utána lévő szavakat is.",
    "Az ábrán a mondatunk két szóval bővül a végén, és purred (dorombolt), a cat szót elrejtettük. Az ívek mindkét oldalról érkeznek, a legerősebb az utolsó szótól. A BERT legjobb tippje a cat, a második a dog. Előtanítás után egy kis plusz réteg finomhangolja egy valós feladatra, például kritikák rendezésére vagy keresési kérdések megértésére. A korábbi nyelvi modellek egyszerre csak egy irányban olvastak, mint az RNN, a BERT kétirányú játéka 11 nyelvi feladaton egyszerre döntött rekordot. A BERT a bal oldali torony egyedül, 12 kódolóblokk.",
    "Valóban használja a hézag utáni szavakat? A videó kódjában a fill függvény egy maszk tokent tesz a hézag helyére, és a BERT két legjobb tippjét kéri. Ha a mondat purred-del végződik, az első tipp a cat, 0,35-tel. Ha csak az utolsó szót cseréljük barked-re (ugatott), az első tipp a dog, 0,55-tel. Egyetlen, a hézag után álló szó megfordítja a választ."
   ],
   "p": [
    "Finomhangolás (fine-tuning): veszünk egy előtanított BERT-et, rátesszük egy kis réteget, és a saját feladatunk címkézett példáin tanítjuk. Gyors, mert a BERT már érti a szavakat. A kis réteg új, de a BERT saját súlyai is egy kicsit elmozdulnak. A BERT-cikk szerint az előtanítás 4 napig tartott 16 Google AI-chipen, a finomhangolás pár óráig egy GPU-n.",
    "Kritikák rendezése: a kis réteg egyetlen vektort olvas, a speciális első token (CLS, classification) 768 számát, és kettőre képezi: mennyire negatív, mennyire pozitív. A CLS nem valódi szó: a BERT minden bemenet elé teszi, és minden blokkban a figyelme minden szóra néz, így a vektora összegyűjtheti az egész mondatot. A finomhangolás tanítja meg, mit gyűjtsön a feladathoz.",
    "Kérdésmegválaszolás: a kis réteg a szöveg minden szavát kétszer pontozza: mennyire valószínű, hogy itt kezdődik a válasz, és hogy itt ér véget. A válasz a legjobb kezdettől a legjobb végig tart. A „Where did the cat sit?” kérdésre a megfelelő szavakat jelöli, a „Why?” kérdésre az „it was tired” szavakat.",
    "A Google 2019-ben kezdte használni a BERT-et a keresésben, és azt írta, az amerikai angol keresések tizedét segít jobban megérteni. Példa: „2019 Brazil traveler to USA need a visa”. Korábban a keresés nem értette a „to” szócska szerepét, és az amerikaiak Brazíliába utazásáról szóló oldalt mutatta. A BERT minden szót összefüggésében olvasva az amerikai nagykövetség oldalát találta meg a brazil látogatók vízumáról. A Hugging Face-en az alap BERT-modellt a videó szerint az előző hónapban több mint 32 milliószor töltötték le.",
    "A BERT hátránya: minden feladathoz külön kis réteg, több ezer címkézett példa, külön tanítás és még egy másolat a BERT-ből (110 millió súly). Ráadásul a BERT nem tud írni: egy hézagot tölt ki a két oldala alapján, de sosem tanulta meg folytatni egy olyan mondatot, amelynek a végét nem látja."
   ],
   "k": "BERT: kódoló kitöltős játékkal, kétirányú figyelemmel. Megérteni tud egy mondatot, írni nem.",
   "qz": [
    [
     "Mit tart meg a BERT a Transformerből?",
     [
      "Csak a dekódolót",
      "Csak a kódolót",
      "Mindkettőt",
      "Egyiket sem"
     ],
     1,
     "A BERT csak kódoló: olvas, de nem ír."
    ],
    [
     "Mi a BERT előtanításának játéka?",
     [
      "A következő szó jóslása",
      "Elrejtett szó kitöltése a hézag mindkét oldalát olvasva",
      "Mondatok lefordítása",
      "Képek címkézése"
     ],
     1,
     "A kitöltős játék kétirányú figyelmet igényel."
    ],
    [
     "Mi a CLS token?",
     [
      "Egy valódi szó a mondatban",
      "Egy speciális első token, amelynek vektora az egész mondatot összegyűjtheti",
      "A mondat vége",
      "Egy neuron"
     ],
     1,
     "A CLS nem valódi szó, a BERT minden bemenet elé teszi, és a figyelme minden szóra néz."
    ],
    [
     "Mit mutatott a purred/barked kísérlet?",
     [
      "A BERT nem figyel a mondat végére",
      "A hézag utáni szó is befolyásolja a tippet: purred esetén cat (0,35), barked esetén dog (0,55)",
      "A BERT mindig a cat szót mondja",
      "A BERT csak a megelőző szavakat használja"
     ],
     1,
     "A hézag után álló egyetlen szó megfordítja a választ, tehát a BERT kétirányú."
    ],
    [
     "Mit tett a Google 2019-ben a BERT-tel?",
     [
      "Lefordította vele a Wikipédiát",
      "A keresésben kezdte használni, hogy jobban értse a kereséseket",
      "Fotókat osztályozott vele",
      "Elhagyta a használatát"
     ],
     1,
     "A Google a BERT-et a keresésben alkalmazta (a példa: Brazil traveler to USA need a visa)."
    ],
    [
     "Mi a BERT egyik fő korlátja?",
     [
      "Nem tud írni, és minden feladathoz külön kis réteg és tanítás kell",
      "Csak képekkel működik",
      "Nincs figyelme",
      "Nem lehet finomhangolni"
     ],
     0,
     "A BERT fill-in-the-blank játékra épül, nem tanult folytatni egy mondatot, és minden feladat új réteget és címkézett adatot kér."
    ]
   ]
  },
  {
   "id": "gpt",
   "t": "GPT",
   "y": "2018–2020",
   "b": [
    "Az íráshoz az ellenkező játék kell: tippeld meg a következő szót csak az előtte álló szavakból. A GPT (generative pre-trained transformer, generatív előtanított Transformer) csak a dekódolót tartja meg, ezért ír. Sima szövegen előtanítják a következő szó megjósolására.",
    "A videó rácsán minden sor egy szó, a világító cellák azok a szavak, amelyeket látni enged. Minden szó csak visszafelé nézhet, sosem előre, ezért az átló fölötti rész kiszürkül (okozati maszk, causal mask). Így a modell nem leskelhet a megjósolandó szóra. Mivel minden sor külön tippet ad, a tanítás mindegyiket egyszerre ellenőrzi, várakozás nélkül. Csak az írás megy egyszerre egy szót: az utolsó szó sora a „the cat sat on the” után a floor, bed és couch szavakat tippeli legjobbnak, aztán hozzáadja a floor-t, és újra tippel.",
    "A GPT a jobb oldali torony egyedül: 12 dekódolóblokk a kódolóra néző keresztfigyelem nélkül, mellette a visszanéző maszk. Az utolsó szón egy kimeneti réteg megjósolja a floor-t, és a tippet visszatápláljuk."
   ],
   "p": [
    "Valódi GPT-2 a mondat első öt szavával, a visszanéző maszkkal: a legjobb tipp a floor, a mat csak a 31. helyen áll. Mindig a legjobb szót véve, így ír tovább: „the cat sat on the floor, and the cat was still asleep.” Ezt a receptet nagyobb dekóderrel és több szöveggel skálázva kapjuk a ma használt csevegőrobotokat.",
    "Három cikk kellett ahhoz, hogy egy modell minden feladatot szavakkal oldjon meg. Az első GPT (2018) néhány hónappal a BERT előtt jelent meg, és még feladatonként, saját kimeneti réteggel finomhangolták, mint a BERT-et.",
    "A GPT-2 (2019) kimondta: egy általános rendszernek sok különböző feladatot kell tudnia, és a nyelv egyetlen szimbólumsorként leírhatja a feladatot, a bemenetet és a kimenetet. A cikk példája a fordítás: „Translate to French”, majd az angol szöveg, majd a francia szöveg.",
    "A GPT-3 (2020) már egyáltalán nem igényelt finomhangolást: a feladatot és néhány példát pusztán szövegként kapta. Így használunk ma egy csevegőrobotot. A készítői még egyszer finomhangolják, egyszeri alkalommal, hogy kéréseket kövessen, utána új feladathoz nincs szükség új rétegre, címkézett adathalmazra vagy új tanításra, csak egy új kérésre, például: „segíts rendezni ezt a kritikát”."
   ],
   "k": "Ugyanaz a blokk, három játék. A játék dönti el, merre nézhet a figyelem, és ez dönti el, mire jó a modell.",
   "qz": [
    [
     "Mit tart meg a GPT a Transformerből?",
     [
      "A kódolót",
      "A dekódolót, a keresztfigyelem nélkül",
      "Mindkettőt",
      "Semmit"
     ],
     1,
     "A GPT csak a dekódolót tartja meg, mert nincs második mondat, amelyre keresztül kellene nézni."
    ],
    [
     "Mit jelent az okozati (visszanéző) maszk?",
     [
      "Minden szó látja az összes szót",
      "Minden szó csak a korábbi szavakat látja, az átló fölötti rész ki van szürkítve",
      "A szavak elrejtődnek a tanításnál",
      "A kép egyes részeit takarja"
     ],
     1,
     "Így a modell nem leshet rá a megjósolandó szóra."
    ],
    [
     "Melyik modell figyelme néz mindkét irányba?",
     [
      "GPT",
      "BERT",
      "Mindkettő",
      "Egyik sem"
     ],
     1,
     "A BERT kétirányú, a GPT csak visszafelé néz."
    ],
    [
     "Mi a lényeges újdonság a GPT-3-ban (2020)?",
     [
      "A kódoló elhagyása",
      "Nem kell finomhangolás: a feladat és néhány példa szövegként megadható",
      "A kép feldolgozása",
      "A Mamba beépítése"
     ],
     1,
     "A GPT-3 a feladatot és a példákat csak szövegként kapta, nem finomhangolták feladatonként."
    ],
    [
     "Mi a GPT-2 legjobb tippje a „The cat sat on the” után a videóban?",
     [
      "mat",
      "floor",
      "bed",
      "couch"
     ],
     1,
     "A legjobb tipp a floor, a mat csak a 31. helyen áll."
    ],
    [
     "Mi jellemzi az eredeti Transformert a BERT-hez és a GPT-hez képest?",
     [
      "Csak kódoló, kétirányú",
      "Csak dekódoló, visszanéző",
      "Kódoló és dekódoló, a dekódoló keresztfigyelemmel néz vissza a kódolóra (fordító)",
      "RNN és CNN keveréke"
     ],
     2,
     "Az eredeti Transformer fordító: a kódoló olvas, a dekódoló ír, és keresztfigyelemmel néz a kódolóra."
    ]
   ]
  },
  {
   "id": "moe",
   "t": "Szakértők keveréke (Mixture of Experts)",
   "y": "1991 / 2017 / 2023",
   "b": [
    "A hatodik kérdés: hogyan legyen a modell nagyobb, és hogyan olvasson hosszabbat? Kezdjük a nagyobbal. A GPT-3-nak 175 milliárd súlya van, és minél nagyobb a modell, annál többe kerül minden szó. A Transformer-blokk MLP-je tartalmazza a súlyok nagy részét, a GPT-2-ben körülbelül kétharmadát. Egy nagyobb modell többet tud, de minden szó fizet minden súlyért. Nőhet-e a modell úgy, hogy ne minden szó fizessen mindenért?",
    "A szakértők keveréke (mixture of experts, MoE) azt javasolja: cseréljük az egy MLP-t nyolcra (ezek a szakértők, experts), és tegyünk melléjük egy útválasztót (router), amely minden szót csak kettőnek küld. A modellnek sokkal több súlya lesz, több helye a tudásnak, de egy szó csak két szakértő árát fizeti. Az első szónál, a the-nél az útválasztó pontozza mind a nyolc szakértőt, a legjobb kettő nyer (a 0. és a 7.), csak ők futnak, a kimenetüket összeadjuk az útválasztó súlyaival. Minden szó a szakértők súlyainak csak negyedét használja.",
    "A blokkban csak a feed-forward hálózat változik: útválasztóra, nyolc szakértőre és a szó két szakértőjének súlyozott összegére nyílik. Be- és kimenetben úgy működik, mint a lecserélt MLP: egy számlista megy be, egy új jön ki. Hogyan tanulja meg az útválasztó, hova küldjön? Senki sem mondja meg neki, mint a figyelem pontozó rétegének: a pontszámai szabják meg, mennyit számít a két szakértő, ezért a visszaterjesztés a többivel együtt tanítja."
   ],
   "p": [
    "Kódban: egy útválasztó (egy lineáris réteg, amely pontoz minden szakértőt) és nyolc MLP-szakértő. Összesen 37,8 millió súly, de egy szó csak két szakértőt futtat, ez 9,4 millió. A softmax a legjobb két pontszámból keverési súlyokat csinál. A videó példájában az útválasztó betanítatlan, a választások önkényesek, a betanított útválasztó megtanulja, mely szakértő mely szavaknak való.",
    "A szakértők és a kapu ötlete 1991-ig nyúlik vissza. A Shazeer és társai 2017-es cikke tette óriásivá: egy kapuhálózat (nálunk az útválasztó) választ két szakértőt LSTM-rétegek között. Ma a Transformer-blokkba építik, például a Mixtralban (nyílt modell 2023-ból, nyolc szakértő, szavanként kettő).",
    "A Mixtralt úgy használják, mint egy GPT-t: a készítői csevegőrobot-változatot is kiadtak, egyszer finomhangolva az utasításkövetésre. Cikkük (2024 eleje) szerint minden szó 47 milliárd súlyhoz fér hozzá, de csak 13 milliárdot használ. Ez több mint negyed, mert minden szó a közös figyelmi rétegeket is futtatja. A modell tehát nagyobb, de egy szó csak két szakértő árát fizeti, körülbelül egy 13 milliárdos modell munkájáért."
   ],
   "k": "Több szakértő, de szavanként csak kettő fut: a modell nő, a költség alig.",
   "qz": [
    [
     "Mit cserél le a szakértők keveréke a Transformer-blokkban?",
     [
      "A figyelmet",
      "Az MLP-t (feed-forward hálózatot), nyolc szakértőre és egy útválasztóra",
      "A pozíciót",
      "A softmaxot"
     ],
     1,
     "Csak a feed-forward hálózat változik, a figyelem marad."
    ],
    [
     "Hány szakértőt futtat egy szó a videó példájában?",
     [
      "Mind a nyolcat",
      "Kettőt a nyolcból",
      "Egyet",
      "Négyet"
     ],
     1,
     "Az útválasztó a legjobb két szakértőnek küldi a szót."
    ],
    [
     "A szakértők súlyainak hányadát használja egy szó (8 szakértő, 2 fut)?",
     [
      "Felét",
      "Negyedét",
      "Nyolcadát",
      "Mindet"
     ],
     1,
     "Két szakértő a nyolcból a negyed, ezért a számlálók 37,8 millió helyett 9,4 milliót mutatnak szavanként."
    ],
    [
     "A Mixtral szavanként 47 milliárd súlyhoz fér hozzá, de 13 milliárdot használ. Miért több ez negyednél?",
     [
      "Mert minden szó a közös figyelmi rétegeket is futtatja",
      "Mert 4 szakértő fut",
      "Mert a GPT-3-ból indult",
      "Mert a súlyok duplán számolnak"
     ],
     0,
     "A szakértők csak az MLP-t helyettesítik, a figyelem minden szónál fut."
    ],
    [
     "Hogyan tanulja meg az útválasztó, hova küldje a szavakat?",
     [
      "Kézzel adják meg",
      "A pontszámai a keverési súlyokat adják, így a visszaterjesztés a többivel együtt tanítja",
      "Véletlenszerűen marad",
      "Külön adatbázisból"
     ],
     1,
     "Senki sem mondja meg neki, a tanítás a többi réteggel együtt hangolja."
    ]
   ]
  },
  {
   "id": "mamba",
   "t": "KV-cache és Mamba",
   "y": "2023",
   "b": [
    "Most a másik fele: hosszabbat olvasni. Mit őriz a GPT, miközben ír, és miért nő? A GPT szavanként ír, és minden új szó figyelemmel visszanéz minden korábbira a kulcsaik és értékeik alapján. Ezek, miután kiszámoltuk őket, nem változnak, ezért a GPT megtartja őket, nem számolja újra: minden eddigi szó kulcsát és értékét minden blokkban. Ez a tár a KV-cache. A súlyokkal ellentétben ez a szöveg futó jegyzéke, így tokenenként egy cellával nő. Kétszeres szöveg, kétszeres tár. Ezért kerül sokba egy hosszú csevegés vagy egy egész könyv.",
    "Hogyan olvassunk hosszabbat egy nem növő emlékkel? A Mamba (2023) visszatér az RNN ötletéhez: fix méretű emlék, de minden szó maga dönti el, mennyit tartson meg belőle. A frissítés csak egy szorzás és egy összeadás, mint az LSTM hosszú távú memóriája, ezért a megtartott szó nem fakul. Ahogy a szöveg nő, a GPT kék cache-e nő, a Mamba doboza nem.",
    "Egy Mamba-blokk: a bemenet (X) kettéágazik. A fő út előbb egy kis, négy token széles konvolúciót futtat, amely minden szót összekever a közvetlenül előtte állókkal, majd a fix méretű emlékbe írja, ahol minden szó beállítja, mennyit tartson meg: 0,5-nél a szó fakul, 1,0-nál megmarad. A másik út egy kapu, mint az LSTM-é, amely eldönti, mennyi megy ki az eredményből.",
    "De várjunk: nem azt tanultuk a figyelemből, hogy ne préseljünk egy szöveget egy emlékbe? Ez egy kompromisszum. A fix doboz nem őrizhet meg minden szót pontosan, ezért a Mamba azt hagyja minden szóra, hogy eldöntse, megéri-e megtartani. Amit feladunk: a Mamba nem tud visszanézni egy konkrét korábbi szóra, ahogy a figyelem. Ezért sok újabb modell vegyíti a kettőt: főleg Mamba-rétegek, néhány figyelmi réteg. A Jamba (2024) minden hét Mamba-rétegre egy figyelmi réteget tesz, szakértőket is ad, és legfeljebb 256 000 token hosszú szöveget kezel.",
    "Hogyan tanítják és használják? A GPT-hez hasonlóan a következő szót jósolja, és szavanként ír. Az LSTM is fix emléket tartott, mi a különbség? Az LSTM még a tanításnál is szóról szóra olvas, ezért lassú hatalmas szövegeken. A Mamba frissítését úgy tervezték, hogy a tanítás az egész szövegen egyszerre, párhuzamosan fusson. Ez sikerült: a 2023-as cikkben egy 3 milliárd súlyú Mamba a kétszer akkora Transformerekkel vetekedett, és körülbelül ötször gyorsabban írt."
   ],
   "p": [
    "A videó mérése a valódi modellekkel: 10 tokennél a GPT-2 cache-e a kisebb, 184 320 szám a Mamba 737 280-ával szemben. 1000 tokennél a GPT-2 cache-e már 18 432 000 szám, a Mamba-é még mindig 737 280, mert az emléke sosem nő."
   ],
   "k": "A KV-cache a szöveggel együtt nő, a Mamba fix emléke nem: hosszabb szöveg, állandó tár. Ára, hogy nem néz vissza egy pontos korábbi szóra.",
   "qz": [
    [
     "Mi a KV-cache?",
     [
      "A modell súlyai",
      "Az eddigi szavak kulcsainak és értékeinek tára, amelyet a GPT megtart írás közben",
      "A tanítóadat",
      "Egy aktivációs függvény"
     ],
     1,
     "A már kiszámolt kulcsok és értékek nem változnak, ezért megtartják őket."
    ],
    [
     "Hogyan nő a KV-cache a szöveggel?",
     [
      "Sehogy",
      "Tokenenként egy cellával: kétszeres szöveg, kétszeres tár",
      "Négyzetesen",
      "Csak a súlyok nőnek"
     ],
     1,
     "A cache a szöveg futó jegyzéke, ezért a szöveggel arányosan nő."
    ],
    [
     "Mi a Mamba emlékének legfontosabb tulajdonsága?",
     [
      "Minden szót pontosan megtart",
      "Fix méretű, és minden szó dönti el, mennyit tartson meg",
      "Egyre nagyobb lesz",
      "Csak a legutolsó szót tartja"
     ],
     1,
     "Ezért a Mamba tára nem nő a szöveggel."
    ],
    [
     "Mit ad fel a Mamba a fix emlékkel?",
     [
      "A következő szó jóslását",
      "Azt, hogy visszanézzen egy pontos korábbi szóra, mint a figyelem",
      "A tanítást",
      "A GPU-használatot"
     ],
     1,
     "A fix doboz nem őrizhet meg minden szót pontosan."
    ],
    [
     "Mi a Jamba (2024) rétegaránya?",
     [
      "1 Mamba : 1 figyelem",
      "Hét Mamba-réteg mellett egy figyelmi réteg",
      "Csak Mamba",
      "7 figyelem : 1 Mamba"
     ],
     1,
     "A Jamba minden hét Mamba-rétegre egy figyelmi réteget tesz, és szakértőket is használ."
    ],
    [
     "Miben más a Mamba az LSTM-nél a tanításkor?",
     [
      "Semmiben",
      "A tanítása az egész szövegen párhuzamosan futhat, az LSTM-é szóról szóra",
      "Nincs emléke",
      "Nem jósol szót"
     ],
     1,
     "A Mamba frissítését a párhuzamos tanításra tervezték."
    ]
   ]
  },
  {
   "id": "osszeg",
   "t": "A 6 alapötlet és a macska útja",
   "y": "1958–2023",
   "b": [
    "A 16 architektúra mindössze maroknyi ötletből épül fel. Nézzük meg őket újra, és emlékezz a macskára: minden modell a maga módján látta."
   ],
   "p": [
    "Amit egyik itt bemutatott modell sem tud: választ adni egy fényképről feltett kérdésre, új macskát rajzolni, vagy meghallani a kimondott mondatunkat.",
    "Ez a következő videó témája: a multimodális mélytanulás (multimodal deep learning), ahol egyetlen modell többféle adattal dolgozik, például képpel, hanggal és szöveggel. Ott folytatódik, ahol ez véget ér, a 17. architektúránál, további 13 architektúrával."
   ],
   "k": "Hat ötlet, tizenhat architektúra: görbék, szűrők, skipek, kódoló–dekódoló, kapuk és figyelem.",
   "qz": [
    [
     "Melyik alapötlet tartozik a ResNethez?",
     [
      "Skip-kapcsolatok: a bemenetet továbbvisszük, így a több réteg segít, nem árt",
      "Szűrők súlymegosztással",
      "Memória és kapuk",
      "Kódoló–dekódoló pár"
     ],
     0,
     "A skipek viszik tovább a bemenetet, ezért a mélyebb hálózat nem lesz rosszabb."
    ],
    [
     "Melyik alapötlet kapcsolódik az LSTM-hez és a GRU-hoz?",
     [
      "Memória és kapuk, hogy emlékezzünk a hosszú mondat korábbi szavaira",
      "Szűrők csúsztatása",
      "Szakértők útválasztása",
      "Pooling"
     ],
     0,
     "A kapuk döntik el, mit tartson meg a hálózat a korábbi szavakból."
    ],
    [
     "Mit látott a videó szerint a CNN a macskában?",
     [
      "Egy 196 608 számú listát",
      "Egy élképet, és cirmosnak (tabby) mondta",
      "A cat szót mint a 3797. sort",
      "Egy folytatást: „on the floor, and…”"
     ],
     1,
     "Az MLP számára a macska 196 608 szám volt, a CNN élképet látott, és tabbynek hívta."
    ],
    [
     "Mi a szóbeágyazás szerint a „cat” szó?",
     [
      "Egy kép",
      "Egy tábla 3797. sora",
      "Egy szűrő",
      "Egy kapu"
     ],
     1,
     "A szóbeágyazás a cat tokent egy tanult tábla egy sorára képezi."
    ],
    [
     "Mi a következő videó témája?",
     [
      "Még több RNN",
      "Multimodális mélytanulás: képek, hang és szöveg egy modellben",
      "Csak a GPT-4",
      "Kvantumszámítás"
     ],
     1,
     "A multimodális videó a 17. architektúránál folytatódik, 13 további architektúrával."
    ]
   ]
  }
 ],
 "flash": [
  [
   "Perceptron (1958)",
   "Egyetlen mesterséges neuron: súlyozott összeg és lépcsőfüggvény. Egyetlen egyenes.",
   "perc"
  ],
  [
   "Súly (weight)",
   "Szorzó minden bemenetnél. A tanítás ezeket módosítja.",
   "perc"
  ],
  [
   "Torzítás (bias)",
   "Plusz szám, amelyet a súlyozott összeghez adunk.",
   "perc"
  ],
  [
   "Súlyozott összeg",
   "x₁·w₁ + x₂·w₂ + b. A neuron lineáris része.",
   "perc"
  ],
  [
   "Aktivációs függvény",
   "Az összeget a neuron válaszává alakítja. A nemlineáris rész.",
   "akt"
  ],
  [
   "Lépcsőfüggvény (step)",
   "Nulla fölött igen, különben nem. Mindenhol lapos, ezért tanításra nem jó.",
   "akt"
  ],
  [
   "Szigmoid",
   "Sima lépcső 0 és 1 között.",
   "akt"
  ],
  [
   "tanh",
   "S alakú függvény −1 és 1 között.",
   "akt"
  ],
  [
   "ReLU",
   "A pozitív számot megtartja, a negatívat nullára cseréli. Törés nullánál.",
   "akt"
  ],
  [
   "Veszteség (loss)",
   "Egyetlen szám arról, mennyire hibásak a válaszok.",
   "back"
  ],
  [
   "Visszaterjesztés (1986)",
   "A hibát visszafelé küldi, és kiszámolja minden súly gradiensét.",
   "back"
  ],
  [
   "Gradiens",
   "Mennyivel nő a veszteség, ha a súly egy kicsit nő.",
   "back"
  ],
  [
   "Gradiensereszkedés",
   "Súly = súly − tanulási ráta × gradiens, lépésről lépésre.",
   "back"
  ],
  [
   "Tanulási ráta (learning rate)",
   "Megszabja, milyen messzire lép egy súly egy lépésben.",
   "back"
  ],
  [
   "XOR",
   "Pontosan az egyik bemenet 1. Egyetlen egyenes nem tudja megoldani.",
   "xor"
  ],
  [
   "MLP (1986)",
   "Többrétegű perceptron: rejtett réteg(ek) nemlineáris aktivációval.",
   "xor"
  ],
  [
   "Rejtett réteg (hidden layer)",
   "A bemenet és a kimenet közötti neuronréteg.",
   "xor"
  ],
  [
   "Teljesen kapcsolt (fully connected)",
   "Minden neuron össze van kötve a következő réteg minden neuronjával.",
   "xor"
  ],
  [
   "Pixel, RGB, tenzor",
   "A kép apró négyzetek rácsa, pixelenként piros, zöld, kék (0–255). A tenzor a számok tömbje, pl. 3×256×256.",
   "pix"
  ],
  [
   "CNN (1998)",
   "Konvolúciós háló: kis szűrők csúsznak végig a képen.",
   "cnn"
  ],
  [
   "Szűrő (filter)",
   "Kis súlyablak (pl. 3×3), amely egy mintázatot keres a képen.",
   "cnn"
  ],
  [
   "Súlymegosztás (weight sharing)",
   "Ugyanazok a szűrősúlyok néznek minden helyet, ezért kevés súly kell.",
   "cnn"
  ],
  [
   "Konvolúció",
   "A szűrő csúsztatása a képen: szorzás, összeadás, eredmény az élképbe.",
   "cnn"
  ],
  [
   "Max pool",
   "2×2-es foltonként csak a legnagyobb számot tartja meg, így a térkép zsugorodik.",
   "cnn"
  ],
  [
   "Kilapítás (flatten)",
   "A térképeket egyetlen hosszú számlistává fűzi a teljesen kapcsolt réteghez.",
   "cnn"
  ],
  [
   "AlexNet (2012)",
   "Megnyerte az ImageNetet: 15,3% hiba a második legjobb 26,2%-a ellen.",
   "cnn"
  ],
  [
   "Degradációs probléma",
   "Egy bizonyos mélység után több réteg rosszabb hálót ad.",
   "res"
  ],
  [
   "ResNet (2015)",
   "Skip-kapcsolatokkal a blokk kimenete f(x) + x. Akár 152 réteg.",
   "res"
  ],
  [
   "Skip-kapcsolat, reziduális",
   "A bemenetet körbevezeti a rétegeken, a blokk csak a szerkesztést (residual) tanulja.",
   "res"
  ],
  [
   "Elhalványuló gradiens",
   "A gradiens rétegenként vagy szavanként 1 alatti tényezővel szorzódva eltűnik.",
   "res"
  ],
  [
   "Token",
   "Egy szó vagy szódarab, amelynek azonosítót adunk.",
   "emb"
  ],
  [
   "Szóbeágyazás (word2vec, 2013)",
   "Minden tokenhez egy tanult vektor, a hasonló szavaké hasonló.",
   "emb"
  ],
  [
   "king − man + woman",
   "A legközelebbi vektor a queen (0,71).",
   "emb"
  ],
  [
   "RNN (1990)",
   "Szavanként olvas, és fix méretű emléket (rejtett állapot) ír újra.",
   "rnn"
  ],
  [
   "Rejtett állapot (hidden state)",
   "Az RNN emléke: rövid számlista, a videóban 32 szám.",
   "rnn"
  ],
  [
   "Nyelvi modell",
   "A következő szót jósolja meg.",
   "rnn"
  ],
  [
   "LSTM (1997)",
   "Rövid és hosszú távú memória, három kapu. Szerkeszt, nem ír újra.",
   "lstm"
  ],
  [
   "Kapu (gate)",
   "0 és 1 közötti tárcsa: mennyit enged át.",
   "lstm"
  ],
  [
   "Felejtőkapu / bemeneti kapu / kimeneti kapu",
   "Mit dobjon el, mit írjon be, mit olvasson ki a hosszú távú memóriából.",
   "lstm"
  ],
  [
   "GRU (2014)",
   "Egy emlék, két kapu: frissítő és visszaállító. Körülbelül egynegyeddel kevesebb súly.",
   "lstm"
  ],
  [
   "Seq2seq (2014)",
   "Két RNN: a kódoló egy vektorba sűríti a mondatot, a dekódoló abból ír újat.",
   "s2s"
  ],
  [
   "Kódoló / dekódoló",
   "A kódoló olvas, a dekódoló ír.",
   "s2s"
  ],
  [
   "BLEU",
   "Szabványos pontszám a fordítás és az emberi fordítás egyezéséről.",
   "s2s"
  ],
  [
   "Szűk keresztmetszet (bottleneck)",
   "Az egyetlen fix méretű vektor, amelyen át a dekódoló mindent tud.",
   "s2s"
  ],
  [
   "Figyelem (attention, 2014)",
   "Minden emlék megmarad, és a dekódoló súlyozva néz vissza rájuk.",
   "att"
  ],
  [
   "Figyelemsúlyok",
   "A softmax által adott, 1-re összeadódó súlyok, minden szóhoz frissen számolva.",
   "att"
  ],
  [
   "Kontextus (C)",
   "Az emlékek figyelemsúlyokkal vett súlyozott összege.",
   "att"
  ],
  [
   "Softmax",
   "A pontszámokat 1-re összeadódó súlyokká alakítja.",
   "att"
  ],
  [
   "Keresztfigyelem (cross-attention)",
   "A néző szó az egyik mondatból, a megnézett szavak a másikból jönnek.",
   "att"
  ],
  [
   "Önfigyelem (self-attention)",
   "Egy mondat szavai néznek egymásra.",
   "self"
  ],
  [
   "Query, key, value",
   "Mit keresek, mi van nálam, mit adok át. Mindegyiknek saját tanult rétege van.",
   "self"
  ],
  [
   "Többfejű figyelem",
   "Több fej egymás mellett, mindegyik más kapcsolatot követ (GPT-2: 12 fej).",
   "self"
  ],
  [
   "Transformer (2017)",
   "Figyelem plusz MLP egymásra rakva, RNN nélkül. Minden szó egyszerre halad át.",
   "tf"
  ],
  [
   "Pozíció (positional)",
   "Minden szóhoz hozzáadják a helyét, hogy a szórend számítson.",
   "tf"
  ],
  [
   "Add & norm",
   "Skip (összeadás) és norm lépés, amely a számokat egyenletesen tartja.",
   "tf"
  ],
  [
   "Feed-forward hálózat",
   "A Transformer-blokkban a kis MLP, minden szó egyedül gondolkodik vele.",
   "tf"
  ],
  [
   "Előtanítás és finomhangolás",
   "Előbb sima szövegen tanítunk, aztán a feladatra adaptáljuk.",
   "tf"
  ],
  [
   "BERT (2018)",
   "Csak kódoló, kétirányú figyelem, kitöltős játék. Érteni tud, írni nem.",
   "bert"
  ],
  [
   "CLS token",
   "A BERT speciális első tokenje, amelynek vektora az egész mondatot összegyűjti.",
   "bert"
  ],
  [
   "GPT (2018–2020)",
   "Csak dekódoló, a következő szó jóslása. Ír.",
   "gpt"
  ],
  [
   "Okozati maszk (causal mask)",
   "Minden szó csak visszafelé néz, az átló fölötti rész kiszürkítve.",
   "gpt"
  ],
  [
   "Szakértők keveréke (MoE)",
   "Az MLP helyett nyolc szakértő és egy útválasztó, szavanként kettő fut.",
   "moe"
  ],
  [
   "Útválasztó (router)",
   "Pontozza a szakértőket, és a legjobb kettőnek küldi a szót.",
   "moe"
  ],
  [
   "Mixtral (2023)",
   "Nyílt MoE-modell: 47 milliárd súly elérhető, 13 milliárdot használ szavanként.",
   "moe"
  ],
  [
   "KV-cache",
   "Az eddigi szavak kulcsainak és értékeinek tára: tokenenként nő.",
   "mamba"
  ],
  [
   "Mamba (2023)",
   "Fix méretű emlék, amelyből minden szó maga dönti el, mennyit tart meg. Párhuzamosan tanítható.",
   "mamba"
  ],
  [
   "Jamba (2024)",
   "Minden hét Mamba-rétegre egy figyelmi réteg, szakértőkkel, 256 000 tokenig.",
   "mamba"
  ]
 ],
 "timeline": [
  [
   "1958",
   "Perceptron",
   "Rosenblatt egyetlen neuronja, képek megkülönböztetésére, IBM 704 gépen.",
   "perc"
  ],
  [
   "1986",
   "Visszaterjesztés és MLP",
   "A hibát visszaviszik minden súlyhoz, a rejtett réteg megoldja az XOR-t.",
   "back"
  ],
  [
   "1990",
   "RNN",
   "Szavanként olvas, fix méretű emléket ír újra.",
   "rnn"
  ],
  [
   "1991",
   "Szakértők és kapu",
   "A szakértők keveréke ötlete, a MoE gyökere.",
   "moe"
  ],
  [
   "1997",
   "LSTM",
   "Hosszú távú memória és három kapu.",
   "lstm"
  ],
  [
   "1998",
   "CNN",
   "Kis szűrők a képen, naponta több millió bankcsekket olvasott.",
   "cnn"
  ],
  [
   "2012",
   "AlexNet",
   "ImageNet: 15,3% hiba a második 26,2%-a ellen.",
   "cnn"
  ],
  [
   "2013",
   "Szóbeágyazás (word2vec)",
   "Szavak mint hasonlóságot hordozó vektorok.",
   "emb"
  ],
  [
   "2014",
   "GRU, seq2seq és figyelem",
   "Egyszerűbb kapus RNN; kódoló–dekódoló fordító (34,8 BLEU); Bahdanau figyelme.",
   "s2s"
  ],
  [
   "2015",
   "ResNet",
   "Skip-kapcsolatok, akár 152 réteg, nyeri az ImageNetet.",
   "res"
  ],
  [
   "2016",
   "Google Translate figyelemmel",
   "A 2016-os rendszer is használta a figyelmet.",
   "att"
  ],
  [
   "2017",
   "Transformer",
   "Attention Is All You Need: RNN nélkül, minden szó egyszerre; a szakértők keverékét Shazeer és társai tették óriásivá.",
   "tf"
  ],
  [
   "2018",
   "BERT és az első GPT",
   "Kódoló kitöltős játékkal, 11 feladaton rekord; az első GPT néhány hónappal a BERT előtt.",
   "bert"
  ],
  [
   "2019",
   "GPT-2, BERT a keresésben",
   "Egy rendszer sok feladatra, a nyelv leírja a feladatot; a Google keresése a BERT-et használja.",
   "gpt"
  ],
  [
   "2020",
   "GPT-3",
   "Nincs finomhangolás: a feladat és a példák szövegként. Google Translate Transformer-kódolóval.",
   "gpt"
  ],
  [
   "2023",
   "Mixtral és Mamba",
   "Nyílt MoE-modell; fix emlékű, párhuzamosan tanítható Mamba.",
   "mamba"
  ],
  [
   "2024",
   "Jamba (a videó szerint)",
   "Egy figyelmi réteg minden hét Mamba-rétegre, 256 000 tokenig.",
   "mamba"
  ]
 ]
};

/* ---- ábrák (a videó narrációja alapján rekonstruálva) ---- */
window.DL_LOCALES.hu.ui.fig = {"label": "{n}. ábra", "recon": "Rekonstrukció a videó alapján ({t})", "illus": "Szemléltető értékek", "calc": "Az alkalmazás számolta a videó adataiból", "approx": "Közelítő értékek, ahogy a narrátor mondja", "play": "▶ Lejátszás", "pause": "⏸ Szünet", "step": "Következő kocka", "watch": "Megnézem a videóban ▶ {t}"};
window.DL_LOCALES.hu.ui.vid = {"section": "Videórészlet: {a}–{b}", "open": "megnyitás a YouTube-on ↗", "embed": "▶ A részlet lejátszása itt", "embedNote": "A lejátszó csak kattintásra töltődik be a youtube-nocookie.com-ról."};
window.DL_LOCALES.hu.ui.about = {"title": "Névjegy és forrás", "body": "Ez a tananyag {channel} „{title}” című videóját követi. Az ábrákat SVG-ként újrarajzoltuk; a videóból egyetlen képkocka sincs benne. Minden ábra a videó azon pontjára mutat, ahonnan származik.", "link": "A videó megnézése", "note": "Ez az alkalmazás független tanulási segédlet, nem kapcsolódik a videó szerzőjéhez."};
window.DL_LOCALES.hu.figs = {
"mapQ": { "cap": "Hat kérdés, tizenhat állomás", "ex": "A videó ezzel a térképpel indul: hat kérdés, mindegyikre néhány modell felel. A perceptron és az MLP példákból tanul, a CNN és a ResNet képeket kezel, a beágyazásoktól a GRU-ig mondatokat, a seq2seq és a figyelem fordít, a Transformer, a BERT és a GPT felskálázza, a szakértők keveréke és a Mamba pedig nagyobbá és hosszabbá teszi.",
  "l": {"emb": "beágyazások", "att": "figyelem", "self": "önfigyelem", "moe": "szakértők keveréke", "q1": "Hogyan tanulhat egy gép példákból?", "q2": "Hogyan láthat egy képet?", "q3": "Hogyan olvashat egy mondatot?", "q4": "Hogyan fordíthat?", "q5": "Hogyan skálázható fel?", "q6": "Hogyan lehet nagyobb és hosszabb?"} },
"key": { "cap": "Hogyan olvasd az ábrákat, és a két bemenet", "ex": "A videó minden hálózatot ugyanazzal a jelöléssel rajzol. A türkiz doboz tanult réteg: a tanítás a súlyait változtatja. A rózsaszín dobozban nincs súly, ilyen az összegzés vagy a lépcsőfüggvény. A nyíl egy vektort (számok listáját) visz, és ahol egy vonal egy pöttyel elágazik, ott másolat készül. Minden hálózat vagy a macskás fotót nézi, vagy a mondatot olvassa.",
  "l": {"legend": "Jelmagyarázat", "layer": "réteg", "learnTxt": "tanult réteg (a tanítás a súlyait változtatja)", "opTxt": "nincs súly (pl. összeg, lépcső)", "vecTxt": "nyíl = vektor, számok listája", "copyTxt": "pötty = másolat készül", "inputs": "A két bemenet, amit követünk", "photo": "a macskás fotó (ikon)", "sentence": "a mondat"} },
"percDiag": { "cap": "A perceptron: súlyok, eltolás, összeg és lépcső", "ex": "A két bemenetet a saját súlyával szorozzuk; a szorzatok és az eltolás (bias) összeadva adják a súlyozott összeget. A lépcsőfüggvény ebből választ csinál: nulla fölött igen. A videó betanított értékeivel (3,1, 3,1, −4,9) az (1,1) pont 1,3-at ad, tehát a válasz igen.",
  "l": {"weights": "súlyok (tanult)", "sum": "súlyozott összeg", "step": "lépcsőfüggvény", "out": "igen / nem", "yes": "igen"} },
"andLine": { "cap": "A perceptron lépésről lépésre megtanulja az ÉS-t", "ex": "A videó tanítása a négy ÉS-példán, itt a videó beállításaival újraszámolva (kezdet w₁ = 1, w₂ = 0, b = 0, tanulási ráta 1, szigmoid és keresztentrópia). 4 lépés után még egy példa hibás, 13 után egy sem, 100 lépés után pedig a vonal 3,1·x₁ + 3,1·x₂ − 4,9 = 0, a veszteség 0,14. A satírozott oldalon mond igent.",
  "l": {"q": "ÉS: csak akkor igen, ha mindkét bemenet 1", "line": "satírozott oldal: itt mond igent a perceptron", "step": "{s}. lépés", "loss": "veszteség {v}", "mist": "hibák: {m}"} },
"actCurves": { "cap": "A négy aktivációs függvény", "ex": "A lépcső 0-ról 1-re ugrik, máshol lapos, ezért nincs gradiens, amit követni lehetne. A szigmoid sima lépcső 0 és 1 között, a tanh ugyanez az S alak −1 és 1 között, a ReLU pedig megtartja a pozitív számokat, a negatívakat nullára vágja.",
  "l": {"wsum": "súlyozott összeg", "act": "aktiváció", "lin": "egyenes vonal", "nonlin": "meghajlítja", "perc": "a perceptron", "stepF": "0 vagy 1", "r01": "ugrik, nincs meredeksége", "r0to1": "0 és 1 között", "rm1": "−1 és 1 között", "relu": "a negatívból 0 lesz"} },
"backGraph": { "cap": "Egy tanítási lépés: előre, vissza, frissítés", "ex": "Előre: a súlyokból összeg lesz, a szigmoidból valószínűség, a veszteség (bináris keresztentrópia) pedig 0,75 a kezdő w₁ = 1, w₂ = 0, b = 0 tippnél. A loss.backward visszaküldi a hibát, és minden súly gradiensét kiszámolja; itt mindhárom pozitív. Az opt.step minden súlyt lejjebb visz a lejtőn: 1-es tanulási rátával w₁ 1-ről 0,88-ra változik.",
  "l": {"fwd": "előre: kiszámolja a tippet", "bwd": "vissza: a loss.backward() megtalálja a gradienseket", "grad": "gradiensek", "loss": "veszteség", "err": "mennyire téved", "rule": "w ← w − tanulási ráta × gradiens", "lr": "tanulási ráta = 1", "first": "az első lépés után:"} },
"lossCurve": { "cap": "A veszteség csökken 100 gradiens-lépés alatt (ÉS)", "ex": "Ezt a görbét a böngésződ számolja újra a videó beállításával: ÉS-feladat, kezdősúlyok 1, 0, 0, tanulási ráta 1. 0,75-ről indul és 0,14-en ér véget, mint a videóban; a szaggatott vonal azt a lépést jelöli, amelytől mind a négy pont jó (a videóban a 13. lépés).",
  "l": {"allOk": "{s}. lépéstől mind a 4 pont jó", "x": "lépések", "y": "veszteség"} },
"xorLines": { "cap": "XOR: egyetlen egyenes sem jó", "ex": "Az XOR két „igen” pontja átellenes sarkokban ül. Az animáció egy egyenest söpör végig a négyzeten: bárhogy fordul, legalább egy pont rossz oldalra kerül (szaggatott gyűrű). Ezért ragad le egyetlen perceptron vesztesége XOR-on 0,69-nél.",
  "l": {"try": "Egy egyenes minden szöget és helyet kipróbál…", "wrong": "rossz pontok: {w}", "min": "Bármely egyenes: legalább 1 rossz pont.", "legend": "zöld = igent kell mondania, piros = nemet"} },
"mlpXor": { "cap": "Egy MLP megoldja a XOR-t", "ex": "Egyetlen perceptron nem tud egy vonalat húzni a XOR-hoz, ezért a videó rejtett réteget ad hozzá: 2 bemenet, 4 rejtett neuron tanh-val, 1 kimenet. Minden rejtett neuron saját vonalat húz, a kimenet ezeket kombinálja. A négy rejtett érték a betanított hálóé a (0, 1) bemenetre, a videóból.",
  "l": {"inL": "bemenetek", "hid": "4 rejtett neuron", "act": "tanh", "out": "kimenet", "one": "1 kimeneti neuron", "two": "2 bemenet", "four": "rejtett értékek a (0, 1)-re", "sum": "XOR: mind a 4 helyes"} },
"catRegion": { "cap": "Egy nagyobb MLP macska alakú tartományt tanul meg", "ex": "A videó egy 2 → 64 → 64 → 1 hálót tanít 4000 ponton, amelyek egy macskaforma belsejében vagy kívül vannak. 2000 lépés után a veszteség 0,004, a pontok 99,5%-a helyes: 4000-ből 21 hibás. A pöttyök szemléltetők, a számok a videóból valók.",
  "l": {"net": "háló 2 → 64 → 64 → 1", "pts": "4000 pont: a macskán belül vagy kívül", "right": "a pontokból helyes", "wrong": "4000-ből 21 hibás", "stepTxt": "2000 lépés után, veszteség 0,004"} },
"pixGrid": { "cap": "A macskás fotó pixelekként és három színrácsként", "ex": "A gépnek a fotó egy 256 × 256-os pixelrács; itt egy apró, 16 × 16-os változat helyettesíti. Minden pixel három szám: mennyi vörös, zöld és kék fényt kell keverni; a videó narancs szőrpixele 198, 137, 71. A három rács egymásra rakva egy 3 × 256 × 256 alakú tenzor, minden szám 0 és 1 közé skálázva.",
  "l": {"photo": "fotó (szemléltetés: 16 × 16 a 256 × 256 helyett)", "pixel": "egy szőrpixel", "tensor": "tenzor 3 × 256 × 256", "scale": "minden szám 0…1 közé skálázva"} },
"flatten": { "cap": "A fotó kilapítása az MLP-nek", "ex": "Az MLP egyetlen lapos listát kap, ezért a pixelsorokat egymás után fűzzük: 196 608 szám. Ha ezt egy 1000 neuronos első réteghez kötjük, 196 608 × 1000 súly és 1000 eltolás kell: már az első rétegben több mint 196 millió súly.",
  "l": {"numbers": "szám egy listában", "neurons": "neuron", "total": "= 196 609 000 súly", "first": "…csak az első rétegben"} },
"shift": { "cap": "Toljuk el a macskát 8 pixellel: a bemenetek harmada megváltozik", "ex": "Ha a macska 8 pixellel jobbra megy, az MLP bemeneteinek 34%-a megváltozik (a videó adata). Minden bemenetnek saját súlya van, így amit az MLP a macskáról egy helyen megtanult, az nem viszi át máshová. Hogy a csíkban mely cellák változnak, az csak szemléltetés.",
  "l": {"before": "bemenetek előtte (a lapos lista egy rövid szakasza)", "after": "a macska 8 pixeles eltolása után (piros jel = változott)", "changed": "a bemenetek 34%-a megváltozik", "why": "Minden bemenetnek saját súlya van, így az MLP-nek ez egy új kép."} },
"convSlide": { "cap": "Egy 3×3-as szűrő végigcsúszik a képen", "ex": "A szűrő kilenc pixelre ül rá, mindegyiket megszorozza a saját súlyával, összeadja őket, és ezt az egy számot beírja az élképbe; aztán egy pixellel arrébb csúszik. Ugyanaz a kilenc súly néz meg minden helyet (súlymegosztás). A 8×8-as kép és a szűrő értékei szemléltetés; a csúszást írja le a narrátor.",
  "l": {"image": "kép (1 = világos)", "filter": "szűrő (9 súly)", "map": "élkép", "sum": "{r}. sor, {c}. oszlop: 9 szorzat összege = {v}", "each": "minden párt összeszoroz", "add": "majd mind a 9-et összeadja", "conv2d": "egy Conv2d szűrő"} },
"cnnPipe": { "cap": "Egy CNN a fotótól a címkéig", "ex": "Egy blokk: konvolúció, ReLU és max pool; a pool minden 2×2-es foltból a legnagyobb számot tartja meg, így 256×256-ból 128×128 lesz. A blokk ismétlődik, a térképek kisebbek és többen lesznek, míg 256 darab 8×8-as marad. Kilapítva ez 16 384 szám, amiből egy teljesen kapcsolt réteg címkét csinál: a videó CNN-je 0,63-mal tabbynak (cirmosnak) mondta a macskánkat.",
  "l": {"conv": "konvolúció", "pool": "max pool", "flat": "kilapítás", "fc": "teljesen összekötött", "label": "címke", "block": "egy blokk, 5-ször ismételve", "maps": "{n} térkép", "list": "egy hosszú lista", "labels": "{n} címke"} },
"hier": { "cap": "Minden blokk szélesebb foltot lát", "ex": "Egy kilencpixeles szűrő nem látja az egész macskát, de minden blokk az előző blokk térképeit szűri, és a poolok összezsugorították azokat. Így a blokkok egyre szélesebb foltokat látnak: éleket, aztán textúrákat, például szőrt, aztán részeket, mint a szem és a fül, végül egy macskát.",
  "l": {"edges": "élek", "textures": "textúrák (szőr)", "parts": "részek (szem, fül)", "cat": "egy macska", "wider": "mélyebb blokk → a fotó szélesebb foltja"} },
"resBlock": { "cap": "Egy reziduális blokk: F(x) + x", "ex": "A blokk két súlyrétege F(x)-et számol, a skip-kapcsolat pedig körülöttük viszi az x bemenetet, így a blokk kimenete F(x) + x. Ha a blokk változatlanul akarja hagyni a bemenetét, csak F(x) = 0-t kell megtanulnia, ami könnyű. Skip nélkül a rétegeknek pontosan x-et kellene kiszámolniuk.",
  "l": {"wl": "súlyréteg", "skip": "kihagyás: az x megkerüli", "edit": "javítás,", "resid": "nem újraírás", "zero": "Ha semmit sem kell változtatni, a blokknak csak F(x) = 0-t kell megtanulnia."} },
"vanish": { "cap": "Elhaló gradiens, és az egyenes út a skip mentén", "ex": "A visszaterjesztés rétegenként egy tényezővel szoroz (láncszabály), és ezek a tényezők gyakran egynél kisebbek. Az animáció az utolsó rétegtől küldi vissza a gradienst: a sima veremben rétegről rétegre zsugorodik, így az első rétegek alig tanulnak. A skipek mentén egyenesen lefolyik. A 0,7-es tényező csak szemléltetés.",
  "l": {"plain": "sima verem: gradiens × 0,7 rétegenként (szemléltetés)", "skip": "skipekkel: egyenes út, semmi sem halványul", "first": "első réteg", "last": "utolsó réteg", "note": "Az impulzus az utolsó rétegtől halad vissza az elsőig."} },
"tokens": { "cap": "Szövegből tokenek, tokenekből azonosítók", "ex": "A szöveget tokenekre vágjuk (egy szó vagy annak egy darabja), és minden token kap egy azonosítót a GPT-2 50 257 elemű listájából: a The 464, a cat 3797, a pont 13. Az azonosító önmagában semmit sem jelent: a számegyenesen a cat (3797) közelebb van a carhoz (1097), mint a kittenhez (42 143).",
  "l": {"tokens": "tokenek", "ids": "azonosítók", "all": "összesen 50 257 azonosító", "note": "Az azonosító csak egy szám: a 3797 nincs közelebb a kittenhez, mint a carhoz."} },
"embMap": { "cap": "A hasonló szavak közeli vektorokat kapnak", "ex": "A szóbeágyazás minden tokennek tanult vektort ad, így a hasonló mondatokban használt szavak közel kerülnek egymáshoz. A videó térképén a cat szomszédai a cats, a kitten és a dog. A két hasonlóság a videó kódjából való (dog 0,55, mat 0,26); a helyek ezen a lapos vázlaton szemléltetők.",
  "l": {"per": "tokenenként egy sor szám", "rows": "50 257 sor × 768 szám a GPT-2-ben", "map": "a sorok egy térképre préselve", "near": "a cat környéke", "sim": "hasonlóság a cathez (a videó kódjából)"} },
"kingQueen": { "cap": "king − man + woman ≈ queen", "ex": "A beágyazási térben az irányoknak jelentése van. A videó a kingből kivonja a mant, hozzáadja a womant; az eredményhez legközelebbi szó a queen, 0,71-es hasonlósággal. A sík kép vázlat: a valódi vektorokban 768 szám van.",
  "l": {"slice": "a beágyazási tér egy szelete (vázlat)", "mf": "man → woman", "sum": "king − man + woman", "q": "legközelebbi szó: queen", "sketch": "a helyzetek vázlatosak; a 0,71 a videóból való"} },
"rnnUnroll": { "cap": "Az RNN kiterítve a „the cat sat on the mat” mondaton", "ex": "Ugyanaz a cella ugyanazokkal a W és U súlyokkal szavanként olvas, és a H memóriáját minden szó után újraírja. Minden memóriára egy kis kimeneti réteg tehető, amely a következő szó jóslására tanítható: a „the cat sat on the” után mat-ot kell mondania. A memória mérete bármilyen hosszú mondatnál ugyanaz (a videóban 32 szám).",
  "l": {"out": "tipp", "mem": "memória h", "same": "ugyanaz a cella", "pred": "egy cella, ugyanazok a súlyok, szóról szóra olvas; a h memória 32 szám"} },
"rnnGrad": { "cap": "A gradiens elhal, ahogy 50 szón át visszafelé halad", "ex": "A videó tesztje egy kitalált 50 szavas mondaton: az utolsó memóriától visszaküldött gradiens az 50. szónál kb. 2, a 40.-nél kb. egy ezred, a 20.-nál néhány milliárdod, az 1. szónál pedig kevesebb egy tízbilliomodnál. Figyeld a logaritmikus tengelyt: minden rácsvonal ezerszer kisebb.",
  "l": {"word": "szó", "gl": "gradiens", "t0": "1", "t3": "10⁻³", "t6": "10⁻⁶", "t9": "10⁻⁹", "t12": "10⁻¹²", "title": "Az RNN felejt", "v40": "≈ egy ezred", "v20": "néhány milliárdod", "v1": "< egy tízbilliomod", "chain": "minden visszalépés egy 1-nél kisebb számmal szoroz"} },
"lstmCell": { "cap": "Az LSTM-cella belülről", "ex": "A hosszú távú memória, c (zöld) egyenesen fut végig a tetején, és csak szorozzák (felejtőkapu) és hozzáadnak (bemeneti kapu × új memória): javítás, nem újraírás. Négy tanult réteg olvassa az x szót és a h rövid távú memóriát (kék): három szigmoid kapu és a tanh új memória réteg. A kimeneti kapu a hosszú távú memóriából olvassa ki az új rövid távú memóriát.",
  "l": {"long": "hosszú távú memória, c: csak × és +", "f": "felejtőkapu", "i": "bemeneti kapu", "c": "új emlék", "o": "kimeneti kapu", "short": "rövid távú memória, h", "word": "a szó"} },
"gruCell": { "cap": "A GRU-cella belülről", "ex": "A GRU egyetlen h memóriát és két kaput tart. A z frissítőkapu dönti el, mennyit változtasson: h ← (1 − z)·h + z·ĥ, így ahol z alacsony marad, a régi memória egyenesen átmegy, ez a GRU rövidítése. Az r visszaállító kapu dönti el, mennyi kerül a múltból az ĥ új tippbe.",
  "l": {"blend": "frissítés: mennyit változtasson", "z": "frissítés", "r": "visszaállítás", "cand": "új tipp ĥ", "one": "egy memória", "word": "a szó"} },
"s2sFig": { "cap": "Seq2seq: egy RNN olvas, egy másik ír", "ex": "A kódoló elolvassa az angol mondatot, és az utolsó memóriája egyetlen, 128 számból álló vektorba sűrűsödik. A dekódoló ebből a vektorból indul, és szavanként írja a franciát, minden szót visszaadva magának, míg ki nem írja a mondatvége-tokent.",
  "l": {"enc": "kódoló (RNN) olvassa az angolt", "vec": "egy vektor", "dec": "dekódoló (RNN) írja a franciát", "feed": "minden kiírt szó visszamegy, hogy kiválassza a következőt", "bottle": "Minden, amit a dekódoló az angolról tud, ezen a 128 számon megy át: ez a szűk keresztmetszet."} },
"sentSpace": { "cap": "Mondatok a seq2seq vektorterében", "ex": "A cikk ábrája szerint az egyetlen vektorban az azonos jelentésű mondatok közel kerülnek egymáshoz, még ha a szavak sorrendje változik is. Az ellentétes jelentésű mondat messzire kerül. A helyek itt annak az ábrának a vázlatai.",
  "l": {"close": "azonos jelentés → közel", "far": "messze", "flip": "megfordított jelentésű mondat", "space": "a kódoló vektortere (vázlat)"} },
"attAlign": { "cap": "Hová néz egy-egy francia szó", "ex": "A videóban a valódi Marian fordító ezt írja: „Le chat était assis sur le tapis.” A figyelemmel a chat főleg a catre néz (0,70), az assis a satre (0,48), a tapis a matre (0,75); ezeket a párokat senki sem mondta meg a hálónak. Ezek a súlyok és a tapis sora a videóból valók, a többi árnyalat szemléltető.",
  "l": {"en": "angol szavak (ezekre néz)", "mem": "a kódoló memóriái", "looks": "hová néz a tapis", "note": "Minden sor összege 1. A Marian (angol → francia) egyik figyelemrétegéből."} },
"attStep": { "cap": "Egy figyelemlépés a „chat” írásakor", "ex": "A kódoló mind a nyolc memóriát (H1–H8) megtartja. Egy kis tanult pontozóréteg összeveti a dekódoló S állapotát minden H-val, a softmax pedig a pontokból egyre összegződő súlyokat csinál, főleg a catre. A memóriák súlyozott összege a C kontextus, ez a dekódoló bemenetéhez csatlakozik, és kijön a chat. Az oszlopmagasságok szemléltetők.",
  "l": {"w": "figyelemsúlyok", "score": "pontozóréteg (tanult): S-t veti össze minden H-val", "state": "dekódoló állapota", "wsum": "súlyozott összeg", "dec": "dekódoló", "note": "Minden francia szónál újra kiszámolódnak a súlyok és C."} },
"bleuLen": { "cap": "Fordítási minőség a mondathossz szerint (vázlat)", "ex": "Bahdanau és társai ábráján a sima kódoló–dekódoló kb. 20 szó felett szétesik: minél hosszabb a mondat, annál rosszabb a fordítás. Figyelemmel a folytonos vonal lapos marad. Ez csak az alak vázlata; a videó nem ad értékeket a görbékhez.",
  "l": {"att": "figyelemmel", "plain": "sima kódoló–dekódoló", "x": "mondathossz (szó)", "y": "fordítási minőség (BLEU)"} },
"qkv": { "cap": "Önfigyelem: az „it” lekérdezése találkozik a kulcsokkal", "ex": "Minden szó kap egy lekérdezést (mit keresek?), egy kulcsot (mi van nálam?) és egy értéket (mit adok át?). Az it lekérdezése valamit keres, ami fáradt lehet; a cat kulcsa azt mondja: állat. A videóban a GPT-2 figyelmének 0,84-e megy a catre, így főleg a cat értékét gyűjti be.",
  "l": {"query": "kérdés", "key": "kulcs", "value": "érték", "wt": "súly az it-től", "all": "= összesen 1", "mix": "az it kimenete: az értékek keveréke", "rest": "…", "qTxt": "mit keresek? (it: valami, ami fáradt lehet)", "kTxt": "mi van nálam? (cat: egy állat)", "vTxt": "mit adok tovább?"} },
"selfMatrix": { "cap": "Egy figyelemfej mátrixokkal", "ex": "Az X szavak három tanult rétegen mennek át, amelyek minden szónak lekérdezést, kulcsot és értéket adnak. A lekérdezések és kulcsok szorzata minden szópárra pontszámot ad; a GPT-2-ben egy maszk kiszürkíti a későbbi szavakat. A softmax minden sort súlyokká alakít, a súlyok pedig az értékeket keverik ki minden szó új számlistájává. A pontrács árnyalása szemléltetés.",
  "l": {"xs": "szavak × 768", "mask": "későbbi szavak maszkolva (GPT-2)", "out": "új szóvektorok", "note": "Minden szó számlistaként megy be, és azoknak a szavaknak a keverékeként jön ki, amelyekre nézett."} },
"heads": { "cap": "Többfejű figyelem: több kapcsolat egyszerre", "ex": "Egy fej a szavak egy keverékét készíti, így egyféle kapcsolatot követhet. Az it megértéséhez több kell: mire utal (a cat), mi volt közvetlenül előtte (because), és hol kezdődik a mondat (The). A GPT-2 minden blokkban 12 fejet futtat; mindegyik a tanítás során találja meg a saját feladatát, a kimeneteiket pedig összefűzik.",
  "l": {"head": "{n}. fej", "h1": "az it-et a cathez köti", "h2": "a közvetlenül előtte álló szó", "h3": "az első szó", "block": "GPT-2, 4. blokk: 12 fej (0–11)", "concat": "A fejek kimenetét összefűzzük, így az it mindhárom kapcsolatot hordozza."} },
"attGrad": { "cap": "Figyelemmel a gradiens nem halványul el", "ex": "A videó figyelemmel ismétli meg az 50 szavas próbát. Minden szó egy lépésre van a végétől, így az 1. szónál a gradiens kb. 0,08, nem pedig egy tízbilliomodnál kisebb. Piros: az RNN, zöld: a figyelem. A mért szavak közötti értékek interpoláltak.",
  "l": {"title": "gradiens szavanként", "att": "figyelem", "word": "{n}. szó", "t12": "10⁻¹²", "t6": "10⁻⁶", "axis": "log skála", "note": "A figyelem minden szót közvetlenül a véghez köt, így semminek sem kell 49 lépésen átjutnia."} },
"parallel": { "cap": "RNN szavanként, Transformer egyszerre", "ex": "Az RNN addig nem kezdhet egy szóba, amíg az előzővel nem végzett, ezért a GPU nagy része tétlenül áll. A Transformer elhagyja az RNN-t, így mind a hét token egyszerre megy át, várakozás nélkül.",
  "l": {"seq": "RNN: {s}. szó a 7-ből, a többi vár", "par": "Transformer: mind a 7 token egy menetben"} },
"posEnc": { "cap": "Miért adjuk hozzá a pozíciókat", "ex": "A figyelem önmagában nem törődik a szórenddel: a „The cat sat on the mat.” és a „The mat sat on the cat.” ugyanazokat a szavakat adja neki keverni, így minden szó ugyanúgy jönne ki. Ha minden szóhoz hozzáadjuk a helyét, a 2. helyen és a 6. helyen álló cat más számokról indul.",
  "l": {"noPos": "pozíciók nélkül", "withPos": "pozíciókkal", "same": "ugyanaz a szózsák → ugyanaz az eredmény", "diff": "más kezdőszámok → más eredmény", "sameWhy": "a figyelem ugyanazt a hat szót keveri", "diffWhy": "cat+2 ≠ cat+6"} },
"tfTower": { "cap": "A Transformer blokk alulról felfelé", "ex": "Ahogy a videó rajzolja: minden token beágyazása plusz egy pozíciókódolás kerül a blokkba. A többfejű figyelem összekeveri a szavakat, egy kihagyás visszaadja a bemenetet, egy normalizálás tartományban tartja a számokat; utána egy előrecsatolt háló minden szón külön dolgozik, megint kihagyással és normalizálással. A blokk N-szer ismétlődik, végül egy lineáris réteg és a softmax minden pozícióból tippet csinál a következő szóra.",
  "l": {"emb": "token-beágyazás", "pos": "pozíciókódolás", "mha": "többfejű figyelem", "ffn": "előrecsatolt háló", "norm": "normalizálás", "skip": "kihagyás", "lin": "lineáris", "out": "minden pozícióra: tipp a következő szóra"} },
"towers": { "cap": "A 2017-es Transformer két tornya", "ex": "A kódoló az egész angol mondatot olvassa, minden szó mindkét irányba néz. A dekódoló szavanként írja a franciát, csak a már kiírt szavakra néz vissza, és keresztfigyeléssel a kódolóra néz. Legfelül egy lineáris réteg és softmax tippeli meg a következő szót.",
  "l": {"enc": "kódoló", "dec": "dekódoló", "selfBoth": "önfigyelem (mindkét irányba)", "selfBack": "önfigyelem (csak vissza)", "cross": "keresztfigyelem", "ffn": "feed-forward (kis MLP)", "inEn": "angol szavak + pozíciók", "inFr": "eddigi francia + pozíciók", "crossArrow": "a kódoló kimenete", "next": "következő szó"} },
"bertMask": { "cap": "A BERT mindkét oldal alapján tölti ki a rést", "ex": "A BERT ezt olvassa: „The [MASK] sat on the mat and purred.”, és minden szó ránézhet a hiányra, előtte és utána is. A legjobb tippje a cat (0,35), utána a dog (0,17), 30 522 szóból. Ha az utolsó szót barkedre cseréljük, a válasz megfordul: dog 0,55, cat 0,06. Az ívek vastagsága szemléltető.",
  "l": {"top": "minden szó ránézhet a rejtett szóra, előtte és utána is", "purred": "…and purred.", "barked": "…and barked.", "vocab": "30 522 szó közül a legjobbak", "both": "Számít a hiány utáni szó: barkeddel dogot mond."} },
"bertHeads": { "cap": "A BERT finomhangolása: osztályozás és válaszadás", "ex": "A vélemények osztályozásához egyetlen kis réteg (768 → 2) olvassa a különleges első token, a [CLS] vektorát: „The cat hated this mat.” 0,998-cal negatív, „The cat loved this mat.” 0,999-cel pozitív. A kérdésekhez egy kis 768 → 2 réteg minden szót pontoz, mint a válasz lehetséges elejét és végét: „Where did the cat sit?” → on the mat, „Why?” → it was tired.",
  "l": {"clsTitle": "egy vélemény osztályozása", "blocks": "BERT, előtanítva: 12 blokk", "small": "egy kis új réteg", "n768": "768 szám", "cls": "osztályozás", "neg": "negatív", "pos": "pozitív", "qaTitle": "kérdés megválaszolása", "every": "768 → 2 minden szón", "qWhere": "Hol ült a macska? → on the mat", "qWhy": "Miért ült le? → it was tired", "start": "eleje", "end": "vége", "span": "válasz = legjobb eleje … legjobb vége"} },
"gptGen": { "cap": "A GPT szavanként ír", "ex": "„The cat sat on the” után a GPT-2 legjobb tippjei a floor (0,076), a bed (0,065) és a couch (0,054); a mat 0,004-et kap, és csak a 31. Mindig a legjobb szót véve és visszaadva így ír tovább: „floor, and the cat was still asleep”. A szavak alatti kis szám az a valószínűség, amellyel kiválasztotta őket.",
  "l": {"guesses": "legjobb tippek „The cat sat on the” után", "rank": "31. hely", "greedy": "generálás: mindig a legjobb szót veszi", "model": "GPT-2 (12 dekódoló blokk, visszanéző maszk)", "step": "{n}. szó: hozzáfűzi és visszaadja", "note": "Tanításkor minden sor tippjét egyszerre ellenőrzi; csak az írás megy szóról szóra."} },
"threeWays": { "cap": "Transformer, BERT, GPT: egy blokk, három felhasználás", "ex": "A videó összehasonlítása. Az eredeti Transformerben kódoló és dekódoló van, amelyeket keresztfigyelem köt össze, és fordításra készült. A BERT csak a kódolót tartja meg: az önfigyelem mindkét irányba néz, a tanítójátéka a hiánypótlás, ezért megértésre készült. A GPT csak a dekódolót tartja meg keresztfigyelem nélkül: az önfigyelem csak visszafelé néz, a játéka a következő szó kitalálása, ezért írásra készült.",
  "l": {"tfSub": "kódoló + dekódoló", "bertSub": "csak a kódoló", "gptSub": "csak a dekódoló", "enc": "kódoló", "dec": "dekódoló", "self": "önfigyelem", "cross": "keresztfigyelem", "ffn": "előrecsatolt", "crossTxt": "átnéz: egy mondat be, egy másik ki", "bothTxt": "mindkét irányba néz", "backTxt": "csak visszafelé néz", "gameB": "játék: hiánypótlás", "gameG": "játék: a következő szó kitalálása", "transl": "fordításra", "under": "megértésre", "write": "írásra", "uses": "keresés · vélemények osztályozása · kérdések megválaszolása"} },
"moeLayer": { "cap": "Szakértők keveréke: az útválasztó nyolcból kettőt választ", "ex": "A blokk MLP-je helyére nyolc szakértő és egy elosztó kerül. A The szónál az elosztó a 0. és a 7. szakértőt választja 0,52 és 0,48 súllyal; csak ez a kettő fut, a kimenetüket a súlyukkal szorozva összeadjuk. (A pontnál a 0. és a 2. volt, 0,51 és 0,49.) A sávok hossza szemléltető.",
  "l": {"router": "útválasztó", "expert": "{n}. szakértő", "out": "kimenet", "scores": "útválasztó pontjai", "weighted": "2 szakértő súlyozott összege"} },
"mixtral": { "cap": "Több súly, de minden szó csak egy részüket használja", "ex": "A videó kódjában a nyolc szakértőben 37,8 millió súly van, de minden szó csak kettőt futtat: 9,4 milliót. A Mixtral minden szónak 47 milliárd súlyt kínál, de 13 milliárdot használ; ez több mint negyede, mert minden szó a közös figyelemrétegeket is futtatja.",
  "l": {"mix": "Mixtral (2023)", "code": "a videó MoE-kódja", "bn": "milliárd", "mn": "millió", "legend": "szürke = minden elérhető súly · kék = amit egy szó ténylegesen használ"} },
"kvGrow": { "cap": "A GPT-2 KV-cache-e nő, a Mamba memóriája nem", "ex": "A GPT minden blokkban eltárolja az eddigi összes token kulcsát és értékét, tokenenként 18 432 számot. A Mamba fix méretű, 737 280 számos memóriát tart. A videó 2, 5, 9, 44, 145, 472 és 1000 tokenen lépked végig: 10 tokennél a GPT-2 gyorsítótára (184 320) a kisebb, 1000-nél már 18 432 000.",
  "l": {"gpt": "GPT-2 KV-cache", "mamba": "Mamba-memória (fix méret)", "gptVal": "{n} token × 18 432 = {v} szám", "mambaVal": "{v} szám, bármilyen hosszon", "tokens": "{n} token", "note": "A sávok hossza arányos; minden összeg token × 18 432, ahogy a videóban.", "mark": "10 token: {v}"} },
"mambaBlock": { "cap": "Egy Mamba-blokk", "ex": "Ahogy a videó rajzolja: az x bemenet kettéválik. A fő ágon egy lineáris réteg, egy négy token széles kis konvolúció, SiLU, majd a fix méretű memória jön, ahol minden szó beállítja, mennyit tartson meg: 0,5-nél a szó elhalványul, 1,0-nál megmarad. A másik ág (lineáris és SiLU) egy kapu, amely eldönti, mennyi jut ki. A blokk 24-szer ismétlődik; rétegenként a memória 1536 × 16 szám.",
  "l": {"lin": "lineáris", "conv": "konv.", "conv4": "4 token széles", "mem": "fix méretű memória", "memSub": "minden szó beállítja, mennyit tartson meg", "per": "memória rétegenként: 1536 × 16 szám", "gate": "kapu, mint az LSTM-é", "pass": "mennyi jut ki", "keep": "megtartási érték 6 lépésen át", "fade": "elhalványul", "stay": "megmarad"} },
"jamba": { "cap": "A Jamba keveri a kettőt", "ex": "Egy fix memória nem tud minden szót pontosan megőrizni, a Mamba pedig nem tud úgy visszanézni egy pontos korábbi szóra, mint a figyelem. Ezért az újabb modellek keverik őket. Egy Jamba blokkban (2024) nyolc réteg van, ebből egy figyelem (Transformer réteg) és hét Mamba, minden második rétegben szakértők keverékével; akár 256 000 token hosszú szöveget is kezel.",
  "l": {"mamba": "Mamba réteg", "mmoe": "Mamba + MoE réteg", "att": "Transformer réteg (figyelem)", "ratio": "l = 8, a : m = 1 : 7", "order": "egy Jamba blokk, fentről lefelé", "ctx": "akár 256 000 token", "note": "Hosszú szöveghez főleg Mamba, a pontos visszanézéshez egy kis figyelem."} },
"ideas": { "cap": "Néhány ötlet", "ex": "A videó záró táblázata: tizenhat modell, hat ötletből építve. A számok a térkép állomásai; minden ötletnél ott vannak a modellek, amelyek használják.",
  "l": {"i1": "rétegek aktivációval", "d1": "hogy görbéket is tanuljon, ne csak egyeneseket", "i2": "súlyokat megosztó szűrők", "d2": "hogy a kép bármely részén felismerjen egy mintát", "i3": "kihagyások", "d3": "hogy a több réteg segítsen, ne ártson", "i4": "kódoló és dekódoló", "d4": "hogy beolvasson egy mondatot, és abból másikat írjon", "i5": "memória és kapuk", "d5": "hogy egy hosszú mondatban emlékezzen a korábbi szavakra", "i6": "figyelem", "d6": "hogy a bemenet minden részét megnézze, és eldöntse, mi számít", "ex": "például", "att": "figyelem", "self": "önfigyelem", "moe": "szakértők keveréke"} },
"journey": { "cap": "Hogyan látta a macskánkat egy-egy modell", "ex": "Az MLP-nek a fotó 196 608 számból álló lista volt (az első három a narancs szőrpixel 198, 137, 71 értéke). A CNN élképet látott, és tabbynak nevezte. A szóbeágyazás a cat szót egy táblázat 3797. sorává tette, a GPT-2 pedig elolvasta a „The cat sat on the” részt, és azt írta: „floor, and the cat was still asleep”.",
  "l": {"mlp": "196 608 számból álló lista", "cnn": "élkép → „tabby”", "embName": "Beágyazás", "emb": "egy táblázat 3797. sora (768 szám)", "gpt": "folytatja a mondatot"} }
};
