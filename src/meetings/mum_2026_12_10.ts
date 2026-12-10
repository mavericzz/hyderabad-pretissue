import type { Race } from "../data.ts";
import type { SheetMeeting } from "../lto.ts";

export const MEETING = {
  "venue": "MUMBAI (MUM)",
  "date": "Thursday 10 December 2026",
  "first": "02:00 PM",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 10 Dec 26.",
  "going": "Mumbai turf. Auto-built from the IndiaRace card; going is not independently verified.",
  "dayBest": "NEUTRALIST",
  "dayBestRace": 4,
  "nextBest": "EXUMA",
  "longshot": "GUNFIRE",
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
        "last5": "5-5-7-5-1-.",
        "tissue": "3/2",
        "rank": 2,
        "verdict": "Last: 29 Nov 26 MUM 1000M 1/7 beaten won at 10 off 18, 55kg. 11 days out. 5kg claim. HCP 36. Latest work 20 Nov PUN: House Of Lords (App), Red Merlot (Avinash), 1-04 800/51, 600/38 Pair moved freely",
        "similar": "Nearest trip: 29 Nov 26 MUM 1000M Class 5, 1/7 beaten 0 vs HOUSE OF LORDS.",
        "form": [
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
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "5",
            "field": "10",
            "beaten": "3.25L",
            "wt": "59.5",
            "odds": "5",
            "winner": "SHE'S A TEASER"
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
        "last5": "11-7-4-5-5-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 29 Nov 26 MUM 1200M 5/7 beaten 7.5 at 25 off 28, 52kg. 11 days out. HCP 7.",
        "similar": "Nearest trip: 29 Nov 26 MUM 1200M Class 4, 5/7 beaten 7.5 vs ORGANISED CHAOS.",
        "form": [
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
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "7",
            "field": "8",
            "beaten": "16.75L",
            "wt": "55",
            "odds": "20",
            "winner": "INVINCIBLE FORCE"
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
        "last5": "6-6-4-12-6-.",
        "tissue": "24/1",
        "rank": 4,
        "verdict": "Last: 31 Oct 26 PUN 1200M 6/10 beaten 6.5 at 20 off 28, 53kg. 40 days out. HCP 11. Latest work 30 Nov MUM: New Yorker (Avinash) 1-03 800/49, 600/36 Extended",
        "similar": "Nearest trip: 31 Oct 26 PUN 1200M Class 4, 6/10 beaten 6.5 vs SNOW GIRL.",
        "form": [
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
          },
          {
            "date": "26 Feb 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "8",
            "beaten": "6.75L",
            "wt": "54.5",
            "odds": "20",
            "winner": "CINDERELLA'S DREAM"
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
        "last5": "13-6-5-4-3-.",
        "tissue": "7/8",
        "rank": 1,
        "verdict": "Last: 05 Nov 26 PUN 1100M 3/8 beaten 2 at 7 off 23, 60kg. 35 days out. 3.5kg claim. HCP 39.",
        "similar": "Nearest trip: 05 Nov 26 PUN 1100M Class 5, 3/8 beaten 2 vs FLASHMAN.",
        "form": [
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
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "6",
            "field": "10",
            "beaten": "6.25L",
            "wt": "54",
            "odds": "20",
            "winner": "SPOTLIGHT"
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
        "last5": "10-3-4-7-3-.",
        "tissue": "37/8",
        "rank": 3,
        "verdict": "Last: 29 Nov 26 MUM 1000M 3/7 beaten 0.5 at 11/2 off 22, 57kg. 11 days out. HCP 28. Latest work 01 Oct PUN: Loyal Lover (J.Chinoy), Majestic Warrior (Avinash), 49 600 37, Pair extended & moved together.",
        "similar": "Nearest trip: 29 Nov 26 MUM 1000M Class 5, 3/7 beaten 0.5 vs HOUSE OF LORDS.",
        "form": [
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
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "3",
            "field": "8",
            "beaten": "2.5L",
            "wt": "52",
            "odds": "20",
            "winner": "TRANQUILA"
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
        "last5": "11-10-7-8-9-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 22 Oct 26 PUN 1200M 9/10 beaten 11.75 at 20 off 22, 57.5kg. 49 days out. HCP 8. Latest work 22 Nov PUN: Adonis (S.J. Sunil) 53 600/39 Easy",
        "similar": "Nearest trip: 22 Oct 26 PUN 1200M Class 5, 9/10 beaten 11.75 vs FLASHMAN.",
        "form": [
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
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "10",
            "field": "10",
            "beaten": "14.25L",
            "wt": "53",
            "odds": "20",
            "winner": "ENSKY"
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
        "last5": "4-6-6-6-4-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 22 Oct 26 PUN 1200M 4/10 beaten 4.5 at 10 off 9, 51kg. 49 days out. HCP -4. Latest work 07 Dec MUM: Tonto (Parmar), Jetfire (RB), 1-05 800/51, 600/38 Former finished a length ahead",
        "similar": "Nearest trip: 22 Oct 26 PUN 1200M Class 5, 4/10 beaten 4.5 vs FLASHMAN.",
        "form": [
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
          },
          {
            "date": "29 Mar 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "6",
            "field": "8",
            "beaten": "7.25L",
            "wt": "56",
            "odds": "22",
            "winner": "AEON FLUX"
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
        "last5": "5-6-12-7-6-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 05 Nov 26 PUN 1100M 6/8 beaten 5.75 at 20 off ?, 49kg. 35 days out. HCP 2. Latest work 07 Dec MUM: We Still Believe (Mosin), Pyramid (App), 1-10 800/54, 600/39 Pair level",
        "similar": "Nearest trip: 05 Nov 26 PUN 1100M Class 5, 6/8 beaten 5.75 vs FLASHMAN.",
        "form": [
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
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "6",
            "field": "8",
            "beaten": "2.5L",
            "wt": "52",
            "odds": "10",
            "winner": "HOWLIN WOLF"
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
    "tissueNote": "120% book from HCP ranks. Win EXUMA (1).",
    "irPick": "1. SHAANDAAR (5) 2. AGE OF REASON (4) 3. DON JULIO (3)",
    "ourPick": "EXUMA (1)",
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
        "last5": "1-4-5-3-4-.",
        "tissue": "3/10",
        "rank": 1,
        "verdict": "Last: 15 Nov 26 PUN 2000M 4/7 beaten 4.5 at 20 off 63, 60.5kg. 25 days out. HCP 66. Latest work 06 Dec MUM: Luna (D.A.Naik), Exuma (RB), 1-21 1000/1-07, 800/54, 600/41 Former finished 6ls ahead",
        "similar": "Nearest trip: 15 Nov 26 PUN 2000M Class 3, 4/7 beaten 4.5 vs GOLDEN EYE.",
        "form": [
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
          },
          {
            "date": "22 Mar 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 2",
            "pos": "4",
            "field": "4",
            "beaten": "5.75L",
            "wt": "59",
            "odds": "10",
            "winner": "GOLDEN DANCER"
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
        "last5": "4-3-5-4-6-.",
        "tissue": "74/5",
        "rank": 5,
        "verdict": "Last: 15 Nov 26 PUN 2000M 6/7 beaten 11.25 at 12 off 62, 60kg. 25 days out. HCP 41. Latest work 05 Dec MUM: Kimiko (J.Chinoy) 1-05 800/51, 600/37 Worked well",
        "similar": "Nearest trip: 15 Nov 26 PUN 2000M Class 3, 6/7 beaten 11.25 vs GOLDEN EYE.",
        "form": [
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
          },
          {
            "date": "22 Mar 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 2",
            "pos": "3",
            "field": "4",
            "beaten": "4L",
            "wt": "56",
            "odds": "15/4",
            "winner": "GOLDEN DANCER"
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
        "last5": "4-2-3-7-2-.",
        "tissue": "61/8",
        "rank": 3,
        "verdict": "Last: 15 Nov 26 PUN 1400M 2/9 beaten 5 at 9 off 53, 57.5kg. 25 days out. HCP 47. Latest work 06 Dec MUM: Don Julio (Gore) 52 600/38 Moved well",
        "similar": "Nearest trip: 29 Aug 26 PUN 1600M Class 3, 2/6 beaten 1.25 vs SENECA.",
        "form": [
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
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "2",
            "field": "6",
            "beaten": "1.25L",
            "wt": "53.5",
            "odds": "7/2",
            "winner": "SENECA"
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
        "last5": "6-1-3-1-.",
        "tissue": "43/5",
        "rank": 4,
        "verdict": "Last: 02 Oct 26 PUN 2000M 1/6 beaten won at 2.50 off 38, 57.5kg. 69 days out. HCP 46. Latest work 06 Dec MUM: Bee Magical (C.S.Jodha), Age Of Reason (Neeraj), 1-35 1200/1-19, 1000/1-04, 800/51, 600/39 Pair looks fit",
        "similar": "Nearest trip: 02 Oct 26 PUN 2000M Class 4, 1/6 beaten 0 vs AGE OF REASON.",
        "form": [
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
          },
          {
            "date": "30 Mar 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "0",
            "field": "9",
            "beaten": "0L",
            "wt": "54.5",
            "odds": "",
            "winner": "SHAANDAAR"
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
        "last5": "6-1-3-2-.",
        "tissue": "61/10",
        "rank": 2,
        "verdict": "Last: 02 Oct 26 PUN 2000M 2/6 beaten 1.5 at 19/10 off 41, 59kg. 69 days out. HCP 49. Latest work 05 Dec MUM: Shaandaar (Kirtish) 1-23 1000/1-07, 800/53, 600/39 Urged",
        "similar": "Nearest trip: 02 Oct 26 PUN 2000M Class 4, 2/6 beaten 1.5 vs AGE OF REASON.",
        "form": [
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
          },
          {
            "date": "12 Feb 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "6",
            "field": "7",
            "beaten": "11.25L",
            "wt": "56",
            "odds": "10",
            "winner": "ENRICH"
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
        "last5": "7-8-6-1-2-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 15 Nov 26 PUN 2000M 2/7 beaten 2.25 at 15 off 40, 49kg. 25 days out. HCP 13. Latest work 12 Nov PUN: Exotic Star (Mosin), Victorious Omen (App), 52 600 In 38 Former finished 6ls ahead.",
        "similar": "Nearest trip: 15 Nov 26 PUN 2000M Class 3, 2/7 beaten 2.25 vs GOLDEN EYE.",
        "form": [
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
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1800m",
            "cls": "Class 4",
            "pos": "8",
            "field": "9",
            "beaten": "7.5L",
            "wt": "55",
            "odds": "20",
            "winner": "FUNNY BUNNY"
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
        "last5": "4-2-4-4-.",
        "tissue": "17/2",
        "rank": 5,
        "verdict": "Last: 05 Nov 26 PUN 1400M 4/14 beaten 3.75 at 10 off 31, 54.5kg. 35 days out. HCP 21. Latest work 03 Dec MUM: Fire Away (Kaviraj) 40 Easy",
        "similar": "Nearest trip: 05 Nov 26 PUN 1400M Class 4, 4/14 beaten 3.75 vs TOUCH OF MYSTIC.",
        "form": [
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
          },
          {
            "date": "02 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "4",
            "field": "11",
            "beaten": "6.75L",
            "wt": "56",
            "odds": "12",
            "winner": "MAHOGANY"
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
        "last5": "11-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 15 Nov 26 PUN 1200M 11/14 beaten 11.25 at 20 off ?, 56kg. 25 days out. HCP 8. Latest work 30 Nov MUM: Crown Invictus (Nazil) 52 600/37 Good",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Maiden, 11/14 beaten 11.25 vs STYX.",
        "form": [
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
        "last5": "3-.",
        "tissue": "61/10",
        "rank": 4,
        "verdict": "Last: 27 Sep 26 PUN 1200M 3/11 beaten 3.25 at 10 off ?, 56kg. 74 days out. HCP 24. Latest work 07 Dec MUM: Ironheart (Prasad) 53 600/39 Urged",
        "similar": "Nearest trip: 27 Sep 26 PUN 1200M Maiden, 3/11 beaten 3.25 vs BRAVION.",
        "form": [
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
        "last5": "5-.",
        "tissue": "23/8",
        "rank": 1,
        "verdict": "Last: 31 Oct 26 PUN 1400M 5/14 beaten 0 at 7 off ?, 56kg. 40 days out. HCP 30. Latest work 07 Dec MUM: Minimus (Sandesh), Monterey (Ramswarup), 1-07 800/52, 600/39 Pair finished level",
        "similar": "Nearest trip: 31 Oct 26 PUN 1400M Maiden, 5/14 beaten 0 vs MYRINA.",
        "form": [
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
        "last5": "6-2-2-3-3-.",
        "tissue": "66/5",
        "rank": 6,
        "verdict": "Last: 22 Oct 26 PUN 1600M 3/6 beaten 5.5 at 9/4 off 32, 56kg. 49 days out. HCP 17. Latest work 07 Dec MUM: Minimus (Sandesh), Monterey (Ramswarup), 1-07 800/52, 600/39 Pair finished level",
        "similar": "Nearest trip: 22 Oct 26 PUN 1600M Maiden, 3/6 beaten 5.5 vs NEW STAR.",
        "form": [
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
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "2",
            "field": "8",
            "beaten": "0.75L",
            "wt": "56",
            "odds": "9",
            "winner": "AGE OF REASON"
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
        "last5": "-",
        "tissue": "23/8",
        "rank": 2,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 30.",
        "similar": "No race form.",
        "form": [],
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
        "last5": "13-.",
        "tissue": "24/1",
        "rank": 12,
        "verdict": "Last: 15 Nov 26 PUN 1200M 13/14 beaten 25.25 at 20 off ?, 56kg. 25 days out. 5kg claim. Latest work 07 Dec MUM: Theodosius (J.Chinoy) 54 600/41 Easy",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Maiden, 13/14 beaten 25.25 vs QUEEN'S COVENANT.",
        "form": [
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
        "last5": "9-9-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 15 Nov 26 PUN 1200M 9/11 beaten 12 at 20 off 30, 54kg. 25 days out. HCP 4. Latest work 07 Dec MUM: Tonto (Parmar), Jetfire (RB), 1-05 800/51, 600/38 Former finished a length ahead",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Class 4, 9/11 beaten 12 vs RULES.",
        "form": [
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
        "last5": "6-11-6-.",
        "tissue": "17/4",
        "rank": 3,
        "verdict": "Last: 31 Oct 26 PUN 1400M 6/14 beaten 1.25 at 20 off 30, 56kg. 40 days out. HCP 27. Latest work 05 Dec MUM: Romanos (Sam James), Caradoc (Gore), 1-06 800/52, 600/39 Former moved well & finished 2ls ahead",
        "similar": "Nearest trip: 31 Oct 26 PUN 1400M Maiden, 6/14 beaten 1.25 vs MYRINA.",
        "form": [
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
        "last5": "7-4-8-.",
        "tissue": "112/5",
        "rank": 8,
        "verdict": "Last: 06 Sep 26 PUN 1400M 8/8 beaten 7.25 at 20 off 29, 56kg. 95 days out. HCP 12. Latest work 02 Dec MUM: Loyal Lover (RB) 52 600/39 Moved well",
        "similar": "Nearest trip: 06 Sep 26 PUN 1400M Maiden, 8/8 beaten 7.25 vs NORAIAH.",
        "form": [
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
        "last5": "6-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 21 Dec 25 MUM 1200M 6/8 beaten 9.75 at 9/2 off ?, 54.5kg. 354 days out. HCP 11. Latest work 07 Dec MUM: Namiri (Yash), Zanele (Kirtish), 1-25 1000/1-09, 800/54, 600/40 Pair easy",
        "similar": "Nearest trip: 21 Dec 25 MUM 1200M Maiden, 6/8 beaten 9.75 vs ADMIRABLE.",
        "form": [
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
        "last5": "8-8-.",
        "tissue": "101/5",
        "rank": 7,
        "verdict": "Last: 15 Nov 26 PUN 1200M 8/14 beaten 7.25 at 12 off 27, 54.5kg. 25 days out. HCP 13. Latest work 05 Dec MUM: Aegean Sea (App), Sabi Sands (Parmar), 1-03 800/50, 600/38 Pair jumped out well & finished level",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Maiden, 8/14 beaten 7.25 vs STYX.",
        "form": [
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
    "tissueNote": "120% book from HCP ranks. Win NEUTRALIST (4).",
    "irPick": "1. LADY SCARLET (6) 2. GUNFIRE (5) 3. FOXY (1)",
    "ourPick": "NEUTRALIST (4)",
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
        "last5": "1-1-4-1-1-.",
        "tissue": "17/5",
        "rank": 2,
        "verdict": "Last: 10 Oct 26 PUN 1000M 0/7 beaten 0 at ? off 82, 60kg. 61 days out. HCP 71. Latest work 04 Dec MUM: Foxy (Dario Vargiu) 1-02 800/49, 600/37 Impressed",
        "similar": "Nearest trip: 10 Oct 26 PUN 1000M Class 2, 0/7 beaten 0 vs GUNFIRE.",
        "form": [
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
          },
          {
            "date": "12 Feb 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 3",
            "pos": "4",
            "field": "8",
            "beaten": "3L",
            "wt": "56.5",
            "odds": "16/10",
            "winner": "AZURE"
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
        "last5": "1-10-4-11-5-.",
        "tissue": "25/4",
        "rank": 5,
        "verdict": "Last: 31 Oct 26 PUN 1200M 5/6 beaten 11.75 at 12 off 78, 58kg. 40 days out. 2.5kg claim. HCP 66. Latest work 21 Nov PUN: Merlet (Mosin) 1-07 800/51, 600/38 Moved freely",
        "similar": "Nearest trip: 31 Oct 26 PUN 1200M Class 2, 5/6 beaten 11.75 vs DARCY.",
        "form": [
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
          },
          {
            "date": "13 Aug 26",
            "venue": "KOL",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "10",
            "field": "11",
            "beaten": "21.5L",
            "wt": "60",
            "odds": "9",
            "winner": "CIGAR GALAXY"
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
        "last5": "4-1-1-5-5-.",
        "tissue": "49/4",
        "rank": 6,
        "verdict": "Last: 05 Nov 26 PUN 1400M 5/6 beaten 6.25 at 12 off 72, 56kg. 35 days out. HCP 60. Latest work 06 Dec MUM: Tyrannus (J.Chinoy) 1-06 800/53, 600/40 Good jump",
        "similar": "Nearest trip: 05 Nov 26 PUN 1400M Class 2, 5/6 beaten 6.25 vs GIACOMO.",
        "form": [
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
          },
          {
            "date": "24 Jul 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "54.5",
            "odds": "2",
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
        "last5": "1-1-3-9-2-.",
        "tissue": "6/5",
        "rank": 1,
        "verdict": "Last: 22 Oct 26 PUN 1200M 2/8 beaten 2.5 at 18/10 off 66, 60kg. 49 days out. 3.5kg claim. HCP 78. Latest work 07 Dec MUM: Neutralist (Akshay G) 53 600/37 Moved nicely",
        "similar": "Nearest trip: 22 Oct 26 PUN 1200M Class 3, 2/8 beaten 2.5 vs ADMIRABLE.",
        "form": [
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
          },
          {
            "date": "17 Jul 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "0",
            "field": "13",
            "beaten": "0L",
            "wt": "59.5",
            "odds": "",
            "winner": "LADY SCARLET"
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
        "last5": "1-4-1-4-1-.",
        "tissue": "28/5",
        "rank": 3,
        "verdict": "Last: 10 Oct 26 PUN 1000M 1/7 beaten won at 9/2 off 57, 49kg. 61 days out. HCP 67. Latest work 05 Dec MUM: Gunfire (S.J.Sunil) 1-07 800/52, 600/38 Good",
        "similar": "Nearest trip: 10 Oct 26 PUN 1000M Class 2, 1/7 beaten 0 vs GUNFIRE.",
        "form": [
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
          },
          {
            "date": "15 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "4",
            "field": "11",
            "beaten": "5.75L",
            "wt": "57.5",
            "odds": "5",
            "winner": "RAMBO"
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
        "last5": "1-2-1-2-1-.",
        "tissue": "28/5",
        "rank": 4,
        "verdict": "Last: 18 Oct 26 PUN 1200M 1/4 beaten won at 32/100 off 66, 57kg. 53 days out. HCP 67. Latest work 06 Dec MUM: Lady Scarlet (Ramswarup) 50 600/36 Worked well",
        "similar": "Nearest trip: 18 Oct 26 PUN 1200M For Horses, 1/4 beaten 0 vs LADY SCARLET.",
        "form": [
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
          },
          {
            "date": "22 Feb 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "2",
            "field": "9",
            "beaten": "1.25L",
            "wt": "54.5",
            "odds": "9",
            "winner": "MARGARETTA"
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
    "tissueNote": "120% book from HCP ranks. Win ASTONIUS (1).",
    "irPick": "1. ENTITLED (3) 2. MONTALVO (4) 3. LOTUS (6)",
    "ourPick": "ASTONIUS (1)",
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
        "last5": "-",
        "tissue": "13/2",
        "rank": 1,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 0.",
        "similar": "No race form.",
        "form": [],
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
        "last5": "-",
        "tissue": "13/2",
        "rank": 2,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 0.",
        "similar": "No race form.",
        "form": [],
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
        "tissue": "13/2",
        "rank": 3,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 0.",
        "similar": "No race form.",
        "form": [],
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
        "last5": "-",
        "tissue": "13/2",
        "rank": 4,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 0.",
        "similar": "No race form.",
        "form": [],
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
        "last5": "-",
        "tissue": "13/2",
        "rank": 5,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 0.",
        "similar": "No race form.",
        "form": [],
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
        "last5": "-",
        "tissue": "13/2",
        "rank": 6,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 0.",
        "similar": "No race form.",
        "form": [],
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
        "last5": "-",
        "tissue": "13/2",
        "rank": 7,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 0.",
        "similar": "No race form.",
        "form": [],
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
        "last5": "-",
        "tissue": "13/2",
        "rank": 8,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 0.",
        "similar": "No race form.",
        "form": [],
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
        "last5": "-",
        "tissue": "13/2",
        "rank": 9,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 0.",
        "similar": "No race form.",
        "form": [],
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
    "tissueNote": "120% book from HCP ranks. Win LOOKING LIKE A WOW (3).",
    "irPick": "1. LEGADEMA (8) 2. ENRICH (2) 3. REMARKABLE (4)",
    "ourPick": "LOOKING LIKE A WOW (3)",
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
        "last5": "6-11-4-4-6-.",
        "tissue": "14/5",
        "rank": 2,
        "verdict": "Last: 15 Nov 26 PUN 1600M 6/15 beaten 6.25 at 20 off 45, 60.5kg. 25 days out. HCP 43. Latest work 07 Nov PUN: Rambler (Zeeshan) 56 600 In 41 Moved freely.",
        "similar": "Nearest trip: 15 Nov 26 PUN 1600M Class 4, 6/15 beaten 6.25 vs RAINBOW CONNECTION.",
        "form": [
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
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "11",
            "field": "13",
            "beaten": "18L",
            "wt": "54",
            "odds": "20",
            "winner": "SKANDHA"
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
        "last5": "1-7-2-4-6-.",
        "tissue": "37/5",
        "rank": 4,
        "verdict": "Last: 06 Sep 26 PUN 2000M 6/8 beaten 8 at 18/10 off 45, 60kg. 95 days out. HCP 35. Latest work 07 Dec MUM: Enrich (Yash) 1-07 800/53, 600/39 Moved well",
        "similar": "Nearest trip: 08 Aug 26 PUN 1600M Class 4, 4/12 beaten 5 vs VORTEX.",
        "form": [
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
          },
          {
            "date": "22 Feb 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "7",
            "field": "9",
            "beaten": "8.5L",
            "wt": "56",
            "odds": "10",
            "winner": "MARGARETTA"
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
        "last5": "7-5-5-4-2-.",
        "tissue": "13/10",
        "rank": 1,
        "verdict": "Last: 15 Nov 26 PUN 1600M 2/15 beaten 3 at 6 off 39, 57.5kg. 25 days out. 5kg claim. HCP 48. Latest work 11 Aug PUN: Land Of Plenty (App), Looking Like A Wow (Ramswarup), 1-22 1000 1-07, 800 52, 600 40, Former urged & finished ahead.",
        "similar": "Nearest trip: 15 Nov 26 PUN 1600M Class 4, 2/15 beaten 3 vs RAINBOW CONNECTION.",
        "form": [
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
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1800m",
            "cls": "Class 4",
            "pos": "5",
            "field": "9",
            "beaten": "4.75L",
            "wt": "60",
            "odds": "8",
            "winner": "FUNNY BUNNY"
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
        "last5": "2-1-.",
        "tissue": "41/10",
        "rank": 3,
        "verdict": "Last: 15 Aug 26 PUN 1400M 1/8 beaten won at 15/10 off 32, 56kg. 117 days out. HCP 40. Latest work 12 Nov PUN: Remarkable (App) 1-8 800 In 52 600 In 39 Easy.",
        "similar": "Nearest trip: 15 Aug 26 PUN 1400M Maiden, 1/8 beaten 0 vs REMARKABLE.",
        "form": [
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
        "last5": "4-2-7-1-7-.",
        "tissue": "115/8",
        "rank": 5,
        "verdict": "Last: 05 Nov 26 PUN 1400M 7/14 beaten 5 at 10 off 36, 57kg. 35 days out. HCP 29. Latest work 22 Nov PUN: Beyond Stars (Nazil) 1-19 1000/1-04, 800/50, 600/38 Moved well",
        "similar": "Nearest trip: 05 Nov 26 PUN 1400M Class 4, 7/14 beaten 5 vs TOUCH OF MYSTIC.",
        "form": [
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
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "2",
            "field": "8",
            "beaten": "0.5L",
            "wt": "61",
            "odds": "5",
            "winner": "GOLDEN HEART"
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
        "last5": "7-5-5-1-8-.",
        "tissue": "219/10",
        "rank": 7,
        "verdict": "Last: 15 Nov 26 PUN 1600M 8/15 beaten 7.75 at 9 off 36, 56kg. 25 days out. 3.5kg claim. HCP 25. Latest work 05 Dec MUM: Sacred Flash (Mosin), Giant Gold (Aditya), 1-36 1200/1-20, 1000/1-05, 800/53, 600/40 Former moved well & finished 6ls ahead",
        "similar": "Nearest trip: 15 Nov 26 PUN 1600M Class 4, 8/15 beaten 7.75 vs RAINBOW CONNECTION.",
        "form": [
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
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "5",
            "field": "12",
            "beaten": "5L",
            "wt": "54.5",
            "odds": "20",
            "winner": "VORTEX"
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
        "last5": "5-2-7-5-7-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 06 Sep 26 PUN 1600M 7/12 beaten 5.75 at 10 off 31, 54.5kg. 95 days out. HCP 14. Latest work 02 Dec MUM: Lion Heart (Gore) 1-04 800/50, 600/37 Good",
        "similar": "Nearest trip: 06 Sep 26 PUN 1600M Class 4, 7/12 beaten 5.75 vs ABHYANKAR.",
        "form": [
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
          },
          {
            "date": "08 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "2",
            "field": "10",
            "beaten": "6L",
            "wt": "56",
            "odds": "12",
            "winner": "ZAYYAN"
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
        "last5": "7-3-3-4-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 12 Sep 26 PUN 2000M 4/8 beaten 15.5 at 1 off 29, 54.5kg. 89 days out. HCP -23. Latest work 07 Dec MUM: Britannia (Vivek G), Legadema (Ajinkya), 1-11 800/56, 600/42 Pair easy",
        "similar": "Nearest trip: 22 Aug 26 PUN 1600M Class 4, 3/10 beaten 1.5 vs FLOYD.",
        "form": [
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
          },
          {
            "date": "12 Feb 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "7",
            "field": "7",
            "beaten": "12.5L",
            "wt": "54.5",
            "odds": "25",
            "winner": "ENRICH"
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
        "last5": "-",
        "tissue": "71/4",
        "rank": 6,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 27.",
        "similar": "No race form.",
        "form": [],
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
        "last5": "14-10-6-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 29 Nov 26 MUM 1200M 6/7 beaten 9.25 at 20 off 27, 51.5kg. 11 days out. HCP 2. Latest work 26 Nov MUM: Rossetti (Ajinkya) 56 600/41 Easy",
        "similar": "Nearest trip: 31 Oct 26 PUN 1400M Maiden, 14/14 beaten 9.75 vs MYRINA.",
        "form": [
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
        "last5": "8-12-6-5-4-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 15 Nov 26 PUN 1600M 4/15 beaten 3.5 at 20 off 24, 50kg. 25 days out. HCP 1. Latest work 05 Dec MUM: Aegean Sea (App), Sabi Sands (Parmar), 1-03 800/50, 600/38 Pair jumped out well & finished level",
        "similar": "Nearest trip: 15 Nov 26 PUN 1600M Class 4, 4/15 beaten 3.5 vs RAINBOW CONNECTION.",
        "form": [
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
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "12",
            "field": "12",
            "beaten": "24.75L",
            "wt": "53.5",
            "odds": "20",
            "winner": "ABHYANKAR"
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
        "last5": "8-4-3-6-11-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 15 Nov 26 PUN 1200M 11/11 beaten 16 at 20 off 29, 53.5kg. 25 days out. HCP -6. Latest work 12 Nov PUN: Believe (App) 52 600 In 39 Urged.",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Class 4, 11/11 beaten 16 vs ZEPHYR.",
        "form": [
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
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "11",
            "beaten": "5.25L",
            "wt": "55.5",
            "odds": "9",
            "winner": "RIZZ"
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
        "last5": "9-11-5-8-2-.",
        "tissue": "5/4",
        "rank": 1,
        "verdict": "Last: 29 Nov 26 MUM 1000M 2/7 beaten 0.5 at 15/2 off 25, 58.5kg. 11 days out. HCP 33.",
        "similar": "Nearest trip: 29 Nov 26 MUM 1000M Class 5, 2/7 beaten 0.5 vs HOUSE OF LORDS.",
        "form": [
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
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "11",
            "field": "11",
            "beaten": "22L",
            "wt": "56",
            "odds": "20",
            "winner": "CRIMSON PIRATE"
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
        "last5": "2-1-5-9-11-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 15 Nov 26 PUN 1200M 11/11 beaten 20.5 at 20 off 28, 53kg. 25 days out. HCP 4. Latest work 02 Dec MUM: Phantasmique (J. Chinoy) 55 600/41 Easy",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Class 4, 11/11 beaten 20.5 vs RULES.",
        "form": [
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
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "60",
            "odds": "12/10",
            "winner": "PHANTASMIQUE"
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
        "last5": "12-2-9-6-7-.",
        "tissue": "23/4",
        "rank": 3,
        "verdict": "Last: 05 Nov 26 PUN 1100M 7/8 beaten 9.75 at 13/4 off 25, 61kg. 35 days out. HCP 22. Latest work 07 Dec MUM: Commanchero (Gore) 57 600/41 Easy",
        "similar": "Nearest trip: 05 Nov 26 PUN 1100M Class 5, 7/8 beaten 9.75 vs FLASHMAN.",
        "form": [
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
          },
          {
            "date": "12 Feb 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "2",
            "field": "14",
            "beaten": "1.75L",
            "wt": "51",
            "odds": "20",
            "winner": "SKANDHA"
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
        "last5": "4-4-3-6-5-.",
        "tissue": "3/2",
        "rank": 2,
        "verdict": "Last: 31 Oct 26 PUN 1400M 5/8 beaten 3.75 at 7/2 off 24, 60kg. 40 days out. HCP 32. Latest work 26 Oct PUN: Mila (Omkar) 57 600 42, Easy",
        "similar": "Nearest trip: 31 Oct 26 PUN 1400M Class 5, 5/8 beaten 3.75 vs LICKETY SPLIT.",
        "form": [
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
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "14",
            "beaten": "4.25L",
            "wt": "51",
            "odds": "7/2",
            "winner": "SPOTLIGHT"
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
        "last5": "2-8-8-7-4-.",
        "tissue": "13/2",
        "rank": 4,
        "verdict": "Last: 31 Oct 26 PUN 1400M 4/8 beaten 3.75 at 15 off 19, 57.5kg. 40 days out. HCP 21. Latest work 26 Oct PUN: Precioso (Omkar) 41 Easy",
        "similar": "Nearest trip: 31 Oct 26 PUN 1400M Class 5, 4/8 beaten 3.75 vs LICKETY SPLIT.",
        "form": [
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
          },
          {
            "date": "22 Mar 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "13",
            "beaten": "5.25L",
            "wt": "50",
            "odds": "10",
            "winner": "HEAVEN'S RHYTHM"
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
        "last5": "9-9-5-3-7-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 22 Oct 26 PUN 1200M 7/10 beaten 9 at 8 off 16, 54.5kg. 49 days out. HCP 1. Latest work 07 Dec MUM: Red Merlot (Avinash) 53 600/39 Easy",
        "similar": "Nearest trip: 22 Oct 26 PUN 1200M Class 5, 7/10 beaten 9 vs FLASHMAN.",
        "form": [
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
          },
          {
            "date": "17 Jul 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "9",
            "field": "10",
            "beaten": "10L",
            "wt": "51.5",
            "odds": "20",
            "winner": "SILVER STRIKE"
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
        "last5": "9-5-6-6-6-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 29 Nov 26 MUM 1000M 6/7 beaten 6.5 at 30 off ?, 49kg. 11 days out. HCP 3.",
        "similar": "Nearest trip: 29 Nov 26 MUM 1000M Class 5, 6/7 beaten 6.5 vs HOUSE OF LORDS.",
        "form": [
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
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "5",
            "field": "8",
            "beaten": "1.75L",
            "wt": "49.5",
            "odds": "20",
            "winner": "HOWLIN WOLF"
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
            "days": 49,
            "card": "138",
            "pos": 5,
            "odds": "10",
            "btl": 4.75,
            "lto": 17,
            "distM": 1000,
            "rtg": 19,
            "cls": "Class 5",
            "wt": 56.5
          },
          "l1": {
            "days": 11,
            "card": "1",
            "pos": 1,
            "odds": "10",
            "btl": 0,
            "lto": 26,
            "distM": 1000,
            "rtg": 18,
            "cls": "Class 5",
            "wt": 55
          },
          "nty": 6,
          "open": null,
          "tissue": "3/2",
          "rank": 2,
          "speed": 11.98,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 5,
          "cls": "Class 5",
          "hcp": 36,
          "dp": 2,
          "days": 11,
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
            "days": 40,
            "card": "145",
            "pos": 5,
            "odds": "20",
            "btl": 6.5,
            "lto": 15,
            "distM": 1200,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 54
          },
          "l1": {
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
          "nty": 1.3,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.21,
          "track": 85,
          "distDelta": 200,
          "wtDelta": 7.5,
          "cls": "Class 4",
          "hcp": 7,
          "dp": 2,
          "days": 11,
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
            "days": 61,
            "card": "118",
            "pos": 12,
            "odds": "20",
            "btl": 11,
            "lto": 8,
            "distM": 1100,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 54
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 4,
          "speed": 11.93,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 6.5,
          "cls": "Class 4",
          "hcp": 11,
          "dp": 6,
          "days": 40,
          "tone": "plain",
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
            "days": 61,
            "card": "115",
            "pos": 4,
            "odds": "20",
            "btl": 5,
            "lto": 13,
            "distM": 1000,
            "rtg": 26,
            "cls": "Class 4",
            "wt": 52
          },
          "l1": {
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
          "nty": 2.75,
          "open": null,
          "tissue": "7/8",
          "rank": 1,
          "speed": 11.98,
          "track": 70,
          "distDelta": 100,
          "wtDelta": -1.5,
          "cls": "Class 5",
          "hcp": 39,
          "dp": 5,
          "days": 35,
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
            "days": 25,
            "card": "159",
            "pos": 7,
            "odds": "15",
            "btl": 8,
            "lto": 2,
            "distM": 1200,
            "rtg": 25,
            "cls": "Class 4",
            "wt": 51.5
          },
          "l1": {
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
          "nty": 2.75,
          "open": null,
          "tissue": "37/8",
          "rank": 3,
          "speed": 12.02,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 1,
          "cls": "Class 5",
          "hcp": 28,
          "dp": 2,
          "days": 11,
          "tone": "pick",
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
            "days": 60,
            "card": "128",
            "pos": 8,
            "odds": "15",
            "btl": 23.75,
            "lto": "###",
            "distM": 1200,
            "rtg": 24,
            "cls": "Class 5",
            "wt": 60.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.45,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -0.5,
          "cls": "Class 5",
          "hcp": 8,
          "dp": 7,
          "days": 49,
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
            "days": 88,
            "card": "82",
            "pos": 6,
            "odds": "10",
            "btl": 3.25,
            "lto": 9,
            "distM": 1200,
            "rtg": 12,
            "cls": "Class 5",
            "wt": 54.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.04,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -1,
          "cls": "Class 5",
          "hcp": -4,
          "dp": 7,
          "days": 49,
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
            "days": 60,
            "card": "128",
            "pos": 7,
            "odds": "20",
            "btl": 19.75,
            "lto": -44,
            "distM": 1200,
            "rtg": 2,
            "cls": "Class 5",
            "wt": 49.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.2,
          "track": 70,
          "distDelta": 100,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 2,
          "dp": 5,
          "days": 35,
          "tone": "plain",
          "hcpKg": 2
        }
      ],
      "picks": {
        "win": 4,
        "plc": 1,
        "upset": 5,
        "lto": [
          4,
          5,
          1,
          3
        ],
        "hcpRtg": [
          4,
          1,
          5,
          3
        ],
        "speed": [
          3,
          1,
          4,
          5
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
            "days": 53,
            "card": "130",
            "pos": 3,
            "odds": "20",
            "btl": 11,
            "lto": 26,
            "distM": 2000,
            "rtg": 66,
            "cls": "Class 2",
            "wt": 54
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "3/10",
          "rank": 1,
          "speed": 12.61,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -0.5,
          "cls": "Class 3",
          "hcp": 66,
          "dp": 4,
          "days": 25,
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
            "days": 89,
            "card": "74",
            "pos": 4,
            "odds": "12",
            "btl": 10.75,
            "lto": 41,
            "distM": 1800,
            "rtg": 63,
            "cls": "Class 3",
            "wt": 58.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "74/5",
          "rank": 5,
          "speed": 12.83,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -1.5,
          "cls": "Class 3",
          "hcp": 41,
          "dp": 4,
          "days": 25,
          "tone": "plain",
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
            "days": 35,
            "card": "154",
            "pos": 7,
            "odds": "15",
            "btl": 5,
            "lto": 49,
            "distM": 1000,
            "rtg": 54,
            "cls": "Class 3",
            "wt": 57
          },
          "l1": {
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
          "nty": 7,
          "open": null,
          "tissue": "61/8",
          "rank": 3,
          "speed": 12.27,
          "track": 70,
          "distDelta": -400,
          "wtDelta": -1,
          "cls": "Class 3",
          "hcp": 47,
          "dp": 4,
          "days": 25,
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
            "days": 95,
            "card": "73",
            "pos": 3,
            "odds": "2",
            "btl": 3,
            "lto": 30,
            "distM": 2000,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 56
          },
          "l1": {
            "days": 69,
            "card": "113",
            "pos": 1,
            "odds": "2.50",
            "btl": 0,
            "lto": 46,
            "distM": 2000,
            "rtg": 38,
            "cls": "Class 4",
            "wt": 57.5
          },
          "nty": 0.9,
          "open": null,
          "tissue": "43/5",
          "rank": 4,
          "speed": 12.61,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -5.5,
          "cls": "Class 4",
          "hcp": 46,
          "dp": 10,
          "days": 69,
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
            "days": 124,
            "card": "29",
            "pos": 3,
            "odds": "7",
            "btl": 5,
            "lto": 42,
            "distM": 1600,
            "rtg": 42,
            "cls": "Class 4",
            "wt": 60
          },
          "l1": {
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
          "nty": 1.3,
          "open": null,
          "tissue": "61/10",
          "rank": 2,
          "speed": 12.66,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -8.5,
          "cls": "Class 4",
          "hcp": 49,
          "dp": 10,
          "days": 69,
          "tone": "pick",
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
            "days": 40,
            "card": "147",
            "pos": 1,
            "odds": "12",
            "btl": 0,
            "lto": 30,
            "distM": 2400,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 54
          },
          "l1": {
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
          "nty": 5,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.53,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 1,
          "cls": "Class 3",
          "hcp": 13,
          "dp": 4,
          "days": 25,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 1,
        "plc": 5,
        "upset": 3,
        "lto": [
          1,
          5,
          3,
          4
        ],
        "hcpRtg": [
          1,
          5,
          3,
          4
        ],
        "speed": [
          3,
          6,
          1,
          4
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
            "days": 69,
            "card": "108",
            "pos": 4,
            "odds": "5",
            "btl": 7,
            "lto": 13,
            "distM": 1600,
            "rtg": 32,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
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
          "nty": 5,
          "open": null,
          "tissue": "17/2",
          "rank": 5,
          "speed": 12.39,
          "track": 50,
          "distDelta": 0,
          "wtDelta": 4.5,
          "cls": "Class 4",
          "hcp": 21,
          "dp": 5,
          "days": 35,
          "tone": "plain",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 12.24,
          "track": 50,
          "distDelta": -200,
          "wtDelta": 2.5,
          "cls": "Maiden",
          "hcp": 8,
          "dp": 4,
          "days": 25,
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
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
          "nty": 1.8,
          "open": null,
          "tissue": "61/10",
          "rank": 4,
          "speed": 11.72,
          "track": 50,
          "distDelta": -200,
          "wtDelta": 2.5,
          "cls": "Maiden",
          "hcp": 24,
          "dp": 11,
          "days": 74,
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
            "days": 60,
            "card": "123",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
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
          "nty": 2.75,
          "open": null,
          "tissue": "23/8",
          "rank": 1,
          "speed": 12.37,
          "track": 50,
          "distDelta": 0,
          "wtDelta": 2.5,
          "cls": "Maiden",
          "hcp": 30,
          "dp": 6,
          "days": 40,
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
            "days": 69,
            "card": "113",
            "pos": 3,
            "odds": "4",
            "btl": 3.75,
            "lto": 18,
            "distM": 2000,
            "rtg": 32,
            "cls": "Class 4",
            "wt": 54.5
          },
          "l1": {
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
          "nty": 7,
          "open": null,
          "tissue": "66/5",
          "rank": 6,
          "speed": 12.64,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 2.5,
          "cls": "Maiden",
          "hcp": 17,
          "dp": 7,
          "days": 49,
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": 2,
          "open": null,
          "tissue": "23/8",
          "rank": 2,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Maiden",
          "hcp": 30,
          "dp": null,
          "days": null,
          "tone": "pick",
          "hcpKg": 0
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 12,
          "speed": 12.88,
          "track": 50,
          "distDelta": -200,
          "wtDelta": 2.5,
          "cls": "Maiden",
          "hcp": null,
          "dp": 4,
          "days": 25,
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
            "days": 74,
            "card": "103",
            "pos": 9,
            "odds": "12",
            "btl": 11.25,
            "lto": 8,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 11,
          "speed": 12.1,
          "track": 50,
          "distDelta": -200,
          "wtDelta": 4,
          "cls": "Class 4",
          "hcp": 4,
          "dp": 4,
          "days": 25,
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
            "days": 256,
            "card": "175",
            "pos": 11,
            "odds": "15",
            "btl": 13.75,
            "lto": -4,
            "distM": 1400,
            "rtg": null,
            "cls": "For Horses",
            "wt": 54
          },
          "l1": {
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
          "nty": 5,
          "open": null,
          "tissue": "17/4",
          "rank": 3,
          "speed": 12.43,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 1.5,
          "cls": "Maiden",
          "hcp": 27,
          "dp": 6,
          "days": 40,
          "tone": "pick",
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
            "days": 117,
            "card": "37",
            "pos": 4,
            "odds": "20",
            "btl": 8.25,
            "lto": 11,
            "distM": 1400,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "112/5",
          "rank": 8,
          "speed": 12.68,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 1,
          "cls": "Maiden",
          "hcp": 12,
          "dp": 14,
          "days": 95,
          "tone": "risk",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 12.35,
          "track": 85,
          "distDelta": -200,
          "wtDelta": 2.5,
          "cls": "Maiden",
          "hcp": 11,
          "dp": 51,
          "days": 354,
          "tone": "risk",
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
            "days": 130,
            "card": "18",
            "pos": 8,
            "odds": "15",
            "btl": 13,
            "lto": 4,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "101/5",
          "rank": 7,
          "speed": 12.02,
          "track": 50,
          "distDelta": -200,
          "wtDelta": 2,
          "cls": "Maiden",
          "hcp": 13,
          "dp": 4,
          "days": 25,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 4,
        "plc": 6,
        "upset": 9,
        "lto": [
          4,
          9,
          3,
          1
        ],
        "hcpRtg": [
          4,
          6,
          9,
          3
        ],
        "speed": [
          3,
          12,
          8,
          2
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
            "days": 117,
            "card": "35",
            "pos": 1,
            "odds": "11/10",
            "btl": 0,
            "lto": 71,
            "distM": 1000,
            "rtg": 71,
            "cls": "Class 2",
            "wt": 55
          },
          "l1": {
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
          "nty": 8,
          "open": null,
          "tissue": "17/5",
          "rank": 2,
          "speed": null,
          "track": 70,
          "distDelta": -100,
          "wtDelta": -1,
          "cls": "Class 2",
          "hcp": 71,
          "dp": 9,
          "days": 61,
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
            "days": 85,
            "card": "45",
            "pos": 11,
            "odds": "9",
            "btl": 30.75,
            "lto": "###",
            "distM": 1400,
            "rtg": 83,
            "cls": "Class 2",
            "wt": 61
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "25/4",
          "rank": 5,
          "speed": 12.06,
          "track": 50,
          "distDelta": 100,
          "wtDelta": -2.5,
          "cls": "Class 2",
          "hcp": 66,
          "dp": 6,
          "days": 40,
          "tone": "plain",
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
            "days": 60,
            "card": "127",
            "pos": 5,
            "odds": "5",
            "btl": 11.5,
            "lto": 50,
            "distM": 1400,
            "rtg": 73,
            "cls": "Class 2",
            "wt": 56.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "49/4",
          "rank": 6,
          "speed": 12.41,
          "track": 70,
          "distDelta": 300,
          "wtDelta": -3,
          "cls": "Class 2",
          "hcp": 60,
          "dp": 5,
          "days": 35,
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
            "days": 116,
            "card": "48",
            "pos": 9,
            "odds": "11/10",
            "btl": 19.75,
            "lto": 13,
            "distM": 1400,
            "rtg": 66,
            "cls": "Class 2",
            "wt": 52
          },
          "l1": {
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
          "nty": 7,
          "open": null,
          "tissue": "6/5",
          "rank": 1,
          "speed": 11.5,
          "track": 70,
          "distDelta": 100,
          "wtDelta": -8,
          "cls": "Class 3",
          "hcp": 78,
          "dp": 7,
          "days": 49,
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
            "days": 103,
            "card": "61",
            "pos": 4,
            "odds": "11/10",
            "btl": 3.75,
            "lto": 57,
            "distM": 1000,
            "rtg": 57,
            "cls": "Class 3",
            "wt": 59
          },
          "l1": {
            "days": 61,
            "card": "119",
            "pos": 1,
            "odds": "9/2",
            "btl": 0,
            "lto": 67,
            "distM": 1000,
            "rtg": 57,
            "cls": "Class 2",
            "wt": 49
          },
          "nty": 4,
          "open": null,
          "tissue": "28/5",
          "rank": 3,
          "speed": 11.43,
          "track": 70,
          "distDelta": -100,
          "wtDelta": 2.5,
          "cls": "Class 2",
          "hcp": 67,
          "dp": 9,
          "days": 61,
          "tone": "pick",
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
            "days": 116,
            "card": "47",
            "pos": 2,
            "odds": "18/10",
            "btl": 1.25,
            "lto": 68,
            "distM": 1400,
            "rtg": 66,
            "cls": "Term Race",
            "wt": 57
          },
          "l1": {
            "days": 53,
            "card": "134",
            "pos": 1,
            "odds": "32/100",
            "btl": 0,
            "lto": 67,
            "distM": 1200,
            "rtg": 66,
            "cls": "For Horses",
            "wt": 57
          },
          "nty": 0.27,
          "open": null,
          "tissue": "28/5",
          "rank": 4,
          "speed": 11.3,
          "track": 70,
          "distDelta": 100,
          "wtDelta": -5.5,
          "cls": "For Horses",
          "hcp": 67,
          "dp": 8,
          "days": 53,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 4,
        "plc": 1,
        "upset": 5,
        "lto": [
          4,
          5,
          6,
          2
        ],
        "hcpRtg": [
          4,
          1,
          5,
          6
        ],
        "speed": [
          6,
          5,
          4,
          2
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "13/2",
          "rank": 1,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Maiden",
          "hcp": 0,
          "dp": null,
          "days": null,
          "tone": "pick",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "13/2",
          "rank": 2,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Maiden",
          "hcp": 0,
          "dp": null,
          "days": null,
          "tone": "pick",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": 0.85,
          "open": null,
          "tissue": "13/2",
          "rank": 3,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Maiden",
          "hcp": 0,
          "dp": null,
          "days": null,
          "tone": "pick",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": 3,
          "open": null,
          "tissue": "13/2",
          "rank": 4,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Maiden",
          "hcp": 0,
          "dp": null,
          "days": null,
          "tone": "plain",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "13/2",
          "rank": 5,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Maiden",
          "hcp": 0,
          "dp": null,
          "days": null,
          "tone": "plain",
          "hcpKg": 0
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": 4,
          "open": null,
          "tissue": "13/2",
          "rank": 6,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Maiden",
          "hcp": 0,
          "dp": null,
          "days": null,
          "tone": "plain",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "13/2",
          "rank": 7,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Maiden",
          "hcp": 0,
          "dp": null,
          "days": null,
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "13/2",
          "rank": 8,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Maiden",
          "hcp": 0,
          "dp": null,
          "days": null,
          "tone": "plain",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "13/2",
          "rank": 9,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Maiden",
          "hcp": 0,
          "dp": null,
          "days": null,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 1,
        "plc": 2,
        "upset": 3,
        "lto": [],
        "hcpRtg": [
          1,
          2,
          3,
          4
        ],
        "speed": []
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
            "days": 53,
            "card": "135",
            "pos": 4,
            "odds": "20",
            "btl": 8,
            "lto": 24,
            "distM": 1400,
            "rtg": 47,
            "cls": "Class 3",
            "wt": 53
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "14/5",
          "rank": 2,
          "speed": 12.65,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 43,
          "dp": 4,
          "days": 25,
          "tone": "pick",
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
            "days": 124,
            "card": "29",
            "pos": 4,
            "odds": "9/10",
            "btl": 5,
            "lto": 49,
            "distM": 1600,
            "rtg": 45,
            "cls": "Class 4",
            "wt": 61.5
          },
          "l1": {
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
          "nty": 1.4,
          "open": null,
          "tissue": "37/5",
          "rank": 4,
          "speed": 12.91,
          "track": 70,
          "distDelta": 400,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 35,
          "dp": 14,
          "days": 95,
          "tone": "risk",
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
            "days": 40,
            "card": "149",
            "pos": 4,
            "odds": "12",
            "btl": 4.75,
            "lto": 14,
            "distM": 1600,
            "rtg": 41,
            "cls": "Class 3",
            "wt": 49.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "13/10",
          "rank": 1,
          "speed": 12.51,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 1,
          "cls": "Class 4",
          "hcp": 48,
          "dp": 4,
          "days": 25,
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
            "days": 264,
            "card": "161",
            "pos": 2,
            "odds": "20",
            "btl": 7.25,
            "lto": 13,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 117,
            "card": "37",
            "pos": 1,
            "odds": "15/10",
            "btl": 0,
            "lto": 40,
            "distM": 1400,
            "rtg": 32,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": 3.5,
          "open": null,
          "tissue": "41/10",
          "rank": 3,
          "speed": 12.34,
          "track": 70,
          "distDelta": -200,
          "wtDelta": 2,
          "cls": "Maiden",
          "hcp": 40,
          "dp": 17,
          "days": 117,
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
            "days": 53,
            "card": "129",
            "pos": 1,
            "odds": "8/10",
            "btl": 0,
            "lto": 26,
            "distM": 1600,
            "rtg": 26,
            "cls": "Class 5",
            "wt": 60.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "115/8",
          "rank": 5,
          "speed": 12.46,
          "track": 70,
          "distDelta": -200,
          "wtDelta": -1.5,
          "cls": "Class 4",
          "hcp": 29,
          "dp": 5,
          "days": 35,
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
            "days": 69,
            "card": "112",
            "pos": 1,
            "odds": "10",
            "btl": 0,
            "lto": 28,
            "distM": 1600,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 51
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "219/10",
          "rank": 7,
          "speed": 12.72,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -0.5,
          "cls": "Class 4",
          "hcp": 25,
          "dp": 4,
          "days": 25,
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
            "days": 124,
            "card": "32",
            "pos": 5,
            "odds": "12",
            "btl": 12,
            "lto": 1,
            "distM": 1600,
            "rtg": 33,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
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
          "nty": 3.5,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.76,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -2,
          "cls": "Class 4",
          "hcp": 14,
          "dp": 14,
          "days": 95,
          "tone": "risk",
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
            "days": 110,
            "card": "56",
            "pos": 3,
            "odds": "11/10",
            "btl": 1.5,
            "lto": 17,
            "distM": 1600,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 52.5
          },
          "l1": {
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
          "nty": 3.5,
          "open": null,
          "tissue": "24/1",
          "rank": 11,
          "speed": 13.06,
          "track": 70,
          "distDelta": 400,
          "wtDelta": -2.5,
          "cls": "Maiden",
          "hcp": -23,
          "dp": 13,
          "days": 89,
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "71/4",
          "rank": 6,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Class 4",
          "hcp": 27,
          "dp": null,
          "days": null,
          "tone": "plain",
          "hcpKg": 0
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
            "days": 25,
            "card": "160",
            "pos": 10,
            "odds": "15",
            "btl": 13.75,
            "lto": 3,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 12.3,
          "track": 85,
          "distDelta": -400,
          "wtDelta": -0.5,
          "cls": "Class 4",
          "hcp": 2,
          "dp": 2,
          "days": 11,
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
            "days": 49,
            "card": "141",
            "pos": 5,
            "odds": "20",
            "btl": 9.5,
            "lto": -5,
            "distM": 1400,
            "rtg": 26,
            "cls": "Class 4",
            "wt": 51
          },
          "l1": {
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
          "nty": 6,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 12.54,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 1,
          "dp": 4,
          "days": 25,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 3,
        "plc": 1,
        "upset": 4,
        "lto": [
          1,
          4,
          3,
          2
        ],
        "hcpRtg": [
          3,
          1,
          4,
          2
        ],
        "speed": [
          10,
          4,
          5,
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
            "days": 40,
            "card": "148",
            "pos": 6,
            "odds": "20",
            "btl": 6.25,
            "lto": 18,
            "distM": 1200,
            "rtg": 31,
            "cls": "Class 4",
            "wt": 54.5
          },
          "l1": {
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
          "nty": 1.8,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.44,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 5.5,
          "cls": "Class 4",
          "hcp": -6,
          "dp": 4,
          "days": 25,
          "tone": "plain",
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
            "days": 35,
            "card": "157",
            "pos": 8,
            "odds": "20",
            "btl": 5,
            "lto": 10,
            "distM": 1400,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 52.5
          },
          "l1": {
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
          "nty": 1.3,
          "open": null,
          "tissue": "5/4",
          "rank": 1,
          "speed": 12.01,
          "track": 85,
          "distDelta": -200,
          "wtDelta": 0.5,
          "cls": "Class 5",
          "hcp": 33,
          "dp": 2,
          "days": 11,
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
            "days": 40,
            "card": "148",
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.56,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 6,
          "cls": "Class 4",
          "hcp": 4,
          "dp": 4,
          "days": 25,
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
            "days": 53,
            "card": "132",
            "pos": 6,
            "odds": "20",
            "btl": 13.25,
            "lto": 3,
            "distM": 1200,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 56
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "23/4",
          "rank": 3,
          "speed": 12.44,
          "track": 70,
          "distDelta": -100,
          "wtDelta": -3,
          "cls": "Class 5",
          "hcp": 22,
          "dp": 5,
          "days": 35,
          "tone": "pick",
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
            "days": 69,
            "card": "107",
            "pos": 6,
            "odds": "7/2",
            "btl": 4,
            "lto": 37,
            "distM": 1400,
            "rtg": 26,
            "cls": "Class 5",
            "wt": 61.5
          },
          "l1": {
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
          "nty": 3.5,
          "open": null,
          "tissue": "3/2",
          "rank": 2,
          "speed": 12.6,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -3.5,
          "cls": "Class 5",
          "hcp": 32,
          "dp": 6,
          "days": 40,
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
            "days": 110,
            "card": "50",
            "pos": 7,
            "odds": "12",
            "btl": 10.25,
            "lto": 11,
            "distM": 1400,
            "rtg": 22,
            "cls": "Class 5",
            "wt": 58.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "13/2",
          "rank": 4,
          "speed": 12.6,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -3,
          "cls": "Class 5",
          "hcp": 21,
          "dp": 6,
          "days": 40,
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
            "days": 60,
            "card": "128",
            "pos": 3,
            "odds": "10",
            "btl": 9.25,
            "lto": 7,
            "distM": 1200,
            "rtg": 17,
            "cls": "Class 5",
            "wt": 57
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.3,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -2,
          "cls": "Class 5",
          "hcp": 1,
          "dp": 7,
          "days": 49,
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
            "days": 49,
            "card": "138",
            "pos": 6,
            "odds": "20",
            "btl": 4.75,
            "lto": 5,
            "distM": 1000,
            "rtg": null,
            "cls": "Class 5",
            "wt": 49
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.43,
          "track": 85,
          "distDelta": -200,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 3,
          "dp": 2,
          "days": 11,
          "tone": "plain",
          "hcpKg": 2
        }
      ],
      "picks": {
        "win": 2,
        "plc": 5,
        "upset": 4,
        "lto": [
          2,
          5,
          4,
          6
        ],
        "hcpRtg": [
          2,
          5,
          4,
          6
        ],
        "speed": [
          2,
          7,
          8,
          1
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
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 2,
        "night": 1.3,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": 2.75,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 2.75,
        "morning": null,
        "opening": null,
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
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 1.3,
        "morning": null,
        "opening": null,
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
        "opening": null,
        "call": "watch"
      },
      {
        "cloth": 3,
        "night": 1.8,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": 2.75,
        "morning": null,
        "opening": null,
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
        "opening": null,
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
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": 0.27,
        "morning": null,
        "opening": null,
        "call": "pos"
      }
    ],
    "5": [
      {
        "cloth": 3,
        "night": 0.85,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": 3,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": 4,
        "morning": null,
        "opening": null,
        "call": "neg"
      }
    ],
    "6": [
      {
        "cloth": 2,
        "night": 1.4,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": 3.5,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 7,
        "night": 3.5,
        "morning": null,
        "opening": null,
        "call": "watch"
      },
      {
        "cloth": 8,
        "night": 3.5,
        "morning": null,
        "opening": null,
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
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": 1.3,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 3.5,
        "morning": null,
        "opening": null,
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
