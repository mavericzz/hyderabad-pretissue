import type { Race } from "../data.ts";
import type { SheetMeeting } from "../lto.ts";

export const MEETING = {
  "venue": "MUMBAI (MUM)",
  "date": "Thursday 10 December 2026",
  "first": "02:00 PM",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 10 Dec 26.",
  "going": "Mumbai turf. Auto-built from the IndiaRace card; going is not independently verified.",
  "dayBest": "FOXY",
  "dayBestRace": 4,
  "nextBest": "KIMIKO",
  "longshot": "MERLET",
  "irDayBest": "LADY SCARLET 4 (6)",
  "feature": "The Blue Pencil Plate"
};

export const races: Race[] = [
  {
    "no": 1,
    "official": 15,
    "name": "The Busy Lizzie Plate",
    "class": "Class 5 / Horses Rated 1 to 26, For Horses 5 years old and over",
    "dist": "1000m",
    "time": "02:00 PM",
    "purse": "₹500000",
    "record": "16 Feb 2025 ESPERANZA 59 Kgs 0:56.51 Secs",
    "shape": "8-runner. Class 5 / Horses Rated 1 to 26, For Horses 5 years old and over",
    "similarRace": "IndiaRace: 1. LORD MURPHY (2) 2. NEW YORKER (3) 3. ADONIS (6). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win ARBITRAGE (4).",
    "irPick": "1. LORD MURPHY (2) 2. NEW YORKER (3) 3. ADONIS (6)",
    "ourPick": "ARBITRAGE (4)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 3,
        "name": "HOUSE OF LORDS",
        "age": "7y b g",
        "pedigree": "Excellent Art(GB) - Mufradat(IRE)",
        "trainer": "Narendra Lagad",
        "jockey": "Avinash Paswan",
        "wt": "60",
        "al": "5",
        "shoes": "A",
        "eq": "TS-LES",
        "rtg": "18 / 26",
        "last5": "5-7-5-1-8-.",
        "tissue": "11/4",
        "rank": 2,
        "verdict": "Last: 10 Dec 26 MUM 1000M 8/8 beaten 10 at 10 off 26, 60kg. 0 days out. 5kg claim. HCP 31. Latest work 20 Nov PUN: House Of Lords (App), Red Merlot (Avinash), 1-04 800/51, 600/38 Pair moved freely",
        "similar": "Nearest trip: 10 Dec 26 MUM 1000M Class 5, 8/8 beaten 10 vs LORD MURPHY.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "8",
            "field": "8",
            "beaten": "10L",
            "wt": "60",
            "odds": "10",
            "winner": "LORD MURPHY"
          },
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "55",
            "odds": "10",
            "winner": "HOUSE OF LORDS"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "5",
            "field": "8",
            "beaten": "4.75L",
            "wt": "56.5",
            "odds": "10",
            "winner": "MOMENT OF MADNESS"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "7",
            "field": "8",
            "beaten": "3L",
            "wt": "59",
            "odds": "17/10",
            "winner": "HOWLIN WOLF"
          }
        ],
        "work": [
          {
            "date": "20 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-11)",
            "note": "House Of Lords (App), Red Merlot (Avinash), 1-04 800/51, 600/38 Pair moved freely"
          },
          {
            "date": "31 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "House Of Lords (Avinash) 54 600 In 40 Pushed."
          },
          {
            "date": "15 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "House Of Lords (Avinash) 54 600 41, Urged."
          },
          {
            "date": "15 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "House Of Lords (Avinash) 54 600 41, Urged."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 2,
        "name": "LORD MURPHY",
        "age": "7y b g",
        "pedigree": "Fiero(JPN) - Historica",
        "trainer": "Shazaan Shah",
        "jockey": "Dario Vargiu",
        "wt": "59.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "28 / 25",
        "last5": "7-4-5-5-1-.",
        "tissue": "47/8",
        "rank": 5,
        "verdict": "Last: 10 Dec 26 MUM 1000M 1/8 beaten won at 15/10 off 25, 59.5kg. 0 days out. HCP 25.",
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
        "work": []
      },
      {
        "cloth": 3,
        "draw": 6,
        "name": "NEW YORKER",
        "age": "5y b g",
        "pedigree": "Arazan(IRE) - Powerhaus",
        "trainer": "Narendra Lagad",
        "jockey": "N Bhosale",
        "wt": "59.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "30 / 25",
        "last5": "6-4-12-6-6-.",
        "tissue": "26/5",
        "rank": 3,
        "verdict": "Last: 10 Dec 26 MUM 1000M 6/8 beaten 6 at 16 off 25, 59.5kg. 0 days out. HCP 26. Latest work 30 Nov MUM: New Yorker (Avinash) 1-03 800/49, 600/36 Extended",
        "similar": "Nearest trip: 10 Dec 26 MUM 1000M Class 5, 6/8 beaten 6 vs LORD MURPHY.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "6",
            "field": "8",
            "beaten": "6L",
            "wt": "59.5",
            "odds": "16",
            "winner": "LORD MURPHY"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "10",
            "beaten": "6.5L",
            "wt": "53",
            "odds": "20",
            "winner": "SNOW GIRL"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "12",
            "field": "12",
            "beaten": "11L",
            "wt": "54",
            "odds": "20",
            "winner": "YINSIRUK"
          },
          {
            "date": "21 Mar 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "4",
            "field": "10",
            "beaten": "4.5L",
            "wt": "53.5",
            "odds": "20",
            "winner": "DESERT CLASSIC"
          }
        ],
        "work": [
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "1000m outer sand (-12)",
            "note": "New Yorker (Avinash) 1-03 800/49, 600/36 Extended"
          },
          {
            "date": "24 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "New Yorker (Avinash) 51 600 38, Easy"
          },
          {
            "date": "06 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "New Yorker (Avinash) 51 600 37, Pleased."
          },
          {
            "date": "30 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "New Yorker (Avinash) 56 600 42, Easy."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 1,
        "name": "ARBITRAGE",
        "age": "7y b g",
        "pedigree": "Surfrider(IRE) - Silken Eyes",
        "trainer": "Rehanullah Khan",
        "jockey": "S Siddharth",
        "wt": "58.5",
        "al": "3.5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "23 / 23",
        "last5": "6-5-4-3-4-.",
        "tissue": "3/2",
        "rank": 1,
        "verdict": "Last: 10 Dec 26 MUM 1000M 4/8 beaten 2.75 at 13/4 off 23, 58.5kg. 0 days out. 3.5kg claim. HCP 35.",
        "similar": "Nearest trip: 10 Dec 26 MUM 1000M Class 5, 4/8 beaten 2.75 vs LORD MURPHY.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "4",
            "field": "8",
            "beaten": "2.75L",
            "wt": "58.5",
            "odds": "13/4",
            "winner": "LORD MURPHY"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1100m",
            "cls": "Class 5",
            "pos": "3",
            "field": "8",
            "beaten": "2L",
            "wt": "60",
            "odds": "7",
            "winner": "FLASHMAN"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "4",
            "field": "9",
            "beaten": "5L",
            "wt": "52",
            "odds": "20",
            "winner": "SILVER STRIKE"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "10",
            "beaten": "10.75L",
            "wt": "56",
            "odds": "20",
            "winner": "GOLD BAR"
          }
        ],
        "work": []
      },
      {
        "cloth": 5,
        "draw": 5,
        "name": "MAJESTIC WARRIOR",
        "age": "10y dkb g",
        "pedigree": "Leitir Mor(IRE) - One Magic Moment",
        "trainer": "Narendra Lagad",
        "jockey": "J Chinoy",
        "wt": "58",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "22 / 22",
        "last5": "3-4-7-3-3-.",
        "tissue": "26/5",
        "rank": 4,
        "verdict": "Last: 10 Dec 26 MUM 1000M 3/8 beaten 2.75 at 5 off 22, 58kg. 0 days out. HCP 26. Latest work 01 Oct PUN: Loyal Lover (J.Chinoy), Majestic Warrior (Avinash), 49 600 37, Pair extended & moved together.",
        "similar": "Nearest trip: 10 Dec 26 MUM 1000M Class 5, 3/8 beaten 2.75 vs LORD MURPHY.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "3",
            "field": "8",
            "beaten": "2.75L",
            "wt": "58",
            "odds": "5",
            "winner": "LORD MURPHY"
          },
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "3",
            "field": "7",
            "beaten": "0.5L",
            "wt": "57",
            "odds": "11/2",
            "winner": "HOUSE OF LORDS"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "7",
            "field": "11",
            "beaten": "8L",
            "wt": "51.5",
            "odds": "15",
            "winner": "ZEPHYR"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "10",
            "beaten": "5.25L",
            "wt": "52.5",
            "odds": "11/2",
            "winner": "SNOW GIRL"
          }
        ],
        "work": [
          {
            "date": "01 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-11)",
            "note": "Loyal Lover (J.Chinoy), Majestic Warrior (Avinash), 49 600 37, Pair extended & moved together."
          },
          {
            "date": "26 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Majestic Warrior (Avinash) 53 600 40, Easy."
          },
          {
            "date": "05 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Majestic Warrior (Avinash) 53 600 40, Pleased."
          },
          {
            "date": "04 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Loyal Lover (J.Chinoy), Majestic Warrior (Avinash), 52 600 39, Pair easy."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 7,
        "name": "ADONIS",
        "age": "7y ch g",
        "pedigree": "Shifting Power(GB) - Ainra",
        "trainer": "Vijay Kasbekar",
        "jockey": "S J Sunil",
        "wt": "57",
        "al": "",
        "shoes": "S",
        "eq": "TS-BLK",
        "rtg": "22 / 20",
        "last5": "10-7-8-9-7-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 10 Dec 26 MUM 1000M 7/8 beaten 8.75 at 12 off 20, 57kg. 0 days out. HCP 12. Latest work 22 Nov PUN: Adonis (S.J. Sunil) 53 600/39 Easy",
        "similar": "Nearest trip: 10 Dec 26 MUM 1000M Class 5, 7/8 beaten 8.75 vs LORD MURPHY.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "7",
            "field": "8",
            "beaten": "8.75L",
            "wt": "57",
            "odds": "12",
            "winner": "LORD MURPHY"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "9",
            "field": "10",
            "beaten": "11.75L",
            "wt": "57.5",
            "odds": "20",
            "winner": "FLASHMAN"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "8",
            "field": "8",
            "beaten": "23.75L",
            "wt": "60.5",
            "odds": "15",
            "winner": "BRAVO ZULU"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "7",
            "field": "10",
            "beaten": "24L",
            "wt": "55",
            "odds": "20",
            "winner": "GOLD BAR"
          }
        ],
        "work": [
          {
            "date": "22 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Adonis (S.J. Sunil) 53 600/39 Easy"
          },
          {
            "date": "09 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Kajo (S.J.Sunil), Adonis (RB), 52 600 40, Former finished 2Ls ahead."
          },
          {
            "date": "03 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Floyd (S.J.Sunil), Adonis (Gore), 52 600 39, Former finished 4Ls ahead."
          },
          {
            "date": "05 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Adonis (Gore) 52 600 39, Urged."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 8,
        "name": "JETFIRE",
        "age": "11y b g",
        "pedigree": "Total Gallery(IRE) - Daffodils",
        "trainer": "M K Jadhav",
        "jockey": "N S Parmar",
        "wt": "50",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "9 / 6",
        "last5": "6-6-6-4-2-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 10 Dec 26 MUM 1000M 2/8 beaten 1.25 at 15 off 6, 50kg. 0 days out. HCP -1. Latest work 07 Dec MUM: Tonto (Parmar), Jetfire (RB), 1-05 800/51, 600/38 Former finished a length ahead",
        "similar": "Nearest trip: 10 Dec 26 MUM 1000M Class 5, 2/8 beaten 1.25 vs LORD MURPHY.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "2",
            "field": "8",
            "beaten": "1.25L",
            "wt": "50",
            "odds": "15",
            "winner": "LORD MURPHY"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "4",
            "field": "10",
            "beaten": "4.5L",
            "wt": "51",
            "odds": "10",
            "winner": "FLASHMAN"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "6",
            "field": "9",
            "beaten": "3.25L",
            "wt": "54.5",
            "odds": "10",
            "winner": "PHANTASMIQUE"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "6",
            "field": "11",
            "beaten": "4.25L",
            "wt": "56",
            "odds": "20",
            "winner": "ADONIS"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-10)",
            "note": "Tonto (Parmar), Jetfire (RB), 1-05 800/51, 600/38 Former finished a length ahead"
          },
          {
            "date": "10 Sep",
            "venue": "PUN",
            "clock": "600m inner sand (-6)",
            "note": "Jetfire (P.Dhebe) 39 Easy."
          },
          {
            "date": "05 Sep",
            "venue": "PUN",
            "clock": "1200m inner sand (-9)",
            "note": "Beast Mode (Parmar), Jetfire (RB), 1-21 1000 1-07, 800 53, 600 40, Former impressed & trounced latter."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 4,
        "name": "WE STILL BELIEVE",
        "age": "5y b g",
        "pedigree": "Saamidd(GB) - Musk Rose(IRE)",
        "trainer": "S Waheed",
        "jockey": "P P Dhebe",
        "wt": "49",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "0 / 0",
        "last5": "6-12-7-6-5-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 10 Dec 26 MUM 1000M 5/8 beaten 4.75 at 15 off ?, 49kg. 0 days out. HCP 5. Latest work 07 Dec MUM: We Still Believe (Mosin), Pyramid (App), 1-10 800/54, 600/39 Pair level",
        "similar": "Nearest trip: 10 Dec 26 MUM 1000M Class 5, 5/8 beaten 4.75 vs LORD MURPHY.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "5",
            "field": "8",
            "beaten": "4.75L",
            "wt": "49",
            "odds": "15",
            "winner": "LORD MURPHY"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1100m",
            "cls": "Class 5",
            "pos": "6",
            "field": "8",
            "beaten": "5.75L",
            "wt": "49",
            "odds": "20",
            "winner": "FLASHMAN"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "7",
            "field": "8",
            "beaten": "19.75L",
            "wt": "49.5",
            "odds": "20",
            "winner": "BRAVO ZULU"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "12",
            "field": "12",
            "beaten": "22L",
            "wt": "51",
            "odds": "15",
            "winner": "JAGGER"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "We Still Believe (Mosin), Pyramid (App), 1-10 800/54, 600/39 Pair level"
          },
          {
            "date": "31 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-3)",
            "note": "We Still Believe (App) 57 600 In 42 Easy."
          },
          {
            "date": "19 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "We Still Believe (App) 56 600 41, Easy."
          },
          {
            "date": "28 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "We Still Believe (Bhawani) 53 600 39, Moved freely."
          }
        ]
      }
    ]
  },
  {
    "no": 2,
    "official": 16,
    "name": "The Blue Pencil Plate",
    "class": "Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
    "dist": "1800m",
    "time": "02:30 PM",
    "purse": "₹650000",
    "record": "01 Mar 2009 DIEGO RIVERA 59 Kgs 1:47.51 Secs",
    "shape": "6-runner. Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
    "similarRace": "IndiaRace: 1. SHAANDAAR (5) 2. AGE OF REASON (4) 3. DON JULIO (3). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win KIMIKO (2).",
    "irPick": "1. SHAANDAAR (5) 2. AGE OF REASON (4) 3. DON JULIO (3)",
    "ourPick": "KIMIKO (2)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 3,
        "name": "EXUMA",
        "age": "6y b g",
        "pedigree": "Australia(GB) - Bahama Bay(GER)",
        "trainer": "M K Jadhav",
        "jockey": "N S Parmar",
        "wt": "60",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "63 / 62",
        "last5": "4-5-3-4-5-.",
        "tissue": "11/4",
        "rank": 2,
        "verdict": "Last: 10 Dec 26 MUM 1800M 5/6 beaten 8.5 at 15 off 62, 60kg. 0 days out. HCP 52. Latest work 06 Dec MUM: Luna (D.A.Naik), Exuma (RB), 1-21 1000/1-07, 800/54, 600/41 Former finished 6ls ahead",
        "similar": "Nearest trip: 10 Dec 26 MUM 1800M Class 3, 5/6 beaten 8.5 vs AGE OF REASON.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1800m",
            "cls": "Class 3",
            "pos": "5",
            "field": "6",
            "beaten": "8.5L",
            "wt": "60",
            "odds": "15",
            "winner": "AGE OF REASON"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "4",
            "field": "7",
            "beaten": "4.5L",
            "wt": "60.5",
            "odds": "20",
            "winner": "GOLDEN EYE"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 2",
            "pos": "3",
            "field": "4",
            "beaten": "11L",
            "wt": "54",
            "odds": "20",
            "winner": "ROSARIO"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 2",
            "pos": "5",
            "field": "5",
            "beaten": "14.25L",
            "wt": "53.5",
            "odds": "20",
            "winner": "ENDURANCE"
          }
        ],
        "work": [
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-9)",
            "note": "Luna (D.A.Naik), Exuma (RB), 1-21 1000/1-07, 800/54, 600/41 Former finished 6ls ahead"
          },
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-5)",
            "note": "Exuma (D.A. Naik) 55 600/41 Easy"
          },
          {
            "date": "12 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Tonto (Parmar), Exuma (Rb), 53 600 In 38 Former easily finished 5ls ahead."
          },
          {
            "date": "14 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-9)",
            "note": "Exuma (P.Dhebe), Fortunate Son (Parmar), 1-21 1000 1-06, 800 52, 600 40, Former finished 4Ls ahead."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 6,
        "name": "KIMIKO",
        "age": "7y dkb m",
        "pedigree": "Win Legend(JPN) - Hauhaiwunai",
        "trainer": "Karthik Ganapathy",
        "jockey": "J Chinoy",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "HOOD",
        "rtg": "62 / 59",
        "last5": "3-5-4-6-4-.",
        "tissue": "7/8",
        "rank": 1,
        "verdict": "Last: 10 Dec 26 MUM 1800M 4/6 beaten 3.5 at 30 off 59, 58.5kg. 0 days out. HCP 59. Latest work 05 Dec MUM: Kimiko (J.Chinoy) 1-05 800/51, 600/37 Worked well",
        "similar": "Nearest trip: 10 Dec 26 MUM 1800M Class 3, 4/6 beaten 3.5 vs AGE OF REASON.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1800m",
            "cls": "Class 3",
            "pos": "4",
            "field": "6",
            "beaten": "3.5L",
            "wt": "58.5",
            "odds": "30",
            "winner": "AGE OF REASON"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "6",
            "field": "7",
            "beaten": "11.25L",
            "wt": "60",
            "odds": "12",
            "winner": "GOLDEN EYE"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1800m",
            "cls": "Class 3",
            "pos": "4",
            "field": "4",
            "beaten": "10.75L",
            "wt": "58.5",
            "odds": "12",
            "winner": "BEAST MODE"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "5",
            "field": "5",
            "beaten": "9.75L",
            "wt": "61",
            "odds": "12",
            "winner": "LITTLE JOHN"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-10)",
            "note": "Kimiko (J.Chinoy) 1-05 800/51, 600/37 Worked well"
          },
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-3)",
            "note": "Kimiko (RB) 1-12 600/43 Easy"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "1200m inner sand (-11)",
            "note": "Kimiko (J. Chinoy) 1-19 1000/1-05, 800/51, 600/38 Extended"
          },
          {
            "date": "08 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Kimiko (C.S.Jodha) 1-7 800 In 52 600 In 38 Moved freely."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 5,
        "name": "DON JULIO",
        "age": "4y ch g",
        "pedigree": "Moonlight Magic(GB) - Santa Lucia(GER)",
        "trainer": "Rehanullah Khan",
        "jockey": "A Sandesh",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "53 / 55",
        "last5": "2-3-7-2-3-.",
        "tissue": "16/5",
        "rank": 3,
        "verdict": "Last: 10 Dec 26 MUM 1800M 3/6 beaten 2.75 at 9 off 55, 56.5kg. 0 days out. HCP 51. Latest work 06 Dec MUM: Don Julio (Gore) 52 600/38 Moved well",
        "similar": "Nearest trip: 10 Dec 26 MUM 1800M Class 3, 3/6 beaten 2.75 vs AGE OF REASON.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1800m",
            "cls": "Class 3",
            "pos": "3",
            "field": "6",
            "beaten": "2.75L",
            "wt": "56.5",
            "odds": "9",
            "winner": "AGE OF REASON"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "2",
            "field": "9",
            "beaten": "5L",
            "wt": "57.5",
            "odds": "9",
            "winner": "VORTEX"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 3",
            "pos": "7",
            "field": "8",
            "beaten": "5L",
            "wt": "57",
            "odds": "15",
            "winner": "STARIA"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "3",
            "field": "7",
            "beaten": "0.5L",
            "wt": "54.5",
            "odds": "13/4",
            "winner": "BISHOP"
          }
        ],
        "work": [
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Don Julio (Gore) 52 600/38 Moved well"
          },
          {
            "date": "13 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-4)",
            "note": "Don Julio (Siddharth) 1-11 800 In 56 600 In 42 Easy."
          },
          {
            "date": "31 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Don Julio (Gore) 55 600 In 41 Easy."
          },
          {
            "date": "20 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Don Julio (Gore) 55 600 42 Easy."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 1,
        "name": "AGE OF REASON",
        "age": "3y b f",
        "pedigree": "Study Of Man(IRE) - Villanueva(IRE)",
        "trainer": "Imtiaz A Sait",
        "jockey": "Neeraj Rawal",
        "wt": "52",
        "al": "",
        "shoes": "A",
        "eq": "EB",
        "rtg": "38 / 46",
        "last5": "6-1-3-1-1-.",
        "tissue": "47/8",
        "rank": 4,
        "verdict": "Last: 10 Dec 26 MUM 1800M 1/6 beaten won at 18/10 off 46, 52kg. 0 days out. HCP 46. Latest work 06 Dec MUM: Bee Magical (C.S.Jodha), Age Of Reason (Neeraj), 1-35 1200/1-19, 1000/1-04, 800/51, 600/39 Pair looks fit",
        "similar": "Nearest trip: 10 Dec 26 MUM 1800M Class 3, 1/6 beaten 0 vs AGE OF REASON.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1800m",
            "cls": "Class 3",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "52",
            "odds": "18/10",
            "winner": "AGE OF REASON"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "57.5",
            "odds": "2.50",
            "winner": "AGE OF REASON"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "3",
            "field": "8",
            "beaten": "3L",
            "wt": "56",
            "odds": "2",
            "winner": "ALEXIOS"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "54.5",
            "odds": "17/10",
            "winner": "AGE OF REASON"
          }
        ],
        "work": [
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-10)",
            "note": "Bee Magical (C.S.Jodha), Age Of Reason (Neeraj), 1-35 1200/1-19, 1000/1-04, 800/51, 600/39 Pair looks fit"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-3)",
            "note": "Age Of Reason (Neeraj) 42 Easy"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-8)",
            "note": "Endurance (J. Chinoy), Age Of Reason (Neeraj), 1-22 1000/1-07, 800/52, 600/39 Former finished 3ls ahead"
          },
          {
            "date": "08 Nov",
            "venue": "PUN",
            "clock": "1600m inner sand (-10)",
            "note": "Age Of Reason (Neeraj), Bright Button (C.S.Jodha), 1-50 1400 In 1-35 1200 In 1-21 1000 In 1-7 800 In 53 600 In 40 Former started 3ls behind & finished level, one to note."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 4,
        "name": "SHAANDAAR",
        "age": "3y b c",
        "pedigree": "Deauville(IRE) - China Creek(IRE)",
        "trainer": "P Shroff",
        "jockey": "Vivek G",
        "wt": "50.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "41 / 43",
        "last5": "6-1-3-2-2-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 10 Dec 26 MUM 1800M 2/6 beaten 2 at 12/10 off 43, 50.5kg. 0 days out. HCP 24. Latest work 05 Dec MUM: Shaandaar (Kirtish) 1-23 1000/1-07, 800/53, 600/39 Urged",
        "similar": "Nearest trip: 10 Dec 26 MUM 1800M Class 3, 2/6 beaten 2 vs AGE OF REASON.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1800m",
            "cls": "Class 3",
            "pos": "2",
            "field": "6",
            "beaten": "2L",
            "wt": "50.5",
            "odds": "12/10",
            "winner": "AGE OF REASON"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "2",
            "field": "6",
            "beaten": "1.5L",
            "wt": "59",
            "odds": "19/10",
            "winner": "AGE OF REASON"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "3",
            "field": "12",
            "beaten": "5L",
            "wt": "60",
            "odds": "7",
            "winner": "VORTEX"
          },
          {
            "date": "30 Mar 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "56",
            "odds": "11/2",
            "winner": "SHAANDAAR"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-7)",
            "note": "Shaandaar (Kirtish) 1-23 1000/1-07, 800/53, 600/39 Urged"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-6)",
            "note": "Shaandaar (Vivek G) 1-09 800/55, 600/41 Easy"
          },
          {
            "date": "30 Sep",
            "venue": "PUN",
            "clock": "1400m inner sand (-3)",
            "note": "Shaandaar (Kirtish) 1-42 1200 1-27, 1000 1-11, 800 56, 600 42, Handy."
          },
          {
            "date": "29 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (+10)",
            "note": "Shaandaar (Kritish), Jaandaar (Vivek G), 1-25 1000 1-09, 800 54, 600 40, Pair moved together."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 2,
        "name": "EXOTIC STAR",
        "age": "5y b m",
        "pedigree": "Saamidd(GB) - Shivalik Honour",
        "trainer": "S Waheed",
        "jockey": "P P Dhebe",
        "wt": "50",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "40 / 42",
        "last5": "8-6-1-2-6-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 10 Dec 26 MUM 1800M 6/6 beaten 13 at 15 off 42, 50kg. 0 days out. HCP -12. Latest work 12 Nov PUN: Exotic Star (Mosin), Victorious Omen (App), 52 600 In 38 Former finished 6ls ahead.",
        "similar": "Nearest trip: 10 Dec 26 MUM 1800M Class 3, 6/6 beaten 13 vs AGE OF REASON.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1800m",
            "cls": "Class 3",
            "pos": "6",
            "field": "6",
            "beaten": "13L",
            "wt": "50",
            "odds": "15",
            "winner": "AGE OF REASON"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "2",
            "field": "7",
            "beaten": "2.25L",
            "wt": "49",
            "odds": "15",
            "winner": "GOLDEN EYE"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "2400m",
            "cls": "Class 4",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "54",
            "odds": "12",
            "winner": "EXOTIC STAR"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "6",
            "field": "10",
            "beaten": "8.75L",
            "wt": "55",
            "odds": "20",
            "winner": "MARIUS"
          }
        ],
        "work": [
          {
            "date": "12 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Exotic Star (Mosin), Victorious Omen (App), 52 600 In 38 Former finished 6ls ahead."
          },
          {
            "date": "28 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Exotic Star (Mosin), Victorious Omen (App), 1-08 800 53, 600 39, Pair moved together"
          },
          {
            "date": "19 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-3)",
            "note": "Exotic Star (Mosin) 1-12 800 56, 600 42, Easy."
          },
          {
            "date": "08 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Exotic Star (Mosin) 52 600 38, Moved freely."
          }
        ]
      }
    ]
  },
  {
    "no": 3,
    "official": 17,
    "name": "The Ravishankar Gupta Salver",
    "class": "Class 4 / Horses Rated 20 to 46, Maiden 3 years old only, (0 to 19 eligible)",
    "dist": "1400m",
    "time": "03:00 PM",
    "purse": "₹550000",
    "record": "14 Mar 2021 MIRACLE 54.5 Kgs 1:23.15 Secs",
    "shape": "12-runner. Class 4 / Horses Rated 20 to 46, Maiden 3 years old only, (0 to 19 eligible)",
    "similarRace": "IndiaRace: 1. MINIMUS (4) 2. OCEAN OF LOVE (6) 3. ZANELE (11). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win MINIMUS (4).",
    "irPick": "1. MINIMUS (4) 2. OCEAN OF LOVE (6) 3. ZANELE (11)",
    "ourPick": "MINIMUS (4)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 9,
        "name": "FIRE AWAY",
        "age": "3y dkb g",
        "pedigree": "Leitir Mor(IRE) - Enflame",
        "trainer": "P S Chouhan",
        "jockey": "Bhawani Singh",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "31 / 31",
        "last5": "4-2-4-4-4-.",
        "tissue": "11/2",
        "rank": 3,
        "verdict": "Last: 10 Dec 26 MUM 1400M 4/12 beaten 7.75 at 13/4 off 31, 59kg. 0 days out. HCP 22. Latest work 03 Dec MUM: Fire Away (Kaviraj) 40 Easy",
        "similar": "Nearest trip: 10 Dec 26 MUM 1400M Class 4, 4/12 beaten 7.75 vs MINIMUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "12",
            "beaten": "7.75L",
            "wt": "59",
            "odds": "13/4",
            "winner": "MINIMUS"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "14",
            "beaten": "3.75L",
            "wt": "54.5",
            "odds": "10",
            "winner": "TOUCH OF MYSTIC"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "4",
            "field": "7",
            "beaten": "7L",
            "wt": "56",
            "odds": "5",
            "winner": "THE OLIVE CROWN"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "2",
            "field": "10",
            "beaten": "0.5L",
            "wt": "53.5",
            "odds": "9/2",
            "winner": "FLOYD"
          }
        ],
        "work": [
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-5)",
            "note": "Fire Away (Kaviraj) 40 Easy"
          },
          {
            "date": "31 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Fire Away (N.B.Kuldeep) 56 600 In 41 Unextended."
          },
          {
            "date": "25 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Azaadi (Kamble), Fire Away (Kaviraj), 55 600 40, Pair moved together"
          },
          {
            "date": "16 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Fire Away (Shrikant) 55 600 41, Easy."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 2,
        "name": "CROWN INVICTUS",
        "age": "3y b g",
        "pedigree": "Leitir Mor(IRE) - Princess Annabel",
        "trainer": "Altamash A Ahmed",
        "jockey": "K Nazil",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 30",
        "last5": "11-7-.",
        "tissue": "69/8",
        "rank": 5,
        "verdict": "Last: 10 Dec 26 MUM 1400M 7/12 beaten 8.75 at 30 off 30, 58.5kg. 0 days out. HCP 18. Latest work 30 Nov MUM: Crown Invictus (Nazil) 52 600/37 Good",
        "similar": "Nearest trip: 10 Dec 26 MUM 1400M Class 4, 7/12 beaten 8.75 vs MINIMUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "7",
            "field": "12",
            "beaten": "8.75L",
            "wt": "58.5",
            "odds": "30",
            "winner": "MINIMUS"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "11",
            "field": "14",
            "beaten": "11.25L",
            "wt": "56",
            "odds": "20",
            "winner": "STYX"
          }
        ],
        "work": [
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Crown Invictus (Nazil) 52 600/37 Good"
          },
          {
            "date": "11 Nov",
            "venue": "PUN",
            "clock": "1000m gate practice (-7)",
            "note": "Crown Invictus (Nazil) 1-8 800 In 54 600 In 42 Good jump & was eased up in the straight."
          },
          {
            "date": "31 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Crown Invictus (Nazil), Alexandria (App), 51 600 In 39 Former moved well & finished ahead."
          },
          {
            "date": "18 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-7)",
            "note": "Crown Invictus (Nazil), Mai Tai (App), 38 Former finished a length ahead."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 4,
        "name": "IRONHEART",
        "age": "3y b g",
        "pedigree": "Phoenix Tower(USA) - Sam's Grindstone(USA)",
        "trainer": "Aman Hussain",
        "jockey": "P Trevor",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 30",
        "last5": "3-5-.",
        "tissue": "69/10",
        "rank": 4,
        "verdict": "Last: 10 Dec 26 MUM 1400M 5/12 beaten 7.75 at 5/2 off 30, 58.5kg. 0 days out. HCP 20. Latest work 07 Dec MUM: Ironheart (Prasad) 53 600/39 Urged",
        "similar": "Nearest trip: 10 Dec 26 MUM 1400M Class 4, 5/12 beaten 7.75 vs MINIMUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "5",
            "field": "12",
            "beaten": "7.75L",
            "wt": "58.5",
            "odds": "5/2",
            "winner": "MINIMUS"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "3",
            "field": "11",
            "beaten": "3.25L",
            "wt": "56",
            "odds": "10",
            "winner": "BRAVION"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Ironheart (Prasad) 53 600/39 Urged"
          },
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "800m outer sand (-12)",
            "note": "Ironheart (Prasad), Field Of Gold (App), 48 600/33 Former pleased & finished 2ls ahead"
          },
          {
            "date": "22 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-6)",
            "note": "Ironheart (Shubham) 39 Handy"
          },
          {
            "date": "13 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Ironheart (Akshay G) 53 600 In 39 Moved freely."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 11,
        "name": "MINIMUS",
        "age": "3y dkb c",
        "pedigree": "Dali(USA) - Melodica(GB)",
        "trainer": "Adhiraj S Jodha",
        "jockey": "A Sandesh",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 30",
        "last5": "5-1-.",
        "tissue": "19/10",
        "rank": 1,
        "verdict": "Last: 10 Dec 26 MUM 1400M 1/12 beaten won at 2 off 30, 58.5kg. 0 days out. HCP 30. Latest work 07 Dec MUM: Minimus (Sandesh), Monterey (Ramswarup), 1-07 800/52, 600/39 Pair finished level",
        "similar": "Nearest trip: 10 Dec 26 MUM 1400M Class 4, 1/12 beaten 0 vs MINIMUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "1",
            "field": "12",
            "beaten": "won",
            "wt": "58.5",
            "odds": "2",
            "winner": "MINIMUS"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "5",
            "field": "14",
            "beaten": "0L",
            "wt": "56",
            "odds": "7",
            "winner": "MYRINA"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "0",
            "field": "8",
            "beaten": "0L",
            "wt": "56",
            "odds": "",
            "winner": "SIR CHURCHILL"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Minimus (Sandesh), Monterey (Ramswarup), 1-07 800/52, 600/39 Pair finished level"
          },
          {
            "date": "29 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-3)",
            "note": "Tanaka (Ramswarup), Minimus (Dashrath), 57 600 In 43 Pair level."
          },
          {
            "date": "15 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Minimus (Dashrath), Caviar Queen (Kaviraj), 1-05 800 51, 600 38, Pair moved fluently."
          },
          {
            "date": "07 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Minimus (Akram), Eastern Pharaoh (Shekawat), 51 600 38, Former pleased & finished 2Ls ahead."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 10,
        "name": "MONTEREY",
        "age": "3y b c",
        "pedigree": "French Navy(GB) - Moringa",
        "trainer": "Adhiraj S Jodha",
        "jockey": "C S Jodha",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "32 / 30",
        "last5": "2-2-3-3-6-.",
        "tissue": "69/8",
        "rank": 6,
        "verdict": "Last: 10 Dec 26 MUM 1400M 6/12 beaten 8.75 at 12 off 30, 58.5kg. 0 days out. HCP 18. Latest work 07 Dec MUM: Minimus (Sandesh), Monterey (Ramswarup), 1-07 800/52, 600/39 Pair finished level",
        "similar": "Nearest trip: 10 Dec 26 MUM 1400M Class 4, 6/12 beaten 8.75 vs MINIMUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "6",
            "field": "12",
            "beaten": "8.75L",
            "wt": "58.5",
            "odds": "12",
            "winner": "MINIMUS"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "3",
            "field": "6",
            "beaten": "5.5L",
            "wt": "56",
            "odds": "9/4",
            "winner": "NEW STAR"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "3",
            "field": "6",
            "beaten": "3.75L",
            "wt": "54.5",
            "odds": "4",
            "winner": "AGE OF REASON"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Maiden",
            "pos": "2",
            "field": "8",
            "beaten": "3.5L",
            "wt": "56",
            "odds": "11/4",
            "winner": "GOLDEN EYE"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Minimus (Sandesh), Monterey (Ramswarup), 1-07 800/52, 600/39 Pair finished level"
          },
          {
            "date": "17 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-6)",
            "note": "Lope Y Fernandez /Indrahar (Ramswarup), Monterey (Ajinkya), 1-09 800/54, 600/40 Former finished 5ls ahead"
          },
          {
            "date": "15 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-6)",
            "note": "Monterey (Dashrath), Savage Peacock (Md Akram), 1-09 800 54, 600 41, Pair moved together."
          },
          {
            "date": "28 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-6)",
            "note": "Monterey (Dashrath) 1-09 800 55, 600 41, Easy."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 8,
        "name": "OCEAN OF LOVE",
        "age": "3y b c",
        "pedigree": "Cougar Mountain(IRE) - Turning Point",
        "trainer": "M Narredu",
        "jockey": "Yash Narredu",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "0 / 30",
        "last5": "10-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 10 Dec 26 MUM 1400M 10/12 beaten 28.25 at 4 off 30, 58.5kg. 0 days out. Latest work 06 Dec MUM: Entitled (Gore), Ocean Of Love (S.J.Sunil), 1-04 800/50, 600/37 Pair moved nicely",
        "similar": "Nearest trip: 10 Dec 26 MUM 1400M Class 4, 10/12 beaten 28.25 vs MINIMUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "10",
            "field": "12",
            "beaten": "28.25L",
            "wt": "58.5",
            "odds": "4",
            "winner": "MINIMUS"
          }
        ],
        "work": [
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-11)",
            "note": "Entitled (Gore), Ocean Of Love (S.J.Sunil), 1-04 800/50, 600/37 Pair moved nicely"
          },
          {
            "date": "24 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Ocean Of Love (S.J.Sunil), Cornucopia (Parmar), 1-07 800/52, 600/40 Former moved fluently & finished 6ls ahead"
          },
          {
            "date": "16 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Entitled (S.J.Sunil), Ocean Of Love (Gore), 56 600/40 Pair level"
          },
          {
            "date": "11 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-4)",
            "note": "Ocean Of Love (Gore) 41 Easy."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 1,
        "name": "THEODOSIUS",
        "age": "3y b c",
        "pedigree": "Dali(USA) - Abdicate(IRE)",
        "trainer": "Narendra Lagad",
        "jockey": "Avinash Paswan",
        "wt": "58.5",
        "al": "5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 30",
        "last5": "13-12-.",
        "tissue": "24/1",
        "rank": 12,
        "verdict": "Last: 10 Dec 26 MUM 1400M 12/12 beaten 35 at 40 off 30, 58.5kg. 0 days out. 5kg claim. Latest work 07 Dec MUM: Theodosius (J.Chinoy) 54 600/41 Easy",
        "similar": "Nearest trip: 10 Dec 26 MUM 1400M Class 4, 12/12 beaten 35 vs MINIMUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "12",
            "field": "12",
            "beaten": "35L",
            "wt": "58.5",
            "odds": "40",
            "winner": "MINIMUS"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "13",
            "field": "14",
            "beaten": "25.25L",
            "wt": "56",
            "odds": "20",
            "winner": "QUEEN'S COVENANT"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-6)",
            "note": "Theodosius (J.Chinoy) 54 600/41 Easy"
          },
          {
            "date": "06 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-5)",
            "note": "Theodosius (Avinash) 40 Easy."
          },
          {
            "date": "28 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-5)",
            "note": "Theodosius (Avinash) 40 Unextended"
          },
          {
            "date": "14 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Theodosius (J.Chinoy), Marcus (Avinash), 54 600 41, Former extended & finished level."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 7,
        "name": "TONTO",
        "age": "3y b g",
        "pedigree": "Kingda Ka(AUS) - Renee",
        "trainer": "M K Jadhav",
        "jockey": "N S Parmar",
        "wt": "58",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "30 / 29",
        "last5": "9-9-9-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 10 Dec 26 MUM 1400M 9/12 beaten 16.5 at 40 off 29, 58kg. 0 days out. HCP -2. Latest work 07 Dec MUM: Tonto (Parmar), Jetfire (RB), 1-05 800/51, 600/38 Former finished a length ahead",
        "similar": "Nearest trip: 10 Dec 26 MUM 1400M Class 4, 9/12 beaten 16.5 vs MINIMUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "9",
            "field": "12",
            "beaten": "16.5L",
            "wt": "58",
            "odds": "40",
            "winner": "MINIMUS"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "9",
            "field": "11",
            "beaten": "12L",
            "wt": "54",
            "odds": "20",
            "winner": "RULES"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "9",
            "field": "11",
            "beaten": "11.25L",
            "wt": "56",
            "odds": "12",
            "winner": "BRAVION"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-10)",
            "note": "Tonto (Parmar), Jetfire (RB), 1-05 800/51, 600/38 Former finished a length ahead"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-6)",
            "note": "Tonto (Parmar), Fortunate Son (S.J.Sunil), 1-24 1000/1-09, 800/54, 600/40 Former finished 2ls ahead"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Maratha Admiral (Parmar), Tonto (RB), 53 600/38 Former to note"
          },
          {
            "date": "12 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Tonto (Parmar), Exuma (Rb), 53 600 In 38 Former easily finished 5ls ahead."
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 6,
        "name": "ROMANOS",
        "age": "3y b c",
        "pedigree": "Top Class(USA) - Roman Flame",
        "trainer": "Dallas Todywalla",
        "jockey": "Sam James",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 28",
        "last5": "6-11-6-8-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 10 Dec 26 MUM 1400M 8/12 beaten 13 at 10 off 28, 57.5kg. 0 days out. HCP 4. Latest work 05 Dec MUM: Romanos (Sam James), Caradoc (Gore), 1-06 800/52, 600/39 Former moved well & finished 2ls ahead",
        "similar": "Nearest trip: 10 Dec 26 MUM 1400M Class 4, 8/12 beaten 13 vs MINIMUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "8",
            "field": "12",
            "beaten": "13L",
            "wt": "57.5",
            "odds": "10",
            "winner": "MINIMUS"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "6",
            "field": "14",
            "beaten": "1.25L",
            "wt": "56",
            "odds": "20",
            "winner": "MYRINA"
          },
          {
            "date": "29 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "For Horses",
            "pos": "11",
            "field": "15",
            "beaten": "13.75L",
            "wt": "54",
            "odds": "15",
            "winner": "JAANDAAR"
          },
          {
            "date": "07 Mar 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "6",
            "field": "9",
            "beaten": "8L",
            "wt": "54",
            "odds": "20",
            "winner": "ADMIRABLE"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "Romanos (Sam James), Caradoc (Gore), 1-06 800/52, 600/39 Former moved well & finished 2ls ahead"
          },
          {
            "date": "28 Nov",
            "venue": "MUM",
            "clock": "1000m gate practice (-10)",
            "note": "Romanos (Gore), Imperial Dawn (RB), 1-05 800/50, 600/38 Level jump, former finished 2ls ahead"
          },
          {
            "date": "22 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-8)",
            "note": "Romanos (Gore), Algonquin (N.Bhosale), 1-22 1000/1-07, 800/53, 600/42, former finished 3Ls ahead."
          },
          {
            "date": "14 Oct",
            "venue": "PUN",
            "clock": "1000m gate practice (-10)",
            "note": "Romanos (Gore), Satyavan (N.Bhosale), 1-05 800 51, 600 38, Pair jumped out well & moved together."
          }
        ]
      },
      {
        "cloth": 10,
        "draw": 5,
        "name": "LOYAL LOVER",
        "age": "3y b g",
        "pedigree": "Dali(USA) - Mistress Of Spice",
        "trainer": "Narendra Lagad",
        "jockey": "J Chinoy",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "29 / 27",
        "last5": "7-4-8-11-.",
        "tissue": "83/5",
        "rank": 8,
        "verdict": "Last: 10 Dec 26 MUM 1400M 11/12 beaten 33.5 at 30 off 27, 57kg. 0 days out. HCP 12. Latest work 02 Dec MUM: Loyal Lover (RB) 52 600/39 Moved well",
        "similar": "Nearest trip: 10 Dec 26 MUM 1400M Class 4, 11/12 beaten 33.5 vs MINIMUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "11",
            "field": "12",
            "beaten": "33.5L",
            "wt": "57",
            "odds": "30",
            "winner": "MINIMUS"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "8",
            "field": "8",
            "beaten": "7.25L",
            "wt": "56",
            "odds": "20",
            "winner": "NORAIAH"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "4",
            "field": "8",
            "beaten": "8.25L",
            "wt": "56",
            "odds": "20",
            "winner": "REMARKABLE"
          },
          {
            "date": "04 Jan 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "7",
            "field": "7",
            "beaten": "25.5L",
            "wt": "56",
            "odds": "15",
            "winner": "MARGARETTA"
          }
        ],
        "work": [
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Loyal Lover (RB) 52 600/39 Moved well"
          },
          {
            "date": "10 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-7)",
            "note": "Loyal Lover (J. Chinoy) 1-23 1000 1-08, 800 54, 600 42, Pushed."
          },
          {
            "date": "01 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-11)",
            "note": "Loyal Lover (J.Chinoy), Majestic Warrior (Avinash), 49 600 37, Pair extended & moved together."
          },
          {
            "date": "17 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Loyal Lover (Avinash) 1-05 800 50, 600 38, Moved well."
          }
        ]
      },
      {
        "cloth": 11,
        "draw": 3,
        "name": "ZANELE",
        "age": "3y dkb f",
        "pedigree": "Sioux Nation(USA) - Princess Cleopatra(USA)",
        "trainer": "P Shroff",
        "jockey": "Vivek G",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 27",
        "last5": "6-2-.",
        "tissue": "19/5",
        "rank": 2,
        "verdict": "Last: 10 Dec 26 MUM 1400M 2/12 beaten 2.75 at 12 off 27, 57kg. 0 days out. HCP 25. Latest work 07 Dec MUM: Namiri (Yash), Zanele (Kirtish), 1-25 1000/1-09, 800/54, 600/40 Pair easy",
        "similar": "Nearest trip: 10 Dec 26 MUM 1400M Class 4, 2/12 beaten 2.75 vs MINIMUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "12",
            "beaten": "2.75L",
            "wt": "57",
            "odds": "12",
            "winner": "MINIMUS"
          },
          {
            "date": "21 Dec 25",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "6",
            "field": "8",
            "beaten": "9.75L",
            "wt": "54.5",
            "odds": "9/2",
            "winner": "ADMIRABLE"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-5)",
            "note": "Namiri (Yash), Zanele (Kirtish), 1-25 1000/1-09, 800/54, 600/40 Pair easy"
          },
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Namiri (Ajinkya), Zanele (Kirtish), 1-08 800/53, 600/38 Former finished 3ls ahead"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-5)",
            "note": "Valle'e Dela Loire (Neeraj), Zanele (Yash), 1-25 1000/1-10, 800/55, 600/41 Pair level"
          },
          {
            "date": "08 Aug",
            "venue": "PUN",
            "clock": "1000m inner sand (-22)",
            "note": "Zanele (Yash) 53 600 40, Easy."
          }
        ]
      },
      {
        "cloth": 12,
        "draw": 12,
        "name": "SABI SANDS",
        "age": "3y b f",
        "pedigree": "Phoenix Tower(USA) - Ha Ha Tonka(USA)",
        "trainer": "Imtiaz A Sait",
        "jockey": "Antony Raj S",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "27 / 26",
        "last5": "8-8-3-.",
        "tissue": "149/10",
        "rank": 7,
        "verdict": "Last: 10 Dec 26 MUM 1400M 3/12 beaten 7 at 15 off 26, 56.5kg. 0 days out. HCP 13. Latest work 05 Dec MUM: Aegean Sea (App), Sabi Sands (Parmar), 1-03 800/50, 600/38 Pair jumped out well & finished level",
        "similar": "Nearest trip: 10 Dec 26 MUM 1400M Class 4, 3/12 beaten 7 vs MINIMUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "3",
            "field": "12",
            "beaten": "7L",
            "wt": "56.5",
            "odds": "15",
            "winner": "MINIMUS"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "8",
            "field": "14",
            "beaten": "7.25L",
            "wt": "54.5",
            "odds": "12",
            "winner": "STYX"
          },
          {
            "date": "02 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "8",
            "field": "11",
            "beaten": "13L",
            "wt": "54.5",
            "odds": "15",
            "winner": "MAHOGANY"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-12)",
            "note": "Aegean Sea (App), Sabi Sands (Parmar), 1-03 800/50, 600/38 Pair jumped out well & finished level"
          },
          {
            "date": "09 Nov",
            "venue": "PUN",
            "clock": "1000m gate practice (-9)",
            "note": "Aegean Sea (app), Sabi Sands (app), 1-06 800 51, 600 38 Pair jumped out well & finished together."
          },
          {
            "date": "30 Oct",
            "venue": "PUN",
            "clock": "1000m gate practice (-7)",
            "note": "Sabi Sands (Shelar), Tyrannus (C.S.Jodha), 1-8 800 In 54 600 In 40 Pair jumped out well & finished level."
          },
          {
            "date": "27 Jul",
            "venue": "PUN",
            "clock": "1000m gate practice (-7)",
            "note": "Sabi Sands (app), Opus Dei (Neeraj), 1-08 800 52, 600 38, Level jump, pair moved together."
          }
        ]
      }
    ]
  },
  {
    "no": 4,
    "official": 18,
    "name": "The P. B. Avasia Plate",
    "class": "Class 2 / Horses Rated 60 to 86 (40 to 59 eligible)",
    "dist": "1100m",
    "time": "03:30 PM",
    "purse": "₹750000",
    "record": "29 Dec 2005 PETRONELLA 53.5 Kgs 1:05.23 Secs",
    "shape": "6-runner. Class 2 / Horses Rated 60 to 86 (40 to 59 eligible)",
    "similarRace": "IndiaRace: 1. LADY SCARLET (6) 2. GUNFIRE (5) 3. FOXY (1). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win FOXY (1).",
    "irPick": "1. LADY SCARLET (6) 2. GUNFIRE (5) 3. FOXY (1)",
    "ourPick": "FOXY (1)",
    "nap": true,
    "runners": [
      {
        "cloth": 1,
        "draw": 6,
        "name": "FOXY",
        "age": "4y b f",
        "pedigree": "Surfrider(IRE) - Lorraine",
        "trainer": "Behram Cama",
        "jockey": "Dario Vargiu",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "71 / 82",
        "last5": "1-4-1-1-3-.",
        "tissue": "1/4",
        "rank": 1,
        "verdict": "Last: 10 Dec 26 MUM 1100M 3/6 beaten 1.25 at 17 off 82, 59kg. 0 days out. HCP 87. Latest work 04 Dec MUM: Foxy (Dario Vargiu) 1-02 800/49, 600/37 Impressed",
        "similar": "Nearest trip: 10 Dec 26 MUM 1100M Class 2, 3/6 beaten 1.25 vs NEUTRALIST.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1100m",
            "cls": "Class 2",
            "pos": "3",
            "field": "6",
            "beaten": "1.25L",
            "wt": "59",
            "odds": "17",
            "winner": "NEUTRALIST"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 2",
            "pos": "0",
            "field": "7",
            "beaten": "0L",
            "wt": "60",
            "odds": "",
            "winner": "GUNFIRE"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 2",
            "pos": "1",
            "field": "5",
            "beaten": "won",
            "wt": "55",
            "odds": "11/10",
            "winner": "FOXY"
          },
          {
            "date": "07 Mar 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 2",
            "pos": "1",
            "field": "5",
            "beaten": "won",
            "wt": "50.5",
            "odds": "5/4",
            "winner": "FOXY"
          }
        ],
        "work": [
          {
            "date": "04 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-13)",
            "note": "Foxy (Dario Vargiu) 1-02 800/49, 600/37 Impressed"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "Foxy (T.S. Jodha) 1-06 800/52, 600/38 Moved nicely"
          },
          {
            "date": "22 Nov",
            "venue": "MUM",
            "clock": "600m inner sand (-6)",
            "note": "Foxy (T.S. Jodha) 39 Handy"
          },
          {
            "date": "22 Nov",
            "venue": "MUM",
            "clock": "600m inner sand (-6)",
            "note": "Foxy (T.S. Jodha) 39 Handy"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 5,
        "name": "MERLET",
        "age": "4y b f",
        "pedigree": "Leitir Mor(IRE) - Merletta(GB)",
        "trainer": "S Waheed",
        "jockey": "Vishal",
        "wt": "55.5",
        "al": "2.5",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "83 / 75",
        "last5": "10-4-11-5-6-.",
        "tissue": "96/5",
        "rank": 3,
        "verdict": "Last: 10 Dec 26 MUM 1100M 6/6 beaten 12 at 60 off 75, 55.5kg. 0 days out. 2.5kg claim. HCP 59. Latest work 21 Nov PUN: Merlet (Mosin) 1-07 800/51, 600/38 Moved freely",
        "similar": "Nearest trip: 10 Dec 26 MUM 1100M Class 2, 6/6 beaten 12 vs NEUTRALIST.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1100m",
            "cls": "Class 2",
            "pos": "6",
            "field": "6",
            "beaten": "12L",
            "wt": "55.5",
            "odds": "60",
            "winner": "NEUTRALIST"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "5",
            "field": "6",
            "beaten": "11.75L",
            "wt": "58",
            "odds": "12",
            "winner": "DARCY"
          },
          {
            "date": "16 Sep 26",
            "venue": "KOL",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "11",
            "field": "12",
            "beaten": "30.75L",
            "wt": "61",
            "odds": "9",
            "winner": "CIGAR GALAXY"
          },
          {
            "date": "26 Aug 26",
            "venue": "KOL",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "4",
            "field": "6",
            "beaten": "8.75L",
            "wt": "57",
            "odds": "15",
            "winner": "BLACK EAGLE"
          }
        ],
        "work": [
          {
            "date": "21 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Merlet (Mosin) 1-07 800/51, 600/38 Moved freely"
          },
          {
            "date": "28 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Merlet (Mosin) 51 600 38, Pleased"
          },
          {
            "date": "26 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-3)",
            "note": "Merlet (Mosin) 42 Moved freely"
          },
          {
            "date": "21 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Merlet (Mosin) 54 600 41, Handy."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 4,
        "name": "TYRANNUS",
        "age": "4y b g",
        "pedigree": "Leitir Mor(IRE) - Equine Lover",
        "trainer": "Imtiaz A Sait",
        "jockey": "Neeraj Rawal",
        "wt": "53",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "72 / 70",
        "last5": "1-1-5-5-5-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 10 Dec 26 MUM 1100M 5/6 beaten 8.75 at 40 off 70, 53kg. 0 days out. HCP 50. Latest work 06 Dec MUM: Tyrannus (J.Chinoy) 1-06 800/53, 600/40 Good jump",
        "similar": "Nearest trip: 10 Dec 26 MUM 1100M Class 2, 5/6 beaten 8.75 vs NEUTRALIST.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1100m",
            "cls": "Class 2",
            "pos": "5",
            "field": "6",
            "beaten": "8.75L",
            "wt": "53",
            "odds": "40",
            "winner": "NEUTRALIST"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "5",
            "field": "6",
            "beaten": "6.25L",
            "wt": "56",
            "odds": "12",
            "winner": "GIACOMO"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "5",
            "field": "10",
            "beaten": "11.5L",
            "wt": "56.5",
            "odds": "5",
            "winner": "BISHOP"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "60",
            "odds": "9",
            "winner": "TYRANNUS"
          }
        ],
        "work": [
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-9)",
            "note": "Tyrannus (J.Chinoy) 1-06 800/53, 600/40 Good jump"
          },
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-5)",
            "note": "Tyrannus (Vishal) 40 Easy"
          },
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "1000m gate practice (-11)",
            "note": "Tyrannus (Vishal) 1-04 800/51, 600/39 Good jump"
          },
          {
            "date": "30 Oct",
            "venue": "PUN",
            "clock": "1000m gate practice (-7)",
            "note": "Sabi Sands (Shelar), Tyrannus (C.S.Jodha), 1-8 800 In 54 600 In 40 Pair jumped out well & finished level."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 1,
        "name": "NEUTRALIST",
        "age": "4y ch c",
        "pedigree": "Planetaire(GB) - Nuray",
        "trainer": "Aman Hussain",
        "jockey": "S Siddharth",
        "wt": "52",
        "al": "3.5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "66 / 68",
        "last5": "1-3-9-2-1-.",
        "tissue": "31/10",
        "rank": 2,
        "verdict": "Last: 10 Dec 26 MUM 1100M 1/6 beaten won at 12 off 68, 52kg. 0 days out. 3.5kg claim. HCP 75. Latest work 07 Dec MUM: Neutralist (Akshay G) 53 600/37 Moved nicely",
        "similar": "Nearest trip: 10 Dec 26 MUM 1100M Class 2, 1/6 beaten 0 vs NEUTRALIST.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1100m",
            "cls": "Class 2",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "52",
            "odds": "12",
            "winner": "NEUTRALIST"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "2",
            "field": "8",
            "beaten": "2.5L",
            "wt": "60",
            "odds": "18/10",
            "winner": "ADMIRABLE"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "9",
            "field": "9",
            "beaten": "19.75L",
            "wt": "52",
            "odds": "11/10",
            "winner": "ZAFFERANO"
          },
          {
            "date": "02 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "3",
            "field": "7",
            "beaten": "0L",
            "wt": "50.5",
            "odds": "4",
            "winner": "CHAGALL"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Neutralist (Akshay G) 53 600/37 Moved nicely"
          },
          {
            "date": "28 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-10)",
            "note": "Neutralist (Akshay G) 1-05 800/51, 600/38 Pleased"
          },
          {
            "date": "15 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-11)",
            "note": "Neutralist (Akshay G), Magileto (Prasad), 1-04 800/49, 600/37 Former moved well & finished 6ls ahead"
          },
          {
            "date": "19 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Neutralist (Prasad) 1-06 800 50, 600 37, Moved nicely."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 3,
        "name": "GUNFIRE",
        "age": "3y ch f",
        "pedigree": "Leitir Mor(IRE) - Belliflore(FR)",
        "trainer": "M Narredu",
        "jockey": "N S Parmar",
        "wt": "51.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "57 / 67",
        "last5": "4-1-4-1-4-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 10 Dec 26 MUM 1100M 4/6 beaten 4 at 9 off 67, 51.5kg. 0 days out. HCP 53. Latest work 05 Dec MUM: Gunfire (S.J.Sunil) 1-07 800/52, 600/38 Good",
        "similar": "Nearest trip: 10 Dec 26 MUM 1100M Class 2, 4/6 beaten 4 vs NEUTRALIST.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1100m",
            "cls": "Class 2",
            "pos": "4",
            "field": "6",
            "beaten": "4L",
            "wt": "51.5",
            "odds": "9",
            "winner": "NEUTRALIST"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 2",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "49",
            "odds": "9/2",
            "winner": "GUNFIRE"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 3",
            "pos": "4",
            "field": "8",
            "beaten": "3.75L",
            "wt": "59",
            "odds": "11/10",
            "winner": "DARCY"
          },
          {
            "date": "02 Aug 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 3",
            "pos": "1",
            "field": "10",
            "beaten": "won",
            "wt": "53",
            "odds": "65/100",
            "winner": "GUNFIRE"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Gunfire (S.J.Sunil) 1-07 800/52, 600/38 Good"
          },
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-5)",
            "note": "Gunfire (S.J. Sunil) 55 600/40 Moved freely"
          },
          {
            "date": "21 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Gunfire (S.J.Sunil) 53 600/38 Moved well"
          },
          {
            "date": "15 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Gunfire (S.J.Sunil) 1-07 800/52, 600/39 Moved freely"
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 2,
        "name": "LADY SCARLET",
        "age": "3y b f",
        "pedigree": "Dali(USA) - Starlet",
        "trainer": "Adhiraj S Jodha",
        "jockey": "A Sandesh",
        "wt": "51.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "66 / 67",
        "last5": "2-1-2-1-2-.",
        "tissue": "171/8",
        "rank": 4,
        "verdict": "Last: 10 Dec 26 MUM 1100M 2/6 beaten 1.25 at ? off 67, 51.5kg. 0 days out. HCP 58. Latest work 06 Dec MUM: Lady Scarlet (Ramswarup) 50 600/36 Worked well",
        "similar": "Nearest trip: 10 Dec 26 MUM 1100M Class 2, 2/6 beaten 1.25 vs NEUTRALIST.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1100m",
            "cls": "Class 2",
            "pos": "2",
            "field": "6",
            "beaten": "1.25L",
            "wt": "51.5",
            "odds": "",
            "winner": "NEUTRALIST"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "1",
            "field": "4",
            "beaten": "won",
            "wt": "57",
            "odds": "32/100",
            "winner": "LADY SCARLET"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "2",
            "field": "7",
            "beaten": "1.25L",
            "wt": "57",
            "odds": "18/10",
            "winner": "JAANDAAR"
          },
          {
            "date": "17 Jul 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "1",
            "field": "13",
            "beaten": "won",
            "wt": "54",
            "odds": "70/100",
            "winner": "LADY SCARLET"
          }
        ],
        "work": [
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-10)",
            "note": "Lady Scarlet (Ramswarup) 50 600/36 Worked well"
          },
          {
            "date": "22 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-7)",
            "note": "Lady Scarlet (Ramswarup) 38 Moved on the bit"
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-11)",
            "note": "Lady Scarlet (Ramswarup) 49 600 36, Speedy display."
          },
          {
            "date": "29 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-3)",
            "note": "Avener (Santosh), Lady Scarlet (Ramswarup), 57 600 43, Pair easy."
          }
        ]
      }
    ]
  },
  {
    "no": 5,
    "official": 19,
    "name": "The Sir Jamsetjee Jeejeebhoy (vi Bart) Trophy",
    "class": "Maiden / For Horses 2 years old Only (No allowance can be claimed)",
    "dist": "1200m",
    "time": "04:00 PM",
    "purse": "₹1200000",
    "record": "17 Dec 2023 MARKET KING 58.5 Kgs 1:08.65 Secs",
    "shape": "9-runner. Maiden / For Horses 2 years old Only (No allowance can be claimed)",
    "similarRace": "IndiaRace: 1. ENTITLED (3) 2. MONTALVO (4) 3. LOTUS (6). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win LOTUS (6).",
    "irPick": "1. ENTITLED (3) 2. MONTALVO (4) 3. LOTUS (6)",
    "ourPick": "LOTUS (6)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 9,
        "name": "ASTONIUS",
        "age": "2y dkb c",
        "pedigree": "Win Legend(JPN) - Adjudicate",
        "trainer": "Adhiraj S Jodha",
        "jockey": "Dario Vargiu",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "7-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 10 Dec 26 MUM 1200M 7/9 beaten 19 at 12 off ?, 56kg. 0 days out. HCP -8. Latest work 07 Dec MUM: Astonius (Shekhawat), Powerofattitude (Md Akram), Winning Whisper (Ajinkya), 1-09 800/54, 600/38 Trio finished in close order",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Maiden, 7/9 beaten 19 vs LOTUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "7",
            "field": "9",
            "beaten": "19L",
            "wt": "56",
            "odds": "12",
            "winner": "LOTUS"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-6)",
            "note": "Astonius (Shekhawat), Powerofattitude (Md Akram), Winning Whisper (Ajinkya), 1-09 800/54, 600/38 Trio finished in close order"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-7)",
            "note": "Astonius (Akram), Lope Y Fernandez\\Indrahar (Mustakim), 1-08 800/53, 600/40 Level jump, former finished 3ls ahead"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Loveable Rascal (Akram), Astonius (Ajinkya), 1-08 800/54, 600/40 Pair moved easy"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 1,
        "name": "COSMIC DASH",
        "age": "2y b c",
        "pedigree": "Excellent Art(GB) - Celestrella",
        "trainer": "Shazaan Shah",
        "jockey": "P Trevor",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "0 / 0",
        "last5": "6-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 10 Dec 26 MUM 1200M 6/9 beaten 13.25 at 10 off ?, 56kg. 0 days out. HCP 4. Latest work 06 Dec MUM: Cosmic Dash (Aditya), Remy Red (RB), 1-07 800/52, 600/40 Pair jumped out well & finished level",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Maiden, 6/9 beaten 13.25 vs LOTUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "6",
            "field": "9",
            "beaten": "13.25L",
            "wt": "56",
            "odds": "10",
            "winner": "LOTUS"
          }
        ],
        "work": [
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-8)",
            "note": "Cosmic Dash (Aditya), Remy Red (RB), 1-07 800/52, 600/40 Pair jumped out well & finished level"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-8)",
            "note": "Cosmic Dash (sandesh Quantico) 1-07 800 53, 600 41 level jump, former finished 5ls ahead"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 5,
        "name": "ENTITLED",
        "age": "2y b c",
        "pedigree": "Portamento(IRE) - Rozene(IRE)",
        "trainer": "M Narredu",
        "jockey": "Yash Narredu",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "-",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 10 Dec 26 MUM 1200M 0/9 beaten 0 at ? off ?, 56kg. 0 days out. HCP 0. Latest work 06 Dec MUM: Entitled (Gore), Ocean Of Love (S.J.Sunil), 1-04 800/50, 600/37 Pair moved nicely",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Maiden, 0/9 beaten 0 vs LOTUS.",
        "form": [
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
          },
          {
            "date": "19 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-11)",
            "note": "Entitled (S.J.Sunil), Star Dream (Gore), 49 600/36 Pair moved together"
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 2,
        "name": "MONTALVO",
        "age": "2y b c",
        "pedigree": "Megallan(GB) - Maisha",
        "trainer": "P Shroff",
        "jockey": "Vivek G",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "2-.",
        "tissue": "15/8",
        "rank": 2,
        "verdict": "Last: 10 Dec 26 MUM 1200M 2/9 beaten 1.5 at 5 off ?, 56kg. 0 days out. HCP 27. Latest work 07 Dec MUM: Montalvo (Vivek G), Serafino (Ajinkya), 1-12 800/57, 600/42 Pair moved together",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Maiden, 2/9 beaten 1.5 vs LOTUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "2",
            "field": "9",
            "beaten": "1.5L",
            "wt": "56",
            "odds": "5",
            "winner": "LOTUS"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-3)",
            "note": "Montalvo (Vivek G), Serafino (Ajinkya), 1-12 800/57, 600/42 Pair moved together"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-6)",
            "note": "Montalvo (Ajinkya), Mach One (Kirtish), 1-24 1000/1-08, 800/54, 600/40 Pair moved together"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-4)",
            "note": "Montalvo (Vivek G), Gabriel (Kirtish), 1-11 600/42 Pair level"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-3)",
            "note": "Simarron (Yash), Montalvo (Vivek G), 1-12 600/42 Pair easy"
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 8,
        "name": "PUNJAB REGIMENT",
        "age": "2y ch c",
        "pedigree": "Net Whizz(USA) - Fabulous Girl",
        "trainer": "S Waheed",
        "jockey": "Bhawani Singh",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "8-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 10 Dec 26 MUM 1200M 8/9 beaten 21.75 at 20 off ?, 56kg. 0 days out. Latest work 22 Nov PUN: Punjab Regiment (Dhebe), Augustus (App), 52 600/39 Former finished 2ls ahead",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Maiden, 8/9 beaten 21.75 vs LOTUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "8",
            "field": "9",
            "beaten": "21.75L",
            "wt": "56",
            "odds": "20",
            "winner": "LOTUS"
          }
        ],
        "work": [
          {
            "date": "22 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (+7)",
            "note": "Punjab Regiment (Dhebe), Augustus (App), 52 600/39 Former finished 2ls ahead"
          },
          {
            "date": "20 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-3)",
            "note": "Punjab Regiment (App), Minis Mystique (App), Pyramid (App), 1-12 800/57, 600/43 Level jump, 1st & 2nd names finished 6ls ahead"
          },
          {
            "date": "12 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-4)",
            "note": "Gran Falco (App), Punjab Regiment (App), 41 Pair level."
          },
          {
            "date": "11 Nov",
            "venue": "PUN",
            "clock": "1000m gate practice (-2)",
            "note": "Gran Falco (App), Punjab Regiment (App), 1-13 800 In 57 600 In 44 Pair jumped out well & finished level."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 7,
        "name": "LOTUS",
        "age": "2y dkb f",
        "pedigree": "Dali(USA) - Thailand",
        "trainer": "Adhiraj S Jodha",
        "jockey": "A Sandesh",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "1-.",
        "tissue": "11/10",
        "rank": 1,
        "verdict": "Last: 10 Dec 26 MUM 1200M 1/9 beaten won at 7/2 off ?, 54.5kg. 0 days out. HCP 30. Latest work 07 Dec MUM: Gonzalo (Ajinkya), Gold Bar (Santosh), Lotus (Ramswarup), 1-06 800/51, 600/36 Trio moved together",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Maiden, 1/9 beaten 0 vs LOTUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "54.5",
            "odds": "7/2",
            "winner": "LOTUS"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "Gonzalo (Ajinkya), Gold Bar (Santosh), Lotus (Ramswarup), 1-06 800/51, 600/36 Trio moved together"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-8)",
            "note": "Lotus (Sandesh), Tanaka (Ramswarup), 1-07 800/53, 600/40 Former jumped out well & finished a length ahead"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Lotus (Sandesh), David (Ramswarup), 1-10 600/41 Pair moved together"
          },
          {
            "date": "17 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-5)",
            "note": "Gayatri (Mustakim), Lotus (Shekhawat), 40 Pair easy"
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 6,
        "name": "MAGICO",
        "age": "2y b f",
        "pedigree": "Profitable(IRE) - Realism(USA)",
        "trainer": "P Shroff",
        "jockey": "Kirtish Bhagat",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "4-.",
        "tissue": "21/2",
        "rank": 4,
        "verdict": "Last: 10 Dec 26 MUM 1200M 4/9 beaten 8.75 at 15 off ?, 54.5kg. 0 days out. HCP 13. Latest work 07 Dec MUM: The Alarmist (Yash), Magico (Vivek G), 1-11 800/56, 600/42 Pair easy",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Maiden, 4/9 beaten 8.75 vs LOTUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "4",
            "field": "9",
            "beaten": "8.75L",
            "wt": "54.5",
            "odds": "15",
            "winner": "LOTUS"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-4)",
            "note": "The Alarmist (Yash), Magico (Vivek G), 1-11 800/56, 600/42 Pair easy"
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 3,
        "name": "SUNSNOW",
        "age": "2y gr f",
        "pedigree": "Leitir Mor(IRE) - Kunwari",
        "trainer": "Dallas Todywalla",
        "jockey": "Sam James",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "3-.",
        "tissue": "19/4",
        "rank": 3,
        "verdict": "Last: 10 Dec 26 MUM 1200M 3/9 beaten 5 at 20 off ?, 54.5kg. 0 days out. HCP 20. Latest work 07 Dec MUM: Sunsnow (Sam James) 1-08 800/53, 600/39 Easy",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Maiden, 3/9 beaten 5 vs LOTUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "3",
            "field": "9",
            "beaten": "5L",
            "wt": "54.5",
            "odds": "20",
            "winner": "LOTUS"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Sunsnow (Sam James) 1-08 800/53, 600/39 Easy"
          },
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Sunsnow (Sandesh), Havana Sunrise (N. Bhosale), 53 600/39 Former started 2ls behind & finished 2ls ahead"
          },
          {
            "date": "13 Nov",
            "venue": "PUN",
            "clock": "1000m gate practice (-4)",
            "note": "Sunsnow (Rb), Ripples (Gore), 1-11 800 In 55 600 In 41 Pair jumped out well & finished level."
          },
          {
            "date": "06 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-5)",
            "note": "Sunsnow (App), Ripples (Gore), Okinawa (N.Bhosale), 40 1st named finished 3ls ahead."
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 4,
        "name": "VIRGINIA FALLS",
        "age": "2y b f",
        "pedigree": "Deauville(IRE) - Victoria Falls",
        "trainer": "Dallas Todywalla",
        "jockey": "Neeraj Rawal",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "5-.",
        "tissue": "89/4",
        "rank": 5,
        "verdict": "Last: 10 Dec 26 MUM 1200M 5/9 beaten 12 at 20 off ?, 54.5kg. 0 days out. HCP 6. Latest work 02 Dec MUM: Carrina (Mosin), Virginia Falls (N. Bhosale), 53 600/40 Former finished 4ls ahead",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Maiden, 5/9 beaten 12 vs LOTUS.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "5",
            "field": "9",
            "beaten": "12L",
            "wt": "54.5",
            "odds": "20",
            "winner": "LOTUS"
          }
        ],
        "work": [
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Carrina (Mosin), Virginia Falls (N. Bhosale), 53 600/40 Former finished 4ls ahead"
          }
        ]
      }
    ]
  },
  {
    "no": 6,
    "official": 20,
    "name": "The Behram A. Engineer Salver",
    "class": "Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
    "dist": "1600m",
    "time": "04:30 PM",
    "purse": "₹550000",
    "record": "15 Mar 2026 ZUCCARO 53.5 Kgs 1:33.96 Secs",
    "shape": "11-runner. Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
    "similarRace": "IndiaRace: 1. LEGADEMA (8) 2. ENRICH (2) 3. REMARKABLE (4). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win ENRICH (2).",
    "irPick": "1. LEGADEMA (8) 2. ENRICH (2) 3. REMARKABLE (4)",
    "ourPick": "ENRICH (2)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 10,
        "name": "RAMBLER",
        "age": "9y b g",
        "pedigree": "Leitir Mor(IRE) - Stravella(IRE)",
        "trainer": "Shazaan Shah",
        "jockey": "H Zeeshan",
        "wt": "60.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "49 / 45",
        "last5": "11-4-4-6-9-.",
        "tissue": "105/8",
        "rank": 4,
        "verdict": "Last: 10 Dec 26 MUM 1600M 9/11 beaten 12.25 at 25 off 45, 60.5kg. 0 days out. HCP 27. Latest work 07 Nov PUN: Rambler (Zeeshan) 56 600 In 41 Moved freely.",
        "similar": "Nearest trip: 10 Dec 26 MUM 1600M Class 4, 9/11 beaten 12.25 vs ENRICH.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "9",
            "field": "11",
            "beaten": "12.25L",
            "wt": "60.5",
            "odds": "25",
            "winner": "ENRICH"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "6",
            "field": "15",
            "beaten": "6.25L",
            "wt": "60.5",
            "odds": "20",
            "winner": "RAINBOW CONNECTION"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "4",
            "field": "7",
            "beaten": "8L",
            "wt": "53",
            "odds": "20",
            "winner": "MINARI"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "4",
            "field": "7",
            "beaten": "6.5L",
            "wt": "52.5",
            "odds": "20",
            "winner": "BISHOP"
          }
        ],
        "work": [
          {
            "date": "07 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-19)",
            "note": "Rambler (Zeeshan) 56 600 In 41 Moved freely."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 11,
        "name": "ENRICH",
        "age": "3y ch c",
        "pedigree": "Ulysses(IRE) - Aertex(IRE)",
        "trainer": "M Narredu",
        "jockey": "Yash Narredu",
        "wt": "60",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "45 / 44",
        "last5": "7-2-4-6-1-.",
        "tissue": "8/5",
        "rank": 1,
        "verdict": "Last: 10 Dec 26 MUM 1600M 1/11 beaten won at 17/10 off 44, 60kg. 0 days out. HCP 44. Latest work 07 Dec MUM: Enrich (Yash) 1-07 800/53, 600/39 Moved well",
        "similar": "Nearest trip: 10 Dec 26 MUM 1600M Class 4, 1/11 beaten 0 vs ENRICH.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "60",
            "odds": "17/10",
            "winner": "ENRICH"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "6",
            "field": "8",
            "beaten": "8L",
            "wt": "60",
            "odds": "18/10",
            "winner": "ALEXIOS"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "4",
            "field": "12",
            "beaten": "5L",
            "wt": "61.5",
            "odds": "9/10",
            "winner": "VORTEX"
          },
          {
            "date": "15 Mar 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "2",
            "field": "7",
            "beaten": "2.75L",
            "wt": "57",
            "odds": "3/4",
            "winner": "D'ARTAGNAN"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Enrich (Yash) 1-07 800/53, 600/39 Moved well"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-2)",
            "note": "Enrich (Yash) 58 600/42 Easy"
          },
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Golden Gun (Yash), Enrich (S.J. Sunil), 1-08 800/54, 600/40 Former started 4ls behind & finished level"
          },
          {
            "date": "24 Nov",
            "venue": "PUN",
            "clock": "1200m inner sand (-10)",
            "note": "Enrich (Neeraj), Invincible Force (S.J.Sunil), 1-20 1000/1-05, 800/51, 600/38 Pair pleased & moved together"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 6,
        "name": "LOOKING LIKE A WOW",
        "age": "5y b h",
        "pedigree": "Dreamfield(GB) - Fly With The Wind",
        "trainer": "Subhag Singh",
        "jockey": "Avinash Paswan",
        "wt": "58.5",
        "al": "5",
        "shoes": "A",
        "eq": "",
        "rtg": "39 / 41",
        "last5": "5-5-4-2-5-.",
        "tissue": "8/5",
        "rank": 2,
        "verdict": "Last: 10 Dec 26 MUM 1600M 5/11 beaten 6.25 at 12 off 41, 58.5kg. 0 days out. 5kg claim. HCP 44. Latest work 11 Aug PUN: Land Of Plenty (App), Looking Like A Wow (Ramswarup), 1-22 1000 1-07, 800 52, 600 40, Former urged & finished ahead.",
        "similar": "Nearest trip: 10 Dec 26 MUM 1600M Class 4, 5/11 beaten 6.25 vs ENRICH.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "5",
            "field": "11",
            "beaten": "6.25L",
            "wt": "58.5",
            "odds": "12",
            "winner": "ENRICH"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "2",
            "field": "15",
            "beaten": "3L",
            "wt": "57.5",
            "odds": "6",
            "winner": "RAINBOW CONNECTION"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "4",
            "field": "7",
            "beaten": "4.75L",
            "wt": "49.5",
            "odds": "12",
            "winner": "DIEGO GARCIA"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "2400m",
            "cls": "Class 3",
            "pos": "5",
            "field": "5",
            "beaten": "14.75L",
            "wt": "50.5",
            "odds": "15",
            "winner": "CACCINI"
          }
        ],
        "work": [
          {
            "date": "11 Aug",
            "venue": "PUN",
            "clock": "1200m inner sand (-8)",
            "note": "Land Of Plenty (App), Looking Like A Wow (Ramswarup), 1-22 1000 1-07, 800 52, 600 40, Former urged & finished ahead."
          },
          {
            "date": "28 Jul",
            "venue": "PUN",
            "clock": "1000m inner sand (-4)",
            "note": "Looking Like A Wow (Ramswarup), Taabiir (app), 1-11 800 55, 600 41 Pair easy."
          },
          {
            "date": "15 Jul",
            "venue": "PUN",
            "clock": "600m inner sand (-2)",
            "note": "Looking Like A Wow (app) 43 Pair level."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 3,
        "name": "REMARKABLE",
        "age": "3y b c",
        "pedigree": "Plumatic(GB) - Arlene",
        "trainer": "Altamash A Ahmed",
        "jockey": "Antony Raj S",
        "wt": "58",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "32 / 40",
        "last5": "2-1-2-.",
        "tissue": "23/8",
        "rank": 3,
        "verdict": "Last: 10 Dec 26 MUM 1600M 2/11 beaten 3 at 7/2 off 40, 58kg. 0 days out. HCP 40. Latest work 12 Nov PUN: Remarkable (App) 1-8 800 In 52 600 In 39 Easy.",
        "similar": "Nearest trip: 10 Dec 26 MUM 1600M Class 4, 2/11 beaten 3 vs ENRICH.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "2",
            "field": "11",
            "beaten": "3L",
            "wt": "58",
            "odds": "7/2",
            "winner": "ENRICH"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "56",
            "odds": "15/10",
            "winner": "REMARKABLE"
          },
          {
            "date": "21 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "2",
            "field": "8",
            "beaten": "7.25L",
            "wt": "56",
            "odds": "20",
            "winner": "BEAST MODE"
          }
        ],
        "work": [
          {
            "date": "12 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Remarkable (App) 1-8 800 In 52 600 In 39 Easy."
          },
          {
            "date": "06 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-11)",
            "note": "Remarkable (Yash) 1-04 800 50, 600 38, Impressed."
          },
          {
            "date": "30 Sep",
            "venue": "PUN",
            "clock": "1200m inner sand (-9)",
            "note": "Remarkable (Bhawani) 1-21 1000 1-07, 800 53, 600 41, Easy."
          },
          {
            "date": "24 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-3)",
            "note": "Remarkable (Bhawani) 57 600 43, Easy."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 2,
        "name": "BEYOND STARS",
        "age": "5y b g",
        "pedigree": "Arazan(IRE) - Retained",
        "trainer": "S Waheed",
        "jockey": "S Mosin",
        "wt": "55.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-VISOR",
        "rtg": "36 / 35",
        "last5": "2-7-1-7-10-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 10 Dec 26 MUM 1600M 10/11 beaten 17.75 at 20 off 35, 55.5kg. 0 days out. HCP -11. Latest work 22 Nov PUN: Beyond Stars (Nazil) 1-19 1000/1-04, 800/50, 600/38 Moved well",
        "similar": "Nearest trip: 10 Dec 26 MUM 1600M Class 4, 10/11 beaten 17.75 vs ENRICH.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "10",
            "field": "11",
            "beaten": "17.75L",
            "wt": "55.5",
            "odds": "20",
            "winner": "ENRICH"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "7",
            "field": "14",
            "beaten": "5L",
            "wt": "57",
            "odds": "10",
            "winner": "TOUCH OF MYSTIC"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "60.5",
            "odds": "8/10",
            "winner": "BEYOND STARS"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "7",
            "field": "13",
            "beaten": "3.75L",
            "wt": "50.5",
            "odds": "15",
            "winner": "GIANT GOLD"
          }
        ],
        "work": [
          {
            "date": "22 Nov",
            "venue": "PUN",
            "clock": "1200m inner sand (-11)",
            "note": "Beyond Stars (Nazil) 1-19 1000/1-04, 800/50, 600/38 Moved well"
          },
          {
            "date": "18 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Beyond Stars (App), Gran Falco (App), 55 600/41 Former finished 2ls ahead"
          },
          {
            "date": "12 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Beyond Stars (Mosin) 1-6 800 In 51 600 In 39 Urged."
          },
          {
            "date": "31 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Beyond Stars (Mosin) 1-5 800 In 52 600 In 39 Urged."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 7,
        "name": "GIANT GOLD",
        "age": "4y b f",
        "pedigree": "Top Class(USA) - Marilyn",
        "trainer": "Shazaan Shah",
        "jockey": "S Siddharth",
        "wt": "55.5",
        "al": "3.5",
        "shoes": "A",
        "eq": "TS-HOOD",
        "rtg": "36 / 35",
        "last5": "5-5-1-8-6-.",
        "tissue": "105/8",
        "rank": 5,
        "verdict": "Last: 10 Dec 26 MUM 1600M 6/11 beaten 6.25 at 12 off 35, 55.5kg. 0 days out. 3.5kg claim. HCP 27. Latest work 05 Dec MUM: Sacred Flash (Mosin), Giant Gold (Aditya), 1-36 1200/1-20, 1000/1-05, 800/53, 600/40 Former moved well & finished 6ls ahead",
        "similar": "Nearest trip: 10 Dec 26 MUM 1600M Class 4, 6/11 beaten 6.25 vs ENRICH.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "6",
            "field": "11",
            "beaten": "6.25L",
            "wt": "55.5",
            "odds": "12",
            "winner": "ENRICH"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "8",
            "field": "15",
            "beaten": "7.75L",
            "wt": "56",
            "odds": "9",
            "winner": "RAINBOW CONNECTION"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "1",
            "field": "13",
            "beaten": "won",
            "wt": "51",
            "odds": "10",
            "winner": "GIANT GOLD"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "5",
            "field": "12",
            "beaten": "5.25L",
            "wt": "53.5",
            "odds": "5",
            "winner": "ABHYANKAR"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-9)",
            "note": "Sacred Flash (Mosin), Giant Gold (Aditya), 1-36 1200/1-20, 1000/1-05, 800/53, 600/40 Former moved well & finished 6ls ahead"
          },
          {
            "date": "28 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Giant Gold (Aditya) 1-10 800/55, 600/41 Easy"
          },
          {
            "date": "31 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-10)",
            "note": "Vortex (Zeeshan), Giant Gold (Aditya), 1-20 1000 In 1-6 800 In 52 600 In 39 Former moved nicely & finished 5ls ahead."
          },
          {
            "date": "28 Sep",
            "venue": "PUN",
            "clock": "1200m inner sand (-6)",
            "note": "Giant Gold (Aditya) 1-24 1000 1-08, 800 53, 600 40, Easy."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 5,
        "name": "LION HEART",
        "age": "3y dkb c",
        "pedigree": "Excellent Art(GB) - Termsandconditions",
        "trainer": "Dallas Todywalla",
        "jockey": "A Sandesh",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "31 / 29",
        "last5": "2-7-5-7-4-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 10 Dec 26 MUM 1600M 4/11 beaten 6.25 at 7/2 off 29, 52.5kg. 0 days out. HCP 6. Latest work 02 Dec MUM: Lion Heart (Gore) 1-04 800/50, 600/37 Good",
        "similar": "Nearest trip: 10 Dec 26 MUM 1600M Class 4, 4/11 beaten 6.25 vs ENRICH.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "4",
            "field": "11",
            "beaten": "6.25L",
            "wt": "52.5",
            "odds": "7/2",
            "winner": "ENRICH"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "7",
            "field": "12",
            "beaten": "5.75L",
            "wt": "54.5",
            "odds": "10",
            "winner": "ABHYANKAR"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "5",
            "field": "8",
            "beaten": "12L",
            "wt": "56",
            "odds": "12",
            "winner": "AGE OF REASON"
          },
          {
            "date": "15 Mar 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "7",
            "field": "7",
            "beaten": "12L",
            "wt": "54",
            "odds": "18",
            "winner": "D'ARTAGNAN"
          }
        ],
        "work": [
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-11)",
            "note": "Lion Heart (Gore) 1-04 800/50, 600/37 Good"
          },
          {
            "date": "24 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-10)",
            "note": "Lion Heart (Gore), Deavline (N.Bhosale), 1-05 800/52, 600/39 Former finsished 3ls ahead"
          },
          {
            "date": "14 Nov",
            "venue": "PUN",
            "clock": "1200m inner sand (-10)",
            "note": "Deavline (N.Bhosale), Lion Heart (Gore), 1-20 1000/1-06, 800/53, 600/41 Pair moved together"
          },
          {
            "date": "04 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Lion Heart (Gore), Caradoc (Mosin), 1-5 800 In 51 600 In 38 Former finished dist ahead."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 1,
        "name": "LEGADEMA",
        "age": "3y b f",
        "pedigree": "Cracksman(GB) - Spring Eternal(GB)",
        "trainer": "P Shroff",
        "jockey": "Neeraj Rawal",
        "wt": "52",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "29 / 28",
        "last5": "7-3-3-4-3-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 10 Dec 26 MUM 1600M 3/11 beaten 4.5 at 13/4 off 28, 52kg. 0 days out. HCP 8. Latest work 07 Dec MUM: Britannia (Vivek G), Legadema (Ajinkya), 1-11 800/56, 600/42 Pair easy",
        "similar": "Nearest trip: 10 Dec 26 MUM 1600M Class 4, 3/11 beaten 4.5 vs ENRICH.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "3",
            "field": "11",
            "beaten": "4.5L",
            "wt": "52",
            "odds": "13/4",
            "winner": "ENRICH"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Maiden",
            "pos": "4",
            "field": "8",
            "beaten": "15.5L",
            "wt": "54.5",
            "odds": "1",
            "winner": "GOLDEN EYE"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "3",
            "field": "10",
            "beaten": "1.5L",
            "wt": "52.5",
            "odds": "11/10",
            "winner": "FLOYD"
          },
          {
            "date": "21 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "3",
            "field": "8",
            "beaten": "8.25L",
            "wt": "54.5",
            "odds": "20",
            "winner": "BEAST MODE"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-4)",
            "note": "Britannia (Vivek G), Legadema (Ajinkya), 1-11 800/56, 600/42 Pair easy"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1600m inner sand (-24)",
            "note": "Britannia (Dhebe), Legadema (Neeraj), 1-36 1200/1-21, 1000/1-06, 800/53, 600/40 Pair moved freely"
          },
          {
            "date": "09 Sep",
            "venue": "PUN",
            "clock": "1400m inner sand (-8)",
            "note": "Hermanus (A Prakash), Legadema (rb), 1-37 1200 1-22, 1000 1-07, 800 53, 600 40, Pair moved together."
          },
          {
            "date": "06 Sep",
            "venue": "PUN",
            "clock": "1200m inner sand (-7)",
            "note": "Hermanus (Kirtish), Legadema (Vivek G), 1-23 1000 1-08, 800 52, 600 39, Pair easy."
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 8,
        "name": "STATE EXPRESS",
        "age": "3y b f",
        "pedigree": "Well Done Fox(GB) - Her Eminence",
        "trainer": "Hosidar Daji",
        "jockey": "K Nazil",
        "wt": "51.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-HD",
        "rtg": "0 / 27",
        "last5": "11-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 10 Dec 26 MUM 1600M 11/11 beaten 69.75 at 25 off 27, 51.5kg. 0 days out. Latest work 07 Dec MUM: State Express (Sharukh) 39 Easy",
        "similar": "Nearest trip: 10 Dec 26 MUM 1600M Class 4, 11/11 beaten 69.75 vs ENRICH.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "11",
            "field": "11",
            "beaten": "69.75L",
            "wt": "51.5",
            "odds": "25",
            "winner": "ENRICH"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "600m outer race grass (-6)",
            "note": "State Express (Sharukh) 39 Easy"
          },
          {
            "date": "17 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-4)",
            "note": "State Express (Sharukh) 41 Extended"
          },
          {
            "date": "05 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-3)",
            "note": "State Express (Shahrukh) 42 Pushed."
          },
          {
            "date": "12 Oct",
            "venue": "PUN",
            "clock": "1000m gate practice (-7)",
            "note": "State Express (Nazil), Dancing Cloud (Sharukh), 1-08 800 53, 600 41, Pair jumped out well & moved together."
          }
        ]
      },
      {
        "cloth": 10,
        "draw": 4,
        "name": "ROSSETTI",
        "age": "3y b f",
        "pedigree": "Far Above(IRE) - Lizzie Siddal(GB)",
        "trainer": "P Shroff",
        "jockey": "P P Dhebe",
        "wt": "51",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "27 / 26",
        "last5": "14-10-6-7-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 10 Dec 26 MUM 1600M 7/11 beaten 10 at 15 off 26, 51kg. 0 days out. HCP -11. Latest work 26 Nov MUM: Rossetti (Ajinkya) 56 600/41 Easy",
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
          },
          {
            "date": "15 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Rossetti (Kirtish), Delilah (A.Prakash), 56 600 42, Pair level."
          }
        ]
      },
      {
        "cloth": 11,
        "draw": 9,
        "name": "AEGEAN SEA",
        "age": "3y dkb g",
        "pedigree": "Fiero(JPN) - Zafayra(IRE)",
        "trainer": "Imtiaz A Sait",
        "jockey": "N S Parmar",
        "wt": "50",
        "al": "",
        "shoes": "A",
        "eq": "TS-EB",
        "rtg": "24 / 24",
        "last5": "12-6-5-4-8-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 10 Dec 26 MUM 1600M 8/11 beaten 10.75 at 9 off 24, 50kg. 0 days out. HCP -18. Latest work 05 Dec MUM: Aegean Sea (App), Sabi Sands (Parmar), 1-03 800/50, 600/38 Pair jumped out well & finished level",
        "similar": "Nearest trip: 10 Dec 26 MUM 1600M Class 4, 8/11 beaten 10.75 vs ENRICH.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "8",
            "field": "11",
            "beaten": "10.75L",
            "wt": "50",
            "odds": "9",
            "winner": "ENRICH"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "4",
            "field": "15",
            "beaten": "3.5L",
            "wt": "50",
            "odds": "20",
            "winner": "RAINBOW CONNECTION"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "5",
            "field": "6",
            "beaten": "9.5L",
            "wt": "51",
            "odds": "20",
            "winner": "SAINT SIZZLE"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "6",
            "field": "7",
            "beaten": "28.25L",
            "wt": "56",
            "odds": "20",
            "winner": "THE OLIVE CROWN"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-12)",
            "note": "Aegean Sea (App), Sabi Sands (Parmar), 1-03 800/50, 600/38 Pair jumped out well & finished level"
          },
          {
            "date": "09 Nov",
            "venue": "PUN",
            "clock": "1000m gate practice (-9)",
            "note": "Aegean Sea (app), Sabi Sands (app), 1-06 800 51, 600 38 Pair jumped out well & finished together."
          },
          {
            "date": "06 Nov",
            "venue": "PUN",
            "clock": "1000m gate practice (-10)",
            "note": "Queen's Covenant (App), Aegean Sea (Mansoor), 1-5 800 In 50 600 In 38 Level jump, former moved well & finished well clear."
          },
          {
            "date": "17 Oct",
            "venue": "PUN",
            "clock": "1000m gate practice (-7)",
            "note": "Opus Dei (Vishal Bunde), Aegean Sea (Shelar), 1-08 800 53, 600 40, Level jump, former finished 2Ls ahead."
          }
        ]
      }
    ]
  },
  {
    "no": 7,
    "official": 21,
    "name": "The Noble Opinion Plate",
    "class": "Class 5 / Horses Rated 1 to 26, For Horses 4 years old and over",
    "dist": "1200m",
    "time": "05:00 PM",
    "purse": "₹500000",
    "record": "17 Dec 2023 MARKET KING 58.5 Kgs 1:08.65 Secs",
    "shape": "8-runner. Class 5 / Horses Rated 1 to 26, For Horses 4 years old and over",
    "similarRace": "IndiaRace: 1. ELOQUENT (2) 2. PHANTASMIQUE (3) 3. RED MERLOT (7). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win ELOQUENT (2).",
    "irPick": "1. ELOQUENT (2) 2. PHANTASMIQUE (3) 3. RED MERLOT (7)",
    "ourPick": "ELOQUENT (2)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 2,
        "name": "BELIEVE",
        "age": "6y b g",
        "pedigree": "Planetaire(GB) - Noble Lady",
        "trainer": "S Waheed",
        "jockey": "Bhawani Singh",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "29 / 26",
        "last5": "4-3-6-11-6-.",
        "tissue": "33/5",
        "rank": 2,
        "verdict": "Last: 10 Dec 26 MUM 1200M 6/8 beaten 8.5 at 4 off 26, 59kg. 0 days out. HCP 21. Latest work 12 Nov PUN: Believe (App) 52 600 In 39 Urged.",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Class 5, 6/8 beaten 8.5 vs MILA.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "6",
            "field": "8",
            "beaten": "8.5L",
            "wt": "59",
            "odds": "4",
            "winner": "MILA"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "11",
            "field": "11",
            "beaten": "16L",
            "wt": "53.5",
            "odds": "20",
            "winner": "ZEPHYR"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "10",
            "beaten": "6.25L",
            "wt": "54.5",
            "odds": "20",
            "winner": "APPALACHIAN"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "3",
            "field": "9",
            "beaten": "3L",
            "wt": "55",
            "odds": "10",
            "winner": "SILVER STRIKE"
          }
        ],
        "work": [
          {
            "date": "12 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Believe (App) 52 600 In 39 Urged."
          },
          {
            "date": "28 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Believe (App) 53 600 39, Urged"
          },
          {
            "date": "20 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Believe (app), Victorious Omen (app), 56 600 41 Pair level."
          },
          {
            "date": "08 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-4)",
            "note": "Believe (App) 1-11 800 55, 600 41, Easy."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 5,
        "name": "ELOQUENT",
        "age": "6y dkb g",
        "pedigree": "Speaking Of Which(IRE) - Auntie Kathryn(IRE)",
        "trainer": "Shazaan Shah",
        "jockey": "A Sandesh",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS-HOOD",
        "rtg": "25 / 26",
        "last5": "11-5-8-2-2-.",
        "tissue": "1/2",
        "rank": 1,
        "verdict": "Last: 10 Dec 26 MUM 1200M 2/8 beaten 0.75 at 80/100 off 26, 59kg. 0 days out. HCP 37.",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Class 5, 2/8 beaten 0.75 vs MILA.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "2",
            "field": "8",
            "beaten": "0.75L",
            "wt": "59",
            "odds": "80/100",
            "winner": "MILA"
          },
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "2",
            "field": "7",
            "beaten": "0.5L",
            "wt": "58.5",
            "odds": "15/2",
            "winner": "HOUSE OF LORDS"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "8",
            "field": "14",
            "beaten": "5L",
            "wt": "52.5",
            "odds": "20",
            "winner": "TOUCH OF MYSTIC"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "5",
            "field": "9",
            "beaten": "6L",
            "wt": "54",
            "odds": "20",
            "winner": "SILVER STRIKE"
          }
        ],
        "work": []
      },
      {
        "cloth": 3,
        "draw": 8,
        "name": "PHANTASMIQUE",
        "age": "4y ch f",
        "pedigree": "Roderic O'connor(IRE) - Hunt For Gold",
        "trainer": "Narendra Lagad",
        "jockey": "J Chinoy",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS-HOOD",
        "rtg": "28 / 26",
        "last5": "1-5-9-11-8-.",
        "tissue": "83/8",
        "rank": 5,
        "verdict": "Last: 10 Dec 26 MUM 1200M 8/8 beaten 10.75 at 20 off 26, 59kg. 0 days out. HCP 17. Latest work 02 Dec MUM: Phantasmique (J. Chinoy) 55 600/41 Easy",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Class 5, 8/8 beaten 10.75 vs MILA.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "8",
            "field": "8",
            "beaten": "10.75L",
            "wt": "59",
            "odds": "20",
            "winner": "MILA"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "11",
            "field": "11",
            "beaten": "20.5L",
            "wt": "53",
            "odds": "20",
            "winner": "RULES"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "9",
            "field": "10",
            "beaten": "12L",
            "wt": "54",
            "odds": "20",
            "winner": "APPALACHIAN"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "6",
            "beaten": "12L",
            "wt": "58",
            "odds": "12",
            "winner": "ZEPHYR"
          }
        ],
        "work": [
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-5)",
            "note": "Phantasmique (J. Chinoy) 55 600/41 Easy"
          },
          {
            "date": "01 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Phantasmique (J.Chinoy) 1-07 800 52, 600 39, Easy."
          },
          {
            "date": "04 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Phantasmique (J.Chinoy) 56 600 41, Unextended."
          },
          {
            "date": "14 Aug",
            "venue": "PUN",
            "clock": "1000m inner sand (-5)",
            "note": "Phantasmique (RB) 1-10 800 55, 600 42, Easy."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 3,
        "name": "COMMANCHERO",
        "age": "4y ch g",
        "pedigree": "Deauville(IRE) - Blue Sky",
        "trainer": "Dallas Todywalla",
        "jockey": "S Mosin",
        "wt": "58",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "25 / 24",
        "last5": "2-9-6-7-5-.",
        "tissue": "83/10",
        "rank": 4,
        "verdict": "Last: 10 Dec 26 MUM 1200M 5/8 beaten 7.5 at 22 off 24, 58kg. 0 days out. HCP 19. Latest work 07 Dec MUM: Commanchero (Gore) 57 600/41 Easy",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Class 5, 5/8 beaten 7.5 vs MILA.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "5",
            "field": "8",
            "beaten": "7.5L",
            "wt": "58",
            "odds": "22",
            "winner": "MILA"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1100m",
            "cls": "Class 5",
            "pos": "7",
            "field": "8",
            "beaten": "9.75L",
            "wt": "61",
            "odds": "13/4",
            "winner": "FLASHMAN"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "6",
            "beaten": "13.25L",
            "wt": "56",
            "odds": "20",
            "winner": "ZEPHYR"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "9",
            "field": "10",
            "beaten": "31.75L",
            "wt": "56",
            "odds": "12",
            "winner": "GOLD BAR"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-3)",
            "note": "Commanchero (Gore) 57 600/41 Easy"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Deavline (N. Bhosale), Commanchero (Gore), 52 600/39 Former finished 3ls ahead"
          },
          {
            "date": "24 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-6)",
            "note": "Commanchero (Mosin) 1-09 800/55, 600/41 Easy"
          },
          {
            "date": "16 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Carrina (Mosin), Commanchero (Gore), 1-06 800/52, 600/39 Pair jumped out well & finished level"
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 1,
        "name": "MILA",
        "age": "6y b m",
        "pedigree": "Roderic O'connor(IRE) - Star Goddess",
        "trainer": "Nazak Chenoy",
        "jockey": "T S Jodha",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "26 / 21",
        "last5": "4-3-6-5-1-.",
        "tissue": "33/5",
        "rank": 3,
        "verdict": "Last: 10 Dec 26 MUM 1200M 1/8 beaten won at 9/2 off 21, 56.5kg. 0 days out. HCP 21. Latest work 26 Oct PUN: Mila (Omkar) 57 600 42, Easy",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Class 5, 1/8 beaten 0 vs MILA.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "56.5",
            "odds": "9/2",
            "winner": "MILA"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "5",
            "field": "8",
            "beaten": "3.75L",
            "wt": "60",
            "odds": "7/2",
            "winner": "LICKETY SPLIT"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "6",
            "field": "12",
            "beaten": "4L",
            "wt": "61.5",
            "odds": "7/2",
            "winner": "JAGGER"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "3",
            "field": "9",
            "beaten": "5.25L",
            "wt": "53",
            "odds": "12",
            "winner": "STARIA"
          }
        ],
        "work": [
          {
            "date": "26 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-3)",
            "note": "Mila (Omkar) 57 600 42, Easy"
          },
          {
            "date": "12 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Precioso (App), Mila (Omkar), 55 600 40, Pair level."
          },
          {
            "date": "26 Sep",
            "venue": "PUN",
            "clock": "1000m gate practice (-6)",
            "note": "Mila (Omkar), Nashville (T.S.Jodha), 1-09 800 54, 600 41, Level jump, former finished well clear."
          },
          {
            "date": "17 Aug",
            "venue": "PUN",
            "clock": "600m inner sand (-4)",
            "note": "Precioso (Omkar), Mila (T.S. Jodha), 41 Pair easy."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 4,
        "name": "PRECIOSO",
        "age": "7y gr g",
        "pedigree": "Ampere(FR) - Gruezi",
        "trainer": "Nazak Chenoy",
        "jockey": "C S Jodha",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "22 / 17",
        "last5": "8-8-7-4-3-.",
        "tissue": "143/10",
        "rank": 6,
        "verdict": "Last: 10 Dec 26 MUM 1200M 3/8 beaten 3.25 at 10 off 17, 54.5kg. 0 days out. HCP 14. Latest work 26 Oct PUN: Precioso (Omkar) 41 Easy",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Class 5, 3/8 beaten 3.25 vs MILA.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "3",
            "field": "8",
            "beaten": "3.25L",
            "wt": "54.5",
            "odds": "10",
            "winner": "MILA"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "4",
            "field": "8",
            "beaten": "3.75L",
            "wt": "57.5",
            "odds": "15",
            "winner": "LICKETY SPLIT"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "7",
            "field": "8",
            "beaten": "10.25L",
            "wt": "58.5",
            "odds": "12",
            "winner": "FLASH MOB"
          },
          {
            "date": "17 Jul 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "8",
            "field": "10",
            "beaten": "8.75L",
            "wt": "52.5",
            "odds": "20",
            "winner": "SILVER STRIKE"
          }
        ],
        "work": [
          {
            "date": "26 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-4)",
            "note": "Precioso (Omkar) 41 Easy"
          },
          {
            "date": "12 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Precioso (App), Mila (Omkar), 55 600 40, Pair level."
          },
          {
            "date": "17 Aug",
            "venue": "PUN",
            "clock": "600m inner sand (-4)",
            "note": "Precioso (Omkar), Mila (T.S. Jodha), 41 Pair easy."
          },
          {
            "date": "14 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Precioso (App) 56 600 41, Easy."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 7,
        "name": "RED MERLOT",
        "age": "8y b g",
        "pedigree": "Surfrider(IRE) - Mateus Rose",
        "trainer": "Narendra Lagad",
        "jockey": "Neeraj Rawal",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "16 / 13",
        "last5": "9-5-3-7-4-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 10 Dec 26 MUM 1200M 4/8 beaten 6.75 at 10 off 13, 52.5kg. 0 days out. HCP -1. Latest work 07 Dec MUM: Red Merlot (Avinash) 53 600/39 Easy",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Class 5, 4/8 beaten 6.75 vs MILA.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "4",
            "field": "8",
            "beaten": "6.75L",
            "wt": "52.5",
            "odds": "10",
            "winner": "MILA"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "7",
            "field": "10",
            "beaten": "9L",
            "wt": "54.5",
            "odds": "8",
            "winner": "FLASHMAN"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "3",
            "field": "8",
            "beaten": "9.25L",
            "wt": "57",
            "odds": "10",
            "winner": "BRAVO ZULU"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "5",
            "field": "8",
            "beaten": "11L",
            "wt": "58",
            "odds": "10",
            "winner": "GOLDEN HEART"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Red Merlot (Avinash) 53 600/39 Easy"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-9)",
            "note": "Red Merlot (Avinash) 51 600/38 Impressed"
          },
          {
            "date": "20 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-11)",
            "note": "House Of Lords (App), Red Merlot (Avinash), 1-04 800/51, 600/38 Pair moved freely"
          },
          {
            "date": "05 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Red Merlot (Avinash) 53 600 39, Moved freely."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 6,
        "name": "LIGHTNING BLAZE",
        "age": "7y b m",
        "pedigree": "Phoenix Tower(USA) - Bernsteinkuste(USA)",
        "trainer": "Narendra Lagad",
        "jockey": "N Bhosale",
        "wt": "49",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "0 / 0",
        "last5": "5-6-6-6-7-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 10 Dec 26 MUM 1200M 7/8 beaten 8.5 at 30 off ?, 49kg. 0 days out. HCP -5.",
        "similar": "Nearest trip: 10 Dec 26 MUM 1200M Class 5, 7/8 beaten 8.5 vs MILA.",
        "form": [
          {
            "date": "10 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "7",
            "field": "8",
            "beaten": "8.5L",
            "wt": "49",
            "odds": "30",
            "winner": "MILA"
          },
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "6",
            "field": "7",
            "beaten": "6.5L",
            "wt": "49",
            "odds": "30",
            "winner": "HOUSE OF LORDS"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "6",
            "field": "8",
            "beaten": "4.75L",
            "wt": "49",
            "odds": "20",
            "winner": "MOMENT OF MADNESS"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "6",
            "field": "8",
            "beaten": "15.5L",
            "wt": "49",
            "odds": "20",
            "winner": "BRAVO ZULU"
          }
        ],
        "work": []
      }
    ]
  }
];

export const SHEET: SheetMeeting = {
  "banner": "RWITC MUMBAI",
  "title": "HANDICAP ANALYSIS & FORM RATING (LTO)",
  "when": "10-12-2026 - MUM - THURSDAY - 7 CARD",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 10 Dec 26.",
  "note": "BNC RTG is the last published official mark. LTO and HCP use the Indian kg scale: 2 rating points = 1 kg, 1 length ≈ 0.17s, and 1 length = 1 kg at 1200m (scale factor = dist/1200). A beaten horse is mark-ran-off minus that kg-behind times 2. Last-run kg vs the class average (55 kg, or 53 kg in Class 5) is also scaled by dist/1200; maidens skip that so 56 vs 54.5 set-weights are not mixed in. HCP is that last-start figure plus 2 points per kg apprentice claim. Official allotted kg is Base + (Rating − topweight Rating)/2, capped 47–62 kg. Green HCP is well-in versus that allotted weight, red is well-out. First starters and runs beaten 20L+ show ###. Speed RTG is last winning time plus beaten lengths, per 200m (lower is faster). Tissue is a 120% book, not official odds.",
  "races": [
    {
      "no": 1,
      "official": 15,
      "name": "The Busy Lizzie Plate",
      "class": "Class 5 / Horses Rated 1 to 26, For Horses 5 years old and over",
      "dist": "1000m",
      "distM": 1000,
      "time": "02:00 PM",
      "timeCode": "2.00",
      "code": "10mC5",
      "field": 8,
      "runners": [
        {
          "cloth": 1,
          "draw": 3,
          "name": "HOUSE OF LORDS",
          "filly": false,
          "trainer": "Narendra Lagad",
          "jockey": "Avinash Paswan",
          "age": "7y b g",
          "wt": 60,
          "al": "5",
          "bnc": 26,
          "rtgCh": 8,
          "l2": {
            "days": 11,
            "card": "1",
            "pos": 1,
            "odds": "10",
            "btl": 0,
            "lto": 18,
            "distM": 1000,
            "rtg": 18,
            "cls": "Class 5",
            "wt": 55
          },
          "l1": {
            "days": 0,
            "card": "15",
            "pos": 8,
            "odds": "10",
            "btl": 10,
            "lto": 21,
            "distM": 1000,
            "rtg": 26,
            "cls": "Class 5",
            "wt": 60
          },
          "nty": 6,
          "open": 8,
          "tissue": "11/4",
          "rank": 2,
          "speed": 12.55,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 31,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 2,
          "draw": 2,
          "name": "LORD MURPHY",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "Dario Vargiu",
          "age": "7y b g",
          "wt": 59.5,
          "al": "",
          "bnc": 25,
          "rtgCh": -3,
          "l2": {
            "days": 11,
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
            "days": 0,
            "card": "15",
            "pos": 1,
            "odds": "15/10",
            "btl": 0,
            "lto": 25,
            "distM": 1000,
            "rtg": 25,
            "cls": "Class 5",
            "wt": 59.5
          },
          "nty": 1.3,
          "open": 1.8,
          "tissue": "47/8",
          "rank": 5,
          "speed": 11.88,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 25,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 6,
          "name": "NEW YORKER",
          "filly": false,
          "trainer": "Narendra Lagad",
          "jockey": "N Bhosale",
          "age": "5y b g",
          "wt": 59.5,
          "al": "",
          "bnc": 25,
          "rtgCh": -5,
          "l2": {
            "days": 40,
            "card": "145",
            "pos": 6,
            "odds": "20",
            "btl": 6.5,
            "lto": 11,
            "distM": 1200,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 53
          },
          "l1": {
            "days": 0,
            "card": "15",
            "pos": 6,
            "odds": "16",
            "btl": 6,
            "lto": 26,
            "distM": 1000,
            "rtg": 25,
            "cls": "Class 5",
            "wt": 59.5
          },
          "nty": null,
          "open": null,
          "tissue": "26/5",
          "rank": 3,
          "speed": 12.29,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 26,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 1,
          "name": "ARBITRAGE",
          "filly": false,
          "trainer": "Rehanullah Khan",
          "jockey": "S Siddharth",
          "age": "7y b g",
          "wt": 58.5,
          "al": "3.5",
          "bnc": 23,
          "rtgCh": 0,
          "l2": {
            "days": 35,
            "card": "156",
            "pos": 3,
            "odds": "7",
            "btl": 2,
            "lto": 32,
            "distM": 1100,
            "rtg": 23,
            "cls": "Class 5",
            "wt": 60
          },
          "l1": {
            "days": 0,
            "card": "15",
            "pos": 4,
            "odds": "13/4",
            "btl": 2.75,
            "lto": 28,
            "distM": 1000,
            "rtg": 23,
            "cls": "Class 5",
            "wt": 58.5
          },
          "nty": 2.75,
          "open": 3,
          "tissue": "3/2",
          "rank": 1,
          "speed": 12.07,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 35,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -3.5
        },
        {
          "cloth": 5,
          "draw": 5,
          "name": "MAJESTIC WARRIOR",
          "filly": false,
          "trainer": "Narendra Lagad",
          "jockey": "J Chinoy",
          "age": "10y dkb g",
          "wt": 58,
          "al": "",
          "bnc": 22,
          "rtgCh": 0,
          "l2": {
            "days": 11,
            "card": "1",
            "pos": 3,
            "odds": "11/2",
            "btl": 0.5,
            "lto": 28,
            "distM": 1000,
            "rtg": 22,
            "cls": "Class 5",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "15",
            "pos": 3,
            "odds": "5",
            "btl": 2.75,
            "lto": 26,
            "distM": 1000,
            "rtg": 22,
            "cls": "Class 5",
            "wt": 58
          },
          "nty": 2.75,
          "open": 4,
          "tissue": "26/5",
          "rank": 4,
          "speed": 12.06,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 26,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 7,
          "name": "ADONIS",
          "filly": false,
          "trainer": "Vijay Kasbekar",
          "jockey": "S J Sunil",
          "age": "7y ch g",
          "wt": 57,
          "al": "",
          "bnc": 20,
          "rtgCh": -2,
          "l2": {
            "days": 49,
            "card": "142",
            "pos": 9,
            "odds": "20",
            "btl": 11.75,
            "lto": 8,
            "distM": 1200,
            "rtg": 22,
            "cls": "Class 5",
            "wt": 57.5
          },
          "l1": {
            "days": 0,
            "card": "15",
            "pos": 7,
            "odds": "12",
            "btl": 8.75,
            "lto": 12,
            "distM": 1000,
            "rtg": 20,
            "cls": "Class 5",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.47,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 12,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 8,
          "name": "JETFIRE",
          "filly": false,
          "trainer": "M K Jadhav",
          "jockey": "N S Parmar",
          "age": "11y b g",
          "wt": 50,
          "al": "",
          "bnc": 6,
          "rtgCh": -3,
          "l2": {
            "days": 49,
            "card": "142",
            "pos": 4,
            "odds": "10",
            "btl": 4.5,
            "lto": -4,
            "distM": 1200,
            "rtg": 9,
            "cls": "Class 5",
            "wt": 51
          },
          "l1": {
            "days": 0,
            "card": "15",
            "pos": 2,
            "odds": "15",
            "btl": 1.25,
            "lto": -1,
            "distM": 1000,
            "rtg": 6,
            "cls": "Class 5",
            "wt": 50
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 11.96,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": -1,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 4,
          "name": "WE STILL BELIEVE",
          "filly": false,
          "trainer": "S Waheed",
          "jockey": "P P Dhebe",
          "age": "5y b g",
          "wt": 49,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": 35,
            "card": "156",
            "pos": 6,
            "odds": "20",
            "btl": 5.75,
            "lto": 2,
            "distM": 1100,
            "rtg": null,
            "cls": "Class 5",
            "wt": 49
          },
          "l1": {
            "days": 0,
            "card": "15",
            "pos": 5,
            "odds": "15",
            "btl": 4.75,
            "lto": 5,
            "distM": 1000,
            "rtg": null,
            "cls": "Class 5",
            "wt": 49
          },
          "nty": null,
          "open": 8,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.21,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 5,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 2
        }
      ],
      "picks": {
        "win": 4,
        "plc": 1,
        "upset": 3,
        "lto": [
          4,
          3,
          5,
          2
        ],
        "hcpRtg": [
          4,
          1,
          3,
          5
        ],
        "speed": [
          2,
          7,
          5,
          4
        ]
      }
    },
    {
      "no": 2,
      "official": 16,
      "name": "The Blue Pencil Plate",
      "class": "Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
      "dist": "1800m",
      "distM": 1800,
      "time": "02:30 PM",
      "timeCode": "2.30",
      "code": "18mC3",
      "field": 6,
      "runners": [
        {
          "cloth": 1,
          "draw": 3,
          "name": "EXUMA",
          "filly": false,
          "trainer": "M K Jadhav",
          "jockey": "N S Parmar",
          "age": "6y b g",
          "wt": 60,
          "al": "",
          "bnc": 62,
          "rtgCh": -1,
          "l2": {
            "days": 25,
            "card": "161",
            "pos": 4,
            "odds": "20",
            "btl": 4.5,
            "lto": 66,
            "distM": 2000,
            "rtg": 63,
            "cls": "Class 3",
            "wt": 60.5
          },
          "l1": {
            "days": 0,
            "card": "16",
            "pos": 5,
            "odds": "15",
            "btl": 8.5,
            "lto": 52,
            "distM": 1800,
            "rtg": 62,
            "cls": "Class 3",
            "wt": 60
          },
          "nty": null,
          "open": null,
          "tissue": "11/4",
          "rank": 2,
          "speed": 12.72,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 52,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 6,
          "name": "KIMIKO",
          "filly": true,
          "trainer": "Karthik Ganapathy",
          "jockey": "J Chinoy",
          "age": "7y dkb m",
          "wt": 58.5,
          "al": "",
          "bnc": 59,
          "rtgCh": -3,
          "l2": {
            "days": 25,
            "card": "161",
            "pos": 6,
            "odds": "12",
            "btl": 11.25,
            "lto": 41,
            "distM": 2000,
            "rtg": 62,
            "cls": "Class 3",
            "wt": 60
          },
          "l1": {
            "days": 0,
            "card": "16",
            "pos": 4,
            "odds": "30",
            "btl": 3.5,
            "lto": 59,
            "distM": 1800,
            "rtg": 59,
            "cls": "Class 3",
            "wt": 58.5
          },
          "nty": null,
          "open": null,
          "tissue": "7/8",
          "rank": 1,
          "speed": 12.54,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 59,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 5,
          "name": "DON JULIO",
          "filly": false,
          "trainer": "Rehanullah Khan",
          "jockey": "A Sandesh",
          "age": "4y ch g",
          "wt": 56.5,
          "al": "",
          "bnc": 55,
          "rtgCh": 2,
          "l2": {
            "days": 25,
            "card": "158",
            "pos": 2,
            "odds": "9",
            "btl": 5,
            "lto": 47,
            "distM": 1400,
            "rtg": 53,
            "cls": "Class 3",
            "wt": 57.5
          },
          "l1": {
            "days": 0,
            "card": "16",
            "pos": 3,
            "odds": "9",
            "btl": 2.75,
            "lto": 51,
            "distM": 1800,
            "rtg": 55,
            "cls": "Class 3",
            "wt": 56.5
          },
          "nty": 7,
          "open": null,
          "tissue": "16/5",
          "rank": 3,
          "speed": 12.51,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 51,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 1,
          "name": "AGE OF REASON",
          "filly": true,
          "trainer": "Imtiaz A Sait",
          "jockey": "Neeraj Rawal",
          "age": "3y b f",
          "wt": 52,
          "al": "",
          "bnc": 46,
          "rtgCh": 8,
          "l2": {
            "days": 69,
            "card": "113",
            "pos": 1,
            "odds": "2.50",
            "btl": 0,
            "lto": 38,
            "distM": 2000,
            "rtg": 38,
            "cls": "Class 4",
            "wt": 57.5
          },
          "l1": {
            "days": 0,
            "card": "16",
            "pos": 1,
            "odds": "18/10",
            "btl": 0,
            "lto": 46,
            "distM": 1800,
            "rtg": 46,
            "cls": "Class 3",
            "wt": 52
          },
          "nty": 0.9,
          "open": 1.7,
          "tissue": "47/8",
          "rank": 4,
          "speed": 12.41,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 46,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 4,
          "name": "SHAANDAAR",
          "filly": false,
          "trainer": "P Shroff",
          "jockey": "Vivek G",
          "age": "3y b c",
          "wt": 50.5,
          "al": "",
          "bnc": 43,
          "rtgCh": 2,
          "l2": {
            "days": 69,
            "card": "113",
            "pos": 2,
            "odds": "19/10",
            "btl": 1.5,
            "lto": 49,
            "distM": 2000,
            "rtg": 41,
            "cls": "Class 4",
            "wt": 59
          },
          "l1": {
            "days": 0,
            "card": "16",
            "pos": 2,
            "odds": "12/10",
            "btl": 2,
            "lto": 24,
            "distM": 1800,
            "rtg": 43,
            "cls": "Class 3",
            "wt": 50.5
          },
          "nty": 1.3,
          "open": 1.2,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.48,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 24,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 2,
          "name": "EXOTIC STAR",
          "filly": true,
          "trainer": "S Waheed",
          "jockey": "P P Dhebe",
          "age": "5y b m",
          "wt": 50,
          "al": "",
          "bnc": 42,
          "rtgCh": 2,
          "l2": {
            "days": 25,
            "card": "161",
            "pos": 2,
            "odds": "15",
            "btl": 2.25,
            "lto": 13,
            "distM": 2000,
            "rtg": 40,
            "cls": "Class 3",
            "wt": 49
          },
          "l1": {
            "days": 0,
            "card": "16",
            "pos": 6,
            "odds": "15",
            "btl": 13,
            "lto": -12,
            "distM": 1800,
            "rtg": 42,
            "cls": "Class 3",
            "wt": 50
          },
          "nty": 5,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.89,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": -12,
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
          2,
          1,
          3,
          4
        ],
        "hcpRtg": [
          2,
          1,
          3,
          4
        ],
        "speed": [
          4,
          5,
          3,
          2
        ]
      }
    },
    {
      "no": 3,
      "official": 17,
      "name": "The Ravishankar Gupta Salver",
      "class": "Class 4 / Horses Rated 20 to 46, Maiden 3 years old only, (0 to 19 eligible)",
      "dist": "1400m",
      "distM": 1400,
      "time": "03:00 PM",
      "timeCode": "3.00",
      "code": "14mMDN",
      "field": 12,
      "runners": [
        {
          "cloth": 1,
          "draw": 9,
          "name": "FIRE AWAY",
          "filly": false,
          "trainer": "P S Chouhan",
          "jockey": "Bhawani Singh",
          "age": "3y dkb g",
          "wt": 59,
          "al": "",
          "bnc": 31,
          "rtgCh": 0,
          "l2": {
            "days": 35,
            "card": "157",
            "pos": 4,
            "odds": "10",
            "btl": 3.75,
            "lto": 21,
            "distM": 1400,
            "rtg": 31,
            "cls": "Class 4",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "17",
            "pos": 4,
            "odds": "13/4",
            "btl": 7.75,
            "lto": 22,
            "distM": 1400,
            "rtg": 31,
            "cls": "Class 4",
            "wt": 59
          },
          "nty": 5,
          "open": 7,
          "tissue": "11/2",
          "rank": 3,
          "speed": 12.26,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 22,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 2,
          "name": "CROWN INVICTUS",
          "filly": false,
          "trainer": "Altamash A Ahmed",
          "jockey": "K Nazil",
          "age": "3y b g",
          "wt": 58.5,
          "al": "",
          "bnc": 30,
          "rtgCh": null,
          "l2": {
            "days": 25,
            "card": "164",
            "pos": 11,
            "odds": "20",
            "btl": 11.25,
            "lto": 8,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "17",
            "pos": 7,
            "odds": "30",
            "btl": 8.75,
            "lto": 18,
            "distM": 1400,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": null,
          "open": null,
          "tissue": "69/8",
          "rank": 5,
          "speed": 12.31,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 18,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 4,
          "name": "IRONHEART",
          "filly": false,
          "trainer": "Aman Hussain",
          "jockey": "P Trevor",
          "age": "3y b g",
          "wt": 58.5,
          "al": "",
          "bnc": 30,
          "rtgCh": null,
          "l2": {
            "days": 74,
            "card": "103",
            "pos": 3,
            "odds": "10",
            "btl": 3.25,
            "lto": 24,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "17",
            "pos": 5,
            "odds": "5/2",
            "btl": 7.75,
            "lto": 20,
            "distM": 1400,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": 1.8,
          "open": 2.75,
          "tissue": "69/10",
          "rank": 4,
          "speed": 12.26,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 20,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 11,
          "name": "MINIMUS",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "A Sandesh",
          "age": "3y dkb c",
          "wt": 58.5,
          "al": "",
          "bnc": 30,
          "rtgCh": null,
          "l2": {
            "days": 40,
            "card": "146",
            "pos": 5,
            "odds": "7",
            "btl": 0,
            "lto": 30,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "17",
            "pos": 1,
            "odds": "2",
            "btl": 0,
            "lto": 30,
            "distM": 1400,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": 2.75,
          "open": 2.75,
          "tissue": "19/10",
          "rank": 1,
          "speed": 11.89,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 30,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 10,
          "name": "MONTEREY",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "C S Jodha",
          "age": "3y b c",
          "wt": 58.5,
          "al": "",
          "bnc": 30,
          "rtgCh": -2,
          "l2": {
            "days": 49,
            "card": "139",
            "pos": 3,
            "odds": "9/4",
            "btl": 5.5,
            "lto": 17,
            "distM": 1600,
            "rtg": 32,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "17",
            "pos": 6,
            "odds": "12",
            "btl": 8.75,
            "lto": 18,
            "distM": 1400,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": 7,
          "open": null,
          "tissue": "69/8",
          "rank": 6,
          "speed": 12.31,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 18,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 8,
          "name": "OCEAN OF LOVE",
          "filly": false,
          "trainer": "M Narredu",
          "jockey": "Yash Narredu",
          "age": "3y b c",
          "wt": 58.5,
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
            "days": 0,
            "card": "17",
            "pos": 10,
            "odds": "4",
            "btl": 28.25,
            "lto": "###",
            "distM": 1400,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": 2,
          "open": 3.25,
          "tissue": "24/1",
          "rank": 11,
          "speed": 13.22,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": null,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": null
        },
        {
          "cloth": 7,
          "draw": 1,
          "name": "THEODOSIUS",
          "filly": false,
          "trainer": "Narendra Lagad",
          "jockey": "Avinash Paswan",
          "age": "3y b c",
          "wt": 58.5,
          "al": "5",
          "bnc": 30,
          "rtgCh": null,
          "l2": {
            "days": 25,
            "card": "160",
            "pos": 13,
            "odds": "20",
            "btl": 25.25,
            "lto": "###",
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "17",
            "pos": 12,
            "odds": "40",
            "btl": 35,
            "lto": "###",
            "distM": 1400,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 12,
          "speed": 13.55,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": null,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": null
        },
        {
          "cloth": 8,
          "draw": 7,
          "name": "TONTO",
          "filly": false,
          "trainer": "M K Jadhav",
          "jockey": "N S Parmar",
          "age": "3y b g",
          "wt": 58,
          "al": "",
          "bnc": 29,
          "rtgCh": -1,
          "l2": {
            "days": 25,
            "card": "162",
            "pos": 9,
            "odds": "20",
            "btl": 12,
            "lto": 4,
            "distM": 1200,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 54
          },
          "l1": {
            "days": 0,
            "card": "17",
            "pos": 9,
            "odds": "40",
            "btl": 16.5,
            "lto": -2,
            "distM": 1400,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 58
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 12.67,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": -2,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 9,
          "draw": 6,
          "name": "ROMANOS",
          "filly": false,
          "trainer": "Dallas Todywalla",
          "jockey": "Sam James",
          "age": "3y b c",
          "wt": 57.5,
          "al": "",
          "bnc": 28,
          "rtgCh": null,
          "l2": {
            "days": 40,
            "card": "146",
            "pos": 6,
            "odds": "20",
            "btl": 1.25,
            "lto": 27,
            "distM": 1400,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "17",
            "pos": 8,
            "odds": "10",
            "btl": 13,
            "lto": 4,
            "distM": 1400,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 57.5
          },
          "nty": 5,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 12.51,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 4,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 10,
          "draw": 5,
          "name": "LOYAL LOVER",
          "filly": false,
          "trainer": "Narendra Lagad",
          "jockey": "J Chinoy",
          "age": "3y b g",
          "wt": 57,
          "al": "",
          "bnc": 27,
          "rtgCh": -2,
          "l2": {
            "days": 95,
            "card": "71",
            "pos": 8,
            "odds": "20",
            "btl": 7.25,
            "lto": 12,
            "distM": 1400,
            "rtg": 29,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "17",
            "pos": 11,
            "odds": "30",
            "btl": 33.5,
            "lto": "###",
            "distM": 1400,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "83/5",
          "rank": 8,
          "speed": 13.47,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 12,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 11,
          "draw": 3,
          "name": "ZANELE",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Vivek G",
          "age": "3y dkb f",
          "wt": 57,
          "al": "",
          "bnc": 27,
          "rtgCh": null,
          "l2": {
            "days": 354,
            "card": "37",
            "pos": 6,
            "odds": "9/2",
            "btl": 9.75,
            "lto": 11,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "17",
            "pos": 2,
            "odds": "12",
            "btl": 2.75,
            "lto": 25,
            "distM": 1400,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "19/5",
          "rank": 2,
          "speed": 12.02,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 25,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 12,
          "draw": 12,
          "name": "SABI SANDS",
          "filly": true,
          "trainer": "Imtiaz A Sait",
          "jockey": "Antony Raj S",
          "age": "3y b f",
          "wt": 56.5,
          "al": "",
          "bnc": 26,
          "rtgCh": -1,
          "l2": {
            "days": 25,
            "card": "164",
            "pos": 8,
            "odds": "12",
            "btl": 7.25,
            "lto": 13,
            "distM": 1200,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "17",
            "pos": 3,
            "odds": "15",
            "btl": 7,
            "lto": 13,
            "distM": 1400,
            "rtg": 26,
            "cls": "Class 4",
            "wt": 56.5
          },
          "nty": null,
          "open": null,
          "tissue": "149/10",
          "rank": 7,
          "speed": 12.22,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 13,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 4,
        "plc": 11,
        "upset": 1,
        "lto": [
          4,
          11,
          1,
          3
        ],
        "hcpRtg": [
          4,
          11,
          1,
          3
        ],
        "speed": [
          4,
          11,
          12,
          1
        ]
      }
    },
    {
      "no": 4,
      "official": 18,
      "name": "The P. B. Avasia Plate",
      "class": "Class 2 / Horses Rated 60 to 86 (40 to 59 eligible)",
      "dist": "1100m",
      "distM": 1100,
      "time": "03:30 PM",
      "timeCode": "3.30",
      "code": "11mC2",
      "field": 6,
      "runners": [
        {
          "cloth": 1,
          "draw": 6,
          "name": "FOXY",
          "filly": true,
          "trainer": "Behram Cama",
          "jockey": "Dario Vargiu",
          "age": "4y b f",
          "wt": 59,
          "al": "",
          "bnc": 82,
          "rtgCh": 11,
          "l2": {
            "days": 61,
            "card": "119",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1000,
            "rtg": 82,
            "cls": "Class 2",
            "wt": 60
          },
          "l1": {
            "days": 0,
            "card": "18",
            "pos": 3,
            "odds": "17",
            "btl": 1.25,
            "lto": 87,
            "distM": 1100,
            "rtg": 82,
            "cls": "Class 2",
            "wt": 59
          },
          "nty": 8,
          "open": null,
          "tissue": "1/4",
          "rank": 1,
          "speed": 11.68,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 87,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 5,
          "name": "MERLET",
          "filly": true,
          "trainer": "S Waheed",
          "jockey": "Vishal",
          "age": "4y b f",
          "wt": 55.5,
          "al": "2.5",
          "bnc": 75,
          "rtgCh": -8,
          "l2": {
            "days": 40,
            "card": "143",
            "pos": 5,
            "odds": "12",
            "btl": 11.75,
            "lto": 61,
            "distM": 1200,
            "rtg": 78,
            "cls": "Class 2",
            "wt": 58
          },
          "l1": {
            "days": 0,
            "card": "18",
            "pos": 6,
            "odds": "60",
            "btl": 12,
            "lto": 54,
            "distM": 1100,
            "rtg": 75,
            "cls": "Class 2",
            "wt": 55.5
          },
          "nty": null,
          "open": null,
          "tissue": "96/5",
          "rank": 3,
          "speed": 12.32,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 59,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -2.5
        },
        {
          "cloth": 3,
          "draw": 4,
          "name": "TYRANNUS",
          "filly": false,
          "trainer": "Imtiaz A Sait",
          "jockey": "Neeraj Rawal",
          "age": "4y b g",
          "wt": 53,
          "al": "",
          "bnc": 70,
          "rtgCh": -2,
          "l2": {
            "days": 35,
            "card": "152",
            "pos": 5,
            "odds": "12",
            "btl": 6.25,
            "lto": 60,
            "distM": 1400,
            "rtg": 72,
            "cls": "Class 2",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "18",
            "pos": 5,
            "odds": "40",
            "btl": 8.75,
            "lto": 50,
            "distM": 1100,
            "rtg": 70,
            "cls": "Class 2",
            "wt": 53
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.12,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 50,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 1,
          "name": "NEUTRALIST",
          "filly": false,
          "trainer": "Aman Hussain",
          "jockey": "S Siddharth",
          "age": "4y ch c",
          "wt": 52,
          "al": "3.5",
          "bnc": 68,
          "rtgCh": 2,
          "l2": {
            "days": 49,
            "card": "140",
            "pos": 2,
            "odds": "18/10",
            "btl": 2.5,
            "lto": 71,
            "distM": 1200,
            "rtg": 66,
            "cls": "Class 3",
            "wt": 60
          },
          "l1": {
            "days": 0,
            "card": "18",
            "pos": 1,
            "odds": "12",
            "btl": 0,
            "lto": 68,
            "distM": 1100,
            "rtg": 68,
            "cls": "Class 2",
            "wt": 52
          },
          "nty": 7,
          "open": null,
          "tissue": "31/10",
          "rank": 2,
          "speed": 11.6,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 75,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -3.5
        },
        {
          "cloth": 5,
          "draw": 3,
          "name": "GUNFIRE",
          "filly": true,
          "trainer": "M Narredu",
          "jockey": "N S Parmar",
          "age": "3y ch f",
          "wt": 51.5,
          "al": "",
          "bnc": 67,
          "rtgCh": 10,
          "l2": {
            "days": 61,
            "card": "119",
            "pos": 1,
            "odds": "9/2",
            "btl": 0,
            "lto": 57,
            "distM": 1000,
            "rtg": 57,
            "cls": "Class 2",
            "wt": 49
          },
          "l1": {
            "days": 0,
            "card": "18",
            "pos": 4,
            "odds": "9",
            "btl": 4,
            "lto": 53,
            "distM": 1100,
            "rtg": 67,
            "cls": "Class 2",
            "wt": 51.5
          },
          "nty": 4,
          "open": 8,
          "tissue": "24/1",
          "rank": 5,
          "speed": 11.84,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 53,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 2,
          "name": "LADY SCARLET",
          "filly": true,
          "trainer": "Adhiraj S Jodha",
          "jockey": "A Sandesh",
          "age": "3y b f",
          "wt": 51.5,
          "al": "",
          "bnc": 67,
          "rtgCh": 1,
          "l2": {
            "days": 53,
            "card": "134",
            "pos": 1,
            "odds": "32/100",
            "btl": 0,
            "lto": 66,
            "distM": 1200,
            "rtg": 66,
            "cls": "For Horses",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "18",
            "pos": 2,
            "odds": null,
            "btl": 1.25,
            "lto": 58,
            "distM": 1100,
            "rtg": 67,
            "cls": "Class 2",
            "wt": 51.5
          },
          "nty": 0.27,
          "open": 2.7,
          "tissue": "171/8",
          "rank": 4,
          "speed": 11.68,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 58,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 1,
        "plc": 4,
        "upset": 2,
        "lto": [
          1,
          4,
          6,
          2
        ],
        "hcpRtg": [
          1,
          4,
          2,
          6
        ],
        "speed": [
          4,
          1,
          6,
          5
        ]
      }
    },
    {
      "no": 5,
      "official": 19,
      "name": "The Sir Jamsetjee Jeejeebhoy (vi Bart) Trophy",
      "class": "Maiden / For Horses 2 years old Only (No allowance can be claimed)",
      "dist": "1200m",
      "distM": 1200,
      "time": "04:00 PM",
      "timeCode": "4.00",
      "code": "12mMDN",
      "field": 9,
      "runners": [
        {
          "cloth": 1,
          "draw": 9,
          "name": "ASTONIUS",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "Dario Vargiu",
          "age": "2y dkb c",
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
            "card": "19",
            "pos": 7,
            "odds": "12",
            "btl": 19,
            "lto": -8,
            "distM": 1200,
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
          "hcp": -8,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 1,
          "name": "COSMIC DASH",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "P Trevor",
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
            "card": "19",
            "pos": 6,
            "odds": "10",
            "btl": 13.25,
            "lto": 4,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": 8,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.67,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 4,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 5,
          "name": "ENTITLED",
          "filly": false,
          "trainer": "M Narredu",
          "jockey": "Yash Narredu",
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
          "nty": 0.85,
          "open": 0.85,
          "tissue": "24/1",
          "rank": 7,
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
          "cloth": 4,
          "draw": 2,
          "name": "MONTALVO",
          "filly": false,
          "trainer": "P Shroff",
          "jockey": "Vivek G",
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
            "card": "19",
            "pos": 2,
            "odds": "5",
            "btl": 1.5,
            "lto": 27,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": 3,
          "open": 4.5,
          "tissue": "15/8",
          "rank": 2,
          "speed": 12.03,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 27,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 8,
          "name": "PUNJAB REGIMENT",
          "filly": false,
          "trainer": "S Waheed",
          "jockey": "Bhawani Singh",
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
            "card": "19",
            "pos": 8,
            "odds": "20",
            "btl": 21.75,
            "lto": "###",
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 13.14,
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
          "cloth": 6,
          "draw": 7,
          "name": "LOTUS",
          "filly": true,
          "trainer": "Adhiraj S Jodha",
          "jockey": "A Sandesh",
          "age": "2y dkb f",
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
            "card": "19",
            "pos": 1,
            "odds": "7/2",
            "btl": 0,
            "lto": 30,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": 4,
          "open": 4.5,
          "tissue": "11/10",
          "rank": 1,
          "speed": 11.95,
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
          "draw": 6,
          "name": "MAGICO",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Kirtish Bhagat",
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
            "card": "19",
            "pos": 4,
            "odds": "15",
            "btl": 8.75,
            "lto": 13,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "21/2",
          "rank": 4,
          "speed": 12.42,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 13,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 3,
          "name": "SUNSNOW",
          "filly": true,
          "trainer": "Dallas Todywalla",
          "jockey": "Sam James",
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
            "card": "19",
            "pos": 3,
            "odds": "20",
            "btl": 5,
            "lto": 20,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "19/4",
          "rank": 3,
          "speed": 12.22,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 20,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 9,
          "draw": 4,
          "name": "VIRGINIA FALLS",
          "filly": true,
          "trainer": "Dallas Todywalla",
          "jockey": "Neeraj Rawal",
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
            "card": "19",
            "pos": 5,
            "odds": "20",
            "btl": 12,
            "lto": 6,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "89/4",
          "rank": 5,
          "speed": 12.6,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 6,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 6,
        "plc": 4,
        "upset": 8,
        "lto": [
          6,
          4,
          8,
          7
        ],
        "hcpRtg": [
          6,
          4,
          8,
          7
        ],
        "speed": [
          6,
          4,
          8,
          7
        ]
      }
    },
    {
      "no": 6,
      "official": 20,
      "name": "The Behram A. Engineer Salver",
      "class": "Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
      "dist": "1600m",
      "distM": 1600,
      "time": "04:30 PM",
      "timeCode": "4.30",
      "code": "16mC4",
      "field": 11,
      "runners": [
        {
          "cloth": 1,
          "draw": 10,
          "name": "RAMBLER",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "H Zeeshan",
          "age": "9y b g",
          "wt": 60.5,
          "al": "",
          "bnc": 45,
          "rtgCh": -4,
          "l2": {
            "days": 25,
            "card": "165",
            "pos": 6,
            "odds": "20",
            "btl": 6.25,
            "lto": 43,
            "distM": 1600,
            "rtg": 45,
            "cls": "Class 4",
            "wt": 60.5
          },
          "l1": {
            "days": 0,
            "card": "20",
            "pos": 9,
            "odds": "25",
            "btl": 12.25,
            "lto": 27,
            "distM": 1600,
            "rtg": 45,
            "cls": "Class 4",
            "wt": 60.5
          },
          "nty": null,
          "open": null,
          "tissue": "105/8",
          "rank": 4,
          "speed": 12.65,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 27,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 11,
          "name": "ENRICH",
          "filly": false,
          "trainer": "M Narredu",
          "jockey": "Yash Narredu",
          "age": "3y ch c",
          "wt": 60,
          "al": "",
          "bnc": 44,
          "rtgCh": -1,
          "l2": {
            "days": 95,
            "card": "73",
            "pos": 6,
            "odds": "18/10",
            "btl": 8,
            "lto": 35,
            "distM": 2000,
            "rtg": 45,
            "cls": "Class 4",
            "wt": 60
          },
          "l1": {
            "days": 0,
            "card": "20",
            "pos": 1,
            "odds": "17/10",
            "btl": 0,
            "lto": 44,
            "distM": 1600,
            "rtg": 44,
            "cls": "Class 4",
            "wt": 60
          },
          "nty": 1.4,
          "open": 1.7,
          "tissue": "8/5",
          "rank": 1,
          "speed": 12.14,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 44,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 6,
          "name": "LOOKING LIKE A WOW",
          "filly": false,
          "trainer": "Subhag Singh",
          "jockey": "Avinash Paswan",
          "age": "5y b h",
          "wt": 58.5,
          "al": "5",
          "bnc": 41,
          "rtgCh": 2,
          "l2": {
            "days": 25,
            "card": "165",
            "pos": 2,
            "odds": "6",
            "btl": 3,
            "lto": 38,
            "distM": 1600,
            "rtg": 39,
            "cls": "Class 4",
            "wt": 57.5
          },
          "l1": {
            "days": 0,
            "card": "20",
            "pos": 5,
            "odds": "12",
            "btl": 6.25,
            "lto": 34,
            "distM": 1600,
            "rtg": 41,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": null,
          "open": null,
          "tissue": "8/5",
          "rank": 2,
          "speed": 12.4,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 44,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 4,
          "draw": 3,
          "name": "REMARKABLE",
          "filly": false,
          "trainer": "Altamash A Ahmed",
          "jockey": "Antony Raj S",
          "age": "3y b c",
          "wt": 58,
          "al": "",
          "bnc": 40,
          "rtgCh": 8,
          "l2": {
            "days": 117,
            "card": "37",
            "pos": 1,
            "odds": "15/10",
            "btl": 0,
            "lto": 32,
            "distM": 1400,
            "rtg": 32,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "20",
            "pos": 2,
            "odds": "7/2",
            "btl": 3,
            "lto": 40,
            "distM": 1600,
            "rtg": 40,
            "cls": "Class 4",
            "wt": 58
          },
          "nty": 3.5,
          "open": 3.5,
          "tissue": "23/8",
          "rank": 3,
          "speed": 12.26,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 40,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 2,
          "name": "BEYOND STARS",
          "filly": false,
          "trainer": "S Waheed",
          "jockey": "S Mosin",
          "age": "5y b g",
          "wt": 55.5,
          "al": "",
          "bnc": 35,
          "rtgCh": -1,
          "l2": {
            "days": 35,
            "card": "157",
            "pos": 7,
            "odds": "10",
            "btl": 5,
            "lto": 29,
            "distM": 1400,
            "rtg": 36,
            "cls": "Class 4",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "20",
            "pos": 10,
            "odds": "20",
            "btl": 17.75,
            "lto": -11,
            "distM": 1600,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 55.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.88,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": -11,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 7,
          "name": "GIANT GOLD",
          "filly": true,
          "trainer": "Shazaan Shah",
          "jockey": "S Siddharth",
          "age": "4y b f",
          "wt": 55.5,
          "al": "3.5",
          "bnc": 35,
          "rtgCh": -1,
          "l2": {
            "days": 25,
            "card": "165",
            "pos": 8,
            "odds": "9",
            "btl": 7.75,
            "lto": 18,
            "distM": 1600,
            "rtg": 36,
            "cls": "Class 4",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "20",
            "pos": 6,
            "odds": "12",
            "btl": 6.25,
            "lto": 20,
            "distM": 1600,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 55.5
          },
          "nty": null,
          "open": null,
          "tissue": "105/8",
          "rank": 5,
          "speed": 12.4,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 27,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -3.5
        },
        {
          "cloth": 7,
          "draw": 5,
          "name": "LION HEART",
          "filly": false,
          "trainer": "Dallas Todywalla",
          "jockey": "A Sandesh",
          "age": "3y dkb c",
          "wt": 52.5,
          "al": "",
          "bnc": 29,
          "rtgCh": -2,
          "l2": {
            "days": 95,
            "card": "72",
            "pos": 7,
            "odds": "10",
            "btl": 5.75,
            "lto": 14,
            "distM": 1600,
            "rtg": 31,
            "cls": "Class 4",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "20",
            "pos": 4,
            "odds": "7/2",
            "btl": 6.25,
            "lto": 6,
            "distM": 1600,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 52.5
          },
          "nty": 3.5,
          "open": 6,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.4,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 6,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 1,
          "name": "LEGADEMA",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Neeraj Rawal",
          "age": "3y b f",
          "wt": 52,
          "al": "",
          "bnc": 28,
          "rtgCh": -1,
          "l2": {
            "days": 89,
            "card": "80",
            "pos": 4,
            "odds": "1",
            "btl": 15.5,
            "lto": -23,
            "distM": 2000,
            "rtg": 29,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "20",
            "pos": 3,
            "odds": "13/4",
            "btl": 4.5,
            "lto": 8,
            "distM": 1600,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 52
          },
          "nty": 3.5,
          "open": 6,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.33,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 8,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 9,
          "draw": 8,
          "name": "STATE EXPRESS",
          "filly": true,
          "trainer": "Hosidar Daji",
          "jockey": "K Nazil",
          "age": "3y b f",
          "wt": 51.5,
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
            "days": 0,
            "card": "20",
            "pos": 11,
            "odds": "25",
            "btl": 69.75,
            "lto": "###",
            "distM": 1600,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 51.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 11,
          "speed": 15.02,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": null,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": null
        },
        {
          "cloth": 10,
          "draw": 4,
          "name": "ROSSETTI",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "P P Dhebe",
          "age": "3y b f",
          "wt": 51,
          "al": "",
          "bnc": 26,
          "rtgCh": -1,
          "l2": {
            "days": 11,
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
            "days": 0,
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
          "rank": 9,
          "speed": 12.56,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": -11,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 11,
          "draw": 9,
          "name": "AEGEAN SEA",
          "filly": false,
          "trainer": "Imtiaz A Sait",
          "jockey": "N S Parmar",
          "age": "3y dkb g",
          "wt": 50,
          "al": "",
          "bnc": 24,
          "rtgCh": 0,
          "l2": {
            "days": 25,
            "card": "165",
            "pos": 4,
            "odds": "20",
            "btl": 3.5,
            "lto": 1,
            "distM": 1600,
            "rtg": 24,
            "cls": "Class 4",
            "wt": 50
          },
          "l1": {
            "days": 0,
            "card": "20",
            "pos": 8,
            "odds": "9",
            "btl": 10.75,
            "lto": -18,
            "distM": 1600,
            "rtg": 24,
            "cls": "Class 4",
            "wt": 50
          },
          "nty": 6,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 12.59,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": -18,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 2,
        "plc": 3,
        "upset": 4,
        "lto": [
          2,
          4,
          3,
          1
        ],
        "hcpRtg": [
          2,
          3,
          4,
          1
        ],
        "speed": [
          2,
          4,
          8,
          3
        ]
      }
    },
    {
      "no": 7,
      "official": 21,
      "name": "The Noble Opinion Plate",
      "class": "Class 5 / Horses Rated 1 to 26, For Horses 4 years old and over",
      "dist": "1200m",
      "distM": 1200,
      "time": "05:00 PM",
      "timeCode": "5.00",
      "code": "12mC5",
      "field": 8,
      "runners": [
        {
          "cloth": 1,
          "draw": 2,
          "name": "BELIEVE",
          "filly": false,
          "trainer": "S Waheed",
          "jockey": "Bhawani Singh",
          "age": "6y b g",
          "wt": 59,
          "al": "",
          "bnc": 26,
          "rtgCh": -3,
          "l2": {
            "days": 25,
            "card": "159",
            "pos": 11,
            "odds": "20",
            "btl": 16,
            "lto": -6,
            "distM": 1200,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 53.5
          },
          "l1": {
            "days": 0,
            "card": "21",
            "pos": 6,
            "odds": "4",
            "btl": 8.5,
            "lto": 21,
            "distM": 1200,
            "rtg": 26,
            "cls": "Class 5",
            "wt": 59
          },
          "nty": 1.8,
          "open": 3.25,
          "tissue": "33/5",
          "rank": 2,
          "speed": 12.48,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 21,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 5,
          "name": "ELOQUENT",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "A Sandesh",
          "age": "6y dkb g",
          "wt": 59,
          "al": "",
          "bnc": 26,
          "rtgCh": 1,
          "l2": {
            "days": 11,
            "card": "1",
            "pos": 2,
            "odds": "15/2",
            "btl": 0.5,
            "lto": 33,
            "distM": 1000,
            "rtg": 25,
            "cls": "Class 5",
            "wt": 58.5
          },
          "l1": {
            "days": 0,
            "card": "21",
            "pos": 2,
            "odds": "80/100",
            "btl": 0.75,
            "lto": 37,
            "distM": 1200,
            "rtg": 26,
            "cls": "Class 5",
            "wt": 59
          },
          "nty": 1.3,
          "open": 1.1,
          "tissue": "1/2",
          "rank": 1,
          "speed": 12.06,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 37,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 8,
          "name": "PHANTASMIQUE",
          "filly": true,
          "trainer": "Narendra Lagad",
          "jockey": "J Chinoy",
          "age": "4y ch f",
          "wt": 59,
          "al": "",
          "bnc": 26,
          "rtgCh": -2,
          "l2": {
            "days": 25,
            "card": "162",
            "pos": 11,
            "odds": "20",
            "btl": 20.5,
            "lto": "###",
            "distM": 1200,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 53
          },
          "l1": {
            "days": 0,
            "card": "21",
            "pos": 8,
            "odds": "20",
            "btl": 10.75,
            "lto": 17,
            "distM": 1200,
            "rtg": 26,
            "cls": "Class 5",
            "wt": 59
          },
          "nty": null,
          "open": null,
          "tissue": "83/8",
          "rank": 5,
          "speed": 12.6,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 17,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 3,
          "name": "COMMANCHERO",
          "filly": false,
          "trainer": "Dallas Todywalla",
          "jockey": "S Mosin",
          "age": "4y ch g",
          "wt": 58,
          "al": "",
          "bnc": 24,
          "rtgCh": -1,
          "l2": {
            "days": 35,
            "card": "156",
            "pos": 7,
            "odds": "13/4",
            "btl": 9.75,
            "lto": 22,
            "distM": 1100,
            "rtg": 25,
            "cls": "Class 5",
            "wt": 61
          },
          "l1": {
            "days": 0,
            "card": "21",
            "pos": 5,
            "odds": "22",
            "btl": 7.5,
            "lto": 19,
            "distM": 1200,
            "rtg": 24,
            "cls": "Class 5",
            "wt": 58
          },
          "nty": null,
          "open": null,
          "tissue": "83/10",
          "rank": 4,
          "speed": 12.42,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 19,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 1,
          "name": "MILA",
          "filly": true,
          "trainer": "Nazak Chenoy",
          "jockey": "T S Jodha",
          "age": "6y b m",
          "wt": 56.5,
          "al": "",
          "bnc": 21,
          "rtgCh": -5,
          "l2": {
            "days": 40,
            "card": "150",
            "pos": 5,
            "odds": "7/2",
            "btl": 3.75,
            "lto": 32,
            "distM": 1400,
            "rtg": 24,
            "cls": "Class 5",
            "wt": 60
          },
          "l1": {
            "days": 0,
            "card": "21",
            "pos": 1,
            "odds": "9/2",
            "btl": 0,
            "lto": 21,
            "distM": 1200,
            "rtg": 21,
            "cls": "Class 5",
            "wt": 56.5
          },
          "nty": 3.5,
          "open": 3.25,
          "tissue": "33/5",
          "rank": 3,
          "speed": 12.02,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 21,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 4,
          "name": "PRECIOSO",
          "filly": false,
          "trainer": "Nazak Chenoy",
          "jockey": "C S Jodha",
          "age": "7y gr g",
          "wt": 54.5,
          "al": "",
          "bnc": 17,
          "rtgCh": -5,
          "l2": {
            "days": 40,
            "card": "150",
            "pos": 4,
            "odds": "15",
            "btl": 3.75,
            "lto": 21,
            "distM": 1400,
            "rtg": 19,
            "cls": "Class 5",
            "wt": 57.5
          },
          "l1": {
            "days": 0,
            "card": "21",
            "pos": 3,
            "odds": "10",
            "btl": 3.25,
            "lto": 14,
            "distM": 1200,
            "rtg": 17,
            "cls": "Class 5",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "143/10",
          "rank": 6,
          "speed": 12.19,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 14,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 7,
          "name": "RED MERLOT",
          "filly": false,
          "trainer": "Narendra Lagad",
          "jockey": "Neeraj Rawal",
          "age": "8y b g",
          "wt": 52.5,
          "al": "",
          "bnc": 13,
          "rtgCh": -3,
          "l2": {
            "days": 49,
            "card": "142",
            "pos": 7,
            "odds": "8",
            "btl": 9,
            "lto": 1,
            "distM": 1200,
            "rtg": 16,
            "cls": "Class 5",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "21",
            "pos": 4,
            "odds": "10",
            "btl": 6.75,
            "lto": -1,
            "distM": 1200,
            "rtg": 13,
            "cls": "Class 5",
            "wt": 52.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.38,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": -1,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 6,
          "name": "LIGHTNING BLAZE",
          "filly": true,
          "trainer": "Narendra Lagad",
          "jockey": "N Bhosale",
          "age": "7y b m",
          "wt": 49,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": 11,
            "card": "1",
            "pos": 6,
            "odds": "30",
            "btl": 6.5,
            "lto": 3,
            "distM": 1000,
            "rtg": null,
            "cls": "Class 5",
            "wt": 49
          },
          "l1": {
            "days": 0,
            "card": "21",
            "pos": 7,
            "odds": "30",
            "btl": 8.5,
            "lto": -5,
            "distM": 1200,
            "rtg": null,
            "cls": "Class 5",
            "wt": 49
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.48,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": -5,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 2
        }
      ],
      "picks": {
        "win": 2,
        "plc": 1,
        "upset": 5,
        "lto": [
          2,
          1,
          5,
          4
        ],
        "hcpRtg": [
          2,
          1,
          5,
          4
        ],
        "speed": [
          5,
          2,
          6,
          7
        ]
      }
    }
  ]
};

export const NIGHT = {
  "banner": "RWITC MUMBAI",
  "title": "NIGHT / MORNING / OPENING ODDS",
  "version": "AUTO",
  "when": "10-12-2026 - MUM - THURSDAY - 7 CARD",
  "source": "IndiaRace odds page: Night Odds, Morning Odds and Opening Odds, converted to the same to-1 scale.",
  "note": "Green is a positive night call (two shortest), red is a fade (two longest), yellow is a watch. Morning and opening fill when IndiaRace posts them. After the race, Morning falls back to official SP.",
  "odds": {
    "1": [
      {
        "cloth": 1,
        "night": 6,
        "morning": null,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 2,
        "night": 1.3,
        "morning": null,
        "opening": 1.8,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": 2.75,
        "morning": null,
        "opening": 3,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 2.75,
        "morning": null,
        "opening": 4,
        "call": "watch"
      },
      {
        "cloth": 8,
        "night": null,
        "morning": null,
        "opening": 8,
        "call": "neg"
      }
    ],
    "2": [
      {
        "cloth": 3,
        "night": 7,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 4,
        "night": 0.9,
        "morning": null,
        "opening": 1.7,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 1.3,
        "morning": null,
        "opening": 1.2,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": 5,
        "morning": null,
        "opening": null,
        "call": "neg"
      }
    ],
    "3": [
      {
        "cloth": 1,
        "night": 5,
        "morning": null,
        "opening": 7,
        "call": "watch"
      },
      {
        "cloth": 3,
        "night": 1.8,
        "morning": null,
        "opening": 2.75,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": 2.75,
        "morning": null,
        "opening": 2.75,
        "call": "watch"
      },
      {
        "cloth": 5,
        "night": 7,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 6,
        "night": 2,
        "morning": null,
        "opening": 3.25,
        "call": "pos"
      },
      {
        "cloth": 9,
        "night": 5,
        "morning": null,
        "opening": null,
        "call": "neg"
      }
    ],
    "4": [
      {
        "cloth": 1,
        "night": 8,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 4,
        "night": 7,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 5,
        "night": 4,
        "morning": null,
        "opening": 8,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": 0.27,
        "morning": null,
        "opening": 2.7,
        "call": "pos"
      }
    ],
    "5": [
      {
        "cloth": 2,
        "night": null,
        "morning": null,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 3,
        "night": 0.85,
        "morning": null,
        "opening": 0.85,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": 3,
        "morning": null,
        "opening": 4.5,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": 4,
        "morning": null,
        "opening": 4.5,
        "call": "neg"
      }
    ],
    "6": [
      {
        "cloth": 2,
        "night": 1.4,
        "morning": null,
        "opening": 1.7,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": 3.5,
        "morning": null,
        "opening": 3.5,
        "call": "pos"
      },
      {
        "cloth": 7,
        "night": 3.5,
        "morning": null,
        "opening": 6,
        "call": "watch"
      },
      {
        "cloth": 8,
        "night": 3.5,
        "morning": null,
        "opening": 6,
        "call": "neg"
      },
      {
        "cloth": 11,
        "night": 6,
        "morning": null,
        "opening": null,
        "call": "neg"
      }
    ],
    "7": [
      {
        "cloth": 1,
        "night": 1.8,
        "morning": null,
        "opening": 3.25,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": 1.3,
        "morning": null,
        "opening": 1.1,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 3.5,
        "morning": null,
        "opening": 3.25,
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
    11
  ]
};
