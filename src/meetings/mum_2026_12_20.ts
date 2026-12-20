import type { Race } from "../data.ts";
import type { SheetMeeting } from "../lto.ts";

export const MEETING = {
  "venue": "MUMBAI (MUM)",
  "date": "Sunday 20 December 2026",
  "first": "01:00 PM",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 20 Dec 26.",
  "going": "Mumbai turf. Auto-built from the IndiaRace card; going is not independently verified.",
  "dayBest": "ENCINO",
  "dayBestRace": 6,
  "nextBest": "ROSARIO",
  "longshot": "WESTERN STAR",
  "irDayBest": "QUEENS COVENANT 9 (3)",
  "feature": "The Indian 1000 Guineas (Gr.1)"
};

export const races: Race[] = [
  {
    "no": 1,
    "official": 28,
    "name": "The Truefitt & Hill Trophy",
    "class": "Class 5 / Horses Rated 1 to 26, For Horses 4 years old and over",
    "dist": "1800m",
    "time": "01:00 PM",
    "purse": "₹500000",
    "record": "01 Mar 2009 DIEGO RIVERA 59 Kgs 1:47.51 Secs",
    "shape": "5-runner. Class 5 / Horses Rated 1 to 26, For Horses 4 years old and over",
    "similarRace": "IndiaRace: 1. MAGICAL STAR (1) 2. OKINAYUME (2) 3. SOUTH BEACH (4). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win MAGICAL STAR (1).",
    "irPick": "1. MAGICAL STAR (1) 2. OKINAYUME (2) 3. SOUTH BEACH (4)",
    "ourPick": "MAGICAL STAR (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 2,
        "name": "MAGICAL STAR",
        "age": "5y ch g",
        "pedigree": "Saamidd(GB) - Stage Of Dreams(GB)",
        "trainer": "P S Chouhan",
        "jockey": "A Sandesh",
        "wt": "60",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "26 / 23",
        "last5": "8-6-11-9-1-.",
        "tissue": "3/5",
        "rank": 1,
        "verdict": "Last: 20 Dec 26 MUM 1800M 1/5 beaten won at 90/100 off 23, 60kg. 0 days out. HCP 23. Latest work 14 Dec MUM: Magical Star (Dhebe), Sixty Four Square (Bhawani), 52 600/39 Former superior",
        "similar": "Nearest trip: 20 Dec 26 MUM 1800M Class 5, 1/5 beaten 0 vs MAGICAL STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1800m",
            "cls": "Class 5",
            "pos": "1",
            "field": "5",
            "beaten": "won",
            "wt": "60",
            "odds": "90/100",
            "winner": "MAGICAL STAR"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "9",
            "field": "15",
            "beaten": "9.5L",
            "wt": "51",
            "odds": "20",
            "winner": "RAINBOW CONNECTION"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "11",
            "field": "13",
            "beaten": "9.75L",
            "wt": "55",
            "odds": "15",
            "winner": "SAVAGE PEACOCK"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "6",
            "field": "6",
            "beaten": "26.75L",
            "wt": "53.5",
            "odds": "20",
            "winner": "AGE OF REASON"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Magical Star (Dhebe), Sixty Four Square (Bhawani), 52 600/39 Former superior"
          },
          {
            "date": "10 Dec",
            "venue": "MUM",
            "clock": "1600m inner sand (-5)",
            "note": "Magical Star (App), Break Point (Kritish), 1-55 1400/1-40, 1000/1-10, 800/57, 600/43 Former started & finished 2ls in front"
          },
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-13)",
            "note": "Magical Star (App), Juracan (Kaviraj), 1-02 800/50, 600/36 Pair shaped well"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Bezallel (Zervan), Magical Star (App), 1-07 800/53, 600/40 Former finished 3ls ahead"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 3,
        "name": "OKINAYUME",
        "age": "5y b g",
        "pedigree": "Dreamfield(GB) - Practicallyperfect",
        "trainer": "Subhag Singh",
        "jockey": "Sam James",
        "wt": "58",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "17 / 19",
        "last5": "6-2-2-2-4-.",
        "tissue": "8/5",
        "rank": 2,
        "verdict": "Last: 20 Dec 26 MUM 1800M 4/5 beaten 5.5 at 3 off 19, 58kg. 0 days out. HCP 18. Latest work 15 Nov PUN: Okinayume (Ramswarup) 1-04 800/50, 600/38 Pleased",
        "similar": "Nearest trip: 20 Dec 26 MUM 1800M Class 5, 4/5 beaten 5.5 vs MAGICAL STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1800m",
            "cls": "Class 5",
            "pos": "4",
            "field": "5",
            "beaten": "5.5L",
            "wt": "58",
            "odds": "3",
            "winner": "MAGICAL STAR"
          },
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "2",
            "field": "6",
            "beaten": "1.25L",
            "wt": "55",
            "odds": "17/4",
            "winner": "MARATHA ADMIRAL"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "2",
            "field": "7",
            "beaten": "5.75L",
            "wt": "57",
            "odds": "5/2",
            "winner": "ROYAL CHAMP"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "2",
            "field": "7",
            "beaten": "2.75L",
            "wt": "55",
            "odds": "20",
            "winner": "BEYOND STARS"
          }
        ],
        "work": [
          {
            "date": "15 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-11)",
            "note": "Okinayume (Ramswarup) 1-04 800/50, 600/38 Pleased"
          },
          {
            "date": "28 Jun",
            "venue": "PUN",
            "clock": "600m inner sand (-5)",
            "note": "Okinayume (Bhawani) 40 Unextended."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 1,
        "name": "REMY RED",
        "age": "8y ch g",
        "pedigree": "Varenar(FR) - Luminous One(IRE)",
        "trainer": "Shazaan Shah",
        "jockey": "S Siddharth",
        "wt": "54",
        "al": "2.5",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "14 / 11",
        "last5": "3-9-4-5-5-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 20 Dec 26 MUM 1800M 5/5 beaten 19 at 20 off 11, 54kg. 0 days out. 2.5kg claim. HCP -38. Latest work 14 Dec MUM: Sacred Flash (Zeeshan), Remy Red (App), 37 Pair urged & finished level",
        "similar": "Nearest trip: 20 Dec 26 MUM 1800M Class 5, 5/5 beaten 19 vs MAGICAL STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1800m",
            "cls": "Class 5",
            "pos": "5",
            "field": "5",
            "beaten": "19L",
            "wt": "54",
            "odds": "20",
            "winner": "MAGICAL STAR"
          },
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "5",
            "field": "7",
            "beaten": "12L",
            "wt": "54",
            "odds": "20",
            "winner": "G VALENTINO"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "4",
            "field": "7",
            "beaten": "9L",
            "wt": "57",
            "odds": "17/4",
            "winner": "ROYAL CHAMP"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "9",
            "field": "12",
            "beaten": "9.75L",
            "wt": "57",
            "odds": "6",
            "winner": "JAGGER"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "600m outer race grass (-8)",
            "note": "Sacred Flash (Zeeshan), Remy Red (App), 37 Pair urged & finished level"
          },
          {
            "date": "12 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Fang (Zeeshan), Remy Red (RB), 1-10 800/54, 600/40 Level jump, former finished 3ls ahead"
          },
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-8)",
            "note": "Cosmic Dash (Aditya), Remy Red (RB), 1-07 800/52, 600/40 Pair jumped out well & finished level"
          },
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-8)",
            "note": "Rambo (Dario Vargiu), Remy Red (Aditya), 1-22 1000/1-08, 800/53, 600/39 Former started 2ls behind & finished level"
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 4,
        "name": "SOUTH BEACH",
        "age": "4y ch f",
        "pedigree": "Sanus Per Aquam(IRE) - Constantina",
        "trainer": "M K Jadhav",
        "jockey": "N S Parmar",
        "wt": "54",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "14 / 11",
        "last5": "6-4-7-4-2-.",
        "tissue": "24/5",
        "rank": 3,
        "verdict": "Last: 20 Dec 26 MUM 1800M 2/5 beaten 1.25 at 11/2 off 11, 54kg. 0 days out. HCP 10. Latest work 27 Oct PUN: South Beach (app), Luna (Dhebe), 53 600 39, Former finished 2Ls ahead",
        "similar": "Nearest trip: 20 Dec 26 MUM 1800M Class 5, 2/5 beaten 1.25 vs MAGICAL STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1800m",
            "cls": "Class 5",
            "pos": "2",
            "field": "5",
            "beaten": "1.25L",
            "wt": "54",
            "odds": "11/2",
            "winner": "MAGICAL STAR"
          },
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "4",
            "field": "6",
            "beaten": "6.75L",
            "wt": "53.5",
            "odds": "15",
            "winner": "MARATHA ADMIRAL"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "7",
            "field": "8",
            "beaten": "16L",
            "wt": "56.5",
            "odds": "18/10",
            "winner": "GOLDEN HEART"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "4",
            "field": "10",
            "beaten": "0.75L",
            "wt": "56",
            "odds": "20",
            "winner": "FAY"
          }
        ],
        "work": [
          {
            "date": "27 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "South Beach (app), Luna (Dhebe), 53 600 39, Former finished 2Ls ahead"
          },
          {
            "date": "21 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-4)",
            "note": "Kemosabi (RB), South Beach (Ranjane), 41 Former finished 2Ls ahead."
          },
          {
            "date": "09 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Miami Vice (N S Parmar), South Beach (P P Dhebe), 52 600 36, Former moved well & finished 2Ls ahead."
          },
          {
            "date": "02 Sep",
            "venue": "PUN",
            "clock": "1000m gate practice (-9)",
            "note": "Tonto (Parmar), Kemosabi (P.Dhebe), South Beach (D.A.Naik), 1-06 800 51, 600 38, Level jump, former finished 3Ls ahead."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 5,
        "name": "MARLBORO MAN",
        "age": "9y ch g",
        "pedigree": "Royal Gladiator - Moneypenny(IRE)",
        "trainer": "Subhag Singh",
        "jockey": "P P Dhebe",
        "wt": "49",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK-CNB",
        "rtg": "9 / 1",
        "last5": "6-8-4-6-3-.",
        "tissue": "24/1",
        "rank": 4,
        "verdict": "Last: 20 Dec 26 MUM 1800M 3/5 beaten 2 at 18 off 1, 49kg. 0 days out. HCP -17. Latest work 22 Nov PUN: Marlboro Man (Ramswarup), Taabiir (App), 1-07 800/53, 600/40 Former urged & finished level",
        "similar": "Nearest trip: 20 Dec 26 MUM 1800M Class 5, 3/5 beaten 2 vs MAGICAL STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1800m",
            "cls": "Class 5",
            "pos": "3",
            "field": "5",
            "beaten": "2L",
            "wt": "49",
            "odds": "18",
            "winner": "MAGICAL STAR"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "6",
            "field": "8",
            "beaten": "4.75L",
            "wt": "50",
            "odds": "20",
            "winner": "LICKETY SPLIT"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "4",
            "field": "7",
            "beaten": "7.25L",
            "wt": "51",
            "odds": "20",
            "winner": "BEYOND STARS"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "8",
            "field": "10",
            "beaten": "8.25L",
            "wt": "51.5",
            "odds": "20",
            "winner": "TOUCH OF MYSTIC"
          }
        ],
        "work": [
          {
            "date": "22 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Marlboro Man (Ramswarup), Taabiir (App), 1-07 800/53, 600/40 Former urged & finished level"
          },
          {
            "date": "29 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Taabiir (App), Marlboro Man (Ramswarup), 53 600 In 39 Pair moved together."
          },
          {
            "date": "27 Jul",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Marlboro Man (Ramswarup) 56 600 42, Easy."
          },
          {
            "date": "18 Jul",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Land Of Plenty (Aditya), Marlboro Man (Gore), 54 600 40, Former finished 2Ls ahead."
          }
        ]
      }
    ]
  },
  {
    "no": 2,
    "official": 29,
    "name": "The R. J. Kolah Trophy",
    "class": "Class 1 / Horses Rated 80 and upward (60 to 79 eligible)",
    "dist": "2000m",
    "time": "01:30 PM",
    "purse": "₹1000000",
    "record": "10 Jan 2026 BAYCHIMO 57 Kgs 1:59.25 Secs",
    "shape": "6-runner. Class 1 / Horses Rated 80 and upward (60 to 79 eligible)",
    "similarRace": "IndiaRace: 1. ROSARIO (1) 2. CACCINI (5) 3. GOLDEN DANCER (2). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win ROSARIO (1).",
    "irPick": "1. ROSARIO (1) 2. CACCINI (5) 3. GOLDEN DANCER (2)",
    "ourPick": "ROSARIO (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 6,
        "name": "ROSARIO",
        "age": "4y b c",
        "pedigree": "Western Aristocrat(USA) - Satellite",
        "trainer": "P Shroff",
        "jockey": "S Siddharth",
        "wt": "59",
        "al": "2.5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "64 / 88",
        "last5": "6-2-1-1-1-.",
        "tissue": "1/4",
        "rank": 1,
        "verdict": "Last: 20 Dec 26 MUM 2000M 1/6 beaten won at 14/10 off 88, 59kg. 0 days out. 2.5kg claim. HCP 93. Latest work 17 Dec MUM: Rosario (Vivek G) 2-04 1600/1-49, 1400/1-34, 800/52, 600/38 A good display",
        "similar": "Nearest trip: 20 Dec 26 MUM 2000M Class 1, 1/6 beaten 0 vs ROSARIO.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 1",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "59",
            "odds": "14/10",
            "winner": "ROSARIO"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 2",
            "pos": "1",
            "field": "4",
            "beaten": "won",
            "wt": "59",
            "odds": "9/10",
            "winner": "ROSARIO"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "1",
            "field": "5",
            "beaten": "won",
            "wt": "51",
            "odds": "1",
            "winner": "ROSARIO"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "2",
            "field": "6",
            "beaten": "0.75L",
            "wt": "50",
            "odds": "4",
            "winner": "DREAMER"
          }
        ],
        "work": [
          {
            "date": "17 Dec",
            "venue": "MUM",
            "clock": "1800m inner sand (-11)",
            "note": "Rosario (Vivek G) 2-04 1600/1-49, 1400/1-34, 800/52, 600/38 A good display"
          },
          {
            "date": "16 Dec",
            "venue": "MUM",
            "clock": "1600m inner sand (-5)",
            "note": "Rosario (Vivek G) 1-55 600/42 Easy"
          },
          {
            "date": "15 Dec",
            "venue": "MUM",
            "clock": "1600m inner sand (-7)",
            "note": "Rosario (Vivek) 1-53 800/55, 600/42 A good dsiplay"
          },
          {
            "date": "13 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-11)",
            "note": "Rosario (Vivek G) 1-34 600/39 Impressed"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 2,
        "name": "GOLDEN DANCER",
        "age": "4y ch f",
        "pedigree": "Deauville(IRE) - Xisca",
        "trainer": "Dallas Todywalla",
        "jockey": "Akshay Kumar",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "78 / 85",
        "last5": "3-2-4-1-2-.",
        "tissue": "35/8",
        "rank": 2,
        "verdict": "Last: 20 Dec 26 MUM 2000M 2/6 beaten 4.5 at 7 off 85, 57.5kg. 0 days out. HCP 78. Latest work 09 Dec MUM: Golden Dancer (Sandesh) 1-35 600/40 Pleased",
        "similar": "Nearest trip: 20 Dec 26 MUM 2000M Class 1, 2/6 beaten 4.5 vs ROSARIO.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 1",
            "pos": "2",
            "field": "6",
            "beaten": "4.5L",
            "wt": "57.5",
            "odds": "7",
            "winner": "ROSARIO"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "3200m",
            "cls": "Class 1",
            "pos": "1",
            "field": "3",
            "beaten": "won",
            "wt": "54.5",
            "odds": "11/4",
            "winner": "GOLDEN DANCER"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 2",
            "pos": "4",
            "field": "5",
            "beaten": "8.25L",
            "wt": "59",
            "odds": "3",
            "winner": "ENDURANCE"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 1",
            "pos": "2",
            "field": "3",
            "beaten": "0.75L",
            "wt": "49",
            "odds": "13/4",
            "winner": "ARRIVED"
          }
        ],
        "work": [
          {
            "date": "09 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-10)",
            "note": "Golden Dancer (Sandesh) 1-35 600/40 Pleased"
          },
          {
            "date": "26 Nov",
            "venue": "MUM",
            "clock": "1400m inner sand (-9)",
            "note": "Golden Dancer (Gore) 1-36 1000/1-05, 800/53, 600/40 Easy"
          },
          {
            "date": "04 Nov",
            "venue": "PUN",
            "clock": "1200m inner sand (-8)",
            "note": "Golden Dancer (Mosin) 1-22 1000 In 1-7 800 In 53 600 In 40 Easy."
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Golden Dancer (Mosin), It's My Time (N.Bhosale), 1-05 800 51, 600 39, Former finished 2Ls ahead."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 1,
        "name": "DREAMER",
        "age": "4y b f",
        "pedigree": "Dreamfield(GB) - Practicallyperfect",
        "trainer": "M K Jadhav",
        "jockey": "N S Parmar",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "75 / 84",
        "last5": "2-1-2-1-5-.",
        "tissue": "25/4",
        "rank": 3,
        "verdict": "Last: 20 Dec 26 MUM 2000M 5/6 beaten 29.25 at 10 off 84, 57kg. 0 days out. HCP 75. Latest work 19 Oct PUN: Dreamer (Parmar) 1-23 1000 1-08, 800 53, 600 39, Moved freely.",
        "similar": "Nearest trip: 20 Dec 26 MUM 2000M Class 1, 5/6 beaten 29.25 vs ROSARIO.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 1",
            "pos": "5",
            "field": "6",
            "beaten": "29.25L",
            "wt": "57",
            "odds": "10",
            "winner": "ROSARIO"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "1",
            "field": "4",
            "beaten": "won",
            "wt": "56.5",
            "odds": "90/100",
            "winner": "DREAMER"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "2",
            "field": "5",
            "beaten": "3L",
            "wt": "55.5",
            "odds": "7",
            "winner": "ROSARIO"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "51",
            "odds": "13/4",
            "winner": "DREAMER"
          }
        ],
        "work": [
          {
            "date": "19 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-7)",
            "note": "Dreamer (Parmar) 1-23 1000 1-08, 800 53, 600 39, Moved freely."
          },
          {
            "date": "16 Sep",
            "venue": "PUN",
            "clock": "600m inner sand (-7)",
            "note": "Dreamer (Parmar) 38 Handy."
          },
          {
            "date": "19 Aug",
            "venue": "PUN",
            "clock": "600m inner sand (-3)",
            "note": "Dreamer (N S Parmar) 42 Handy."
          },
          {
            "date": "16 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Dreamer (Parmar) 55 600 41, Handy."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 3,
        "name": "TOLKIEN",
        "age": "4y b c",
        "pedigree": "Dreamfield(GB) - Legendofthephoenix",
        "trainer": "Darius Byramji",
        "jockey": "Dario Vargiu",
        "wt": "55",
        "al": "",
        "shoes": "A",
        "eq": "TS-XNB",
        "rtg": "78 / 80",
        "last5": "5-9-1-2-4-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 20 Dec 26 MUM 2000M 4/6 beaten 12.75 at 15 off 80, 55kg. 0 days out. HCP 38. Latest work 12 Dec BAN: Tolkien (A R Pradeep) 1-57.5 1400/1-42, 1200/1-27.5, 1000/1-12.5, 600/43.5 Worked well",
        "similar": "Nearest trip: 20 Dec 26 MUM 2000M Class 1, 4/6 beaten 12.75 vs ROSARIO.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 1",
            "pos": "4",
            "field": "6",
            "beaten": "12.75L",
            "wt": "55",
            "odds": "15",
            "winner": "ROSARIO"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1500m",
            "cls": "Class 2",
            "pos": "2",
            "field": "5",
            "beaten": "8L",
            "wt": "59",
            "odds": "11/2",
            "winner": "REFINED AGGRESSION"
          },
          {
            "date": "25 Oct 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "0",
            "field": "9",
            "beaten": "0L",
            "wt": "59",
            "odds": "",
            "winner": "ICE OF FIRE"
          },
          {
            "date": "10 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "53.5",
            "odds": "32/100",
            "winner": "TOLKIEN"
          }
        ],
        "work": [
          {
            "date": "12 Dec",
            "venue": "BAN",
            "clock": "1600m outer sand (-2)",
            "note": "Tolkien (A R Pradeep) 1-57.5 1400/1-42, 1200/1-27.5, 1000/1-12.5, 600/43.5 Worked well"
          },
          {
            "date": "21 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Tolkien (Dashrath Singh) 1-13 600/43.5 Extended"
          },
          {
            "date": "15 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Tolkien (A R Pradeep) 1-27.5 1000/1-12 600/42 Moved Well."
          },
          {
            "date": "10 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (-3)",
            "note": "Tolkien (A R Pradeep) 1-42 1200 In 1-25 1000 In 1-10 600 In 42 Improved."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 5,
        "name": "CACCINI",
        "age": "4y b f",
        "pedigree": "Leitir Mor(IRE) - Forever Glory",
        "trainer": "Karthik Ganapathy",
        "jockey": "A Sandesh",
        "wt": "53.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "65 / 77",
        "last5": "2-5-4-1-3-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 20 Dec 26 MUM 2000M 3/6 beaten 10 at 3 off 77, 53.5kg. 0 days out. HCP 39. Latest work 16 Dec MUM: Caccini (Bhawani) 52 600/39 Please",
        "similar": "Nearest trip: 20 Dec 26 MUM 2000M Class 1, 3/6 beaten 10 vs ROSARIO.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 1",
            "pos": "3",
            "field": "6",
            "beaten": "10L",
            "wt": "53.5",
            "odds": "3",
            "winner": "ROSARIO"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "2400m",
            "cls": "Class 3",
            "pos": "1",
            "field": "5",
            "beaten": "won",
            "wt": "61.5",
            "odds": "11/10",
            "winner": "CACCINI"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "2800m",
            "cls": "Term Race",
            "pos": "4",
            "field": "7",
            "beaten": "17.25L",
            "wt": "55.5",
            "odds": "30",
            "winner": "RED BISHOP"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "2800m",
            "cls": "Term Race",
            "pos": "5",
            "field": "10",
            "beaten": "3L",
            "wt": "55.5",
            "odds": "15",
            "winner": "RAMIEL"
          }
        ],
        "work": [
          {
            "date": "16 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Caccini (Bhawani) 52 600/39 Please"
          },
          {
            "date": "11 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-5)",
            "note": "Caccini (Sandesh) 40 Easy"
          },
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Caccini (Sandesh) 1-08 800/54, 600/40 Moved freely"
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Caccini (Bhawani) 51 600 38, Moved nicely."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 4,
        "name": "ENDURANCE",
        "age": "6y b g",
        "pedigree": "Speaking Of Which(IRE) - Supreme Princess",
        "trainer": "Imtiaz A Sait",
        "jockey": "Neeraj Rawal",
        "wt": "53.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "76 / 77",
        "last5": "2-5-1-2-6-.",
        "tissue": "24/1",
        "rank": 4,
        "verdict": "Last: 20 Dec 26 MUM 2000M 6/6 beaten 36.25 at 10 off 77, 53.5kg. 0 days out. HCP 60. Latest work 02 Dec MUM: Endurance (J. Chinoy), Age Of Reason (Neeraj), 1-22 1000/1-07, 800/52, 600/39 Former finished 3ls ahead",
        "similar": "Nearest trip: 20 Dec 26 MUM 2000M Class 1, 6/6 beaten 36.25 vs ROSARIO.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 1",
            "pos": "6",
            "field": "6",
            "beaten": "36.25L",
            "wt": "53.5",
            "odds": "10",
            "winner": "ROSARIO"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "3200m",
            "cls": "Class 1",
            "pos": "2",
            "field": "3",
            "beaten": "1.5L",
            "wt": "53.5",
            "odds": "15/10",
            "winner": "GOLDEN DANCER"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 2",
            "pos": "1",
            "field": "5",
            "beaten": "won",
            "wt": "53",
            "odds": "15",
            "winner": "ENDURANCE"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1800m",
            "cls": "Class 2",
            "pos": "5",
            "field": "5",
            "beaten": "13.25L",
            "wt": "53.5",
            "odds": "15",
            "winner": "BREAK POINT"
          }
        ],
        "work": [
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-8)",
            "note": "Endurance (J. Chinoy), Age Of Reason (Neeraj), 1-22 1000/1-07, 800/52, 600/39 Former finished 3ls ahead"
          },
          {
            "date": "20 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-4)",
            "note": "Endurance (Dhebe) 1-11 800/56, 600/42 Easy"
          },
          {
            "date": "07 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-6)",
            "note": "Endurance (Yash) 39 Moved freely."
          },
          {
            "date": "01 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (+22)",
            "note": "Endurance (C.S.Jodha) 1-22 1000 1-08, 800 54, 600 40, Pleased."
          }
        ]
      }
    ]
  },
  {
    "no": 3,
    "official": 30,
    "name": "The M. N. Nazir Trophy",
    "class": "Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
    "dist": "1600m",
    "time": "02:00 PM",
    "purse": "₹650000",
    "record": "15 Mar 2026 ZUCCARO 53.5 Kgs 1:33.96 Secs",
    "shape": "7-runner. Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
    "similarRace": "IndiaRace: 1. PLEDGE (1) 2. RAMPAGE (4) 3. DIEGO GARCIA (2). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win DIEGO GARCIA (2).",
    "irPick": "1. PLEDGE (1) 2. RAMPAGE (4) 3. DIEGO GARCIA (2)",
    "ourPick": "DIEGO GARCIA (2)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 3,
        "name": "PLEDGE",
        "age": "4y ch f",
        "pedigree": "Deauville(IRE) - Arlene",
        "trainer": "Darius Byramji",
        "jockey": "Antony Raj S",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "63 / 63",
        "last5": "3-1-3-3-4-.",
        "tissue": "19/8",
        "rank": 2,
        "verdict": "Last: 20 Dec 26 MUM 1600M 4/7 beaten 7.5 at 7/2 off 63, 59kg. 0 days out. HCP 54. Latest work 10 Dec BAN: Pledge (A R Pradeep) 1-40.5 1200 In 1-25.5 1000 In 1-11 600 In 42.5 Impressed.",
        "similar": "Nearest trip: 20 Dec 26 MUM 1600M Class 3, 4/7 beaten 7.5 vs SAINT SIZZLE.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "4",
            "field": "7",
            "beaten": "7.5L",
            "wt": "59",
            "odds": "7/2",
            "winner": "SAINT SIZZLE"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "3",
            "field": "10",
            "beaten": "1L",
            "wt": "61.5",
            "odds": "12",
            "winner": "KNOTTY EMPEROR"
          },
          {
            "date": "04 Oct 26",
            "venue": "HYD",
            "dist": "1800m",
            "cls": "Class 3",
            "pos": "3",
            "field": "9",
            "beaten": "0L",
            "wt": "60",
            "odds": "1 1/4",
            "winner": "ONE NATION"
          },
          {
            "date": "05 Sep 26",
            "venue": "HYD",
            "dist": "1800m",
            "cls": "Class 3",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "55.5",
            "odds": "4/10",
            "winner": "PLEDGE"
          }
        ],
        "work": [
          {
            "date": "10 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (-4)",
            "note": "Pledge (A R Pradeep) 1-40.5 1200 In 1-25.5 1000 In 1-11 600 In 42.5 Impressed."
          },
          {
            "date": "03 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (-5)",
            "note": "Pledge (A R Pradeep) 1-40 1200 In 1-23.5 1000 In 1-10 600 In 41.5 In Fine Display."
          },
          {
            "date": "16 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (-5)",
            "note": "Pledge (A R Pradeep) 40 Pleased."
          },
          {
            "date": "10 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-6)",
            "note": "Pledge (A R Pradeep) 1-9 600 In 41 Caught The Eye."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 1,
        "name": "DIEGO GARCIA",
        "age": "4y b g",
        "pedigree": "Deauville(IRE) - Friendship",
        "trainer": "Adhiraj S Jodha",
        "jockey": "Sam James",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-HOOD",
        "rtg": "58 / 60",
        "last5": "3-2-1-2-7-.",
        "tissue": "7/4",
        "rank": 1,
        "verdict": "Last: 20 Dec 26 MUM 1600M 7/7 beaten 22.25 at ? off 60, 57.5kg. 0 days out. HCP 56. Latest work 01 Dec MUM: Diego Garcia (Ajinkya) 1-08 800/54, 600/40 Easy",
        "similar": "Nearest trip: 20 Dec 26 MUM 1600M Class 3, 7/7 beaten 22.25 vs SAINT SIZZLE.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "7",
            "field": "7",
            "beaten": "22.25L",
            "wt": "57.5",
            "odds": "",
            "winner": "SAINT SIZZLE"
          },
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "2",
            "field": "6",
            "beaten": "2.75L",
            "wt": "57",
            "odds": "10",
            "winner": "BUCKINGHAM"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "53.5",
            "odds": "9/2",
            "winner": "DIEGO GARCIA"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "2",
            "field": "7",
            "beaten": "3.75L",
            "wt": "52.5",
            "odds": "6",
            "winner": "MINARI"
          }
        ],
        "work": [
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Diego Garcia (Ajinkya) 1-08 800/54, 600/40 Easy"
          },
          {
            "date": "18 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Diego Garcia (Ajinkya) 1-06 800/52, 600/39 Easy"
          },
          {
            "date": "16 Aug",
            "venue": "PUN",
            "clock": "1400m inner sand (-6)",
            "note": "Diego Garcia (Shrikant) 1-39 1200 1-24, 1000 1-09, 800 54, 600 40, Moved freely."
          },
          {
            "date": "23 Jul",
            "venue": "PUN",
            "clock": "800m inner sand (-2)",
            "note": "Diego Garcia (Ajinkya) 58 600 43, Unextended."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 5,
        "name": "EMPEROR RODERIC",
        "age": "7y b g",
        "pedigree": "Roderic O'connor(IRE) - Mine Forever",
        "trainer": "Shazaan Shah",
        "jockey": "Mustakim Alam",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "59 / 57",
        "last5": "2-3-6-3-5-.",
        "tissue": "51/10",
        "rank": 3,
        "verdict": "Last: 20 Dec 26 MUM 1600M 5/7 beaten 20 at 35 off 57, 56kg. 0 days out. HCP 48. Latest work 02 Dec MUM: Emperor Roderic (Mosin), Eagle Day (Aditya), 1-12 800/56, 600/41 Pair jumped out well & finished level.",
        "similar": "Nearest trip: 20 Dec 26 MUM 1600M Class 3, 5/7 beaten 20 vs SAINT SIZZLE.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "5",
            "field": "7",
            "beaten": "20L",
            "wt": "56",
            "odds": "35",
            "winner": "SAINT SIZZLE"
          },
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "3",
            "field": "6",
            "beaten": "6.75L",
            "wt": "57.5",
            "odds": "25",
            "winner": "BUCKINGHAM"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "6",
            "field": "7",
            "beaten": "23.25L",
            "wt": "58.5",
            "odds": "20",
            "winner": "COFFEE AT ELEVEN"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "3",
            "field": "7",
            "beaten": "5.5L",
            "wt": "49.5",
            "odds": "9/4",
            "winner": "SCARAMOUCHE"
          }
        ],
        "work": [
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-3)",
            "note": "Emperor Roderic (Mosin), Eagle Day (Aditya), 1-12 800/56, 600/41 Pair jumped out well & finished level."
          },
          {
            "date": "23 Sep",
            "venue": "PUN",
            "clock": "600m inner sand (-5)",
            "note": "Emperor Roderic (Mosin) 40 Easy."
          },
          {
            "date": "05 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-12)",
            "note": "Emperor Roderic (Mosin), Dedication (Aditya), 1-03 800 49, 600 37, Pair Stretched out well."
          },
          {
            "date": "15 Aug",
            "venue": "PUN",
            "clock": "1200m inner sand (-7)",
            "note": "Emperor Roderic (Aditya), Dedication (Mosin), 1-23 1000 1-07, 800 52, 600 39, Pair moved nicely."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 6,
        "name": "RAMPAGE",
        "age": "3y dkb c",
        "pedigree": "Sanus Per Aquam(IRE) - Hokkaido",
        "trainer": "Shazaan Shah",
        "jockey": "Dario Vargiu",
        "wt": "55",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "53 / 55",
        "last5": "3-3-2-2-3-.",
        "tissue": "78/5",
        "rank": 7,
        "verdict": "Last: 20 Dec 26 MUM 1600M 3/7 beaten 6.25 at 15/10 off 55, 55kg. 0 days out. HCP 38. Latest work 30 Oct PUN: Rampage (Zeeshan) 1-5 800 In 51 600 In 39 Easy.",
        "similar": "Nearest trip: 20 Dec 26 MUM 1600M Class 3, 3/7 beaten 6.25 vs SAINT SIZZLE.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "3",
            "field": "7",
            "beaten": "6.25L",
            "wt": "55",
            "odds": "15/10",
            "winner": "SAINT SIZZLE"
          },
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "2",
            "field": "5",
            "beaten": "1.25L",
            "wt": "57",
            "odds": "80/100",
            "winner": "INVINCIBLE FORCE"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "2",
            "field": "7",
            "beaten": "0L",
            "wt": "57",
            "odds": "16/10",
            "winner": "ZUNIGA"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "0",
            "field": "6",
            "beaten": "0L",
            "wt": "56",
            "odds": "",
            "winner": "JAANDAAR"
          }
        ],
        "work": [
          {
            "date": "30 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Rampage (Zeeshan) 1-5 800 In 51 600 In 39 Easy."
          },
          {
            "date": "07 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Rampage (Zeeshan) 1-06 800 51, 600 38, Stretched out well."
          },
          {
            "date": "30 Sep",
            "venue": "PUN",
            "clock": "1400m inner sand (-10)",
            "note": "Rampage (Zeeshan) 1-35 1200 1-20, 1000 1-05, 800 50, 600 38, Excelled."
          },
          {
            "date": "05 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Remy Red (Aditya), Rampage (Zeeshan), 1-07 800 51, 600 38, Pair moved freely."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 4,
        "name": "CRIMSON PIRATE",
        "age": "4y b g",
        "pedigree": "Air Support(USA) - Carmine",
        "trainer": "Aman Hussain",
        "jockey": "S Siddharth",
        "wt": "53",
        "al": "2.5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "55 / 51",
        "last5": "1-1-5-3-2-.",
        "tissue": "81/8",
        "rank": 5,
        "verdict": "Last: 20 Dec 26 MUM 1600M 2/7 beaten 3.25 at 20 off 51, 53kg. 0 days out. 2.5kg claim. HCP 42. Latest work 17 Dec MUM: Crimson Pirate (Prasad) 51 600/39 Please",
        "similar": "Nearest trip: 20 Dec 26 MUM 1600M Class 3, 2/7 beaten 3.25 vs SAINT SIZZLE.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "2",
            "field": "7",
            "beaten": "3.25L",
            "wt": "53",
            "odds": "20",
            "winner": "SAINT SIZZLE"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "3",
            "field": "9",
            "beaten": "5.75L",
            "wt": "56",
            "odds": "7",
            "winner": "VORTEX"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "5",
            "field": "16",
            "beaten": "13.25L",
            "wt": "57.5",
            "odds": "8",
            "winner": "REFINED AGGRESSION"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "58",
            "odds": "80/100",
            "winner": "CRIMSON PIRATE"
          }
        ],
        "work": [
          {
            "date": "17 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-9)",
            "note": "Crimson Pirate (Prasad) 51 600/39 Please"
          },
          {
            "date": "12 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Crimson Pirate (Prasad) 1-08 600/39 Easy"
          },
          {
            "date": "12 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-8)",
            "note": "Crimson Pirate (Akshay G) 37 Easy."
          },
          {
            "date": "21 Oct",
            "venue": "BAN",
            "clock": "1000m inner sand (-7)",
            "note": "Crimson Pirate (Akshay Gaikwad) 1-8 600 In 39 Good."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 7,
        "name": "SAINT SIZZLE",
        "age": "3y b c",
        "pedigree": "Desert God - Saddle Queen",
        "trainer": "Nirad Karanjawala",
        "jockey": "Neeraj Rawal",
        "wt": "51",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "47 / 47",
        "last5": "6-1-1-4-1-.",
        "tissue": "23/4",
        "rank": 4,
        "verdict": "Last: 20 Dec 26 MUM 1600M 1/7 beaten won at 9/2 off 47, 51kg. 0 days out. HCP 47. Latest work 12 Dec MUM: Saint Sizzle (RB) 1-05 600/39 Moved freely",
        "similar": "Nearest trip: 20 Dec 26 MUM 1600M Class 3, 1/7 beaten 0 vs SAINT SIZZLE.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "51",
            "odds": "9/2",
            "winner": "SAINT SIZZLE"
          },
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "4",
            "field": "5",
            "beaten": "2L",
            "wt": "54",
            "odds": "15/4",
            "winner": "INVINCIBLE FORCE"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "57.5",
            "odds": "2",
            "winner": "SAINT SIZZLE"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "1",
            "field": "10",
            "beaten": "won",
            "wt": "56",
            "odds": "15/4",
            "winner": "SAINT SIZZLE"
          }
        ],
        "work": [
          {
            "date": "12 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-10)",
            "note": "Saint Sizzle (RB) 1-05 600/39 Moved freely"
          },
          {
            "date": "26 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-12)",
            "note": "Saint Sizzle (RB) 1-03 800/50, 600/37 Retains form"
          },
          {
            "date": "18 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Saint Sizzle (RB) 1-06 800/52, 600/39 Easy"
          },
          {
            "date": "13 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-12)",
            "note": "Saint Sizzle (Rb) 1-3 800 In 50 600 In 38 Moved well."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 2,
        "name": "RIVAYAT",
        "age": "3y b g",
        "pedigree": "Leitir Mor(IRE) - Choose(GB)",
        "trainer": "Imtiaz A Sait",
        "jockey": "N S Parmar",
        "wt": "50.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "41 / 46",
        "last5": "1-3-6-.",
        "tissue": "63/5",
        "rank": 6,
        "verdict": "Last: 20 Dec 26 MUM 1600M 6/7 beaten 22.25 at ? off 46, 50.5kg. 0 days out. HCP 40. Latest work 17 Dec MUM: Rivayat (Parmar) 52 600/38 Extended",
        "similar": "Nearest trip: 20 Dec 26 MUM 1600M Class 3, 6/7 beaten 22.25 vs SAINT SIZZLE.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "6",
            "field": "7",
            "beaten": "22.25L",
            "wt": "50.5",
            "odds": "",
            "winner": "SAINT SIZZLE"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "3",
            "field": "11",
            "beaten": "2.5L",
            "wt": "57",
            "odds": "9/2",
            "winner": "ZAYYAN"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Term Race",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "56",
            "odds": "7",
            "winner": "RIVAYAT"
          }
        ],
        "work": [
          {
            "date": "17 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Rivayat (Parmar) 52 600/38 Extended"
          },
          {
            "date": "10 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Rivayat (RB) 52 600/38 Moved well"
          },
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Rivayat (P.Dhebe) 1-07 800/53, 600/39 Easy"
          },
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-7)",
            "note": "Minari (Neeraj), Rivayat (C.S. Jodha), 1-38 1200/1-23, 1000/1-08, 800/55, 600/41 Former started 2ls behind & finished level"
          }
        ]
      }
    ]
  },
  {
    "no": 4,
    "official": 31,
    "name": "The Satinello Trophy",
    "class": "Maiden / For Horses 2 years old only (No allowance can be claimed)",
    "dist": "1000m",
    "time": "02:30 PM",
    "purse": "₹1200000",
    "record": "16 Feb 2025 ESPERANZA 59 Kgs 0:56.51 Secs",
    "shape": "11-runner. Maiden / For Horses 2 years old only (No allowance can be claimed)",
    "similarRace": "IndiaRace: 1. ENTITLED (2) 2. VICTORY STAR (6) 3. CIGALIA (7). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win ENTITLED (2).",
    "irPick": "1. ENTITLED (2) 2. VICTORY STAR (6) 3. CIGALIA (7)",
    "ourPick": "ENTITLED (2)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 2,
        "name": "BOSSMAN",
        "age": "2y ch c",
        "pedigree": "Win Legend(JPN) - Carnival Express",
        "trainer": "Shazaan Shah",
        "jockey": "H Zeeshan",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "8-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 20 Dec 26 MUM 1000M 8/11 beaten 16 at 40 off ?, 56kg. 0 days out. HCP 3. Latest work 12 Dec MUM: Bossman (Aditya), Ottaman (Zeeshan), 1-07 600/39 Level jump, former finished 5ls ahead",
        "similar": "Nearest trip: 20 Dec 26 MUM 1000M Maiden, 8/11 beaten 16 vs VICTORY STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "8",
            "field": "11",
            "beaten": "16L",
            "wt": "56",
            "odds": "40",
            "winner": "VICTORY STAR"
          }
        ],
        "work": [
          {
            "date": "12 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Bossman (Aditya), Ottaman (Zeeshan), 1-07 600/39 Level jump, former finished 5ls ahead"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-7)",
            "note": "Ottoman (Dario Vargiu), Bossman (Aditya), 1-08 800/53, 600/40 Pair jumed out well & finished level"
          },
          {
            "date": "28 Nov",
            "venue": "MUM",
            "clock": "1000m gate practice (-9)",
            "note": "Bossman (Mosin), Ottoman (Zeeshan), 1-06 800/52, 600/39 Pair jumped out smartly & finished level"
          },
          {
            "date": "20 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Bossman (Aditya), Ottoman (Zeeshan), 54 600/40 Former finished 3ls ahead"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 5,
        "name": "ENTITLED",
        "age": "2y b c",
        "pedigree": "Portamento(IRE) - Rozene(IRE)",
        "trainer": "M Narredu",
        "jockey": "Suraj Narredu",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "2-.",
        "tissue": "23/10",
        "rank": 1,
        "verdict": "Last: 20 Dec 26 MUM 1000M 2/11 beaten 0 at 14/10 off ?, 56kg. 0 days out. HCP 30. Latest work 14 Dec MUM: Entitled (Yash), Paloma (S.J. Sunil), 1-06 800/51, 600/39 Pair jumped out smartly & moved fluently to finished 3ls ahead",
        "similar": "Nearest trip: 20 Dec 26 MUM 1000M Maiden, 2/11 beaten 0 vs VICTORY STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "2",
            "field": "11",
            "beaten": "0L",
            "wt": "56",
            "odds": "14/10",
            "winner": "VICTORY STAR"
          },
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "0",
            "field": "9",
            "beaten": "0L",
            "wt": "56",
            "odds": "",
            "winner": "LOTUS"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-9)",
            "note": "Entitled (Yash), Paloma (S.J. Sunil), 1-06 800/51, 600/39 Pair jumped out smartly & moved fluently to finished 3ls ahead"
          },
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-11)",
            "note": "Entitled (Gore), Ocean Of Love (S.J.Sunil), 1-04 800/50, 600/37 Pair moved nicely"
          },
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "1000m outer sand (-12)",
            "note": "Entitled (S.J. Sunil), Lumineer (Gore), 1-03 800/49, 600/36 Former finished 2ls ahead"
          },
          {
            "date": "24 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Entitled (Neeraj), Golden Heart (S.J.Sunil), 1-06 800/51, 600/38 Former started 2ls behind & finished level"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 4,
        "name": "MINIS MYSTIQUE",
        "age": "2y b c",
        "pedigree": "Leitir Mor(IRE) - Miss Mystique",
        "trainer": "S Waheed",
        "jockey": "Bhawani Singh",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "10-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 20 Dec 26 MUM 1000M 10/11 beaten 28.75 at 30 off ?, 56kg. 0 days out. Latest work 07 Dec MUM: Augustus (App), Minis Mystique (Mosin), 53 600/38 Pair moved together",
        "similar": "Nearest trip: 20 Dec 26 MUM 1000M Maiden, 10/11 beaten 28.75 vs VICTORY STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "10",
            "field": "11",
            "beaten": "28.75L",
            "wt": "56",
            "odds": "30",
            "winner": "VICTORY STAR"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Augustus (App), Minis Mystique (Mosin), 53 600/38 Pair moved together"
          },
          {
            "date": "22 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Minis Mystique (App), Pyramid (App), 55 600/42 Pair level"
          },
          {
            "date": "20 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-3)",
            "note": "Punjab Regiment (App), Minis Mystique (App), Pyramid (App), 1-12 800/57, 600/43 Level jump, 1st & 2nd names finished 6ls ahead"
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 11,
        "name": "OTTOMAN",
        "age": "2y b c",
        "pedigree": "Satono Impresa(JPN) - Free Gold",
        "trainer": "Shazaan Shah",
        "jockey": "K Nazil",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "7-.",
        "tissue": "56/5",
        "rank": 7,
        "verdict": "Last: 20 Dec 26 MUM 1000M 7/11 beaten 7.75 at 40 off ?, 56kg. 0 days out. HCP 17. Latest work 05 Dec MUM: Ottoman (Dario Vargiu), Bossman (Aditya), 1-08 800/53, 600/40 Pair jumed out well & finished level",
        "similar": "Nearest trip: 20 Dec 26 MUM 1000M Maiden, 7/11 beaten 7.75 vs VICTORY STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "7",
            "field": "11",
            "beaten": "7.75L",
            "wt": "56",
            "odds": "40",
            "winner": "VICTORY STAR"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-7)",
            "note": "Ottoman (Dario Vargiu), Bossman (Aditya), 1-08 800/53, 600/40 Pair jumed out well & finished level"
          },
          {
            "date": "28 Nov",
            "venue": "MUM",
            "clock": "1000m gate practice (-9)",
            "note": "Bossman (Mosin), Ottoman (Zeeshan), 1-06 800/52, 600/39 Pair jumped out smartly & finished level"
          },
          {
            "date": "20 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Bossman (Aditya), Ottoman (Zeeshan), 54 600/40 Former finished 3ls ahead"
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 7,
        "name": "QUANTICO",
        "age": "2y b c",
        "pedigree": "Excellent Art(GB) - Cerise Noir",
        "trainer": "Shazaan Shah",
        "jockey": "Dario Vargiu",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "3-.",
        "tissue": "57/10",
        "rank": 3,
        "verdict": "Last: 20 Dec 26 MUM 1000M 3/11 beaten 4 at 11 off ?, 56kg. 0 days out. HCP 23. Latest work 12 Dec MUM: Quantico (Zeeshan) 52 600/38 Moved freely",
        "similar": "Nearest trip: 20 Dec 26 MUM 1000M Maiden, 3/11 beaten 4 vs VICTORY STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "3",
            "field": "11",
            "beaten": "4L",
            "wt": "56",
            "odds": "11",
            "winner": "VICTORY STAR"
          }
        ],
        "work": [
          {
            "date": "12 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Quantico (Zeeshan) 52 600/38 Moved freely"
          },
          {
            "date": "28 Nov",
            "venue": "MUM",
            "clock": "1000m gate practice (-11)",
            "note": "Excellent Art /Celestrella (Aditya), Quantico (Zeeshan), 1-04 800/51, 600/39 Pair jumped out well & moved together"
          },
          {
            "date": "20 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-3)",
            "note": "Excellent Art /Celestrella (Aditya), Quantico (Zeeshan), 1-12 800/53, 600/38 Former slowly off & finished together"
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 1,
        "name": "VICTORY STAR",
        "age": "2y b g",
        "pedigree": "Phoenix Tower(USA) - Maluku(USA)",
        "trainer": "Adhiraj S Jodha",
        "jockey": "A Sandesh",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "1-.",
        "tissue": "23/10",
        "rank": 2,
        "verdict": "Last: 20 Dec 26 MUM 1000M 1/11 beaten won at 4 off ?, 56kg. 0 days out. HCP 30. Latest work 14 Dec MUM: Victory Star (Mustakim), Rizz (Ramswarup), 1-07 800/52, 600/39 Level jump, former finished dist ahead",
        "similar": "Nearest trip: 20 Dec 26 MUM 1000M Maiden, 1/11 beaten 0 vs VICTORY STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "56",
            "odds": "4",
            "winner": "VICTORY STAR"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-8)",
            "note": "Victory Star (Mustakim), Rizz (Ramswarup), 1-07 800/52, 600/39 Level jump, former finished dist ahead"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Guliver (Sandesh), Victory Star (Santosh), 1-10 600/41 Pair moved freely"
          },
          {
            "date": "17 Nov",
            "venue": "PUN",
            "clock": "1200m inner sand (-5)",
            "note": "Victory Star (Ramswarup), Camden (Shekhawat), 1-25 1000/1-10, 800/55, 600/41 Former finished 2ls ahead"
          },
          {
            "date": "11 Nov",
            "venue": "PUN",
            "clock": "1000m gate practice (-1)",
            "note": "Nicolo (Rb), Victory Star (Ramswarup), 1-14 800 In 57 600 In 42 Level jumps & moved easy."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 10,
        "name": "CIGALIA",
        "age": "2y gr f",
        "pedigree": "Calyx(GB) - Glace(IRE)",
        "trainer": "P Shroff",
        "jockey": "Vivek G",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "4-.",
        "tissue": "32/5",
        "rank": 4,
        "verdict": "Last: 20 Dec 26 MUM 1000M 4/11 beaten 5 at 8 off ?, 54.5kg. 0 days out. HCP 22. Latest work 17 Dec MUM: Cigalia (Vivek G), Acropolis (Siddharth), 55 600/41 Pair finished level",
        "similar": "Nearest trip: 20 Dec 26 MUM 1000M Maiden, 4/11 beaten 5 vs VICTORY STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "4",
            "field": "11",
            "beaten": "5L",
            "wt": "54.5",
            "odds": "8",
            "winner": "VICTORY STAR"
          }
        ],
        "work": [
          {
            "date": "17 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-5)",
            "note": "Cigalia (Vivek G), Acropolis (Siddharth), 55 600/41 Pair finished level"
          },
          {
            "date": "15 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-3)",
            "note": "Acropolis (App), Cigalia (Vivek), 57 600/43 Pair level"
          },
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-4)",
            "note": "Morgana (Kirtish), Cigalia (Vivek), 41 Pair easy"
          },
          {
            "date": "13 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Cigalia (Siddharth), Morgana (Yash), 56 600/42 Pair moved together"
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 3,
        "name": "COCKTAIL",
        "age": "2y b f",
        "pedigree": "Dali(USA) - Adoria",
        "trainer": "Faisal A Abbas",
        "jockey": "C Umesh",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "5-.",
        "tissue": "10/1",
        "rank": 5,
        "verdict": "Last: 20 Dec 26 MUM 1000M 5/11 beaten 7 at 15 off ?, 54.5kg. 0 days out. HCP 18. Latest work 14 Dec MUM: Cocktail (C. Umesh), Dali/Seek The Moon (Ankush), 1-07 800/53, 600/39 Level jump, former trounced latter",
        "similar": "Nearest trip: 20 Dec 26 MUM 1000M Maiden, 5/11 beaten 7 vs VICTORY STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "5",
            "field": "11",
            "beaten": "7L",
            "wt": "54.5",
            "odds": "15",
            "winner": "VICTORY STAR"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-8)",
            "note": "Cocktail (C. Umesh), Dali/Seek The Moon (Ankush), 1-07 800/53, 600/39 Level jump, former trounced latter"
          },
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-8)",
            "note": "Cocktail (Nazil), Rubino (Umesh), 1-07 800/53, 600/40 Level jump, former finished 2ls ahead"
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 8,
        "name": "GOLDEN GEM",
        "age": "2y ch f",
        "pedigree": "Plumatic(GB) - Clementi",
        "trainer": "Aman Hussain",
        "jockey": "P Trevor",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "-",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 20 Dec 26 MUM 1000M 0/11 beaten 0 at ? off ?, 54.5kg. 0 days out. HCP 0. Latest work 14 Dec MUM: Golden Gem (A. Gaikwad) 1-06 800/52, 600/40 Good jump",
        "similar": "Nearest trip: 20 Dec 26 MUM 1000M Maiden, 0/11 beaten 0 vs VICTORY STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "0",
            "field": "11",
            "beaten": "0L",
            "wt": "54.5",
            "odds": "",
            "winner": "VICTORY STAR"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-9)",
            "note": "Golden Gem (A. Gaikwad) 1-06 800/52, 600/40 Good jump"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-13)",
            "note": "Golden Gem (Prasad), Mountain Tiger (Akshay G), 1-02 800/50, 600/38 Former jumped out smartly & finished well clear"
          },
          {
            "date": "16 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Golden Gem (Akshay G), Golden Serenade (Prasad), 1-07 800/52, 600/40 Level jump, former finished 2ls ahead"
          },
          {
            "date": "08 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-7)",
            "note": "Golden Gem (Shubham), Glory Of Dexa (App), 38 Former finished a length ahead."
          }
        ]
      },
      {
        "cloth": 10,
        "draw": 9,
        "name": "LUCINDA",
        "age": "2y b f",
        "pedigree": "Dali(USA) - Elusive Legend",
        "trainer": "Adhiraj S Jodha",
        "jockey": "Sam James",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "6-.",
        "tissue": "10/1",
        "rank": 6,
        "verdict": "Last: 20 Dec 26 MUM 1000M 6/11 beaten 7 at 20 off ?, 54.5kg. 0 days out. HCP 18. Latest work 14 Dec MUM: Zafraan (Sam James), Lucinda (Ramswarup), 53 600/39 Pair moved freely",
        "similar": "Nearest trip: 20 Dec 26 MUM 1000M Maiden, 6/11 beaten 7 vs VICTORY STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "6",
            "field": "11",
            "beaten": "7L",
            "wt": "54.5",
            "odds": "20",
            "winner": "VICTORY STAR"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Zafraan (Sam James), Lucinda (Ramswarup), 53 600/39 Pair moved freely"
          },
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-4)",
            "note": "Jumanah (Mustakim), Lucinda (Sam James), 1-11 800/56, 600/41 Pair moved together"
          },
          {
            "date": "17 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Lucinda (Mustakim), Jazz (Shekhawat), 55 600/41 Former finished 2ls ahead"
          }
        ]
      },
      {
        "cloth": 11,
        "draw": 6,
        "name": "QUEEN OF DREAMS",
        "age": "2y b f",
        "pedigree": "Chinese Whisper(IRE) - Velvet Queen",
        "trainer": "Aman Hussain",
        "jockey": "S G Prasad",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "9-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 20 Dec 26 MUM 1000M 9/11 beaten 18.25 at 30 off ?, 54.5kg. 0 days out. HCP 0. Latest work 07 Dec MUM: Queen Of Dreams (App), Field Of Gold (Shubham), 52 600/36 Former finished 2ls ahead",
        "similar": "Nearest trip: 20 Dec 26 MUM 1000M Maiden, 9/11 beaten 18.25 vs VICTORY STAR.",
        "form": [
          {
            "date": "20 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "9",
            "field": "11",
            "beaten": "18.25L",
            "wt": "54.5",
            "odds": "30",
            "winner": "VICTORY STAR"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Queen Of Dreams (App), Field Of Gold (Shubham), 52 600/36 Former finished 2ls ahead"
          },
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "1000m gate practice (-8)",
            "note": "Ministry Of Time (Shubham), Queen Of Dreams (Prasad), 1-07 800/53, 600/40 Level jump, former finished 2ls ahead"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Queen Of Dreams (Prasad), Ministry Of Time (App), 56 600/41 Pair easy"
          },
          {
            "date": "16 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-6)",
            "note": "Quickstar (Akshay G), Queen Of Dreams (Prasad), 1-09 800/55, 600/42 Level jump, former finished 2ls ahead"
          }
        ]
      }
    ]
  },
  {
    "no": 5,
    "official": 32,
    "name": "The Gulamhusein Essaji Trophy Div-2",
    "class": "Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
    "dist": "1000m",
    "time": "03:00 PM",
    "purse": "₹550000",
    "record": "16 Feb 2025 ESPERANZA 59 Kgs 0:56.51 Secs",
    "shape": "10-runner. Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
    "similarRace": "IndiaRace: 1. AMELIA EARHART (2) 2. ROGUE (10) 3. FANTASTICA (5). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win FANTASTICA (5).",
    "irPick": "1. AMELIA EARHART (2) 2. ROGUE (10) 3. FANTASTICA (5)",
    "ourPick": "FANTASTICA (5)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 2,
        "name": "SIXTY FOUR SQUARES",
        "age": "3y b g",
        "pedigree": "Roderic O'connor(IRE) - Ice Dancer",
        "trainer": "P S Chouhan",
        "jockey": "Bhawani Singh",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "30 / 30",
        "last5": "5-4-6-.",
        "tissue": "93/8",
        "rank": 6,
        "verdict": "Last: 06 Sep 26 PUN 1600M 4/12 beaten 4.5 at 9 off 30, 54kg. 105 days out. HCP 15. Latest work 05 Dec MUM: Sukoon (App), Sixty Four Squares (Kaviraj), 1-08 800/54, 600/40 Former finished 6ls ahead",
        "similar": "Nearest trip: 06 Sep 26 PUN 1600M Class 4, 4/12 beaten 4.5 vs ABHYANKAR.",
        "form": [
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "4",
            "field": "12",
            "beaten": "4.5L",
            "wt": "54",
            "odds": "9",
            "winner": "ABHYANKAR"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "5",
            "field": "8",
            "beaten": "9L",
            "wt": "56",
            "odds": "20",
            "winner": "REMARKABLE"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Sukoon (App), Sixty Four Squares (Kaviraj), 1-08 800/54, 600/40 Former finished 6ls ahead"
          },
          {
            "date": "08 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Sukoon (Kaviraj), Sixty Four Squares (App), 56 600 41, Former finished a length ahead."
          },
          {
            "date": "06 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Sixty Four Squares (app), Bezalel (S. Kamble), 1-08 800 53, 600 39, Pair easy."
          },
          {
            "date": "27 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Caspian (Kaviraj), Sixty Four Squares (App), 1-08 800 53, 600 39, Former started 3Ls behind & finished level."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 4,
        "name": "AMELIA EARHART",
        "age": "3y dkb f",
        "pedigree": "French Navy(GB) - Malawi",
        "trainer": "P S Chouhan",
        "jockey": "A Sandesh",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "30 / 29",
        "last5": "4-4-8-.",
        "tissue": "16/5",
        "rank": 2,
        "verdict": "Last: 15 Nov 26 PUN 1200M 4/14 beaten 2.25 at 8 off 30, 54.5kg. 35 days out. HCP 26. Latest work 15 Dec MUM: Amelia Earhart (Kaviraj) 53 600/40 Moved well",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Maiden, 4/14 beaten 2.25 vs STYX.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "4",
            "field": "14",
            "beaten": "2.25L",
            "wt": "54.5",
            "odds": "8",
            "winner": "STYX"
          },
          {
            "date": "24 Jul 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "For Horses",
            "pos": "4",
            "field": "7",
            "beaten": "7.25L",
            "wt": "52.5",
            "odds": "20",
            "winner": "BLUE JET"
          }
        ],
        "work": [
          {
            "date": "15 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Amelia Earhart (Kaviraj) 53 600/40 Moved well"
          },
          {
            "date": "08 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Amelia Earhart (Kaviraj), Absolute Emperor (App), 52 600/39 Former moved nicely & finished 5ls ahead"
          },
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "600m inner sand (-5)",
            "note": "Amelia Earhart (App), Tempo (Kaviraj), 40 Pair level"
          },
          {
            "date": "09 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Amelia Earhart (app), Zephyr (Kaviraj), 1-06 800 51, 600 38 Pair moved together."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 6,
        "name": "LION KING",
        "age": "10y b g",
        "pedigree": "Win Legend(JPN) - Sunshine Nell(USA)",
        "trainer": "Shazaan Shah",
        "jockey": "P Vinod",
        "wt": "58",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "30 / 28",
        "last5": "3-1-5-10-9-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 18 Oct 26 PUN 1000M 0/8 beaten 0 at ? off 28, 52.5kg. 63 days out.",
        "similar": "Nearest trip: 18 Oct 26 PUN 1000M Class 4, 0/8 beaten 0 vs TRANQUILA.",
        "form": [
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "0",
            "field": "8",
            "beaten": "0L",
            "wt": "52.5",
            "odds": "",
            "winner": "TRANQUILA"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "10",
            "field": "10",
            "beaten": "27.25L",
            "wt": "57.5",
            "odds": "20",
            "winner": "ESTEBAN"
          },
          {
            "date": "27 Nov 25",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "7",
            "beaten": "16.75L",
            "wt": "53.5",
            "odds": "30",
            "winner": "SOCIAL BUTTERFLY"
          },
          {
            "date": "24 Oct 25",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "58.5",
            "odds": "2",
            "winner": "LION KING"
          }
        ],
        "work": []
      },
      {
        "cloth": 4,
        "draw": 7,
        "name": "REGAL WARRIOR",
        "age": "4y g b",
        "pedigree": "Surfrider(IRE) - Festive Cheer",
        "trainer": "Faisal A Abbas",
        "jockey": "C Umesh",
        "wt": "58",
        "al": "",
        "shoes": "A",
        "eq": "BLK-CNB",
        "rtg": "30 / 28",
        "last5": "10-2-4-6-2-.",
        "tissue": "75/8",
        "rank": 4,
        "verdict": "Last: 05 Nov 26 PUN 1400M 6/14 beaten 4.5 at 7 off 30, 54kg. 45 days out. HCP 17. Latest work 14 Dec MUM: Begum (C. Umesh), Regal Warrior (Nazil), 1-05 800/51, 600/39 Level jump, former finished 5ls ahead",
        "similar": "Nearest trip: 18 Oct 26 PUN 1200M Class 4, 4/6 beaten 4.25 vs ZEPHYR.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "6",
            "field": "14",
            "beaten": "4.5L",
            "wt": "54",
            "odds": "7",
            "winner": "TOUCH OF MYSTIC"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "6",
            "beaten": "4.25L",
            "wt": "58",
            "odds": "9/2",
            "winner": "ZEPHYR"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "9",
            "beaten": "0.5L",
            "wt": "55",
            "odds": "20",
            "winner": "MAJESTICUS"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "10",
            "field": "14",
            "beaten": "13L",
            "wt": "53.5",
            "odds": "20",
            "winner": "ESTEBAN"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-10)",
            "note": "Begum (C. Umesh), Regal Warrior (Nazil), 1-05 800/51, 600/39 Level jump, former finished 5ls ahead"
          },
          {
            "date": "11 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-10)",
            "note": "Regal Warrior (Umesh) 50 600 38, Moved well."
          },
          {
            "date": "21 Aug",
            "venue": "PUN",
            "clock": "1000m gate practice (-4)",
            "note": "Regal Warrior (Amyn), Pour Me A Peg (App), Philatelist (Umesh), 1-11 800/53, 600/40 Trio jumped out well, they were 2Ls & 4Ls separate them."
          },
          {
            "date": "27 Jul",
            "venue": "PUN",
            "clock": "1000m gate practice (-9)",
            "note": "Midnight Hammer (Umesh), Regal Warrior (Amyn), 1-06 800 52, 600 40, Pair jumped out smartly & moved together."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 9,
        "name": "FANTASTICA",
        "age": "3y b f",
        "pedigree": "Fiero(JPN) - In The Stars",
        "trainer": "Aman Hussain",
        "jockey": "S Siddharth",
        "wt": "57.5",
        "al": "2.5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 27",
        "last5": "10-.",
        "tissue": "13/10",
        "rank": 1,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 32.",
        "similar": "No race form.",
        "form": [],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-3)",
            "note": "Fantastica (App) 57 600/43 Easy"
          },
          {
            "date": "08 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-6)",
            "note": "Fantastica (Prasad) 54 600/40 Easy"
          },
          {
            "date": "13 Sep",
            "venue": "PUN",
            "clock": "600m inner sand (-5)",
            "note": "Fantastica (App), Ar Legend (Shubham), 40 Former finished 5Ls ahead."
          },
          {
            "date": "07 Sep",
            "venue": "PUN",
            "clock": "1000m gate practice (-4)",
            "note": "Fantastica (App), Ar Legend (I.Shaikh), 1-11 800 55, 600 42, Level jump, former finished well clear."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 3,
        "name": "SYNERGY",
        "age": "3y dkb f",
        "pedigree": "Arod(IRE) - Southern Sky",
        "trainer": "Deepesh Narredu",
        "jockey": "S J Sunil",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "BLK-TS",
        "rtg": "0 / 27",
        "last5": "10-7-.",
        "tissue": "99/5",
        "rank": 7,
        "verdict": "Last: 15 Nov 26 PUN 1200M 10/14 beaten 10 at 20 off ?, 54.5kg. 35 days out. HCP 10. Latest work 12 Dec MUM: Nebraska (S.J.Sunil), Synergy (Gore), 1-06 800/52, 600/39 Level jump, former finished a length ahead",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Maiden, 10/14 beaten 10 vs STYX.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "10",
            "field": "14",
            "beaten": "10L",
            "wt": "54.5",
            "odds": "20",
            "winner": "STYX"
          }
        ],
        "work": [
          {
            "date": "12 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "Nebraska (S.J.Sunil), Synergy (Gore), 1-06 800/52, 600/39 Level jump, former finished a length ahead"
          },
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-6)",
            "note": "Nebraska (S.J.Sunil), Synergy (Gore), 54 600/39 Pair level"
          },
          {
            "date": "04 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-3)",
            "note": "Cambridge (S.J. Sunil), Synergy (App), 57 600/42 Former better"
          },
          {
            "date": "28 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-6)",
            "note": "Synergy (S.J.Sunil) 39 Easy"
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 8,
        "name": "AEON FLUX",
        "age": "4y b f",
        "pedigree": "Tenth Star(IRE) - Astral",
        "trainer": "Faisal A Abbas",
        "jockey": "K Nazil",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "27 / 26",
        "last5": "4-5-5-8-1-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 15 Nov 26 PUN 1200M 8/11 beaten 9.25 at 20 off 27, 52.5kg. 35 days out. HCP 4. Latest work 16 Dec MUM: Aeon Flux (Umesh) 54 600/41 Easy",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Class 4, 8/11 beaten 9.25 vs ZEPHYR.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "11",
            "beaten": "9.25L",
            "wt": "52.5",
            "odds": "20",
            "winner": "ZEPHYR"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "10",
            "beaten": "4.75L",
            "wt": "53.5",
            "odds": "12",
            "winner": "APPALACHIAN"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "5",
            "field": "12",
            "beaten": "0.75L",
            "wt": "53.5",
            "odds": "20",
            "winner": "YINSIRUK"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "10",
            "beaten": "6.75L",
            "wt": "57.5",
            "odds": "15",
            "winner": "GOLD BAR"
          }
        ],
        "work": [
          {
            "date": "16 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-6)",
            "note": "Aeon Flux (Umesh) 54 600/41 Easy"
          },
          {
            "date": "04 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Aeon Flux (Umesh), Darcy (Amyn), 51 600 39, Former retains form & finished a length ahead."
          },
          {
            "date": "13 Jul",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Aeon Flux (Umesh), Cinderella's Dream (Nazil), 1-07 800 53, 600 40, Former finished dist ahead."
          },
          {
            "date": "27 Jun",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Aeon Flux (Umesh) 55 600 41, Easy."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 5,
        "name": "FLIP THAT SWITCH",
        "age": "3y b f",
        "pedigree": "Desert God - Ikigai",
        "trainer": "Nirad Karanjawala",
        "jockey": "Mustakim Alam",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "27 / 26",
        "last5": "12-7-5-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 06 Dec 26 MUM 1200M 7/11 beaten 10.5 at 15 off 27, 57kg. 14 days out. HCP 6. Latest work 02 Dec MUM: Flip That Switch (RB) 49 600/36 Speedy display",
        "similar": "Nearest trip: 06 Dec 26 MUM 1200M Maiden, 7/11 beaten 10.5 vs PRIORITY ROAD.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "7",
            "field": "11",
            "beaten": "10.5L",
            "wt": "57",
            "odds": "15",
            "winner": "PRIORITY ROAD"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "12",
            "field": "14",
            "beaten": "16.25L",
            "wt": "54.5",
            "odds": "20",
            "winner": "STYX"
          }
        ],
        "work": [
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-11)",
            "note": "Flip That Switch (RB) 49 600/36 Speedy display"
          },
          {
            "date": "26 Nov",
            "venue": "MUM",
            "clock": "800m inner sand (-6)",
            "note": "Flip That Switch (RB) 54 600/39 Moved freely"
          },
          {
            "date": "06 Nov",
            "venue": "PUN",
            "clock": "1000m gate practice (-10)",
            "note": "Flip That Switch (Rb) 1-5 800 In 51 600 In 39 Good jump & was pushed."
          },
          {
            "date": "30 Oct",
            "venue": "PUN",
            "clock": "1000m gate practice (-7)",
            "note": "Flip That Switch (Rb) 1-8 800 In 53 600 In 40 Good jump."
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 1,
        "name": "WARLOCK",
        "age": "4y b g",
        "pedigree": "Deauville(IRE) - Woman O War",
        "trainer": "Faisal A Abbas",
        "jockey": "Ankush",
        "wt": "56.5",
        "al": "5",
        "shoes": "A",
        "eq": "",
        "rtg": "27 / 25",
        "last5": "8-11-5-8-3-.",
        "tissue": "53/10",
        "rank": 3,
        "verdict": "Last: 22 Feb 26 MUM 1600M 8/15 beaten 3.25 at 25/4 off 27, 52.5kg. 301 days out. 5kg claim. HCP 22. Latest work 02 Aug PUN: Warlock (Amyn) 1-08 800 53, 600 40, Easy.",
        "similar": "Nearest trip: 02 Nov 25 PUN 1200M Class 4, 11/12 beaten 6.5 vs DANCING CLOUD.",
        "form": [
          {
            "date": "22 Feb 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "8",
            "field": "15",
            "beaten": "3.25L",
            "wt": "52.5",
            "odds": "25/4",
            "winner": "ALGONQUIN"
          },
          {
            "date": "01 Feb 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "5",
            "field": "11",
            "beaten": "2.75L",
            "wt": "52.5",
            "odds": "11",
            "winner": "VINCERO"
          },
          {
            "date": "02 Nov 25",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "11",
            "field": "12",
            "beaten": "6.5L",
            "wt": "59",
            "odds": "15",
            "winner": "DANCING CLOUD"
          },
          {
            "date": "02 Feb 25",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "8",
            "field": "12",
            "beaten": "11.5L",
            "wt": "56",
            "odds": "10",
            "winner": "FYNBOS"
          }
        ],
        "work": [
          {
            "date": "02 Aug",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Warlock (Amyn) 1-08 800 53, 600 40, Easy."
          },
          {
            "date": "27 Jun",
            "venue": "PUN",
            "clock": "600m inner sand (-3)",
            "note": "Warlock (Amyn), Bravo Zulu (Umesh), 42 Pair level."
          }
        ]
      },
      {
        "cloth": 10,
        "draw": 10,
        "name": "ROGUE",
        "age": "3y dkb f",
        "pedigree": "Leitir Mor(IRE) - Windsor Manor",
        "trainer": "Shazaan Shah",
        "jockey": "Dario Vargiu",
        "wt": "55",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "22 / 22",
        "last5": "6-4-3-5-4-.",
        "tissue": "52/5",
        "rank": 5,
        "verdict": "Last: 15 Nov 26 PUN 1200M 5/14 beaten 3.25 at 15 off 22, 54.5kg. 35 days out. HCP 16. Latest work 17 Dec MUM: Rogue (Dario Vargiu), Lord Murphy (Zeeshan), 55 600 former superior",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Maiden, 5/14 beaten 3.25 vs STYX.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "5",
            "field": "14",
            "beaten": "3.25L",
            "wt": "54.5",
            "odds": "15",
            "winner": "STYX"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "3",
            "field": "6",
            "beaten": "5L",
            "wt": "50",
            "odds": "13/4",
            "winner": "SAINT SIZZLE"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "4",
            "field": "12",
            "beaten": "7L",
            "wt": "54.5",
            "odds": "20",
            "winner": "PURE SOUL"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "6",
            "field": "10",
            "beaten": "5.25L",
            "wt": "54.5",
            "odds": "10",
            "winner": "RED LIGHTNING"
          }
        ],
        "work": [
          {
            "date": "17 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-5)",
            "note": "Rogue (Dario Vargiu), Lord Murphy (Zeeshan), 55 600 former superior"
          },
          {
            "date": "12 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "Sacred Flash (Zeeshan), Rogue (Aditya), 1-06 600/38 Pair moved together"
          },
          {
            "date": "17 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Rogue (Zeeshan), Dash (Aditya), 1-06 800 51, 600 38, Former pleased."
          },
          {
            "date": "10 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Rogue (Zeeshan), Dash (Aditya), 1-07 800 53, 600 40, Pair moved together."
          }
        ]
      }
    ]
  },
  {
    "no": 6,
    "official": 33,
    "name": "The S. M. Cama Music And Production Private Limited Million",
    "class": "Term Race / For Horses 3 years old and over (No allowance can be claimed)",
    "dist": "1200m",
    "time": "03:30 PM",
    "purse": "₹2230000",
    "record": "17 Dec 2023 MARKET KING 58.5 Kgs 1:08.65 Secs",
    "shape": "8-runner. Term Race / For Horses 3 years old and over (No allowance can be claimed)",
    "similarRace": "IndiaRace: 1. TIME AND TIDE (1) 2. ENCINO (2) 3. CREDENCE (7). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win ENCINO (2).",
    "irPick": "1. TIME AND TIDE (1) 2. ENCINO (2) 3. CREDENCE (7)",
    "ourPick": "ENCINO (2)",
    "nap": true,
    "runners": [
      {
        "cloth": 1,
        "draw": 4,
        "name": "TIME AND TIDE",
        "age": "6y dkb h",
        "pedigree": "Dali(USA) - Starlet",
        "trainer": "Adhiraj S Jodha",
        "jockey": "A Sandesh",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "125 / 123",
        "last5": "1-1-2-6-1-.",
        "tissue": "44/5",
        "rank": 7,
        "verdict": "Last: 24 Oct 26 MYS 1200M 6/7 beaten 10.5 at 3 off 125, 57kg. 57 days out. HCP 108. Latest work 16 Dec MUM: Time And Tide (Ramswarup) 52 600/37 Moved nicely",
        "similar": "Nearest trip: 24 Oct 26 MYS 1200M Term Race, 6/7 beaten 10.5 vs RIEKO.",
        "form": [
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Term Race",
            "pos": "6",
            "field": "7",
            "beaten": "10.5L",
            "wt": "57",
            "odds": "3",
            "winner": "RIEKO"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "2",
            "field": "5",
            "beaten": "0.5L",
            "wt": "59",
            "odds": "11/10",
            "winner": "MISS AMERICAN PIE"
          },
          {
            "date": "31 Jan 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Term Race",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "59",
            "odds": "1",
            "winner": "TIME AND TIDE"
          },
          {
            "date": "07 Sep 25",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "60",
            "odds": "80/100",
            "winner": "TIME AND TIDE"
          }
        ],
        "work": [
          {
            "date": "16 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Time And Tide (Ramswarup) 52 600/37 Moved nicely"
          },
          {
            "date": "10 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-12)",
            "note": "Time And Tide (Sandesh) 1-33 1000/1-03, 800/50, 600/38 Moved well"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-3)",
            "note": "Time And Tide (Santosh G) 42 Handy"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-10)",
            "note": "Time And Tide (Sandesh) 1-05 800/51, 600/39 Moved well"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 6,
        "name": "ENCINO",
        "age": "4y dkb g",
        "pedigree": "Gusto(GB) - Choice House(USA)",
        "trainer": "Adhiraj S Jodha",
        "jockey": "P Trevor",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-HOOD",
        "rtg": "115 / 121",
        "last5": "1-2-1-2-2-.",
        "tissue": "9/4",
        "rank": 1,
        "verdict": "Last: 24 Oct 26 MYS 1200M 2/7 beaten 0 at 8 off 115, 57kg. 57 days out. HCP 119. Latest work 09 Dec MUM: Encino (Santosh G) 50 600/37 Moved well",
        "similar": "Nearest trip: 24 Oct 26 MYS 1200M Term Race, 2/7 beaten 0 vs RIEKO.",
        "form": [
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Term Race",
            "pos": "2",
            "field": "7",
            "beaten": "0L",
            "wt": "57",
            "odds": "8",
            "winner": "RIEKO"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Term Race",
            "pos": "1",
            "field": "4",
            "beaten": "won",
            "wt": "59",
            "odds": "9/10",
            "winner": "ENCINO"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "2",
            "field": "5",
            "beaten": "0L",
            "wt": "54.5",
            "odds": "1",
            "winner": "ULTIMO"
          },
          {
            "date": "24 Jul 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "57",
            "odds": "30/100",
            "winner": "ENCINO"
          }
        ],
        "work": [
          {
            "date": "09 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-10)",
            "note": "Encino (Santosh G) 50 600/37 Moved well"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-9)",
            "note": "Encino (Santosh) 51 600/37 Moved nicely"
          },
          {
            "date": "22 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Encino (Santosh) 54 600/40 Unextended"
          },
          {
            "date": "18 Oct",
            "venue": "BAN",
            "clock": "1000m outer sand (-6)",
            "note": "Encino (Suraj Narredu) 1-9 600 In 40 Caught The Eye."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 8,
        "name": "DREAM SELLER",
        "age": "6y b g",
        "pedigree": "Phoenix Tower(USA) - Maluku(USA)",
        "trainer": "P S Chouhan",
        "jockey": "Akshay Kumar",
        "wt": "55",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "117 / 115",
        "last5": "5-2-1-3-6-.",
        "tissue": "63/10",
        "rank": 4,
        "verdict": "Last: 27 Sep 26 PUN 1200M 3/5 beaten 3 at 2 off 117, 55kg. 84 days out. HCP 111. Latest work 14 Dec MUM: Dream Seller (Bhawani) 53 600/41 Moved freely",
        "similar": "Nearest trip: 27 Sep 26 PUN 1200M For Horses, 3/5 beaten 3 vs MISS AMERICAN PIE.",
        "form": [
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "3",
            "field": "5",
            "beaten": "3L",
            "wt": "55",
            "odds": "2",
            "winner": "MISS AMERICAN PIE"
          },
          {
            "date": "25 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "60",
            "odds": "85/100",
            "winner": "DREAM SELLER"
          },
          {
            "date": "28 Jun 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "2",
            "field": "5",
            "beaten": "0.75L",
            "wt": "57",
            "odds": "12/10",
            "winner": "RIEKO"
          },
          {
            "date": "29 Mar 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "5",
            "field": "7",
            "beaten": "6L",
            "wt": "65.5",
            "odds": "7/2",
            "winner": "SOCIAL BUTTERFLY"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Dream Seller (Bhawani) 53 600/41 Moved freely"
          },
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-9)",
            "note": "Dream Seller (Bhawani) 51 600/39 Stretched out well"
          },
          {
            "date": "28 Nov",
            "venue": "MUM",
            "clock": "1000m gate practice (-12)",
            "note": "Dream Seller (Bhawani) 1-03 800/49, 600/37 Good jump, moved nicely"
          },
          {
            "date": "23 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Dream Seller (Kaviraj) 56 600/42 Easy"
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 5,
        "name": "MARKET KING",
        "age": "9y b g",
        "pedigree": "Leitir Mor(IRE) - Only For Gold",
        "trainer": "Imtiaz A Sait",
        "jockey": "S Siddharth",
        "wt": "53",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "106 / 106",
        "last5": "3-3-7-4-6-.",
        "tissue": "63/10",
        "rank": 5,
        "verdict": "Last: 06 Dec 26 MUM 1200M 4/8 beaten 1.5 at 10 off 106, 59kg. 14 days out. HCP 111. Latest work 01 Dec MUM: Bee Magical (Neeraj), Market King (C.S. Jodha), 1-23 1000/1-08, 800/54, 600/41 Former finished 2ls ahead",
        "similar": "Nearest trip: 06 Dec 26 MUM 1200M Class 1, 4/8 beaten 1.5 vs SCARAMOUCHE.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "4",
            "field": "8",
            "beaten": "1.5L",
            "wt": "59",
            "odds": "10",
            "winner": "SCARAMOUCHE"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "7",
            "field": "8",
            "beaten": "7.25L",
            "wt": "59",
            "odds": "9",
            "winner": "CREDENCE"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "3",
            "field": "7",
            "beaten": "2.5L",
            "wt": "62",
            "odds": "12",
            "winner": "CREDENCE"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 1",
            "pos": "3",
            "field": "6",
            "beaten": "4L",
            "wt": "60",
            "odds": "9",
            "winner": "CHAGALL"
          }
        ],
        "work": [
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-7)",
            "note": "Bee Magical (Neeraj), Market King (C.S. Jodha), 1-23 1000/1-08, 800/54, 600/41 Former finished 2ls ahead"
          },
          {
            "date": "30 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-4)",
            "note": "Market King (Hamir) 41 Easy."
          },
          {
            "date": "10 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Market King (Vishal) 54 600 40, Handy."
          },
          {
            "date": "23 Aug",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Market King (Vivek G) 1-05 800 51, 600 39, Pleased."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 2,
        "name": "SCARAMOUCHE",
        "age": "5y b g",
        "pedigree": "Roderic O'connor(IRE) - Isn't She Special",
        "trainer": "Behram Cama",
        "jockey": "T S Jodha",
        "wt": "53",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "89 / 98",
        "last5": "5-1-6-1-5-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 06 Dec 26 MUM 1200M 1/8 beaten won at 10 off 89, 50.5kg. 14 days out. HCP 98. Latest work 03 Dec MUM: Scaramouche (T.S. Jodha) 41 Unextended",
        "similar": "Nearest trip: 06 Dec 26 MUM 1200M Class 1, 1/8 beaten 0 vs SCARAMOUCHE.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "50.5",
            "odds": "10",
            "winner": "SCARAMOUCHE"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "6",
            "field": "8",
            "beaten": "7.25L",
            "wt": "50.5",
            "odds": "9/2",
            "winner": "CREDENCE"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "58.5",
            "odds": "2.50",
            "winner": "SCARAMOUCHE"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "5",
            "field": "8",
            "beaten": "2.25L",
            "wt": "58.5",
            "odds": "12",
            "winner": "BEE MAGICAL"
          }
        ],
        "work": [
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-4)",
            "note": "Scaramouche (T.S. Jodha) 41 Unextended"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "Scaramouche (T.S. Jodha) 1-06 800/52, 600/38 Pushed"
          },
          {
            "date": "22 Nov",
            "venue": "MUM",
            "clock": "600m inner sand (-7)",
            "note": "Scaramouche (T.S. Jodha) 38 Easy"
          },
          {
            "date": "22 Nov",
            "venue": "MUM",
            "clock": "600m inner sand (-7)",
            "note": "Scaramouche (T.S. Jodha) 38 Easy"
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 1,
        "name": "WESTERN STAR",
        "age": "4y b c",
        "pedigree": "Dali(USA) - Lucky",
        "trainer": "Narendra Lagad",
        "jockey": "Antony Raj S",
        "wt": "53",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "105 / 105",
        "last5": "4-5-2-3-8-.",
        "tissue": "28/5",
        "rank": 3,
        "verdict": "Last: 06 Dec 26 MUM 1200M 0/8 beaten 0 at ? off 105, 58.5kg. 14 days out. HCP 112. Latest work 30 Nov MUM: Western Star (RB) 1-14 1000/1-02, 800/49, 600/35 Worked well",
        "similar": "Nearest trip: 06 Dec 26 MUM 1200M Class 1, 0/8 beaten 0 vs SCARAMOUCHE.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "0",
            "field": "8",
            "beaten": "0L",
            "wt": "58.5",
            "odds": "",
            "winner": "SCARAMOUCHE"
          },
          {
            "date": "17 Jul 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 1",
            "pos": "3",
            "field": "5",
            "beaten": "2.5L",
            "wt": "60.5",
            "odds": "20",
            "winner": "SOVEREIGN KING"
          },
          {
            "date": "15 Mar 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "2",
            "field": "7",
            "beaten": "1.75L",
            "wt": "57.5",
            "odds": "12",
            "winner": "DREAM SELLER"
          },
          {
            "date": "01 Feb 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "5",
            "field": "9",
            "beaten": "2.75L",
            "wt": "56",
            "odds": "14/10",
            "winner": "SOCIAL BUTTERFLY"
          }
        ],
        "work": [
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "1200m outer sand (-16)",
            "note": "Western Star (RB) 1-14 1000/1-02, 800/49, 600/35 Worked well"
          },
          {
            "date": "20 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-12)",
            "note": "Western Star (Avinash) 1-03 800/51, 600/40 Easy"
          },
          {
            "date": "16 Nov",
            "venue": "PUN",
            "clock": "1400m gate practice (-16)",
            "note": "D'Artagnan (Kirtish), Cosmology (app), Zacharias (P.Dhebe), Delilah (Ajinkya), Golden Heart (Gore), Western Star (Avinash), Nicolo (Md Akram), Gray (Vishal), Thunder (Siddharth), Word Of Honour (S.J.Sunil), 1-29:65 600/35 3, 4, 5, 2 & 5, Thunder & Word Of Honour were slowly off from gate. Note D'Artagnan & Cosmology."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 7,
        "name": "CREDENCE",
        "age": "5y b m",
        "pedigree": "Excellent Art(GB) - Maleficent",
        "trainer": "Shazaan Shah",
        "jockey": "Dario Vargiu",
        "wt": "51.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "106 / 115",
        "last5": "6-2-1-1-3-.",
        "tissue": "31/8",
        "rank": 2,
        "verdict": "Last: 05 Nov 26 PUN 1200M 1/8 beaten won at 3 off 106, 58.5kg. 45 days out. HCP 115. Latest work 12 Dec MUM: Credence (Aditya) 1-02 800/48, 600/36 Worked well",
        "similar": "Nearest trip: 05 Nov 26 PUN 1200M Class 1, 1/8 beaten 0 vs CREDENCE.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "58.5",
            "odds": "3",
            "winner": "CREDENCE"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "58.5",
            "odds": "5",
            "winner": "CREDENCE"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "2",
            "field": "6",
            "beaten": "1.25L",
            "wt": "58",
            "odds": "16/10",
            "winner": "SHAMBALA"
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "6",
            "field": "12",
            "beaten": "4.25L",
            "wt": "60.5",
            "odds": "15",
            "winner": "MASATO"
          }
        ],
        "work": [
          {
            "date": "12 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-13)",
            "note": "Credence (Aditya) 1-02 800/48, 600/36 Worked well"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "Credence (Dario Gargiu) 1-06 800/51, 600/38 Moved nicely"
          },
          {
            "date": "30 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Credence (Zheeshan) 1-6 800 In 51 600 In 38 Moved freely."
          },
          {
            "date": "07 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Credence (Aditya) 51 600 38, Speedy display."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 3,
        "name": "SOCIAL BUTTERFLY",
        "age": "4y b f",
        "pedigree": "Excellent Art(GB) - Lady Danehill",
        "trainer": "Dallas Todywalla",
        "jockey": "Neeraj Rawal",
        "wt": "51.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "106 / 105",
        "last5": "4-4-4-5-4-.",
        "tissue": "7/1",
        "rank": 6,
        "verdict": "Last: 06 Dec 26 MUM 1200M 5/8 beaten 2.25 at 17/10 off 106, 59kg. 14 days out. HCP 110. Latest work 14 Dec MUM: Social Butterfly (Neeraj) 50 600/37 Moved fleuntly",
        "similar": "Nearest trip: 06 Dec 26 MUM 1200M Class 1, 5/8 beaten 2.25 vs SCARAMOUCHE.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "5",
            "field": "8",
            "beaten": "2.25L",
            "wt": "59",
            "odds": "17/10",
            "winner": "SCARAMOUCHE"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "4",
            "field": "5",
            "beaten": "4L",
            "wt": "51.5",
            "odds": "15",
            "winner": "MISS AMERICAN PIE"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Term Race",
            "pos": "4",
            "field": "4",
            "beaten": "6L",
            "wt": "57.5",
            "odds": "5",
            "winner": "ENCINO"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "4",
            "field": "5",
            "beaten": "2.75L",
            "wt": "53",
            "odds": "3",
            "winner": "ULTIMO"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-10)",
            "note": "Social Butterfly (Neeraj) 50 600/37 Moved fleuntly"
          },
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-11)",
            "note": "Social Butterfly (Sandesh) 1-04 800/50, 600/38 Impressed"
          },
          {
            "date": "24 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-12)",
            "note": "Social Butterfly (Mosin) 1-03 800/50, 600/38 Impressed"
          },
          {
            "date": "13 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-12)",
            "note": "Social Butterfly (Mosin) 1-3 800 In 50 600 In 38 Pleased."
          }
        ]
      }
    ]
  },
  {
    "no": 7,
    "official": 34,
    "name": "The Indian 1000 Guineas (Gr.1)",
    "class": "Term Race / For Horses 3 years old only (No allowance can be claimed)",
    "dist": "1600m",
    "time": "04:00 PM",
    "purse": "₹7500000",
    "record": "15 Mar 2026 ZUCCARO 53.5 Kgs 1:33.96 Secs",
    "shape": "11-runner. Term Race / For Horses 3 years old only (No allowance can be claimed)",
    "similarRace": "IndiaRace: 1. MAHOGANY (3) 2. VORTEX (11) 3. MINARI (6). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win MAHOGANY (3).",
    "irPick": "1. MAHOGANY (3) 2. VORTEX (11) 3. MINARI (6)",
    "ourPick": "MAHOGANY (3)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 3,
        "name": "CAVIAR QUEEN",
        "age": "3y b f",
        "pedigree": "Win Legend(JPN) - Maun Vrat(IRE)",
        "trainer": "Adhiraj S Jodha",
        "jockey": "A Sandesh",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-HOOD",
        "rtg": "45 / 47",
        "last5": "6-1-2-3-3-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 29 Nov 26 MUM 1400M 3/5 beaten 2 at 11/2 off 45, 53kg. 21 days out. HCP 36. Latest work 14 Dec MUM: Caviar Queen (Ramswarup) 56 600/41 Easy",
        "similar": "Nearest trip: 29 Nov 26 MUM 1400M Class 3, 3/5 beaten 2 vs INVINCIBLE FORCE.",
        "form": [
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "3",
            "field": "5",
            "beaten": "2L",
            "wt": "53",
            "odds": "11/2",
            "winner": "INVINCIBLE FORCE"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "6",
            "beaten": "0L",
            "wt": "59.5",
            "odds": "18/10",
            "winner": "SAINT SIZZLE"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "54",
            "odds": "7",
            "winner": "CAVIAR QUEEN"
          },
          {
            "date": "26 Feb 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "6",
            "field": "10",
            "beaten": "8L",
            "wt": "54.5",
            "odds": "17/10",
            "winner": "MENORCA"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Caviar Queen (Ramswarup) 56 600/41 Easy"
          },
          {
            "date": "24 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-4)",
            "note": "Caviar Queen (Mustakim) 1-11 800/56, 600/42 Easy"
          },
          {
            "date": "18 Nov",
            "venue": "PUN",
            "clock": "1200m inner sand (-10)",
            "note": "Caviar Queen (Ramswarup), Antino (Ajinkya), 1-20 1000/1-05, 800/51, 600/39 Former moved well & finished ahead."
          },
          {
            "date": "15 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Minimus (Dashrath), Caviar Queen (Kaviraj), 1-05 800 51, 600 38, Pair moved fluently."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 1,
        "name": "CHERUBINE",
        "age": "3y ch f",
        "pedigree": "Ghaiyyath(IRE) - Angel's Glory(GB)",
        "trainer": "P Shroff",
        "jockey": "Neeraj Rawal",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "30 / 39",
        "last5": "4-2-1-10-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 06 Dec 26 MUM 1400M 1/10 beaten won at 80/100 off 30, 54kg. 14 days out. HCP 39. Latest work 17 Dec MUM: Cherubine (Neeraj), Rossetti (P.Dhebe), 1-39 800/54, 600/40 Former started 4ls behind & easily finished 2ls ahead",
        "similar": "Nearest trip: 06 Dec 26 MUM 1400M Class 4, 1/10 beaten 0 vs CHERUBINE.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "1",
            "field": "10",
            "beaten": "won",
            "wt": "54",
            "odds": "80/100",
            "winner": "CHERUBINE"
          },
          {
            "date": "12 Feb 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "2",
            "field": "7",
            "beaten": "1.25L",
            "wt": "54.5",
            "odds": "15/4",
            "winner": "ENRICH"
          },
          {
            "date": "28 Dec 25",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "4",
            "field": "8",
            "beaten": "6.25L",
            "wt": "54.5",
            "odds": "10",
            "winner": "D'ARTAGNAN"
          }
        ],
        "work": [
          {
            "date": "17 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-6)",
            "note": "Cherubine (Neeraj), Rossetti (P.Dhebe), 1-39 800/54, 600/40 Former started 4ls behind & easily finished 2ls ahead"
          },
          {
            "date": "15 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-5)",
            "note": "Cherubine (Neeraj), Cosmology (Kirtish), 1-40 800/55, 600/41 Pair moved freely"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-7)",
            "note": "Cherubine (Neeraj) 1-23 1000/1-08, 800/55, 600/41 Moved freely"
          },
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-9)",
            "note": "Cherubine (Neeraj), Rosario (Yash), 1-36 1200/1-21, 1000/1-06, 800/53, 600/39 Former started 4ls behind & moved well to finished 3ls ahead"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 6,
        "name": "MAHOGANY",
        "age": "3y dkb f",
        "pedigree": "Phoenix Tower(USA) - Maisha",
        "trainer": "P Shroff",
        "jockey": "Vivek G",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-HOOD-EP",
        "rtg": "67 / 74",
        "last5": "1-3-2-1-2-.",
        "tissue": "1/4",
        "rank": 1,
        "verdict": "Last: 27 Nov 26 BAN 1600M 1/5 beaten won at 18/10 off 67, 57kg. 23 days out. HCP 74. Latest work 20 Nov BAN: Mahogany (G Vivek) 1-39 1200 In 1-25 1000 In 1-11.5 600 In 43.5 Worked Well.",
        "similar": "Nearest trip: 27 Nov 26 BAN 1600M Term Race, 1/5 beaten 0 vs MAHOGANY.",
        "form": [
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "1",
            "field": "5",
            "beaten": "won",
            "wt": "57",
            "odds": "18/10",
            "winner": "MAHOGANY"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "2",
            "field": "11",
            "beaten": "1.5L",
            "wt": "54.5",
            "odds": "25/4",
            "winner": "ROYAL LEGACY"
          },
          {
            "date": "04 Oct 26",
            "venue": "HYD",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "3",
            "field": "14",
            "beaten": "2L",
            "wt": "54.5",
            "odds": "6",
            "winner": "BUDDY"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "1",
            "field": "5",
            "beaten": "won",
            "wt": "59",
            "odds": "60/100",
            "winner": "MAHOGANY"
          }
        ],
        "work": [
          {
            "date": "20 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (-6)",
            "note": "Mahogany (G Vivek) 1-39 1200 In 1-25 1000 In 1-11.5 600 In 43.5 Worked Well."
          },
          {
            "date": "18 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (-4)",
            "note": "Myrina (Shreyas Singh), Mahogany (G.vivek), 1-41 1200/1-26.5, 1000/1-13, 600/44 They worked well"
          },
          {
            "date": "21 Oct",
            "venue": "BAN",
            "clock": "1600m outer sand (-7)",
            "note": "Duke Of Tuscany (Shreyas Singh), Mahogany (G.Vivek), 1-53 1400 In 1-38 1200 In 1-24.5 1000 In 1-12 600 In 45 Former 5 Lengths Ahead."
          },
          {
            "date": "18 Oct",
            "venue": "BAN",
            "clock": "1400m outer sand (-3)",
            "note": "Duke Of Tuscany (Shreyas Singh), Mahogany (G Vivek), 1-42 1200 In 1-28, 1000 In 1-14.5, 600 In 45 They Level."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 7,
        "name": "MENORCA",
        "age": "3y ch f",
        "pedigree": "Leitir Mor(IRE) - Merletta(GB)",
        "trainer": "Dallas Todywalla",
        "jockey": "Sam James",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "35 / 33",
        "last5": "5-4-4-4-8-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 06 Dec 26 MUM 1400M 4/10 beaten 6 at 15 off 35, 56.5kg. 14 days out. HCP 25. Latest work 28 Nov MUM: Menorca (Mosin), Mystica (N.Bhosale), 1-05 800/51, 600/38 Pair moved nicely",
        "similar": "Nearest trip: 06 Dec 26 MUM 1400M Class 4, 4/10 beaten 6 vs CHERUBINE.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "10",
            "beaten": "6L",
            "wt": "56.5",
            "odds": "15",
            "winner": "CHERUBINE"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "11",
            "beaten": "3.5L",
            "wt": "56.5",
            "odds": "5/4",
            "winner": "RULES"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "4",
            "field": "12",
            "beaten": "0.75L",
            "wt": "56.5",
            "odds": "12",
            "winner": "YINSIRUK"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "5",
            "field": "9",
            "beaten": "3.5L",
            "wt": "59",
            "odds": "9/2",
            "winner": "MAJESTICUS"
          }
        ],
        "work": [
          {
            "date": "28 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-10)",
            "note": "Menorca (Mosin), Mystica (N.Bhosale), 1-05 800/51, 600/38 Pair moved nicely"
          },
          {
            "date": "06 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-12)",
            "note": "Menorca (N.Bhosale), Social Butterfly (Mosin), 1-3 800 In 49 600 In 38 Former moved nicely & finished level."
          },
          {
            "date": "30 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-10)",
            "note": "Menorca (N.Bhosale), Commanchero (Gore), 50 600 In 37 Former stretched out well & finished 5ls ahead."
          },
          {
            "date": "23 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-11)",
            "note": "Menorca (Mosin) 1-19 1000/1-06, 800/52, 600/40 pleased."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 4,
        "name": "MIAMI VICE",
        "age": "3y b f",
        "pedigree": "Starspangledbanner(AUS) - Darinja(FR)",
        "trainer": "M K Jadhav",
        "jockey": "Suraj Narredu",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "40 / 40",
        "last5": "3-1-6-9-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 05 Nov 26 PUN 1600M 6/7 beaten 8.75 at 3.75 off 40, 55.5kg. 45 days out. HCP 18. Latest work 16 Dec MUM: Miami Vice (Parmar) 52 600/38 Moved we",
        "similar": "Nearest trip: 05 Nov 26 PUN 1600M Term Race, 6/7 beaten 8.75 vs ZUNIGA.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "6",
            "field": "7",
            "beaten": "8.75L",
            "wt": "55.5",
            "odds": "3.75",
            "winner": "ZUNIGA"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "54.5",
            "odds": "11/10",
            "winner": "MIAMI VICE"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Term Race",
            "pos": "3",
            "field": "9",
            "beaten": "4L",
            "wt": "54.5",
            "odds": "16/10",
            "winner": "YINSIRUK"
          }
        ],
        "work": [
          {
            "date": "16 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Miami Vice (Parmar) 52 600/38 Moved we"
          },
          {
            "date": "03 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Miami Vice (Parmar) 53 600 In 39 Unextended."
          },
          {
            "date": "29 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-8)",
            "note": "Miami Vice (Parmar) 1-22 1000 In 1-7 800 In 52 600 In 38 Pleased."
          },
          {
            "date": "24 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-10)",
            "note": "Miami Vice (Dhebe) 1-20 1000 1-05, 800 50, 600 38, Impressed"
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 9,
        "name": "MINARI",
        "age": "3y b f",
        "pedigree": "Roderic O'connor(IRE) - Free Gold",
        "trainer": "Imtiaz A Sait",
        "jockey": "Akshay Kumar",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "65 / 67",
        "last5": "4-6-1-2-4-.",
        "tissue": "37/5",
        "rank": 3,
        "verdict": "Last: 06 Dec 26 MUM 1400M 2/6 beaten 1 at 7 off 65, 51.5kg. 14 days out. HCP 55. Latest work 01 Dec MUM: Minari (Neeraj), Rivayat (C.S. Jodha), 1-38 1200/1-23, 1000/1-08, 800/55, 600/41 Former started 2ls behind & finished level",
        "similar": "Nearest trip: 06 Dec 26 MUM 1400M Class 2, 2/6 beaten 1 vs JAANDAAR.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "2",
            "field": "6",
            "beaten": "1L",
            "wt": "51.5",
            "odds": "7",
            "winner": "JAANDAAR"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "56",
            "odds": "",
            "winner": "MINARI"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "6",
            "field": "7",
            "beaten": "16.25L",
            "wt": "54.5",
            "odds": "20",
            "winner": "JAANDAAR"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "4",
            "field": "7",
            "beaten": "4L",
            "wt": "55",
            "odds": "20",
            "winner": "JAANDAAR"
          }
        ],
        "work": [
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-7)",
            "note": "Minari (Neeraj), Rivayat (C.S. Jodha), 1-38 1200/1-23, 1000/1-08, 800/55, 600/41 Former started 2ls behind & finished level"
          },
          {
            "date": "14 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Minari (Neeraj) 56 600 41, Easy."
          },
          {
            "date": "09 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-10)",
            "note": "Minari (Neeraj), Rivayat (Hamir), 1-20 1000 1-05, 800 52, 600 39, Pair moved together."
          },
          {
            "date": "04 Sep",
            "venue": "PUN",
            "clock": "1200m inner sand (-9)",
            "note": "Minari (Hamir S), Bee Magical (Neeraj), 1-21 1000 1-06, 800 52, 600 40, Pair moved well."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 5,
        "name": "NEBULA",
        "age": "3y b f",
        "pedigree": "Sanus Per Aquam(IRE) - Apparition",
        "trainer": "Behram Cama",
        "jockey": "T S Jodha",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "52 / 54",
        "last5": "5-3-4-2-7-.",
        "tissue": "79/4",
        "rank": 4,
        "verdict": "Last: 10 Oct 26 PUN 1600M 2/7 beaten 2.25 at 5/2 off 52, 55kg. 71 days out. HCP 46. Latest work 13 Dec MUM: Nebula (T.S.Jodha), Ricochet (Vinod), 1-06 800/52, 600/39 Former started 3ls behind & trounced latter",
        "similar": "Nearest trip: 10 Oct 26 PUN 1600M Class 3, 2/7 beaten 2.25 vs COFFEE AT ELEVEN.",
        "form": [
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "2",
            "field": "7",
            "beaten": "2.25L",
            "wt": "55",
            "odds": "5/2",
            "winner": "COFFEE AT ELEVEN"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "4",
            "field": "7",
            "beaten": "7.25L",
            "wt": "52.5",
            "odds": "9",
            "winner": "JAANDAAR"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "3",
            "field": "7",
            "beaten": "3.5L",
            "wt": "53",
            "odds": "6",
            "winner": "JAANDAAR"
          },
          {
            "date": "22 Feb 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "5",
            "field": "9",
            "beaten": "5.5L",
            "wt": "54.5",
            "odds": "16",
            "winner": "MARGARETTA"
          }
        ],
        "work": [
          {
            "date": "13 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "Nebula (T.S.Jodha), Ricochet (Vinod), 1-06 800/52, 600/39 Former started 3ls behind & trounced latter"
          },
          {
            "date": "07 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Nebula (T.S.Jodha) 55 600 41, Easy."
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-6)",
            "note": "Nebula (T.S.Jodha) 1-09 800 53, 600 40, Urged."
          },
          {
            "date": "27 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Nebula (T.S.Jodha) 53 600 40, Easy."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 2,
        "name": "NORAIAH",
        "age": "3y ch f",
        "pedigree": "Excellent Art(GB) - Nora",
        "trainer": "Dallas Todywalla",
        "jockey": "Antony Raj S",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "37 / 39",
        "last5": "3-1-4-2-5-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 29 Nov 26 MUM 1600M 2/8 beaten 0 at 2 off 37, 56kg. 21 days out. HCP 40. Latest work 12 Dec MUM: Noraiah (Mosin) 1-03 600/38 Impressed",
        "similar": "Nearest trip: 29 Nov 26 MUM 1600M Class 4, 2/8 beaten 0 vs NEW STAR.",
        "form": [
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "2",
            "field": "8",
            "beaten": "0L",
            "wt": "56",
            "odds": "2",
            "winner": "NEW STAR"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "4",
            "field": "7",
            "beaten": "2.5L",
            "wt": "56.5",
            "odds": "7",
            "winner": "ZUNIGA"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "54.5",
            "odds": "2",
            "winner": "NORAIAH"
          },
          {
            "date": "02 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "3",
            "field": "11",
            "beaten": "3L",
            "wt": "54.5",
            "odds": "9",
            "winner": "MAHOGANY"
          }
        ],
        "work": [
          {
            "date": "12 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-12)",
            "note": "Noraiah (Mosin) 1-03 600/38 Impressed"
          },
          {
            "date": "23 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Noraiah (N.Bhosale), It's My Time (J.Chinoy), 1-05 800/51, 600/38 Former moved fluently & finished level"
          },
          {
            "date": "30 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-4)",
            "note": "Noraiah (Mosin) 41 Moved freely."
          },
          {
            "date": "24 Oct",
            "venue": "PUN",
            "clock": "1600m inner sand (-8)",
            "note": "Noraiah (Mosin), Inheritance (N. Bhosale), 1-52 1400 1-36, 1200 1-21, 1000 1-06, 800 53, 600 40, Former moved well & finished a dist ahead"
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 8,
        "name": "ROSSETTI",
        "age": "3y b f",
        "pedigree": "Far Above(IRE) - Lizzie Siddal(GB)",
        "trainer": "P Shroff",
        "jockey": "P P Dhebe",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "27 / 24",
        "last5": "14-10-6-7-11-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 10 Dec 26 MUM 1600M 7/11 beaten 10 at 15 off 26, 51kg. 10 days out. HCP -11. Latest work 17 Dec MUM: Cherubine (Neeraj), Rossetti (P.Dhebe), 1-39 800/54, 600/40 Former started 4ls behind & easily finished 2ls ahead",
        "similar": "Nearest trip: 10 Dec 26 MUM 1600M Class 4, 7/11 beaten 10 vs ENRICH.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "7",
            "field": "11",
            "beaten": "10L",
            "wt": "51",
            "odds": "15",
            "winner": "ENRICH"
          },
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "7",
            "beaten": "9.25L",
            "wt": "51.5",
            "odds": "20",
            "winner": "ORGANISED CHAOS"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "10",
            "field": "14",
            "beaten": "13.75L",
            "wt": "54.5",
            "odds": "15",
            "winner": "QUEEN'S COVENANT"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "14",
            "field": "14",
            "beaten": "9.75L",
            "wt": "54.5",
            "odds": "",
            "winner": "MYRINA"
          }
        ],
        "work": [
          {
            "date": "17 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-6)",
            "note": "Cherubine (Neeraj), Rossetti (P.Dhebe), 1-39 800/54, 600/40 Former started 4ls behind & easily finished 2ls ahead"
          },
          {
            "date": "26 Nov",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Rossetti (Ajinkya) 56 600/41 Easy"
          },
          {
            "date": "28 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (+11)",
            "note": "Rossetti (Kirtish), Angelisa (Vivek G), 1-26 1000 1-11, 800 55, 600 41, Pair level"
          },
          {
            "date": "19 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-4)",
            "note": "Rossetti (Kirtish), Zuniga (Siddharth), 1-11 800 55, 600 41, Pair level."
          }
        ]
      },
      {
        "cloth": 10,
        "draw": 11,
        "name": "VICTORY FLAIR",
        "age": "3y b f",
        "pedigree": "Sporting Chance(GB) - Vanity Fair",
        "trainer": "Hosidar Daji",
        "jockey": "P Trevor",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "29 / 30",
        "last5": "4-2-2-3-6-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 05 Nov 26 PUN 1600M 3/7 beaten 1.5 at 5.50 off 29, 52.5kg. 45 days out. HCP 18. Latest work 16 Dec MUM: Victory Flair (Sharukh) 54 600/41 Moved freely",
        "similar": "Nearest trip: 05 Nov 26 PUN 1600M Term Race, 3/7 beaten 1.5 vs ZUNIGA.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "3",
            "field": "7",
            "beaten": "1.5L",
            "wt": "52.5",
            "odds": "5.50",
            "winner": "ZUNIGA"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "2",
            "field": "13",
            "beaten": "0L",
            "wt": "50",
            "odds": "15/4",
            "winner": "GIANT GOLD"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "2",
            "field": "5",
            "beaten": "0L",
            "wt": "51.5",
            "odds": "10",
            "winner": "MAHOGANY"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "4",
            "field": "8",
            "beaten": "3L",
            "wt": "54.5",
            "odds": "15",
            "winner": "REAL GOLD"
          }
        ],
        "work": [
          {
            "date": "16 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-6)",
            "note": "Victory Flair (Sharukh) 54 600/41 Moved freely"
          },
          {
            "date": "10 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-12)",
            "note": "Victory Flair (Shahrukh) 1-03 800/51, 600/39 Pushed"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Victory Flair (Nazil) 1-07 800/52, 600/38 Shaped well"
          },
          {
            "date": "01 Nov",
            "venue": "PUN",
            "clock": "1200m inner sand (-8)",
            "note": "Victory Flair (Neeraj) 1-22 1000 In 1-7 800 In 52 600 In 39 Easy."
          }
        ]
      },
      {
        "cloth": 11,
        "draw": 10,
        "name": "VORTEX",
        "age": "3y b f",
        "pedigree": "Dreamfield(GB) - Legendofthephoenix",
        "trainer": "Shazaan Shah",
        "jockey": "Dario Vargiu",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "64 / 64",
        "last5": "3-6-1-5-1-.",
        "tissue": "21/4",
        "rank": 2,
        "verdict": "Last: 06 Dec 26 HYD 1600M 5/9 beaten 4.25 at 6 off 64, 57kg. 14 days out. HCP 58. Latest work 03 Dec HYD: Vortex (Rb) 42 Impressed.",
        "similar": "Nearest trip: 06 Dec 26 HYD 1600M Term Race, 5/9 beaten 4.25 vs LOVE ALL.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "HYD",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "5",
            "field": "9",
            "beaten": "4.25L",
            "wt": "57",
            "odds": "6",
            "winner": "LOVE ALL"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "56",
            "odds": "6/10",
            "winner": "VORTEX"
          },
          {
            "date": "04 Oct 26",
            "venue": "HYD",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "6",
            "field": "14",
            "beaten": "3.5L",
            "wt": "54.5",
            "odds": "10",
            "winner": "BUDDY"
          },
          {
            "date": "30 Aug 26",
            "venue": "HYD",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "3",
            "field": "8",
            "beaten": "0.75L",
            "wt": "56",
            "odds": "5/2",
            "winner": "MOONVEIL"
          }
        ],
        "work": [
          {
            "date": "03 Dec",
            "venue": "HYD",
            "clock": "600m sand (-3)",
            "note": "Vortex (Rb) 42 Impressed."
          },
          {
            "date": "28 Nov",
            "venue": "MUM",
            "clock": "800m inner sand (-10)",
            "note": "Dedication (Mosin), Vortex (Zeeshan), 50 600/37 Pair moved fluently"
          },
          {
            "date": "12 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Vortex (Zeeshan) 55 600 In 40 Unextended."
          },
          {
            "date": "07 Nov",
            "venue": "PUN",
            "clock": "1400m inner sand (-12)",
            "note": "Vortex (Zeeshan), Dash (Aditya), 1-33 1200 In 1-18 1000 In 1-5 800 In 51 600 In 37 Former excelled."
          }
        ]
      }
    ]
  },
  {
    "no": 8,
    "official": 35,
    "name": "The Jehangir P. Dubash Trophy",
    "class": "Class 4 / Horses Rated 20 to 46 (0 to 19 eligible), For Horses 4 years old and over",
    "dist": "1400m",
    "time": "04:30 PM",
    "purse": "₹550000",
    "record": "14 Mar 2021 MIRACLE 54.5 Kgs 1:23.15 Secs",
    "shape": "8-runner. Class 4 / Horses Rated 20 to 46 (0 to 19 eligible), For Horses 4 years old and over",
    "similarRace": "IndiaRace: 1. LA DOLCE VITA (6) 2. VINCERO (1) 3. HOWLIN WOLF (5). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win VINCERO (1).",
    "irPick": "1. LA DOLCE VITA (6) 2. VINCERO (1) 3. HOWLIN WOLF (5)",
    "ourPick": "VINCERO (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 8,
        "name": "VINCERO",
        "age": "5y b g",
        "pedigree": "Leitir Mor(IRE) - Rhinefall",
        "trainer": "Shazaan Shah",
        "jockey": "Dario Vargiu",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "44 / 46",
        "last5": "7-8-6-2-1-.",
        "tissue": "3/10",
        "rank": 1,
        "verdict": "Last: 05 Nov 26 PUN 1400M 2/14 beaten 1.75 at 4 off 44, 61kg. 45 days out. HCP 54. Latest work 12 Dec MUM: Rambo (Zeeshan), Vincero (Aditya), 1-06 800/51, 600/37 Pair moved well",
        "similar": "Nearest trip: 05 Nov 26 PUN 1400M Class 4, 2/14 beaten 1.75 vs TOUCH OF MYSTIC.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "14",
            "beaten": "1.75L",
            "wt": "61",
            "odds": "4",
            "winner": "TOUCH OF MYSTIC"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "6",
            "field": "12",
            "beaten": "1.5L",
            "wt": "61",
            "odds": "20",
            "winner": "YINSIRUK"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "10",
            "beaten": "11.75L",
            "wt": "62",
            "odds": "20",
            "winner": "ENSKY"
          },
          {
            "date": "02 Aug 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 3",
            "pos": "7",
            "field": "10",
            "beaten": "6.25L",
            "wt": "53.5",
            "odds": "20",
            "winner": "GUNFIRE"
          }
        ],
        "work": [
          {
            "date": "12 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "Rambo (Zeeshan), Vincero (Aditya), 1-06 800/51, 600/37 Pair moved well"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Golden Hues (Aditya), Vincero (Dario Gargiu), 1-07 800/53, 600/40 Former finished 5ls ahead"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 7,
        "name": "LIAM",
        "age": "7y b g",
        "pedigree": "Planetaire(GB) - Swan Maiden(USA)",
        "trainer": "Nazak Chenoy",
        "jockey": "Sam James",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "43 / 40",
        "last5": "7-8-5-11-8-.",
        "tissue": "149/10",
        "rank": 5,
        "verdict": "Last: 05 Nov 26 PUN 1400M 11/14 beaten 11.5 at 12 off 43, 60.5kg. 45 days out. HCP 29. Latest work 15 Nov PUN: Wyoming (T.S.Jodha), Liam (Omkar), 57 600/42 Former started 2ls behind & finished a length ahead",
        "similar": "Nearest trip: 05 Nov 26 PUN 1400M Class 4, 11/14 beaten 11.5 vs TOUCH OF MYSTIC.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "11",
            "field": "14",
            "beaten": "11.5L",
            "wt": "60.5",
            "odds": "12",
            "winner": "TOUCH OF MYSTIC"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "5",
            "field": "10",
            "beaten": "5.75L",
            "wt": "61.5",
            "odds": "20",
            "winner": "SPOTLIGHT"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "8",
            "field": "12",
            "beaten": "7.25L",
            "wt": "53",
            "odds": "20",
            "winner": "CHALLENGE ACCEPTED"
          },
          {
            "date": "24 Jul 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "7",
            "field": "8",
            "beaten": "19.75L",
            "wt": "54",
            "odds": "12",
            "winner": "TYRANNUS"
          }
        ],
        "work": [
          {
            "date": "15 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-3)",
            "note": "Wyoming (T.S.Jodha), Liam (Omkar), 57 600/42 Former started 2ls behind & finished a length ahead"
          },
          {
            "date": "30 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Liam (T.S.Jodha) 55 600 In 41 Easy."
          },
          {
            "date": "26 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-6)",
            "note": "Liam (Omkar) 39 Easy"
          },
          {
            "date": "05 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-22)",
            "note": "Skandha (T.S.Jodha), Liam (Omkar), 53 600 39, Former finished a length ahead."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 1,
        "name": "SEMURG",
        "age": "4y b f",
        "pedigree": "Phoenix Tower(USA) - Maxine",
        "trainer": "Himmat Singh",
        "jockey": "S G Prasad",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "39 / 37",
        "last5": "9-5-7-8-6-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 15 Nov 26 PUN 1400M 8/9 beaten 14.75 at 20 off 39, 50.5kg. 35 days out. HCP -6. Latest work 21 Oct PUN: Hari Kripa (Ranjane), Semurg (Ramswarup), 1-10 800 55, 600 41, Level jump, former finished well clear, latter eased up in the straight.",
        "similar": "Nearest trip: 15 Nov 26 PUN 1400M Class 3, 8/9 beaten 14.75 vs VORTEX.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "8",
            "field": "9",
            "beaten": "14.75L",
            "wt": "50.5",
            "odds": "20",
            "winner": "VORTEX"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "7",
            "field": "7",
            "beaten": "112L",
            "wt": "49",
            "odds": "20",
            "winner": "DIEGO GARCIA"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "5",
            "field": "7",
            "beaten": "10.5L",
            "wt": "49.5",
            "odds": "20",
            "winner": "COFFEE AT ELEVEN"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "9",
            "field": "9",
            "beaten": "8.5L",
            "wt": "59.5",
            "odds": "20",
            "winner": "COFFEE AT ELEVEN"
          }
        ],
        "work": [
          {
            "date": "21 Oct",
            "venue": "PUN",
            "clock": "1000m gate practice (-5)",
            "note": "Hari Kripa (Ranjane), Semurg (Ramswarup), 1-10 800 55, 600 41, Level jump, former finished well clear, latter eased up in the straight."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 2,
        "name": "BLACK THUNDER",
        "age": "7y dkb m",
        "pedigree": "Ampere(FR) - Darkara(IRE)",
        "trainer": "Rehanullah Khan",
        "jockey": "S Siddharth",
        "wt": "53.5",
        "al": "2.5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "37 / 35",
        "last5": "6-3-3-4-3-.",
        "tissue": "11/2",
        "rank": 2,
        "verdict": "Last: 18 Oct 26 PUN 1600M 4/13 beaten 5 at 15 off 36, 59kg. 63 days out. 2.5kg claim. HCP 38. Latest work 13 Oct PUN: Black Thunder (Gore) 38 Moved freely.",
        "similar": "Nearest trip: 18 Oct 26 PUN 1600M Class 4, 4/13 beaten 5 vs SAVAGE PEACOCK.",
        "form": [
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "4",
            "field": "13",
            "beaten": "5L",
            "wt": "59",
            "odds": "15",
            "winner": "SAVAGE PEACOCK"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "2400m",
            "cls": "Class 3",
            "pos": "3",
            "field": "3",
            "beaten": "18L",
            "wt": "53.5",
            "odds": "7/2",
            "winner": "LITTLE JOHN"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "3",
            "field": "12",
            "beaten": "3.25L",
            "wt": "57",
            "odds": "15",
            "winner": "ABHYANKAR"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "14",
            "beaten": "6L",
            "wt": "56",
            "odds": "20",
            "winner": "SPOTLIGHT"
          }
        ],
        "work": [
          {
            "date": "13 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-7)",
            "note": "Black Thunder (Gore) 38 Moved freely."
          },
          {
            "date": "10 Aug",
            "venue": "PUN",
            "clock": "600m inner sand (-5)",
            "note": "Black Thunder (App) 40 Easy."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 3,
        "name": "HOWLIN WOLF",
        "age": "5y b g",
        "pedigree": "Moonlight Magic(GB) - Chef D'oeuvre",
        "trainer": "M K Jadhav",
        "jockey": "N S Parmar",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-HOOD-EP",
        "rtg": "25 / 33",
        "last5": "10-5-7-1-4-.",
        "tissue": "97/10",
        "rank": 3,
        "verdict": "Last: 20 Sep 26 PUN 1000M 1/8 beaten won at 11/2 off 25, 61kg. 91 days out. HCP 33.",
        "similar": "Nearest trip: 22 Aug 26 PUN 1200M Class 4, 7/14 beaten 6.75 vs SPOTLIGHT.",
        "form": [
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "61",
            "odds": "11/2",
            "winner": "HOWLIN WOLF"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "7",
            "field": "14",
            "beaten": "6.75L",
            "wt": "50.5",
            "odds": "12",
            "winner": "SPOTLIGHT"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "11",
            "beaten": "6L",
            "wt": "53",
            "odds": "20",
            "winner": "SANTANA ROW"
          },
          {
            "date": "13 Sep 25",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "10",
            "field": "14",
            "beaten": "14.5L",
            "wt": "54",
            "odds": "8",
            "winner": "SUBSTANTIAL"
          }
        ],
        "work": []
      },
      {
        "cloth": 6,
        "draw": 5,
        "name": "LA DOLCE VITA",
        "age": "5y ch m",
        "pedigree": "Speaking Of Which(IRE) - Xisca",
        "trainer": "Bezan Chenoy",
        "jockey": "Omkar Akhade",
        "wt": "52.5",
        "al": "5",
        "shoes": "A",
        "eq": "TS-SSCP",
        "rtg": "34 / 33",
        "last5": "10-9-2-6-2-.",
        "tissue": "97/10",
        "rank": 4,
        "verdict": "Last: 15 Nov 26 PUN 1200M 6/11 beaten 6.75 at 7 off 34, 56kg. 35 days out. 5kg claim. HCP 33. Latest work 06 Nov PUN: La Dolce Vita (Omkar) 1-9 800 In 53 600 In 39 Moved freely.",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Class 4, 6/11 beaten 6.75 vs ZEPHYR.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "11",
            "beaten": "6.75L",
            "wt": "56",
            "odds": "7",
            "winner": "ZEPHYR"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "2",
            "field": "10",
            "beaten": "0.75L",
            "wt": "55",
            "odds": "9",
            "winner": "SNOW GIRL"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "9",
            "field": "10",
            "beaten": "16L",
            "wt": "56",
            "odds": "20",
            "winner": "MARIUS"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "0",
            "field": "15",
            "beaten": "0L",
            "wt": "55.5",
            "odds": "",
            "winner": "ALLEZ L'ETOILE"
          }
        ],
        "work": [
          {
            "date": "06 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-6)",
            "note": "La Dolce Vita (Omkar) 1-9 800 In 53 600 In 39 Moved freely."
          },
          {
            "date": "23 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-11)",
            "note": "La Dolce Vita (Omkar) 1-04 800/50, 600/37 moved well."
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "La Dolce Vita (T.S.Jodha) 53 600 39, Easy."
          },
          {
            "date": "24 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "La Dolce Vita (T.S.Jodha) 55 600 41, Easy."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 6,
        "name": "MAJESTICUS",
        "age": "4y dkb g",
        "pedigree": "Gusto(GB) - Szable",
        "trainer": "Narendra Lagad",
        "jockey": "P P Dhebe",
        "wt": "51.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "24 / 31",
        "last5": "4-4-1-8-7-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 05 Nov 26 PUN 1400M 0/14 beaten 0 at ? off 31, 54.5kg. 45 days out. HCP 17. Latest work 13 Dec MUM: Majesticus (Neeraj) 56 600/42 Unextended",
        "similar": "Nearest trip: 05 Nov 26 PUN 1400M Class 4, 0/14 beaten 0 vs TOUCH OF MYSTIC.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "0",
            "field": "14",
            "beaten": "0L",
            "wt": "54.5",
            "odds": "",
            "winner": "TOUCH OF MYSTIC"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "8",
            "field": "13",
            "beaten": "7.5L",
            "wt": "57",
            "odds": "10",
            "winner": "SAVAGE PEACOCK"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "52.5",
            "odds": "8",
            "winner": "MAJESTICUS"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "4",
            "field": "10",
            "beaten": "4.25L",
            "wt": "60",
            "odds": "3",
            "winner": "GOLD BAR"
          }
        ],
        "work": [
          {
            "date": "13 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Majesticus (Neeraj) 56 600/42 Unextended"
          },
          {
            "date": "31 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-3)",
            "note": "Majesticus (Neeraj) 1-27 1000 In 1-12 800 In 56 600 In 42 Easy."
          },
          {
            "date": "10 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Majesticus (rb) 1-08 800 53, 600 40, Urged."
          },
          {
            "date": "01 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Majesticus (RB) 52 600 39, Moved freely."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 4,
        "name": "BEZALELL",
        "age": "4y b g",
        "pedigree": "Excellent Art(GB) - Attractress",
        "trainer": "P S Chouhan",
        "jockey": "P S Kaviraj",
        "wt": "51",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "27 / 30",
        "last5": "5-7-3-3-5-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 15 Nov 26 PUN 1600M 3/15 beaten 3 at 8 off 27, 51.5kg. 35 days out. HCP 10.",
        "similar": "Nearest trip: 15 Nov 26 PUN 1600M Class 4, 3/15 beaten 3 vs RAINBOW CONNECTION.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "3",
            "field": "15",
            "beaten": "3L",
            "wt": "51.5",
            "odds": "8",
            "winner": "RAINBOW CONNECTION"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "3",
            "field": "13",
            "beaten": "5L",
            "wt": "54.5",
            "odds": "15",
            "winner": "SAVAGE PEACOCK"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "7",
            "field": "11",
            "beaten": "6.75L",
            "wt": "54.5",
            "odds": "9",
            "winner": "CRIMSON PIRATE"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "10",
            "beaten": "11.25L",
            "wt": "58",
            "odds": "7",
            "winner": "ESTEBAN"
          }
        ],
        "work": []
      }
    ]
  },
  {
    "no": 9,
    "official": 36,
    "name": "The Gulamhusein Essaji Trophy Div-1",
    "class": "Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
    "dist": "1000m",
    "time": "05:00 PM",
    "purse": "₹550000",
    "record": "16 Feb 2025 ESPERANZA 59 Kgs 0:56.51 Secs",
    "shape": "10-runner. Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
    "similarRace": "IndiaRace: 1. QUEEN'S COVENANT (3) 2. COSMOLOGY (1) 3. SUKOON (4). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win VIENNOISE (2).",
    "irPick": "1. QUEEN'S COVENANT (3) 2. COSMOLOGY (1) 3. SUKOON (4)",
    "ourPick": "VIENNOISE (2)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 10,
        "name": "COSMOLOGY",
        "age": "3y gr f",
        "pedigree": "Ardad(IRE) - Moon Song(GB)",
        "trainer": "P Shroff",
        "jockey": "S Siddharth",
        "wt": "59",
        "al": "2.5",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 40",
        "last5": "1-2-6-.",
        "tissue": "43/8",
        "rank": 3,
        "verdict": "Last: 06 Dec 26 MUM 1200M 0/6 beaten 0 at ? off 40, 49.5kg. 14 days out. 2.5kg claim. HCP 38. Latest work 15 Dec MUM: Cherubine (Neeraj), Cosmology (Kirtish), 1-40 800/55, 600/41 Pair moved freely",
        "similar": "Nearest trip: 06 Dec 26 MUM 1200M Class 3, 0/6 beaten 0 vs WIND DANCER.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "0",
            "field": "6",
            "beaten": "0L",
            "wt": "49.5",
            "odds": "",
            "winner": "WIND DANCER"
          },
          {
            "date": "01 Jan 26",
            "venue": "KOL",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "2",
            "field": "5",
            "beaten": "0.5L",
            "wt": "57",
            "odds": "13/20",
            "winner": "LUTHER"
          },
          {
            "date": "13 Dec 25",
            "venue": "KOL",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "1",
            "field": "3",
            "beaten": "won",
            "wt": "55.5",
            "odds": "3/2",
            "winner": "COSMOLOGY"
          }
        ],
        "work": [
          {
            "date": "15 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-5)",
            "note": "Cherubine (Neeraj), Cosmology (Kirtish), 1-40 800/55, 600/41 Pair moved freely"
          },
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Cosmology (Siddharth), Valle'e Dela Loire (Neeraj), 1-07 800/52, 600/39 Former moved well"
          },
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Namiri (Neeraj), Cosmology (Siddharth), 56 600/41 Pair easy"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "600m inner sand (-5)",
            "note": "Jaandaar (Vivek G), Cosmology (Siddharth), 40 Pair easy"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 1,
        "name": "VIENNOISE",
        "age": "4y b f",
        "pedigree": "Roderic O'connor(IRE) - Eyes For You",
        "trainer": "Bezan Chenoy",
        "jockey": "Omkar Akhade",
        "wt": "58.5",
        "al": "5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "40 / 39",
        "last5": "3-2-4-5-2-.",
        "tissue": "8/5",
        "rank": 1,
        "verdict": "Last: 15 Nov 26 PUN 1200M 5/11 beaten 5.75 at 15 off 40, 59kg. 35 days out. 5kg claim. HCP 47. Latest work 13 Dec MUM: Viennoise (T.S.Jodha) 55 600/40 Easy",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Class 4, 5/11 beaten 5.75 vs RULES.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "11",
            "beaten": "5.75L",
            "wt": "59",
            "odds": "15",
            "winner": "RULES"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "4",
            "field": "8",
            "beaten": "2.5L",
            "wt": "59",
            "odds": "",
            "winner": "TRANQUILA"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "2",
            "field": "11",
            "beaten": "1.25L",
            "wt": "58",
            "odds": "11/4",
            "winner": "NEPTUNE"
          },
          {
            "date": "17 Jul 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "3",
            "field": "11",
            "beaten": "0.75L",
            "wt": "58",
            "odds": "15",
            "winner": "PALOMA"
          }
        ],
        "work": [
          {
            "date": "13 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-5)",
            "note": "Viennoise (T.S.Jodha) 55 600/40 Easy"
          },
          {
            "date": "04 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Flashman (T.S. Jodha), Viennoise (Omkar), 53 600/38 Pair moved freely"
          },
          {
            "date": "31 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Viennoise (Omkar) 51 600 In 37 Moved fluently."
          },
          {
            "date": "08 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Viennoise (T.S.Jodha) 54 600 40, Easy."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 4,
        "name": "QUEEN'S COVENANT",
        "age": "3y b f",
        "pedigree": "Phoenix Tower(USA) - Night Secret",
        "trainer": "Imtiaz A Sait",
        "jockey": "Akshay Kumar",
        "wt": "58",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "27 / 38",
        "last5": "3-1-5-.",
        "tissue": "43/8",
        "rank": 4,
        "verdict": "Last: 15 Nov 26 PUN 1200M 1/14 beaten won at 2 off 27, 54.5kg. 35 days out. HCP 38. Latest work 06 Nov PUN: Queen's Covenant (App), Aegean Sea (Mansoor), 1-5 800 In 50 600 In 38 Level jump, former moved well & finished well clear.",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Maiden, 1/14 beaten 0 vs QUEEN'S COVENANT.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "1",
            "field": "14",
            "beaten": "won",
            "wt": "54.5",
            "odds": "2",
            "winner": "QUEEN'S COVENANT"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "3",
            "field": "11",
            "beaten": "3.5L",
            "wt": "54.5",
            "odds": "15",
            "winner": "ABSOLUTE EMPEROR"
          }
        ],
        "work": [
          {
            "date": "06 Nov",
            "venue": "PUN",
            "clock": "1000m gate practice (-10)",
            "note": "Queen's Covenant (App), Aegean Sea (Mansoor), 1-5 800 In 50 600 In 38 Level jump, former moved well & finished well clear."
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "1000m gate practice (-10)",
            "note": "Queen's Covenant (App), Family Man (App), 1-05 800 50, 600 38, Level jump, former finished 3Lsahead."
          },
          {
            "date": "23 Sep",
            "venue": "PUN",
            "clock": "1000m gate practice (-4)",
            "note": "Queen's Covenant (App), Aegean Sea (Pranil), 1-11 800 55, 600 42, Level jump, former finished 2Ls ahead."
          },
          {
            "date": "18 Sep",
            "venue": "PUN",
            "clock": "1000m gate practice (-6)",
            "note": "Aegean Sea (App), Queen's Covenant (App), 1-09 800 53, 600 40, Pair jumped out well & finished level."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 2,
        "name": "SUKOON",
        "age": "3y b f",
        "pedigree": "Leitir Mor(IRE) - Priceless Art",
        "trainer": "P S Chouhan",
        "jockey": "Antony Raj S",
        "wt": "58",
        "al": "",
        "shoes": "A",
        "eq": "BLK-TS",
        "rtg": "39 / 38",
        "last5": "1-5-1-.",
        "tissue": "17/2",
        "rank": 5,
        "verdict": "Last: 11 Oct 26 PUN 1400M 5/10 beaten 5.75 at 5.50 off 39, 58.5kg. 70 days out. HCP 34. Latest work 14 Dec MUM: Sukoon (Kaviraj), Absolute Emperor (App), 51 600/37 Former started 2ls behind & finished 3ls ahead, one to note",
        "similar": "Nearest trip: 22 Aug 26 PUN 1200M Maiden, 1/10 beaten 0 vs SUKOON.",
        "form": [
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "5",
            "field": "10",
            "beaten": "5.75L",
            "wt": "58.5",
            "odds": "5.50",
            "winner": "MARIUS"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "1",
            "field": "10",
            "beaten": "won",
            "wt": "54.5",
            "odds": "9",
            "winner": "SUKOON"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-9)",
            "note": "Sukoon (Kaviraj), Absolute Emperor (App), 51 600/37 Former started 2ls behind & finished 3ls ahead, one to note"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Sukoon (App), Sixty Four Squares (Kaviraj), 1-08 800/54, 600/40 Former finished 6ls ahead"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Sukoon (App) 53 600/39 Easy"
          },
          {
            "date": "23 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-7)",
            "note": "Ashwa Veeram (Kaviraj), Sukoon (J.Chinoy), 38 Pair moved together"
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 5,
        "name": "LORD MURPHY",
        "age": "7y b g",
        "pedigree": "Fiero(JPN) - Historica",
        "trainer": "Shazaan Shah",
        "jockey": "Ankush",
        "wt": "55",
        "al": "5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "28 / 32",
        "last5": "4-5-5-1-3-.",
        "tissue": "13/4",
        "rank": 2,
        "verdict": "Last: 10 Dec 26 MUM 1000M 1/8 beaten won at 15/10 off 25, 59.5kg. 10 days out. 5kg claim. HCP 42. Latest work 17 Dec MUM: Rogue (Dario Vargiu), Lord Murphy (Zeeshan), 55 600 former superior",
        "similar": "Nearest trip: 10 Dec 26 MUM 1000M Class 5, 1/8 beaten 0 vs LORD MURPHY.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "59.5",
            "odds": "15/10",
            "winner": "LORD MURPHY"
          },
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "7",
            "beaten": "7.5L",
            "wt": "52",
            "odds": "25",
            "winner": "ORGANISED CHAOS"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "10",
            "beaten": "6.5L",
            "wt": "54",
            "odds": "20",
            "winner": "SNOW GIRL"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "9",
            "beaten": "5.25L",
            "wt": "55.5",
            "odds": "20",
            "winner": "STARIA"
          }
        ],
        "work": [
          {
            "date": "17 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-5)",
            "note": "Rogue (Dario Vargiu), Lord Murphy (Zeeshan), 55 600 former superior"
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 6,
        "name": "TRANQUILA",
        "age": "3y b f",
        "pedigree": "Saamidd(GB) - Imperial Treasure",
        "trainer": "P S Chouhan",
        "jockey": "A Sandesh",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "31 / 31",
        "last5": "8-3-1-4-4-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 29 Nov 26 MUM 1200M 4/7 beaten 2 at 13/4 off 31, 53.5kg. 21 days out. HCP 24. Latest work 14 Dec MUM: Tranquila (Kaviraj) 41 Unextend",
        "similar": "Nearest trip: 29 Nov 26 MUM 1200M Class 4, 4/7 beaten 2 vs ORGANISED CHAOS.",
        "form": [
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "7",
            "beaten": "2L",
            "wt": "53.5",
            "odds": "13/4",
            "winner": "ORGANISED CHAOS"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "50",
            "odds": "5",
            "winner": "TRANQUILA"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "3",
            "field": "11",
            "beaten": "3L",
            "wt": "50.5",
            "odds": "12",
            "winner": "RIZZ"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "10",
            "beaten": "11.25L",
            "wt": "51",
            "odds": "20",
            "winner": "STORM MAJESTY"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-4)",
            "note": "Tranquila (Kaviraj) 41 Unextend"
          },
          {
            "date": "23 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-7)",
            "note": "Tranquila (Kaviraj) 38 Easy"
          },
          {
            "date": "13 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-10)",
            "note": "Tranquila (App), Azaadi (Shrikant), 50 600 37, Pair moved well."
          },
          {
            "date": "04 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Tranquila (Shrikant), Absolute Emperor (Kaviraj), 1-08 800 53, 600 39, Pair moved nicely."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 7,
        "name": "FANG",
        "age": "3y dkb g",
        "pedigree": "Plumatic(GB) - Amelia",
        "trainer": "-",
        "jockey": "H Zeeshan",
        "wt": "54",
        "al": "",
        "shoes": "A",
        "eq": "CNB",
        "rtg": "0 / 30",
        "last5": "-",
        "tissue": "66/5",
        "rank": 6,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 30.",
        "similar": "No race form.",
        "form": [],
        "work": [
          {
            "date": "12 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Fang (Zeeshan), Remy Red (RB), 1-10 800/54, 600/40 Level jump, former finished 3ls ahead"
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 9,
        "name": "SABALENKA",
        "age": "3y b f",
        "pedigree": "Portamento(IRE) - Augenblick(IRE)",
        "trainer": "Aman Hussain",
        "jockey": "P Trevor",
        "wt": "54",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "29 / 30",
        "last5": "5-6-2-3-8-.",
        "tissue": "179/8",
        "rank": 7,
        "verdict": "Last: 15 Nov 26 PUN 1200M 3/14 beaten 2.25 at 15/4 off 29, 54.5kg. 35 days out. HCP 25. Latest work 17 Dec MUM: Sabalenka (Akshay G) 38 Responed well",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Maiden, 3/14 beaten 2.25 vs STYX.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "3",
            "field": "14",
            "beaten": "2.25L",
            "wt": "54.5",
            "odds": "15/4",
            "winner": "STYX"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "2",
            "field": "11",
            "beaten": "1.25L",
            "wt": "54.5",
            "odds": "10",
            "winner": "ABSOLUTE EMPEROR"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Term Race",
            "pos": "6",
            "field": "9",
            "beaten": "9L",
            "wt": "54.5",
            "odds": "9/4",
            "winner": "RIVAYAT"
          },
          {
            "date": "26 Feb 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "5",
            "field": "8",
            "beaten": "4L",
            "wt": "54.5",
            "odds": "25",
            "winner": "LEMPIKA"
          }
        ],
        "work": [
          {
            "date": "17 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-7)",
            "note": "Sabalenka (Akshay G) 38 Responed well"
          },
          {
            "date": "12 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-5)",
            "note": "Sabalenka (App) 40 Urged."
          },
          {
            "date": "07 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-9)",
            "note": "Sabalenka (Prasad) 36 Moved freely."
          },
          {
            "date": "12 Jul",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Sabalenka (Prasad) 53 600 38, Moved well."
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 8,
        "name": "MIDNIGHT HAMMER",
        "age": "3y b f",
        "pedigree": "Sporting Chance(GB) - South Lake",
        "trainer": "Faisal A Abbas",
        "jockey": "K Nazil",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 27",
        "last5": "9-7-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 02 Aug 26 PUN 1200M 9/12 beaten 16.75 at 20 off ?, 54.5kg. 140 days out. HCP -3. Latest work 11 Dec MUM: Midnight Hammer (Nazil), Philatelist (Umesh), 1-06 800/52, 600/40 Former finished 3ls ahead",
        "similar": "Nearest trip: 02 Aug 26 PUN 1200M Maiden, 9/12 beaten 16.75 vs COFFEE AT ELEVEN.",
        "form": [
          {
            "date": "02 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "9",
            "field": "12",
            "beaten": "16.75L",
            "wt": "54.5",
            "odds": "20",
            "winner": "COFFEE AT ELEVEN"
          }
        ],
        "work": [
          {
            "date": "11 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "Midnight Hammer (Nazil), Philatelist (Umesh), 1-06 800/52, 600/40 Former finished 3ls ahead"
          },
          {
            "date": "27 Jul",
            "venue": "PUN",
            "clock": "1000m gate practice (-9)",
            "note": "Midnight Hammer (Umesh), Regal Warrior (Amyn), 1-06 800 52, 600 40, Pair jumped out smartly & moved together."
          },
          {
            "date": "20 Jul",
            "venue": "PUN",
            "clock": "1000m gate practice (-9)",
            "note": "Midnight Hammer (Amyn), Umeed (Umesh), 1-06 800 52, 600 39, Pair jumped out smartly & finished level."
          },
          {
            "date": "13 Jul",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Irish Twist (Amyn), Midnight Hammer (Umesh), 55 600 40, Pair level."
          }
        ]
      },
      {
        "cloth": 10,
        "draw": 3,
        "name": "PHILATELIST",
        "age": "3y b c",
        "pedigree": "Kingda Ka(AUS) - Auburn",
        "trainer": "Faisal A Abbas",
        "jockey": "C Umesh",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "BLK-CNB",
        "rtg": "30 / 27",
        "last5": "9-9-13-9-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 31 Oct 26 PUN 1400M 13/14 beaten 9.75 at 20 off 29, 56kg. 50 days out. HCP 6. Latest work 17 Dec MUM: Philatelist (Umesh), Echo (Nazil), 52 600/39 Former finished 3ls ahead",
        "similar": "Nearest trip: 10 Oct 26 PUN 1000M Maiden, 9/11 beaten 11 vs ABSOLUTE EMPEROR.",
        "form": [
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "13",
            "field": "14",
            "beaten": "9.75L",
            "wt": "56",
            "odds": "20",
            "winner": "MYRINA"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "9",
            "field": "11",
            "beaten": "11L",
            "wt": "56",
            "odds": "20",
            "winner": "ABSOLUTE EMPEROR"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "9",
            "field": "10",
            "beaten": "14.25L",
            "wt": "56",
            "odds": "12",
            "winner": "SAINT SIZZLE"
          }
        ],
        "work": [
          {
            "date": "17 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Philatelist (Umesh), Echo (Nazil), 52 600/39 Former finished 3ls ahead"
          },
          {
            "date": "11 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "Midnight Hammer (Nazil), Philatelist (Umesh), 1-06 800/52, 600/40 Former finished 3ls ahead"
          },
          {
            "date": "25 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-10)",
            "note": "Katame (Nazil), Philatelist (C.S.Jodha), 1-20 1000 1-05, 800 51, 600 39, Former moved nicely & finished dist ahead"
          },
          {
            "date": "23 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Philatelist (Umesh), Pour Me A Peg (Bharat), 52 600 39, Former finished 6Ls ahead."
          }
        ]
      }
    ]
  }
];

export const SHEET: SheetMeeting = {
  "banner": "RWITC MUMBAI",
  "title": "HANDICAP ANALYSIS & FORM RATING (LTO)",
  "when": "20-12-2026 - MUM - SUNDAY - 9 CARD",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 20 Dec 26.",
  "note": "BNC RTG is the last published official mark. LTO and HCP use the Indian kg scale: 2 rating points = 1 kg, 1 length ≈ 0.17s, and 1 length = 1 kg at 1200m (scale factor = dist/1200). A beaten horse is mark-ran-off minus that kg-behind times 2. Last-run kg vs the class average (55 kg, or 53 kg in Class 5) is also scaled by dist/1200; maidens skip that so 56 vs 54.5 set-weights are not mixed in. HCP is that last-start figure plus 2 points per kg apprentice claim. Official allotted kg is Base + (Rating − topweight Rating)/2, capped 47–62 kg. Green HCP is well-in versus that allotted weight, red is well-out. First starters and runs beaten 20L+ show ###. Speed RTG is last winning time plus beaten lengths, per 200m (lower is faster). Tissue is a 120% book, not official odds.",
  "races": [
    {
      "no": 1,
      "official": 28,
      "name": "The Truefitt & Hill Trophy",
      "class": "Class 5 / Horses Rated 1 to 26, For Horses 4 years old and over",
      "dist": "1800m",
      "distM": 1800,
      "time": "01:00 PM",
      "timeCode": "1.00",
      "code": "18mC5",
      "field": 5,
      "runners": [
        {
          "cloth": 1,
          "draw": 2,
          "name": "MAGICAL STAR",
          "filly": false,
          "trainer": "P S Chouhan",
          "jockey": "A Sandesh",
          "age": "5y ch g",
          "wt": 60,
          "al": "",
          "bnc": 23,
          "rtgCh": -3,
          "l2": {
            "days": 35,
            "card": "165",
            "pos": 9,
            "odds": "20",
            "btl": 9.5,
            "lto": -10,
            "distM": 1600,
            "rtg": 26,
            "cls": "Class 4",
            "wt": 51
          },
          "l1": {
            "days": 0,
            "card": "28",
            "pos": 1,
            "odds": "90/100",
            "btl": 0,
            "lto": 23,
            "distM": 1800,
            "rtg": 23,
            "cls": "Class 5",
            "wt": 60
          },
          "nty": null,
          "open": 1.1,
          "tissue": "3/5",
          "rank": 1,
          "speed": 12.37,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 23,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 3,
          "name": "OKINAYUME",
          "filly": false,
          "trainer": "Subhag Singh",
          "jockey": "Sam James",
          "age": "5y b g",
          "wt": 58,
          "al": "",
          "bnc": 19,
          "rtgCh": 2,
          "l2": {
            "days": 14,
            "card": "8",
            "pos": 2,
            "odds": "17/4",
            "btl": 1.25,
            "lto": 19,
            "distM": 1600,
            "rtg": 17,
            "cls": "Class 5",
            "wt": 55
          },
          "l1": {
            "days": 0,
            "card": "28",
            "pos": 4,
            "odds": "3",
            "btl": 5.5,
            "lto": 18,
            "distM": 1800,
            "rtg": 19,
            "cls": "Class 5",
            "wt": 58
          },
          "nty": null,
          "open": 3,
          "tissue": "8/5",
          "rank": 2,
          "speed": 12.57,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 18,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 1,
          "name": "REMY RED",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "S Siddharth",
          "age": "8y ch g",
          "wt": 54,
          "al": "2.5",
          "bnc": 11,
          "rtgCh": -3,
          "l2": {
            "days": 21,
            "card": "7",
            "pos": 5,
            "odds": "20",
            "btl": 12,
            "lto": -12,
            "distM": 1400,
            "rtg": 14,
            "cls": "Class 5",
            "wt": 54
          },
          "l1": {
            "days": 0,
            "card": "28",
            "pos": 5,
            "odds": "20",
            "btl": 19,
            "lto": -43,
            "distM": 1800,
            "rtg": 11,
            "cls": "Class 5",
            "wt": 54
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 5,
          "speed": 13.07,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": -38,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -2.5
        },
        {
          "cloth": 4,
          "draw": 4,
          "name": "SOUTH BEACH",
          "filly": true,
          "trainer": "M K Jadhav",
          "jockey": "N S Parmar",
          "age": "4y ch f",
          "wt": 54,
          "al": "",
          "bnc": 11,
          "rtgCh": -3,
          "l2": {
            "days": 14,
            "card": "8",
            "pos": 4,
            "odds": "15",
            "btl": 6.75,
            "lto": -3,
            "distM": 1600,
            "rtg": 14,
            "cls": "Class 5",
            "wt": 53.5
          },
          "l1": {
            "days": 0,
            "card": "28",
            "pos": 2,
            "odds": "11/2",
            "btl": 1.25,
            "lto": 10,
            "distM": 1800,
            "rtg": 11,
            "cls": "Class 5",
            "wt": 54
          },
          "nty": null,
          "open": 6,
          "tissue": "24/5",
          "rank": 3,
          "speed": 12.42,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 10,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 5,
          "name": "MARLBORO MAN",
          "filly": false,
          "trainer": "Subhag Singh",
          "jockey": "P P Dhebe",
          "age": "9y ch g",
          "wt": 49,
          "al": "",
          "bnc": 1,
          "rtgCh": -8,
          "l2": {
            "days": 50,
            "card": "150",
            "pos": 6,
            "odds": "20",
            "btl": 4.75,
            "lto": -14,
            "distM": 1400,
            "rtg": 4,
            "cls": "Class 5",
            "wt": 50
          },
          "l1": {
            "days": 0,
            "card": "28",
            "pos": 3,
            "odds": "18",
            "btl": 2,
            "lto": -17,
            "distM": 1800,
            "rtg": 1,
            "cls": "Class 5",
            "wt": 49
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 4,
          "speed": 12.44,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": -17,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 1,
        "plc": 2,
        "upset": 4,
        "lto": [
          1,
          2,
          4,
          5
        ],
        "hcpRtg": [
          1,
          2,
          4,
          5
        ],
        "speed": [
          1,
          4,
          5,
          2
        ]
      }
    },
    {
      "no": 2,
      "official": 29,
      "name": "The R. J. Kolah Trophy",
      "class": "Class 1 / Horses Rated 80 and upward (60 to 79 eligible)",
      "dist": "2000m",
      "distM": 2000,
      "time": "01:30 PM",
      "timeCode": "1.30",
      "code": "20mC1",
      "field": 6,
      "runners": [
        {
          "cloth": 1,
          "draw": 6,
          "name": "ROSARIO",
          "filly": false,
          "trainer": "P Shroff",
          "jockey": "S Siddharth",
          "age": "4y b c",
          "wt": 59,
          "al": "2.5",
          "bnc": 88,
          "rtgCh": 24,
          "l2": {
            "days": 63,
            "card": "130",
            "pos": 1,
            "odds": "9/10",
            "btl": 0,
            "lto": 76,
            "distM": 2000,
            "rtg": 76,
            "cls": "Class 2",
            "wt": 59
          },
          "l1": {
            "days": 0,
            "card": "29",
            "pos": 1,
            "odds": "14/10",
            "btl": 0,
            "lto": 88,
            "distM": 2000,
            "rtg": 88,
            "cls": "Class 1",
            "wt": 59
          },
          "nty": null,
          "open": 2,
          "tissue": "1/4",
          "rank": 1,
          "speed": 12.11,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 1",
          "hcp": 93,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -2.5
        },
        {
          "cloth": 2,
          "draw": 2,
          "name": "GOLDEN DANCER",
          "filly": true,
          "trainer": "Dallas Todywalla",
          "jockey": "Akshay Kumar",
          "age": "4y ch f",
          "wt": 57.5,
          "al": "",
          "bnc": 85,
          "rtgCh": 7,
          "l2": {
            "days": 71,
            "card": "120",
            "pos": 1,
            "odds": "11/4",
            "btl": 0,
            "lto": 78,
            "distM": 3200,
            "rtg": 78,
            "cls": "Class 1",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "29",
            "pos": 2,
            "odds": "7",
            "btl": 4.5,
            "lto": 78,
            "distM": 2000,
            "rtg": 85,
            "cls": "Class 1",
            "wt": 57.5
          },
          "nty": null,
          "open": 6,
          "tissue": "35/8",
          "rank": 2,
          "speed": 12.26,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 1",
          "hcp": 78,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 1,
          "name": "DREAMER",
          "filly": true,
          "trainer": "M K Jadhav",
          "jockey": "N S Parmar",
          "age": "4y b f",
          "wt": 57,
          "al": "",
          "bnc": 84,
          "rtgCh": 9,
          "l2": {
            "days": 59,
            "card": "137",
            "pos": 1,
            "odds": "90/100",
            "btl": 0,
            "lto": 75,
            "distM": 1600,
            "rtg": 75,
            "cls": "Class 2",
            "wt": 56.5
          },
          "l1": {
            "days": 0,
            "card": "29",
            "pos": 5,
            "odds": "10",
            "btl": 29.25,
            "lto": "###",
            "distM": 2000,
            "rtg": 84,
            "cls": "Class 1",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "25/4",
          "rank": 3,
          "speed": 13.08,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 1",
          "hcp": 75,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 3,
          "name": "TOLKIEN",
          "filly": false,
          "trainer": "Darius Byramji",
          "jockey": "Dario Vargiu",
          "age": "4y b c",
          "wt": 55,
          "al": "",
          "bnc": 80,
          "rtgCh": 2,
          "l2": {
            "days": 22,
            "card": "36",
            "pos": 2,
            "odds": "11/2",
            "btl": 8,
            "lto": 68,
            "distM": 1500,
            "rtg": 78,
            "cls": "Class 2",
            "wt": 59
          },
          "l1": {
            "days": 0,
            "card": "29",
            "pos": 4,
            "odds": "15",
            "btl": 12.75,
            "lto": 38,
            "distM": 2000,
            "rtg": 80,
            "cls": "Class 1",
            "wt": 55
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.53,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 1",
          "hcp": 38,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 5,
          "name": "CACCINI",
          "filly": true,
          "trainer": "Karthik Ganapathy",
          "jockey": "A Sandesh",
          "age": "4y b f",
          "wt": 53.5,
          "al": "",
          "bnc": 77,
          "rtgCh": 12,
          "l2": {
            "days": 70,
            "card": "125",
            "pos": 1,
            "odds": "11/10",
            "btl": 0,
            "lto": 65,
            "distM": 2400,
            "rtg": 65,
            "cls": "Class 3",
            "wt": 61.5
          },
          "l1": {
            "days": 0,
            "card": "29",
            "pos": 3,
            "odds": "3",
            "btl": 10,
            "lto": 39,
            "distM": 2000,
            "rtg": 77,
            "cls": "Class 1",
            "wt": 53.5
          },
          "nty": null,
          "open": 2,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.44,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 1",
          "hcp": 39,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 4,
          "name": "ENDURANCE",
          "filly": false,
          "trainer": "Imtiaz A Sait",
          "jockey": "Neeraj Rawal",
          "age": "6y b g",
          "wt": 53.5,
          "al": "",
          "bnc": 77,
          "rtgCh": 1,
          "l2": {
            "days": 71,
            "card": "120",
            "pos": 2,
            "odds": "15/10",
            "btl": 1.5,
            "lto": 60,
            "distM": 3200,
            "rtg": 76,
            "cls": "Class 1",
            "wt": 53.5
          },
          "l1": {
            "days": 0,
            "card": "29",
            "pos": 6,
            "odds": "10",
            "btl": 36.25,
            "lto": "###",
            "distM": 2000,
            "rtg": 77,
            "cls": "Class 1",
            "wt": 53.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 4,
          "speed": 13.31,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 1",
          "hcp": 60,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 1,
        "plc": 2,
        "upset": 3,
        "lto": [
          1,
          2,
          5,
          4
        ],
        "hcpRtg": [
          1,
          2,
          3,
          6
        ],
        "speed": [
          1,
          2,
          5,
          4
        ]
      }
    },
    {
      "no": 3,
      "official": 30,
      "name": "The M. N. Nazir Trophy",
      "class": "Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
      "dist": "1600m",
      "distM": 1600,
      "time": "02:00 PM",
      "timeCode": "2.00",
      "code": "16mC3",
      "field": 7,
      "runners": [
        {
          "cloth": 1,
          "draw": 3,
          "name": "PLEDGE",
          "filly": true,
          "trainer": "Darius Byramji",
          "jockey": "Antony Raj S",
          "age": "4y ch f",
          "wt": 59,
          "al": "",
          "bnc": 63,
          "rtgCh": 0,
          "l2": {
            "days": 30,
            "card": "20",
            "pos": 3,
            "odds": "12",
            "btl": 1,
            "lto": 78,
            "distM": 1600,
            "rtg": 63,
            "cls": "Class 3",
            "wt": 61.5
          },
          "l1": {
            "days": 0,
            "card": "30",
            "pos": 4,
            "odds": "7/2",
            "btl": 7.5,
            "lto": 54,
            "distM": 1600,
            "rtg": 63,
            "cls": "Class 3",
            "wt": 59
          },
          "nty": null,
          "open": 2.5,
          "tissue": "19/8",
          "rank": 2,
          "speed": 12.32,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 54,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 1,
          "name": "DIEGO GARCIA",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "Sam James",
          "age": "4y b g",
          "wt": 57.5,
          "al": "",
          "bnc": 60,
          "rtgCh": 2,
          "l2": {
            "days": 14,
            "card": "9",
            "pos": 2,
            "odds": "10",
            "btl": 2.75,
            "lto": 56,
            "distM": 1600,
            "rtg": 58,
            "cls": "Class 3",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "30",
            "pos": 7,
            "odds": null,
            "btl": 22.25,
            "lto": "###",
            "distM": 1600,
            "rtg": 60,
            "cls": "Class 3",
            "wt": 57.5
          },
          "nty": null,
          "open": 8,
          "tissue": "7/4",
          "rank": 1,
          "speed": null,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 56,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 5,
          "name": "EMPEROR RODERIC",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "Mustakim Alam",
          "age": "7y b g",
          "wt": 56,
          "al": "",
          "bnc": 57,
          "rtgCh": -2,
          "l2": {
            "days": 14,
            "card": "9",
            "pos": 3,
            "odds": "25",
            "btl": 6.75,
            "lto": 48,
            "distM": 1600,
            "rtg": 59,
            "cls": "Class 3",
            "wt": 57.5
          },
          "l1": {
            "days": 0,
            "card": "30",
            "pos": 5,
            "odds": "35",
            "btl": 20,
            "lto": "###",
            "distM": 1600,
            "rtg": 57,
            "cls": "Class 3",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "51/10",
          "rank": 3,
          "speed": 12.83,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 48,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 6,
          "name": "RAMPAGE",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "Dario Vargiu",
          "age": "3y dkb c",
          "wt": 55,
          "al": "",
          "bnc": 55,
          "rtgCh": 2,
          "l2": {
            "days": 21,
            "card": "6",
            "pos": 2,
            "odds": "80/100",
            "btl": 1.25,
            "lto": 55,
            "distM": 1400,
            "rtg": 53,
            "cls": "Class 3",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "30",
            "pos": 3,
            "odds": "15/10",
            "btl": 6.25,
            "lto": 38,
            "distM": 1600,
            "rtg": 55,
            "cls": "Class 3",
            "wt": 55
          },
          "nty": null,
          "open": 1.8,
          "tissue": "78/5",
          "rank": 7,
          "speed": 12.26,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 38,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 4,
          "name": "CRIMSON PIRATE",
          "filly": false,
          "trainer": "Aman Hussain",
          "jockey": "S Siddharth",
          "age": "4y b g",
          "wt": 53,
          "al": "2.5",
          "bnc": 51,
          "rtgCh": -4,
          "l2": {
            "days": 35,
            "card": "158",
            "pos": 3,
            "odds": "7",
            "btl": 5.75,
            "lto": 39,
            "distM": 1400,
            "rtg": 50,
            "cls": "Class 3",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "30",
            "pos": 2,
            "odds": "20",
            "btl": 3.25,
            "lto": 37,
            "distM": 1600,
            "rtg": 51,
            "cls": "Class 3",
            "wt": 53
          },
          "nty": null,
          "open": null,
          "tissue": "81/8",
          "rank": 5,
          "speed": 12.14,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 42,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -2.5
        },
        {
          "cloth": 6,
          "draw": 7,
          "name": "SAINT SIZZLE",
          "filly": false,
          "trainer": "Nirad Karanjawala",
          "jockey": "Neeraj Rawal",
          "age": "3y b c",
          "wt": 51,
          "al": "",
          "bnc": 47,
          "rtgCh": 0,
          "l2": {
            "days": 21,
            "card": "6",
            "pos": 4,
            "odds": "15/4",
            "btl": 2,
            "lto": 40,
            "distM": 1400,
            "rtg": 47,
            "cls": "Class 3",
            "wt": 54
          },
          "l1": {
            "days": 0,
            "card": "30",
            "pos": 1,
            "odds": "9/2",
            "btl": 0,
            "lto": 47,
            "distM": 1600,
            "rtg": 47,
            "cls": "Class 3",
            "wt": 51
          },
          "nty": null,
          "open": 7,
          "tissue": "23/4",
          "rank": 4,
          "speed": 12.01,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 47,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 2,
          "name": "RIVAYAT",
          "filly": false,
          "trainer": "Imtiaz A Sait",
          "jockey": "N S Parmar",
          "age": "3y b g",
          "wt": 50.5,
          "al": "",
          "bnc": 46,
          "rtgCh": 5,
          "l2": {
            "days": 98,
            "card": "86",
            "pos": 3,
            "odds": "9/2",
            "btl": 2.5,
            "lto": 40,
            "distM": 1200,
            "rtg": 41,
            "cls": "For Horses",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "30",
            "pos": 6,
            "odds": null,
            "btl": 22.25,
            "lto": "###",
            "distM": 1600,
            "rtg": 46,
            "cls": "Class 3",
            "wt": 50.5
          },
          "nty": null,
          "open": 7,
          "tissue": "63/5",
          "rank": 6,
          "speed": 12.92,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 40,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 2,
        "plc": 1,
        "upset": 3,
        "lto": [
          1,
          6,
          4,
          5
        ],
        "hcpRtg": [
          2,
          1,
          3,
          6
        ],
        "speed": [
          6,
          5,
          4,
          1
        ]
      }
    },
    {
      "no": 4,
      "official": 31,
      "name": "The Satinello Trophy",
      "class": "Maiden / For Horses 2 years old only (No allowance can be claimed)",
      "dist": "1000m",
      "distM": 1000,
      "time": "02:30 PM",
      "timeCode": "2.30",
      "code": "10mMDN",
      "field": 11,
      "runners": [
        {
          "cloth": 1,
          "draw": 2,
          "name": "BOSSMAN",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "H Zeeshan",
          "age": "2y ch c",
          "wt": 56,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 0,
            "card": "31",
            "pos": 8,
            "odds": "40",
            "btl": 16,
            "lto": 3,
            "distM": 1000,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.99,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 3,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 5,
          "name": "ENTITLED",
          "filly": false,
          "trainer": "M Narredu",
          "jockey": "Suraj Narredu",
          "age": "2y b c",
          "wt": 56,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": 10,
            "card": "19",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "31",
            "pos": 2,
            "odds": "14/10",
            "btl": 0,
            "lto": 30,
            "distM": 1000,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": 0.9,
          "tissue": "23/10",
          "rank": 1,
          "speed": 11.94,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 30,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 4,
          "name": "MINIS MYSTIQUE",
          "filly": false,
          "trainer": "S Waheed",
          "jockey": "Bhawani Singh",
          "age": "2y b c",
          "wt": 56,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 0,
            "card": "31",
            "pos": 10,
            "odds": "30",
            "btl": 28.75,
            "lto": "###",
            "distM": 1000,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 11,
          "speed": 13.82,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": null,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": null
        },
        {
          "cloth": 4,
          "draw": 11,
          "name": "OTTOMAN",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "K Nazil",
          "age": "2y b c",
          "wt": 56,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 0,
            "card": "31",
            "pos": 7,
            "odds": "40",
            "btl": 7.75,
            "lto": 17,
            "distM": 1000,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "56/5",
          "rank": 7,
          "speed": 12.45,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 17,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 7,
          "name": "QUANTICO",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "Dario Vargiu",
          "age": "2y b c",
          "wt": 56,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 0,
            "card": "31",
            "pos": 3,
            "odds": "11",
            "btl": 4,
            "lto": 23,
            "distM": 1000,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": 3.5,
          "tissue": "57/10",
          "rank": 3,
          "speed": 12.2,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 23,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 1,
          "name": "VICTORY STAR",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "A Sandesh",
          "age": "2y b g",
          "wt": 56,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 0,
            "card": "31",
            "pos": 1,
            "odds": "4",
            "btl": 0,
            "lto": 30,
            "distM": 1000,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "23/10",
          "rank": 2,
          "speed": 11.93,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 30,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 10,
          "name": "CIGALIA",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Vivek G",
          "age": "2y gr f",
          "wt": 54.5,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 0,
            "card": "31",
            "pos": 4,
            "odds": "8",
            "btl": 5,
            "lto": 22,
            "distM": 1000,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "32/5",
          "rank": 4,
          "speed": 12.27,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 22,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 3,
          "name": "COCKTAIL",
          "filly": true,
          "trainer": "Faisal A Abbas",
          "jockey": "C Umesh",
          "age": "2y b f",
          "wt": 54.5,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 0,
            "card": "31",
            "pos": 5,
            "odds": "15",
            "btl": 7,
            "lto": 18,
            "distM": 1000,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "10/1",
          "rank": 5,
          "speed": 12.4,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 18,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 9,
          "draw": 8,
          "name": "GOLDEN GEM",
          "filly": true,
          "trainer": "Aman Hussain",
          "jockey": "P Trevor",
          "age": "2y ch f",
          "wt": 54.5,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 0,
            "card": "31",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1000,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": 3.5,
          "tissue": "24/1",
          "rank": 9,
          "speed": null,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 0,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 10,
          "draw": 9,
          "name": "LUCINDA",
          "filly": true,
          "trainer": "Adhiraj S Jodha",
          "jockey": "Sam James",
          "age": "2y b f",
          "wt": 54.5,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 0,
            "card": "31",
            "pos": 6,
            "odds": "20",
            "btl": 7,
            "lto": 18,
            "distM": 1000,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "10/1",
          "rank": 6,
          "speed": 12.4,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 18,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 11,
          "draw": 6,
          "name": "QUEEN OF DREAMS",
          "filly": true,
          "trainer": "Aman Hussain",
          "jockey": "S G Prasad",
          "age": "2y b f",
          "wt": 54.5,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 0,
            "card": "31",
            "pos": 9,
            "odds": "30",
            "btl": 18.25,
            "lto": 0,
            "distM": 1000,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 13.13,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 0,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 2,
        "plc": 6,
        "upset": 5,
        "lto": [
          2,
          6,
          5,
          7
        ],
        "hcpRtg": [
          2,
          6,
          5,
          7
        ],
        "speed": [
          6,
          2,
          5,
          7
        ]
      }
    },
    {
      "no": 5,
      "official": 32,
      "name": "The Gulamhusein Essaji Trophy Div-2",
      "class": "Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
      "dist": "1000m",
      "distM": 1000,
      "time": "03:00 PM",
      "timeCode": "3.00",
      "code": "10mC4",
      "field": 10,
      "runners": [
        {
          "cloth": 1,
          "draw": 2,
          "name": "SIXTY FOUR SQUARES",
          "filly": false,
          "trainer": "P S Chouhan",
          "jockey": "Bhawani Singh",
          "age": "3y b g",
          "wt": 59,
          "al": "",
          "bnc": 30,
          "rtgCh": 0,
          "l2": {
            "days": 127,
            "card": "37",
            "pos": 5,
            "odds": "20",
            "btl": 9,
            "lto": 9,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 105,
            "card": "72",
            "pos": 4,
            "odds": "9",
            "btl": 4.5,
            "lto": 15,
            "distM": 1600,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 54
          },
          "nty": null,
          "open": 6,
          "tissue": "93/8",
          "rank": 6,
          "speed": 12.7,
          "track": 50,
          "distDelta": 600,
          "wtDelta": 5,
          "cls": "Class 4",
          "hcp": 15,
          "dp": 15,
          "days": 105,
          "tone": "risk",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 4,
          "name": "AMELIA EARHART",
          "filly": true,
          "trainer": "P S Chouhan",
          "jockey": "A Sandesh",
          "age": "3y dkb f",
          "wt": 58.5,
          "al": "",
          "bnc": 29,
          "rtgCh": -1,
          "l2": {
            "days": 149,
            "card": "12",
            "pos": 4,
            "odds": "20",
            "btl": 7.25,
            "lto": 14,
            "distM": 1000,
            "rtg": null,
            "cls": "For Horses",
            "wt": 52.5
          },
          "l1": {
            "days": 35,
            "card": "164",
            "pos": 4,
            "odds": "8",
            "btl": 2.25,
            "lto": 26,
            "distM": 1200,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": 1.8,
          "tissue": "16/5",
          "rank": 2,
          "speed": 11.75,
          "track": 50,
          "distDelta": 200,
          "wtDelta": 4,
          "cls": "Maiden",
          "hcp": 26,
          "dp": 5,
          "days": 35,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 6,
          "name": "LION KING",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "P Vinod",
          "age": "10y b g",
          "wt": 58,
          "al": "",
          "bnc": 28,
          "rtgCh": -2,
          "l2": {
            "days": 134,
            "card": "26",
            "pos": 10,
            "odds": "20",
            "btl": 27.25,
            "lto": "###",
            "distM": 1200,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 57.5
          },
          "l1": {
            "days": 63,
            "card": "133",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1000,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 52.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": null,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 5.5,
          "cls": "Class 4",
          "hcp": null,
          "dp": 9,
          "days": 63,
          "tone": "plain",
          "hcpKg": null
        },
        {
          "cloth": 4,
          "draw": 7,
          "name": "REGAL WARRIOR",
          "filly": false,
          "trainer": "Faisal A Abbas",
          "jockey": "C Umesh",
          "age": "4y g b",
          "wt": 58,
          "al": "",
          "bnc": 28,
          "rtgCh": -2,
          "l2": {
            "days": 63,
            "card": "132",
            "pos": 4,
            "odds": "9/2",
            "btl": 4.25,
            "lto": 29,
            "distM": 1200,
            "rtg": 31,
            "cls": "Class 4",
            "wt": 58
          },
          "l1": {
            "days": 45,
            "card": "157",
            "pos": 6,
            "odds": "7",
            "btl": 4.5,
            "lto": 17,
            "distM": 1400,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 54
          },
          "nty": null,
          "open": 7,
          "tissue": "75/8",
          "rank": 4,
          "speed": 12.44,
          "track": 50,
          "distDelta": 400,
          "wtDelta": 4,
          "cls": "Class 4",
          "hcp": 17,
          "dp": 6,
          "days": 45,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 9,
          "name": "FANTASTICA",
          "filly": true,
          "trainer": "Aman Hussain",
          "jockey": "S Siddharth",
          "age": "3y b f",
          "wt": 57.5,
          "al": "2.5",
          "bnc": 27,
          "rtgCh": null,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "13/10",
          "rank": 1,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Class 4",
          "hcp": 32,
          "dp": null,
          "days": null,
          "tone": "pick",
          "hcpKg": -2.5
        },
        {
          "cloth": 6,
          "draw": 3,
          "name": "SYNERGY",
          "filly": true,
          "trainer": "Deepesh Narredu",
          "jockey": "S J Sunil",
          "age": "3y dkb f",
          "wt": 57.5,
          "al": "",
          "bnc": 27,
          "rtgCh": null,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 35,
            "card": "164",
            "pos": 10,
            "odds": "20",
            "btl": 10,
            "lto": 10,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "99/5",
          "rank": 7,
          "speed": 12.17,
          "track": 50,
          "distDelta": 200,
          "wtDelta": 3,
          "cls": "Maiden",
          "hcp": 10,
          "dp": 5,
          "days": 35,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 8,
          "name": "AEON FLUX",
          "filly": true,
          "trainer": "Faisal A Abbas",
          "jockey": "K Nazil",
          "age": "4y b f",
          "wt": 57,
          "al": "",
          "bnc": 26,
          "rtgCh": -1,
          "l2": {
            "days": 50,
            "card": "148",
            "pos": 5,
            "odds": "12",
            "btl": 4.75,
            "lto": 17,
            "distM": 1200,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 53.5
          },
          "l1": {
            "days": 35,
            "card": "159",
            "pos": 8,
            "odds": "20",
            "btl": 9.25,
            "lto": 4,
            "distM": 1200,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 52.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 12.07,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 4.5,
          "cls": "Class 4",
          "hcp": 4,
          "dp": 5,
          "days": 35,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 5,
          "name": "FLIP THAT SWITCH",
          "filly": true,
          "trainer": "Nirad Karanjawala",
          "jockey": "Mustakim Alam",
          "age": "3y b f",
          "wt": 57,
          "al": "",
          "bnc": 26,
          "rtgCh": -1,
          "l2": {
            "days": 35,
            "card": "164",
            "pos": 12,
            "odds": "20",
            "btl": 16.25,
            "lto": -2,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 14,
            "card": "14",
            "pos": 7,
            "odds": "15",
            "btl": 10.5,
            "lto": 6,
            "distM": 1200,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.39,
          "track": 85,
          "distDelta": 200,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 6,
          "dp": 2,
          "days": 14,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 9,
          "draw": 1,
          "name": "WARLOCK",
          "filly": false,
          "trainer": "Faisal A Abbas",
          "jockey": "Ankush",
          "age": "4y b g",
          "wt": 56.5,
          "al": "5",
          "bnc": 25,
          "rtgCh": -2,
          "l2": {
            "days": 322,
            "card": "90",
            "pos": 5,
            "odds": "11",
            "btl": 2.75,
            "lto": 17,
            "distM": 1400,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 52.5
          },
          "l1": {
            "days": 301,
            "card": "124",
            "pos": 8,
            "odds": "25/4",
            "btl": 3.25,
            "lto": 12,
            "distM": 1600,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 52.5
          },
          "nty": null,
          "open": null,
          "tissue": "53/10",
          "rank": 3,
          "speed": 12.23,
          "track": 85,
          "distDelta": 600,
          "wtDelta": 4,
          "cls": "Class 4",
          "hcp": 22,
          "dp": 43,
          "days": 301,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 10,
          "draw": 10,
          "name": "ROGUE",
          "filly": true,
          "trainer": "Shazaan Shah",
          "jockey": "Dario Vargiu",
          "age": "3y dkb f",
          "wt": 55,
          "al": "",
          "bnc": 22,
          "rtgCh": 0,
          "l2": {
            "days": 59,
            "card": "141",
            "pos": 3,
            "odds": "13/4",
            "btl": 5,
            "lto": 1,
            "distM": 1400,
            "rtg": 24,
            "cls": "Class 4",
            "wt": 50
          },
          "l1": {
            "days": 35,
            "card": "164",
            "pos": 5,
            "odds": "15",
            "btl": 3.25,
            "lto": 16,
            "distM": 1200,
            "rtg": 22,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": 2.5,
          "tissue": "52/5",
          "rank": 5,
          "speed": 11.8,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 0.5,
          "cls": "Maiden",
          "hcp": 16,
          "dp": 5,
          "days": 35,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 5,
        "plc": 2,
        "upset": 9,
        "lto": [
          2,
          4,
          10,
          1
        ],
        "hcpRtg": [
          5,
          2,
          9,
          4
        ],
        "speed": [
          2,
          10,
          7,
          6
        ]
      }
    },
    {
      "no": 6,
      "official": 33,
      "name": "The S. M. Cama Music And Production Private Limited Million",
      "class": "Term Race / For Horses 3 years old and over (No allowance can be claimed)",
      "dist": "1200m",
      "distM": 1200,
      "time": "03:30 PM",
      "timeCode": "3.30",
      "code": "12mTRM",
      "field": 8,
      "runners": [
        {
          "cloth": 1,
          "draw": 4,
          "name": "TIME AND TIDE",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "A Sandesh",
          "age": "6y dkb h",
          "wt": 59,
          "al": "",
          "bnc": 123,
          "rtgCh": -2,
          "l2": {
            "days": 84,
            "card": "104",
            "pos": 2,
            "odds": "11/10",
            "btl": 0.5,
            "lto": 135,
            "distM": 1200,
            "rtg": 128,
            "cls": "For Horses",
            "wt": 59
          },
          "l1": {
            "days": 57,
            "card": "102",
            "pos": 6,
            "odds": "3",
            "btl": 10.5,
            "lto": 108,
            "distM": 1200,
            "rtg": 125,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": null,
          "open": 3.5,
          "tissue": "44/5",
          "rank": 7,
          "speed": 12.63,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 2,
          "cls": "Term Race",
          "hcp": 108,
          "dp": 8,
          "days": 57,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 6,
          "name": "ENCINO",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "P Trevor",
          "age": "4y dkb g",
          "wt": 56.5,
          "al": "",
          "bnc": 121,
          "rtgCh": 6,
          "l2": {
            "days": 113,
            "card": "62",
            "pos": 1,
            "odds": "9/10",
            "btl": 0,
            "lto": 104,
            "distM": 1200,
            "rtg": 104,
            "cls": "Term Race",
            "wt": 59
          },
          "l1": {
            "days": 57,
            "card": "102",
            "pos": 2,
            "odds": "8",
            "btl": 0,
            "lto": 119,
            "distM": 1200,
            "rtg": 115,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": null,
          "open": 1.8,
          "tissue": "9/4",
          "rank": 1,
          "speed": 12.03,
          "track": 50,
          "distDelta": 0,
          "wtDelta": -0.5,
          "cls": "Term Race",
          "hcp": 119,
          "dp": 8,
          "days": 57,
          "tone": "pick",
          "hcpKg": -1.5
        },
        {
          "cloth": 3,
          "draw": 8,
          "name": "DREAM SELLER",
          "filly": false,
          "trainer": "P S Chouhan",
          "jockey": "Akshay Kumar",
          "age": "6y b g",
          "wt": 55,
          "al": "",
          "bnc": 115,
          "rtgCh": -2,
          "l2": {
            "days": 148,
            "card": "170",
            "pos": 1,
            "odds": "85/100",
            "btl": 0,
            "lto": 112,
            "distM": 1200,
            "rtg": 112,
            "cls": "For Horses",
            "wt": 60
          },
          "l1": {
            "days": 84,
            "card": "104",
            "pos": 3,
            "odds": "2",
            "btl": 3,
            "lto": 111,
            "distM": 1200,
            "rtg": 117,
            "cls": "For Horses",
            "wt": 55
          },
          "nty": null,
          "open": null,
          "tissue": "63/10",
          "rank": 4,
          "speed": 11.54,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "For Horses",
          "hcp": 111,
          "dp": 12,
          "days": 84,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 5,
          "name": "MARKET KING",
          "filly": false,
          "trainer": "Imtiaz A Sait",
          "jockey": "S Siddharth",
          "age": "9y b g",
          "wt": 53,
          "al": "",
          "bnc": 106,
          "rtgCh": 0,
          "l2": {
            "days": 45,
            "card": "153",
            "pos": 7,
            "odds": "9",
            "btl": 7.25,
            "lto": 101,
            "distM": 1200,
            "rtg": 107,
            "cls": "Class 1",
            "wt": 59
          },
          "l1": {
            "days": 14,
            "card": "12",
            "pos": 4,
            "odds": "10",
            "btl": 1.5,
            "lto": 111,
            "distM": 1200,
            "rtg": 106,
            "cls": "Class 1",
            "wt": 59
          },
          "nty": null,
          "open": null,
          "tissue": "63/10",
          "rank": 5,
          "speed": 11.82,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -6,
          "cls": "Class 1",
          "hcp": 111,
          "dp": 2,
          "days": 14,
          "tone": "plain",
          "hcpKg": 2.5
        },
        {
          "cloth": 5,
          "draw": 2,
          "name": "SCARAMOUCHE",
          "filly": false,
          "trainer": "Behram Cama",
          "jockey": "T S Jodha",
          "age": "5y b g",
          "wt": 53,
          "al": "",
          "bnc": 98,
          "rtgCh": 9,
          "l2": {
            "days": 45,
            "card": "153",
            "pos": 6,
            "odds": "9/2",
            "btl": 7.25,
            "lto": 67,
            "distM": 1200,
            "rtg": 90,
            "cls": "Class 1",
            "wt": 50.5
          },
          "l1": {
            "days": 14,
            "card": "12",
            "pos": 1,
            "odds": "10",
            "btl": 0,
            "lto": 98,
            "distM": 1200,
            "rtg": 89,
            "cls": "Class 1",
            "wt": 50.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 11.73,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 2.5,
          "cls": "Class 1",
          "hcp": 98,
          "dp": 2,
          "days": 14,
          "tone": "plain",
          "hcpKg": 6
        },
        {
          "cloth": 6,
          "draw": 1,
          "name": "WESTERN STAR",
          "filly": false,
          "trainer": "Narendra Lagad",
          "jockey": "Antony Raj S",
          "age": "4y b c",
          "wt": 53,
          "al": "",
          "bnc": 105,
          "rtgCh": 0,
          "l2": {
            "days": 156,
            "card": "2",
            "pos": 3,
            "odds": "20",
            "btl": 2.5,
            "lto": 112,
            "distM": 1400,
            "rtg": 105,
            "cls": "Class 1",
            "wt": 60.5
          },
          "l1": {
            "days": 14,
            "card": "12",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1200,
            "rtg": 105,
            "cls": "Class 1",
            "wt": 58.5
          },
          "nty": null,
          "open": null,
          "tissue": "28/5",
          "rank": 3,
          "speed": null,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -5.5,
          "cls": "Class 1",
          "hcp": 112,
          "dp": 2,
          "days": 14,
          "tone": "pick",
          "hcpKg": 3
        },
        {
          "cloth": 7,
          "draw": 7,
          "name": "CREDENCE",
          "filly": true,
          "trainer": "Shazaan Shah",
          "jockey": "Dario Vargiu",
          "age": "5y b m",
          "wt": 51.5,
          "al": "",
          "bnc": 115,
          "rtgCh": 9,
          "l2": {
            "days": 70,
            "card": "121",
            "pos": 1,
            "odds": "5",
            "btl": 0,
            "lto": 99,
            "distM": 1200,
            "rtg": 99,
            "cls": "Class 1",
            "wt": 58.5
          },
          "l1": {
            "days": 45,
            "card": "153",
            "pos": 1,
            "odds": "3",
            "btl": 0,
            "lto": 115,
            "distM": 1200,
            "rtg": 106,
            "cls": "Class 1",
            "wt": 58.5
          },
          "nty": null,
          "open": 5,
          "tissue": "31/8",
          "rank": 2,
          "speed": 11.29,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -7,
          "cls": "Class 1",
          "hcp": 115,
          "dp": 6,
          "days": 45,
          "tone": "pick",
          "hcpKg": -3.5
        },
        {
          "cloth": 8,
          "draw": 3,
          "name": "SOCIAL BUTTERFLY",
          "filly": true,
          "trainer": "Dallas Todywalla",
          "jockey": "Neeraj Rawal",
          "age": "4y b f",
          "wt": 51.5,
          "al": "",
          "bnc": 105,
          "rtgCh": -1,
          "l2": {
            "days": 84,
            "card": "104",
            "pos": 4,
            "odds": "15",
            "btl": 4,
            "lto": 93,
            "distM": 1200,
            "rtg": 108,
            "cls": "For Horses",
            "wt": 51.5
          },
          "l1": {
            "days": 14,
            "card": "12",
            "pos": 5,
            "odds": "17/10",
            "btl": 2.25,
            "lto": 110,
            "distM": 1200,
            "rtg": 106,
            "cls": "Class 1",
            "wt": 59
          },
          "nty": null,
          "open": 7,
          "tissue": "7/1",
          "rank": 6,
          "speed": 11.86,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -7.5,
          "cls": "Class 1",
          "hcp": 110,
          "dp": 2,
          "days": 14,
          "tone": "plain",
          "hcpKg": 1.5
        }
      ],
      "picks": {
        "win": 2,
        "plc": 7,
        "upset": 6,
        "lto": [
          2,
          7,
          3,
          4
        ],
        "hcpRtg": [
          2,
          7,
          6,
          3
        ],
        "speed": [
          7,
          3,
          5,
          4
        ]
      }
    },
    {
      "no": 7,
      "official": 34,
      "name": "The Indian 1000 Guineas (Gr.1)",
      "class": "Term Race / For Horses 3 years old only (No allowance can be claimed)",
      "dist": "1600m",
      "distM": 1600,
      "time": "04:00 PM",
      "timeCode": "4.00",
      "code": "16mTRM",
      "field": 11,
      "runners": [
        {
          "cloth": 1,
          "draw": 3,
          "name": "CAVIAR QUEEN",
          "filly": true,
          "trainer": "Adhiraj S Jodha",
          "jockey": "A Sandesh",
          "age": "3y b f",
          "wt": 57,
          "al": "",
          "bnc": 47,
          "rtgCh": 2,
          "l2": {
            "days": 59,
            "card": "141",
            "pos": 2,
            "odds": "18/10",
            "btl": 0,
            "lto": 54,
            "distM": 1400,
            "rtg": 43,
            "cls": "Class 4",
            "wt": 59.5
          },
          "l1": {
            "days": 21,
            "card": "6",
            "pos": 3,
            "odds": "11/2",
            "btl": 2,
            "lto": 36,
            "distM": 1400,
            "rtg": 45,
            "cls": "Class 3",
            "wt": 53
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.13,
          "track": 85,
          "distDelta": -200,
          "wtDelta": 4,
          "cls": "Class 3",
          "hcp": 36,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 2,
          "draw": 1,
          "name": "CHERUBINE",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Neeraj Rawal",
          "age": "3y ch f",
          "wt": 57,
          "al": "",
          "bnc": 39,
          "rtgCh": 9,
          "l2": {
            "days": 311,
            "card": "111",
            "pos": 2,
            "odds": "15/4",
            "btl": 1.25,
            "lto": 27,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 14,
            "card": "13",
            "pos": 1,
            "odds": "80/100",
            "btl": 0,
            "lto": 39,
            "distM": 1400,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 54
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 11.94,
          "track": 85,
          "distDelta": -200,
          "wtDelta": 3,
          "cls": "Class 4",
          "hcp": 39,
          "dp": 2,
          "days": 14,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 3,
          "draw": 6,
          "name": "MAHOGANY",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Vivek G",
          "age": "3y dkb f",
          "wt": 57,
          "al": "",
          "bnc": 74,
          "rtgCh": 7,
          "l2": {
            "days": 57,
            "card": "104",
            "pos": 2,
            "odds": "25/4",
            "btl": 1.5,
            "lto": 83,
            "distM": 2000,
            "rtg": null,
            "cls": "Term Race",
            "wt": 54.5
          },
          "l1": {
            "days": 23,
            "card": "28",
            "pos": 1,
            "odds": "18/10",
            "btl": 0,
            "lto": 74,
            "distM": 1600,
            "rtg": 67,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": null,
          "open": 0.9,
          "tissue": "1/4",
          "rank": 1,
          "speed": 12.17,
          "track": 50,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 74,
          "dp": 3,
          "days": 23,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 7,
          "name": "MENORCA",
          "filly": true,
          "trainer": "Dallas Todywalla",
          "jockey": "Sam James",
          "age": "3y ch f",
          "wt": 57,
          "al": "",
          "bnc": 33,
          "rtgCh": -2,
          "l2": {
            "days": 35,
            "card": "162",
            "pos": 4,
            "odds": "5/4",
            "btl": 3.5,
            "lto": 31,
            "distM": 1200,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 56.5
          },
          "l1": {
            "days": 14,
            "card": "13",
            "pos": 4,
            "odds": "15",
            "btl": 6,
            "lto": 25,
            "distM": 1400,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 56.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.22,
          "track": 85,
          "distDelta": -200,
          "wtDelta": 0.5,
          "cls": "Class 4",
          "hcp": 25,
          "dp": 2,
          "days": 14,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 5,
          "draw": 4,
          "name": "MIAMI VICE",
          "filly": true,
          "trainer": "M K Jadhav",
          "jockey": "Suraj Narredu",
          "age": "3y b f",
          "wt": 57,
          "al": "",
          "bnc": 40,
          "rtgCh": 0,
          "l2": {
            "days": 70,
            "card": "122",
            "pos": 1,
            "odds": "11/10",
            "btl": 0,
            "lto": 28,
            "distM": 1400,
            "rtg": 28,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 45,
            "card": "155",
            "pos": 6,
            "odds": "3.75",
            "btl": 8.75,
            "lto": 18,
            "distM": 1600,
            "rtg": 40,
            "cls": "Term Race",
            "wt": 55.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 12.76,
          "track": 50,
          "distDelta": 0,
          "wtDelta": 1.5,
          "cls": "Term Race",
          "hcp": 18,
          "dp": 6,
          "days": 45,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 6,
          "draw": 9,
          "name": "MINARI",
          "filly": true,
          "trainer": "Imtiaz A Sait",
          "jockey": "Akshay Kumar",
          "age": "3y b f",
          "wt": 57,
          "al": "",
          "bnc": 67,
          "rtgCh": 2,
          "l2": {
            "days": 63,
            "card": "135",
            "pos": 1,
            "odds": null,
            "btl": 0,
            "lto": 53,
            "distM": 1400,
            "rtg": 53,
            "cls": "Class 3",
            "wt": 56
          },
          "l1": {
            "days": 14,
            "card": "10",
            "pos": 2,
            "odds": "7",
            "btl": 1,
            "lto": 55,
            "distM": 1400,
            "rtg": 65,
            "cls": "Class 2",
            "wt": 51.5
          },
          "nty": null,
          "open": null,
          "tissue": "37/5",
          "rank": 3,
          "speed": 11.8,
          "track": 85,
          "distDelta": -200,
          "wtDelta": 5.5,
          "cls": "Class 2",
          "hcp": 55,
          "dp": 2,
          "days": 14,
          "tone": "pick",
          "hcpKg": 3.5
        },
        {
          "cloth": 7,
          "draw": 5,
          "name": "NEBULA",
          "filly": true,
          "trainer": "Behram Cama",
          "jockey": "T S Jodha",
          "age": "3y b f",
          "wt": 57,
          "al": "",
          "bnc": 54,
          "rtgCh": 2,
          "l2": {
            "days": 98,
            "card": "87",
            "pos": 4,
            "odds": "9",
            "btl": 7.25,
            "lto": 26,
            "distM": 1600,
            "rtg": 52,
            "cls": "Term Race",
            "wt": 52.5
          },
          "l1": {
            "days": 71,
            "card": "116",
            "pos": 2,
            "odds": "5/2",
            "btl": 2.25,
            "lto": 46,
            "distM": 1600,
            "rtg": 52,
            "cls": "Class 3",
            "wt": 55
          },
          "nty": null,
          "open": 7,
          "tissue": "79/4",
          "rank": 4,
          "speed": 12.21,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 2,
          "cls": "Class 3",
          "hcp": 46,
          "dp": 10,
          "days": 71,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 8,
          "draw": 2,
          "name": "NORAIAH",
          "filly": true,
          "trainer": "Dallas Todywalla",
          "jockey": "Antony Raj S",
          "age": "3y ch f",
          "wt": 57,
          "al": "",
          "bnc": 39,
          "rtgCh": 2,
          "l2": {
            "days": 45,
            "card": "155",
            "pos": 4,
            "odds": "7",
            "btl": 2.5,
            "lto": 34,
            "distM": 1600,
            "rtg": 37,
            "cls": "Term Race",
            "wt": 56.5
          },
          "l1": {
            "days": 21,
            "card": "4",
            "pos": 2,
            "odds": "2",
            "btl": 0,
            "lto": 40,
            "distM": 1600,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.51,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 1,
          "cls": "Class 4",
          "hcp": 40,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 9,
          "draw": 8,
          "name": "ROSSETTI",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "P P Dhebe",
          "age": "3y b f",
          "wt": 57,
          "al": "",
          "bnc": 24,
          "rtgCh": -3,
          "l2": {
            "days": 21,
            "card": "5",
            "pos": 6,
            "odds": "20",
            "btl": 9.25,
            "lto": 2,
            "distM": 1200,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 51.5
          },
          "l1": {
            "days": 10,
            "card": "20",
            "pos": 7,
            "odds": "15",
            "btl": 10,
            "lto": -11,
            "distM": 1600,
            "rtg": 26,
            "cls": "Class 4",
            "wt": 51
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 11,
          "speed": 12.56,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 6,
          "cls": "Class 4",
          "hcp": -11,
          "dp": 1,
          "days": 10,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 10,
          "draw": 11,
          "name": "VICTORY FLAIR",
          "filly": true,
          "trainer": "Hosidar Daji",
          "jockey": "P Trevor",
          "age": "3y b f",
          "wt": 57,
          "al": "",
          "bnc": 30,
          "rtgCh": 1,
          "l2": {
            "days": 79,
            "card": "112",
            "pos": 2,
            "odds": "15/4",
            "btl": 0,
            "lto": 13,
            "distM": 1600,
            "rtg": 26,
            "cls": "Class 4",
            "wt": 50
          },
          "l1": {
            "days": 45,
            "card": "155",
            "pos": 3,
            "odds": "5.50",
            "btl": 1.5,
            "lto": 18,
            "distM": 1600,
            "rtg": 29,
            "cls": "Term Race",
            "wt": 52.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 12.46,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 4.5,
          "cls": "Term Race",
          "hcp": 18,
          "dp": 6,
          "days": 45,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 11,
          "draw": 10,
          "name": "VORTEX",
          "filly": true,
          "trainer": "Shazaan Shah",
          "jockey": "Dario Vargiu",
          "age": "3y b f",
          "wt": 57,
          "al": "",
          "bnc": 64,
          "rtgCh": 0,
          "l2": {
            "days": 35,
            "card": "158",
            "pos": 1,
            "odds": "6/10",
            "btl": 0,
            "lto": 50,
            "distM": 1400,
            "rtg": 50,
            "cls": "Class 3",
            "wt": 56
          },
          "l1": {
            "days": 14,
            "card": "56",
            "pos": 5,
            "odds": "6",
            "btl": 4.25,
            "lto": 58,
            "distM": 1600,
            "rtg": 64,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "21/4",
          "rank": 2,
          "speed": 12.35,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 58,
          "dp": 2,
          "days": 14,
          "tone": "pick",
          "hcpKg": 5
        }
      ],
      "picks": {
        "win": 3,
        "plc": 11,
        "upset": 6,
        "lto": [
          3,
          11,
          6,
          7
        ],
        "hcpRtg": [
          3,
          11,
          6,
          7
        ],
        "speed": [
          6,
          2,
          1,
          3
        ]
      }
    },
    {
      "no": 8,
      "official": 35,
      "name": "The Jehangir P. Dubash Trophy",
      "class": "Class 4 / Horses Rated 20 to 46 (0 to 19 eligible), For Horses 4 years old and over",
      "dist": "1400m",
      "distM": 1400,
      "time": "04:30 PM",
      "timeCode": "4.30",
      "code": "14mC4",
      "field": 8,
      "runners": [
        {
          "cloth": 1,
          "draw": 8,
          "name": "VINCERO",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "Dario Vargiu",
          "age": "5y b g",
          "wt": 59,
          "al": "",
          "bnc": 46,
          "rtgCh": 2,
          "l2": {
            "days": 71,
            "card": "118",
            "pos": 6,
            "odds": "20",
            "btl": 1.5,
            "lto": 52,
            "distM": 1100,
            "rtg": 44,
            "cls": "Class 4",
            "wt": 61
          },
          "l1": {
            "days": 45,
            "card": "157",
            "pos": 2,
            "odds": "4",
            "btl": 1.75,
            "lto": 54,
            "distM": 1400,
            "rtg": 44,
            "cls": "Class 4",
            "wt": 61
          },
          "nty": null,
          "open": 2.5,
          "tissue": "3/10",
          "rank": 1,
          "speed": 12.3,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -2,
          "cls": "Class 4",
          "hcp": 54,
          "dp": 6,
          "days": 45,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 7,
          "name": "LIAM",
          "filly": false,
          "trainer": "Nazak Chenoy",
          "jockey": "Sam James",
          "age": "7y b g",
          "wt": 56,
          "al": "",
          "bnc": 40,
          "rtgCh": -3,
          "l2": {
            "days": 99,
            "card": "77",
            "pos": 5,
            "odds": "20",
            "btl": 5.75,
            "lto": 46,
            "distM": 1100,
            "rtg": 45,
            "cls": "Class 4",
            "wt": 61.5
          },
          "l1": {
            "days": 45,
            "card": "157",
            "pos": 11,
            "odds": "12",
            "btl": 11.5,
            "lto": 29,
            "distM": 1400,
            "rtg": 43,
            "cls": "Class 4",
            "wt": 60.5
          },
          "nty": null,
          "open": 4.5,
          "tissue": "149/10",
          "rank": 5,
          "speed": 12.78,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -4.5,
          "cls": "Class 4",
          "hcp": 29,
          "dp": 6,
          "days": 45,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 1,
          "name": "SEMURG",
          "filly": true,
          "trainer": "Himmat Singh",
          "jockey": "S G Prasad",
          "age": "4y b f",
          "wt": 54.5,
          "al": "",
          "bnc": 37,
          "rtgCh": -2,
          "l2": {
            "days": 50,
            "card": "149",
            "pos": 7,
            "odds": "20",
            "btl": 112,
            "lto": "###",
            "distM": 1600,
            "rtg": 39,
            "cls": "Class 3",
            "wt": 49
          },
          "l1": {
            "days": 35,
            "card": "158",
            "pos": 8,
            "odds": "20",
            "btl": 14.75,
            "lto": -6,
            "distM": 1400,
            "rtg": 39,
            "cls": "Class 3",
            "wt": 50.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.73,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 4,
          "cls": "Class 3",
          "hcp": -6,
          "dp": 5,
          "days": 35,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 2,
          "name": "BLACK THUNDER",
          "filly": true,
          "trainer": "Rehanullah Khan",
          "jockey": "S Siddharth",
          "age": "7y dkb m",
          "wt": 53.5,
          "al": "2.5",
          "bnc": 35,
          "rtgCh": -2,
          "l2": {
            "days": 98,
            "card": "84",
            "pos": 3,
            "odds": "7/2",
            "btl": 18,
            "lto": -41,
            "distM": 2400,
            "rtg": 37,
            "cls": "Class 3",
            "wt": 53.5
          },
          "l1": {
            "days": 63,
            "card": "136",
            "pos": 4,
            "odds": "15",
            "btl": 5,
            "lto": 33,
            "distM": 1600,
            "rtg": 36,
            "cls": "Class 4",
            "wt": 59
          },
          "nty": null,
          "open": null,
          "tissue": "11/2",
          "rank": 2,
          "speed": 12.64,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -5.5,
          "cls": "Class 4",
          "hcp": 38,
          "dp": 9,
          "days": 63,
          "tone": "pick",
          "hcpKg": -2.5
        },
        {
          "cloth": 5,
          "draw": 3,
          "name": "HOWLIN WOLF",
          "filly": false,
          "trainer": "M K Jadhav",
          "jockey": "N S Parmar",
          "age": "5y b g",
          "wt": 52.5,
          "al": "",
          "bnc": 33,
          "rtgCh": 8,
          "l2": {
            "days": 120,
            "card": "57",
            "pos": 7,
            "odds": "12",
            "btl": 6.75,
            "lto": 5,
            "distM": 1200,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 50.5
          },
          "l1": {
            "days": 91,
            "card": "90",
            "pos": 1,
            "odds": "11/2",
            "btl": 0,
            "lto": 33,
            "distM": 1000,
            "rtg": 25,
            "cls": "Class 5",
            "wt": 61
          },
          "nty": null,
          "open": null,
          "tissue": "97/10",
          "rank": 3,
          "speed": 11.84,
          "track": 50,
          "distDelta": -400,
          "wtDelta": -8.5,
          "cls": "Class 5",
          "hcp": 33,
          "dp": 13,
          "days": 91,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 5,
          "name": "LA DOLCE VITA",
          "filly": true,
          "trainer": "Bezan Chenoy",
          "jockey": "Omkar Akhade",
          "age": "5y ch m",
          "wt": 52.5,
          "al": "5",
          "bnc": 33,
          "rtgCh": -1,
          "l2": {
            "days": 50,
            "card": "145",
            "pos": 2,
            "odds": "9",
            "btl": 0.75,
            "lto": 31,
            "distM": 1200,
            "rtg": 32,
            "cls": "Class 4",
            "wt": 55
          },
          "l1": {
            "days": 35,
            "card": "159",
            "pos": 6,
            "odds": "7",
            "btl": 6.75,
            "lto": 23,
            "distM": 1200,
            "rtg": 34,
            "cls": "Class 4",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "97/10",
          "rank": 4,
          "speed": 11.93,
          "track": 70,
          "distDelta": -200,
          "wtDelta": -3.5,
          "cls": "Class 4",
          "hcp": 33,
          "dp": 5,
          "days": 35,
          "tone": "plain",
          "hcpKg": -5
        },
        {
          "cloth": 7,
          "draw": 6,
          "name": "MAJESTICUS",
          "filly": false,
          "trainer": "Narendra Lagad",
          "jockey": "P P Dhebe",
          "age": "4y dkb g",
          "wt": 51.5,
          "al": "",
          "bnc": 31,
          "rtgCh": 7,
          "l2": {
            "days": 63,
            "card": "136",
            "pos": 8,
            "odds": "10",
            "btl": 7.5,
            "lto": 17,
            "distM": 1600,
            "rtg": 32,
            "cls": "Class 4",
            "wt": 57
          },
          "l1": {
            "days": 45,
            "card": "157",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1400,
            "rtg": 31,
            "cls": "Class 4",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": null,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -3,
          "cls": "Class 4",
          "hcp": 17,
          "dp": 6,
          "days": 45,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 4,
          "name": "BEZALELL",
          "filly": false,
          "trainer": "P S Chouhan",
          "jockey": "P S Kaviraj",
          "age": "4y b g",
          "wt": 51,
          "al": "",
          "bnc": 30,
          "rtgCh": 3,
          "l2": {
            "days": 63,
            "card": "136",
            "pos": 3,
            "odds": "15",
            "btl": 5,
            "lto": 12,
            "distM": 1600,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 54.5
          },
          "l1": {
            "days": 35,
            "card": "165",
            "pos": 3,
            "odds": "8",
            "btl": 3,
            "lto": 10,
            "distM": 1600,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 51.5
          },
          "nty": null,
          "open": 3,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.52,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -0.5,
          "cls": "Class 4",
          "hcp": 10,
          "dp": 5,
          "days": 35,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 1,
        "plc": 4,
        "upset": 5,
        "lto": [
          1,
          4,
          5,
          2
        ],
        "hcpRtg": [
          1,
          4,
          5,
          6
        ],
        "speed": [
          5,
          6,
          1,
          8
        ]
      }
    },
    {
      "no": 9,
      "official": 36,
      "name": "The Gulamhusein Essaji Trophy Div-1",
      "class": "Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
      "dist": "1000m",
      "distM": 1000,
      "time": "05:00 PM",
      "timeCode": "5.00",
      "code": "10mC4",
      "field": 10,
      "runners": [
        {
          "cloth": 1,
          "draw": 10,
          "name": "COSMOLOGY",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "S Siddharth",
          "age": "3y gr f",
          "wt": 59,
          "al": "2.5",
          "bnc": 40,
          "rtgCh": null,
          "l2": {
            "days": 353,
            "card": "82",
            "pos": 2,
            "odds": "13/20",
            "btl": 0.5,
            "lto": 33,
            "distM": 1200,
            "rtg": null,
            "cls": "For Horses",
            "wt": 57
          },
          "l1": {
            "days": 14,
            "card": "11",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1200,
            "rtg": 40,
            "cls": "Class 3",
            "wt": 49.5
          },
          "nty": null,
          "open": 1.7,
          "tissue": "43/8",
          "rank": 3,
          "speed": null,
          "track": 85,
          "distDelta": 200,
          "wtDelta": 9.5,
          "cls": "Class 3",
          "hcp": 38,
          "dp": 2,
          "days": 14,
          "tone": "pick",
          "hcpKg": -2.5
        },
        {
          "cloth": 2,
          "draw": 1,
          "name": "VIENNOISE",
          "filly": true,
          "trainer": "Bezan Chenoy",
          "jockey": "Omkar Akhade",
          "age": "4y b f",
          "wt": 58.5,
          "al": "5",
          "bnc": 39,
          "rtgCh": -1,
          "l2": {
            "days": 63,
            "card": "133",
            "pos": 4,
            "odds": null,
            "btl": 2.5,
            "lto": 44,
            "distM": 1000,
            "rtg": 41,
            "cls": "Class 4",
            "wt": 59
          },
          "l1": {
            "days": 35,
            "card": "162",
            "pos": 5,
            "odds": "15",
            "btl": 5.75,
            "lto": 37,
            "distM": 1200,
            "rtg": 40,
            "cls": "Class 4",
            "wt": 59
          },
          "nty": null,
          "open": 3.5,
          "tissue": "8/5",
          "rank": 1,
          "speed": 11.76,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -0.5,
          "cls": "Class 4",
          "hcp": 47,
          "dp": 5,
          "days": 35,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 3,
          "draw": 4,
          "name": "QUEEN'S COVENANT",
          "filly": true,
          "trainer": "Imtiaz A Sait",
          "jockey": "Akshay Kumar",
          "age": "3y b f",
          "wt": 58,
          "al": "",
          "bnc": 38,
          "rtgCh": 11,
          "l2": {
            "days": 71,
            "card": "117",
            "pos": 3,
            "odds": "15",
            "btl": 3.5,
            "lto": 24,
            "distM": 1000,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 35,
            "card": "160",
            "pos": 1,
            "odds": "2",
            "btl": 0,
            "lto": 38,
            "distM": 1200,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "43/8",
          "rank": 4,
          "speed": 11.5,
          "track": 50,
          "distDelta": 200,
          "wtDelta": 3.5,
          "cls": "Maiden",
          "hcp": 38,
          "dp": 5,
          "days": 35,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 2,
          "name": "SUKOON",
          "filly": true,
          "trainer": "P S Chouhan",
          "jockey": "Antony Raj S",
          "age": "3y b f",
          "wt": 58,
          "al": "",
          "bnc": 38,
          "rtgCh": -1,
          "l2": {
            "days": 120,
            "card": "52",
            "pos": 1,
            "odds": "9",
            "btl": 0,
            "lto": 30,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 70,
            "card": "124",
            "pos": 5,
            "odds": "5.50",
            "btl": 5.75,
            "lto": 34,
            "distM": 1400,
            "rtg": 39,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": null,
          "open": 8,
          "tissue": "17/2",
          "rank": 5,
          "speed": 12.37,
          "track": 50,
          "distDelta": 400,
          "wtDelta": -0.5,
          "cls": "Class 4",
          "hcp": 34,
          "dp": 10,
          "days": 70,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 5,
          "name": "LORD MURPHY",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "Ankush",
          "age": "7y b g",
          "wt": 55,
          "al": "5",
          "bnc": 32,
          "rtgCh": 4,
          "l2": {
            "days": 21,
            "card": "5",
            "pos": 5,
            "odds": "25",
            "btl": 7.5,
            "lto": 7,
            "distM": 1200,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 52
          },
          "l1": {
            "days": 10,
            "card": "15",
            "pos": 1,
            "odds": "15/10",
            "btl": 0,
            "lto": 32,
            "distM": 1000,
            "rtg": 25,
            "cls": "Class 5",
            "wt": 59.5
          },
          "nty": null,
          "open": null,
          "tissue": "13/4",
          "rank": 2,
          "speed": 11.88,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -4.5,
          "cls": "Class 5",
          "hcp": 42,
          "dp": 1,
          "days": 10,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 6,
          "draw": 6,
          "name": "TRANQUILA",
          "filly": true,
          "trainer": "P S Chouhan",
          "jockey": "A Sandesh",
          "age": "3y b f",
          "wt": 54.5,
          "al": "",
          "bnc": 31,
          "rtgCh": 0,
          "l2": {
            "days": 63,
            "card": "133",
            "pos": 1,
            "odds": "5",
            "btl": 0,
            "lto": 23,
            "distM": 1000,
            "rtg": 23,
            "cls": "Class 4",
            "wt": 50
          },
          "l1": {
            "days": 21,
            "card": "5",
            "pos": 4,
            "odds": "13/4",
            "btl": 2,
            "lto": 24,
            "distM": 1200,
            "rtg": 31,
            "cls": "Class 4",
            "wt": 53.5
          },
          "nty": null,
          "open": 8,
          "tissue": "24/1",
          "rank": 8,
          "speed": 11.9,
          "track": 85,
          "distDelta": 200,
          "wtDelta": 1,
          "cls": "Class 4",
          "hcp": 24,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 7,
          "name": "FANG",
          "filly": false,
          "trainer": "-",
          "jockey": "H Zeeshan",
          "age": "3y dkb g",
          "wt": 54,
          "al": "",
          "bnc": 30,
          "rtgCh": null,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "66/5",
          "rank": 6,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Class 4",
          "hcp": 30,
          "dp": null,
          "days": null,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 9,
          "name": "SABALENKA",
          "filly": true,
          "trainer": "Aman Hussain",
          "jockey": "P Trevor",
          "age": "3y b f",
          "wt": 54,
          "al": "",
          "bnc": 30,
          "rtgCh": 1,
          "l2": {
            "days": 71,
            "card": "117",
            "pos": 2,
            "odds": "10",
            "btl": 1.25,
            "lto": 24,
            "distM": 1000,
            "rtg": 26,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 35,
            "card": "164",
            "pos": 3,
            "odds": "15/4",
            "btl": 2.25,
            "lto": 25,
            "distM": 1200,
            "rtg": 29,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": 8,
          "tissue": "179/8",
          "rank": 7,
          "speed": 11.75,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -0.5,
          "cls": "Maiden",
          "hcp": 25,
          "dp": 5,
          "days": 35,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 9,
          "draw": 8,
          "name": "MIDNIGHT HAMMER",
          "filly": true,
          "trainer": "Faisal A Abbas",
          "jockey": "K Nazil",
          "age": "3y b f",
          "wt": 52.5,
          "al": "",
          "bnc": 27,
          "rtgCh": null,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 140,
            "card": "24",
            "pos": 9,
            "odds": "20",
            "btl": 16.75,
            "lto": -3,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 12.48,
          "track": 50,
          "distDelta": 200,
          "wtDelta": -2,
          "cls": "Maiden",
          "hcp": -3,
          "dp": 20,
          "days": 140,
          "tone": "risk",
          "hcpKg": 0
        },
        {
          "cloth": 10,
          "draw": 3,
          "name": "PHILATELIST",
          "filly": false,
          "trainer": "Faisal A Abbas",
          "jockey": "C Umesh",
          "age": "3y b c",
          "wt": 52.5,
          "al": "",
          "bnc": 27,
          "rtgCh": -3,
          "l2": {
            "days": 71,
            "card": "117",
            "pos": 9,
            "odds": "20",
            "btl": 11,
            "lto": 12,
            "distM": 1000,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 50,
            "card": "146",
            "pos": 13,
            "odds": "20",
            "btl": 9.75,
            "lto": 6,
            "distM": 1400,
            "rtg": 29,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 12.85,
          "track": 50,
          "distDelta": 400,
          "wtDelta": -3.5,
          "cls": "Maiden",
          "hcp": 6,
          "dp": 7,
          "days": 50,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 2,
        "plc": 5,
        "upset": 1,
        "lto": [
          3,
          2,
          4,
          5
        ],
        "hcpRtg": [
          2,
          5,
          1,
          3
        ],
        "speed": [
          3,
          8,
          2,
          5
        ]
      }
    }
  ]
};

export const NIGHT = {
  "banner": "RWITC MUMBAI",
  "title": "NIGHT / MORNING / OPENING ODDS",
  "version": "AUTO",
  "when": "20-12-2026 - MUM - SUNDAY - 9 CARD",
  "source": "IndiaRace odds page: Night Odds, Morning Odds and Opening Odds, converted to the same to-1 scale.",
  "note": "Green is a positive night call (two shortest), red is a fade (two longest), yellow is a watch. Morning and opening fill when IndiaRace posts them. After the race, Morning falls back to official SP.",
  "odds": {
    "1": [
      {
        "cloth": 1,
        "night": null,
        "morning": 0.9,
        "opening": 1.1,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 2.5,
        "opening": 3,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": null,
        "morning": 5,
        "opening": 6,
        "call": "neg"
      }
    ],
    "2": [
      {
        "cloth": 1,
        "night": null,
        "morning": 1.8,
        "opening": 2,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 5,
        "opening": 6,
        "call": "neg"
      },
      {
        "cloth": 5,
        "night": null,
        "morning": 1.8,
        "opening": 2,
        "call": "pos"
      }
    ],
    "3": [
      {
        "cloth": 1,
        "night": null,
        "morning": 2.75,
        "opening": 2.5,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 7,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 4,
        "night": null,
        "morning": 1.6,
        "opening": 1.8,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": null,
        "morning": 6,
        "opening": 7,
        "call": "watch"
      },
      {
        "cloth": 7,
        "night": null,
        "morning": 6,
        "opening": 7,
        "call": "neg"
      }
    ],
    "4": [
      {
        "cloth": 2,
        "night": null,
        "morning": 0.8,
        "opening": 0.9,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": null,
        "morning": null,
        "opening": 3.5,
        "call": "neg"
      },
      {
        "cloth": 6,
        "night": null,
        "morning": 3,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 9,
        "night": null,
        "morning": 3,
        "opening": 3.5,
        "call": "neg"
      }
    ],
    "5": [
      {
        "cloth": 1,
        "night": null,
        "morning": 5,
        "opening": 6,
        "call": "neg"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 1.6,
        "opening": 1.8,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": null,
        "morning": 6,
        "opening": 7,
        "call": "neg"
      },
      {
        "cloth": 10,
        "night": null,
        "morning": 2,
        "opening": 2.5,
        "call": "pos"
      }
    ],
    "6": [
      {
        "cloth": 1,
        "night": null,
        "morning": 3,
        "opening": 3.5,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 1.6,
        "opening": 1.8,
        "call": "pos"
      },
      {
        "cloth": 7,
        "night": null,
        "morning": 4,
        "opening": 5,
        "call": "neg"
      },
      {
        "cloth": 8,
        "night": null,
        "morning": 6,
        "opening": 7,
        "call": "neg"
      }
    ],
    "7": [
      {
        "cloth": 3,
        "night": null,
        "morning": 0.8,
        "opening": 0.9,
        "call": "pos"
      },
      {
        "cloth": 7,
        "night": null,
        "morning": 6,
        "opening": 7,
        "call": "pos"
      }
    ],
    "8": [
      {
        "cloth": 1,
        "night": null,
        "morning": 2,
        "opening": 2.5,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 4,
        "opening": 4.5,
        "call": "neg"
      },
      {
        "cloth": 8,
        "night": null,
        "morning": 2.5,
        "opening": 3,
        "call": "pos"
      }
    ],
    "9": [
      {
        "cloth": 1,
        "night": null,
        "morning": 1.6,
        "opening": 1.7,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 2.5,
        "opening": 3.5,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": null,
        "morning": 6,
        "opening": 8,
        "call": "watch"
      },
      {
        "cloth": 6,
        "night": null,
        "morning": 6,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 8,
        "night": null,
        "morning": 6,
        "opening": 8,
        "call": "neg"
      }
    ]
  },
  "gridCloths": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10
  ]
};
