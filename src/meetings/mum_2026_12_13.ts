import type { Race } from "../data.ts";
import type { SheetMeeting } from "../lto.ts";

export const MEETING = {
  "venue": "MUMBAI (MUM)",
  "date": "Sunday 13 December 2026",
  "first": "02:30 PM",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 13 Dec 26.",
  "going": "Mumbai turf. Auto-built from the IndiaRace card; going is not independently verified.",
  "dayBest": "KAVYA",
  "dayBestRace": 4,
  "nextBest": "SPOTLIGHT",
  "longshot": "PRIDE'S PRINCE",
  "irDayBest": "ADMIRABLE 3 (2)",
  "feature": "The A. C. Ardeshir Trophy (Gr.3)"
};

export const races: Race[] = [
  {
    "no": 1,
    "official": 22,
    "name": "The Rajasthan Royals Plate",
    "class": "Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
    "dist": "2000m",
    "time": "02:30 PM",
    "purse": "₹550000",
    "record": "10 Jan 2026 BAYCHIMO 57 Kgs 1:59.25 Secs",
    "shape": "5-runner. Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
    "similarRace": "IndiaRace: 1. BRITANNIA (4) 2. DELILAH (5) 3. CARADOC (1). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win FLASH MOB (2).",
    "irPick": "1. BRITANNIA (4) 2. DELILAH (5) 3. CARADOC (1)",
    "ourPick": "FLASH MOB (2)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 4,
        "name": "CARADOC",
        "age": "4y ch c",
        "pedigree": "Excellent Art(GB) - Eskdale(GB)",
        "trainer": "Dallas Todywalla",
        "jockey": "Akshay Kumar",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "43 / 42",
        "last5": "2-5-2-4-4-.",
        "tissue": "3/1",
        "rank": 2,
        "verdict": "Last: 27 Sep 26 PUN 1600M 4/4 beaten 4.25 at 5/2 off 43, 50.5kg. 77 days out. HCP 20. Latest work 05 Dec MUM: Romanos (Sam James), Caradoc (Gore), 1-06 800/52, 600/39 Former moved well & finished 2ls ahead",
        "similar": "Nearest trip: 06 Sep 26 PUN 2000M Class 4, 5/8 beaten 7.25 vs ALEXIOS.",
        "form": [
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "4",
            "field": "4",
            "beaten": "4.25L",
            "wt": "50.5",
            "odds": "5/2",
            "winner": "ABHYANKAR"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "2400m",
            "cls": "Class 3",
            "pos": "2",
            "field": "3",
            "beaten": "4.5L",
            "wt": "55.5",
            "odds": "7/2",
            "winner": "LITTLE JOHN"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "5",
            "field": "8",
            "beaten": "7.25L",
            "wt": "58.5",
            "odds": "8",
            "winner": "ALEXIOS"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "2",
            "field": "15",
            "beaten": "7.25L",
            "wt": "58.5",
            "odds": "10",
            "winner": "ALLEZ L'ETOILE"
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
            "clock": "1000m inner sand (-11)",
            "note": "Caradoc (N.Bhosale), Chilton Lodge (Mosin), 1-04 800/52, 600/40 Pair moved well"
          },
          {
            "date": "04 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Lion Heart (Gore), Caradoc (Mosin), 1-5 800 In 51 600 In 38 Former finished dist ahead."
          },
          {
            "date": "24 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-9)",
            "note": "Giacomo (Mosin), Caradoc (N. Bhosale), 1-21 1000 1-06, 800 52, 600 39, Pair moved freely"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 5,
        "name": "FLASH MOB",
        "age": "4y b f",
        "pedigree": "Deauville(IRE) - Star Of Harmony",
        "trainer": "Faisal A Abbas",
        "jockey": "C Umesh",
        "wt": "58",
        "al": "",
        "shoes": "A",
        "eq": "TS-EP",
        "rtg": "25 / 40",
        "last5": "1-3-1-7-5-.",
        "tissue": "7/5",
        "rank": 1,
        "verdict": "Last: 31 Oct 26 PUN 2400M 7/7 beaten 21 at 7/2 off 40, 59kg. 43 days out. HCP 25. Latest work 08 Dec MUM: Flash Mob (Umesh) 1-04 800/51, 600/38 Urged",
        "similar": "Nearest trip: 27 Sep 26 PUN 2000M Class 5, 1/7 beaten 0 vs FLASH MOB.",
        "form": [
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "2400m",
            "cls": "Class 4",
            "pos": "7",
            "field": "7",
            "beaten": "21L",
            "wt": "59",
            "odds": "7/2",
            "winner": "EXOTIC STAR"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 5",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "61",
            "odds": "4.25",
            "winner": "FLASH MOB"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "3",
            "field": "9",
            "beaten": "5.75L",
            "wt": "60.5",
            "odds": "7",
            "winner": "CRIMSON PIRATE"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "55.5",
            "odds": "12",
            "winner": "FLASH MOB"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-11)",
            "note": "Flash Mob (Umesh) 1-04 800/51, 600/38 Urged"
          },
          {
            "date": "20 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Flash Mob (Zameer) 56 600 42 Easy."
          },
          {
            "date": "14 Aug",
            "venue": "PUN",
            "clock": "1000m gate practice (-8)",
            "note": "Katame (RB), Flash Mob (Umesh), 1-07 800 52, 600 39, Level jump, former finished 5Ls ahead."
          },
          {
            "date": "29 Jul",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Flash Mob (Amyn) 54 600 39, Handy."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 3,
        "name": "GOLDEN GUN",
        "age": "3y ch c",
        "pedigree": "Deauville(IRE) - Appeasing",
        "trainer": "M Narredu",
        "jockey": "Yash Narredu",
        "wt": "53",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 30",
        "last5": "7-1-.",
        "tissue": "39/10",
        "rank": 3,
        "verdict": "Last: 31 Oct 26 PUN 1400M 7/14 beaten 5 at 20 off ?, 56kg. 43 days out. HCP 18. Latest work 06 Dec MUM: Golden Gun (S.J.Sunil) 1-07 800/53, 600/39 Stretched out well",
        "similar": "Nearest trip: 31 Oct 26 PUN 1400M Maiden, 7/14 beaten 5 vs MYRINA.",
        "form": [
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "7",
            "field": "14",
            "beaten": "5L",
            "wt": "56",
            "odds": "20",
            "winner": "MYRINA"
          }
        ],
        "work": [
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Golden Gun (S.J.Sunil) 1-07 800/53, 600/39 Stretched out well"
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
            "clock": "1200m inner sand (-11)",
            "note": "New Star (S.J.Sunil), Golden Gun (Neeraj), 1-19 1000/1-04, 800/50, 600/38 Former moved nicely & finished a length ahead"
          },
          {
            "date": "19 Nov",
            "venue": "PUN",
            "clock": "1200m inner sand (-10)",
            "note": "Golden Gun (Gore), New Star (S.J.Sunil), 1-20 1000/1-05, 800/51, 600/38 Pair moved well. race grass track"
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 2,
        "name": "BRITANNIA",
        "age": "3y b f",
        "pedigree": "Lawman(FR) - Olanthia(IRE)",
        "trainer": "P Shroff",
        "jockey": "Vivek G",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-RB",
        "rtg": "0 / 29",
        "last5": "6-2-2-.",
        "tissue": "22/5",
        "rank": 4,
        "verdict": "Last: 18 Oct 26 PUN 1600M 2/13 beaten 3.25 at 1 off 27, 54.5kg. 56 days out. HCP 17. Latest work 07 Dec MUM: Britannia (Vivek G), Legadema (Ajinkya), 1-11 800/56, 600/42 Pair easy",
        "similar": "Nearest trip: 18 Oct 26 PUN 1600M Class 4, 2/13 beaten 3.25 vs SAVAGE PEACOCK.",
        "form": [
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "2",
            "field": "13",
            "beaten": "3.25L",
            "wt": "54.5",
            "odds": "1",
            "winner": "SAVAGE PEACOCK"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "6",
            "field": "12",
            "beaten": "8.75L",
            "wt": "54.5",
            "odds": "8",
            "winner": "PURE SOUL"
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
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "1200m outer sand (-15)",
            "note": "Cherubine (Neeraj), Britannia (Vivek G), 1-15 1000/1-01, 800/48, 600/34 Former strode out well & finished 3ls ahead"
          },
          {
            "date": "11 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-5)",
            "note": "Britannia (A.Prakash), Angelisa (Yash), 1-25 1000 1-09, 800 54, 600 40, Pair level."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 1,
        "name": "DELILAH",
        "age": "3y ch f",
        "pedigree": "Plumatic(GB) - Gift Of Grace",
        "trainer": "P Shroff",
        "jockey": "Neeraj Rawal",
        "wt": "52",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "27 / 28",
        "last5": "12-3-3-.",
        "tissue": "45/8",
        "rank": 5,
        "verdict": "Last: 29 Nov 26 MUM 1600M 3/8 beaten 0.5 at 7 off 27, 51kg. 14 days out. HCP 15. Latest work 26 Nov MUM: Delilah (Siddharth) 56 600/42 Unextended",
        "similar": "Nearest trip: 29 Nov 26 MUM 1600M Class 4, 3/8 beaten 0.5 vs NEW STAR.",
        "form": [
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "3",
            "field": "8",
            "beaten": "0.5L",
            "wt": "51",
            "odds": "7",
            "winner": "NEW STAR"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "12",
            "field": "14",
            "beaten": "8L",
            "wt": "54.5",
            "odds": "15",
            "winner": "MYRINA"
          }
        ],
        "work": [
          {
            "date": "26 Nov",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Delilah (Siddharth) 56 600/42 Unextended"
          },
          {
            "date": "22 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Delilah (Vivek G) 1-08 800/52, 600/38 Pleased"
          },
          {
            "date": "16 Nov",
            "venue": "PUN",
            "clock": "1400m gate practice (-16)",
            "note": "D'Artagnan (Kirtish), Cosmology (app), Zacharias (P.Dhebe), Delilah (Ajinkya), Golden Heart (Gore), Western Star (Avinash), Nicolo (Md Akram), Gray (Vishal), Thunder (Siddharth), Word Of Honour (S.J.Sunil), 1-29:65 600/35 3, 4, 5, 2 & 5, Thunder & Word Of Honour were slowly off from gate. Note D'Artagnan & Cosmology."
          },
          {
            "date": "12 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Vallee Dela Loire (Neeraj), Delilah (Vivek G), 56 600 In 41 Pair easy."
          }
        ]
      }
    ]
  },
  {
    "no": 2,
    "official": 23,
    "name": "The Indian Navy Trophy",
    "class": "Class 4 / Horses Rated 20 to 46 (0 to 19 eligible), For Horses 4 years old and over",
    "dist": "1200m",
    "time": "03:00 PM",
    "purse": "₹550000",
    "record": "17 Dec 2023 MARKET KING 58.5 Kgs 1:08.65 Secs",
    "shape": "7-runner. Class 4 / Horses Rated 20 to 46 (0 to 19 eligible), For Horses 4 years old and over",
    "similarRace": "IndiaRace: 1. MARIUS (3) 2. EL MORAN (1) 3. JAGGER (5). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win EL MORAN (1).",
    "irPick": "1. MARIUS (3) 2. EL MORAN (1) 3. JAGGER (5)",
    "ourPick": "EL MORAN (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 3,
        "name": "EL MORAN",
        "age": "4y b g",
        "pedigree": "Dali(USA) - Daily Edition(USA)",
        "trainer": "Narendra Lagad",
        "jockey": "Avinash Paswan",
        "wt": "59",
        "al": "5",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "46 / 43",
        "last5": "6-5-6-7-2-.",
        "tissue": "7/10",
        "rank": 1,
        "verdict": "Last: 15 Nov 26 PUN 1200M 7/11 beaten 9.75 at 6 off 46, 62kg. 28 days out. 5kg claim. HCP 51. Latest work 03 Dec MUM: El Moran (J. Chinoy) 1-07 800/53, 600/39 Easy",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Class 4, 7/11 beaten 9.75 vs RULES.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "7",
            "field": "11",
            "beaten": "9.75L",
            "wt": "62",
            "odds": "6",
            "winner": "RULES"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "6",
            "field": "8",
            "beaten": "9.75L",
            "wt": "51",
            "odds": "12",
            "winner": "ADMIRABLE"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "5",
            "field": "11",
            "beaten": "3.25L",
            "wt": "54.5",
            "odds": "20",
            "winner": "WIND DANCER"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "6",
            "field": "13",
            "beaten": "2.5L",
            "wt": "54.5",
            "odds": "8",
            "winner": "SKANDHA"
          }
        ],
        "work": [
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "El Moran (J. Chinoy) 1-07 800/53, 600/39 Easy"
          },
          {
            "date": "11 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "El Moran (Avinash) 54 600 In 41 Easy."
          },
          {
            "date": "07 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-11)",
            "note": "El Moran (Avinash) 49 600 In 37 Moved well."
          },
          {
            "date": "17 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "El Moran (RB) 56 600 42, Handy."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 5,
        "name": "VICTORIOUS OMEN",
        "age": "4y b f",
        "pedigree": "Roderic O'connor(IRE) - Classic Sky",
        "trainer": "S Waheed",
        "jockey": "Saurav Rawat",
        "wt": "58.5",
        "al": "5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "44 / 42",
        "last5": "8-11-3-7-7-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 15 Nov 26 PUN 1400M 7/9 beaten 13.5 at 20 off 44, 53kg. 28 days out. 5kg claim. HCP 18. Latest work 06 Dec MUM: Victorious Omen (App) 1-37 1200/1-23, 1000/1-09, 800/56, 600/43 Easy",
        "similar": "Nearest trip: 15 Nov 26 PUN 1400M Class 3, 7/9 beaten 13.5 vs VORTEX.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "7",
            "field": "9",
            "beaten": "13.5L",
            "wt": "53",
            "odds": "20",
            "winner": "VORTEX"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "3",
            "field": "10",
            "beaten": "3.5L",
            "wt": "61.5",
            "odds": "12",
            "winner": "SNOW GIRL"
          },
          {
            "date": "13 Aug 26",
            "venue": "KOL",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "11",
            "field": "12",
            "beaten": "15.5L",
            "wt": "54",
            "odds": "20",
            "winner": "EXCEED"
          },
          {
            "date": "03 Apr 26",
            "venue": "KOL",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "8",
            "field": "14",
            "beaten": "6.5L",
            "wt": "57",
            "odds": "12",
            "winner": "CASH N RUN"
          }
        ],
        "work": [
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-8)",
            "note": "Victorious Omen (App) 1-37 1200/1-23, 1000/1-09, 800/56, 600/43 Easy"
          },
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
            "date": "20 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Believe (app), Victorious Omen (app), 56 600 41 Pair level."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 1,
        "name": "MARIUS",
        "age": "4y b g",
        "pedigree": "Deauville(IRE) - Martini",
        "trainer": "Aman Hussain",
        "jockey": "S G Prasad",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "32 / 40",
        "last5": "8-6-4-1-3-.",
        "tissue": "41/10",
        "rank": 3,
        "verdict": "Last: 11 Oct 26 PUN 1400M 1/10 beaten won at 6 off 32, 55kg. 63 days out. HCP 40. Latest work 29 Nov MUM: Marius (App) 53 600/39 Easy",
        "similar": "Nearest trip: 11 Oct 26 PUN 1400M Class 4, 1/10 beaten 0 vs MARIUS.",
        "form": [
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "1",
            "field": "10",
            "beaten": "won",
            "wt": "55",
            "odds": "6",
            "winner": "MARIUS"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "11",
            "beaten": "4.5L",
            "wt": "55.5",
            "odds": "20",
            "winner": "SANTANA ROW"
          },
          {
            "date": "17 Jul 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "6",
            "field": "10",
            "beaten": "9.25L",
            "wt": "57",
            "odds": "20",
            "winner": "BEAST MODE"
          },
          {
            "date": "21 Mar 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "8",
            "field": "8",
            "beaten": "40.25L",
            "wt": "59",
            "odds": "15",
            "winner": "MANWAR"
          }
        ],
        "work": [
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Marius (App) 53 600/39 Easy"
          },
          {
            "date": "08 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-7)",
            "note": "Marius (Prasad) 38 Moved freely."
          },
          {
            "date": "24 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-5)",
            "note": "Marius (App) 1-10 800 54, 600 40, Urged."
          },
          {
            "date": "29 Jul",
            "venue": "PUN",
            "clock": "1000m gate practice (-9)",
            "note": "Marius (Akshay G), Queen Caroline (Prasad), 1-06 800 51, 600 39, Latter jumped out slowly off & finished dist behind."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 2,
        "name": "MOONLIGHT KISS",
        "age": "6y b m",
        "pedigree": "Surfrider(IRE) - Melinda",
        "trainer": "Narendra Lagad",
        "jockey": "Ankush",
        "wt": "55.5",
        "al": "5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "37 / 36",
        "last5": "2-2-6-3-6-.",
        "tissue": "12/5",
        "rank": 2,
        "verdict": "Last: 15 Nov 26 PUN 1200M 3/11 beaten 4.25 at 10 off 37, 57.5kg. 28 days out. 5kg claim. HCP 44. Latest work 08 Dec MUM: Moonlight Kiss (RB) 53 600/40 Easy",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Class 4, 3/11 beaten 4.25 vs ZEPHYR.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "3",
            "field": "11",
            "beaten": "4.25L",
            "wt": "57.5",
            "odds": "10",
            "winner": "ZEPHYR"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "6",
            "field": "8",
            "beaten": "9.25L",
            "wt": "57.5",
            "odds": "4",
            "winner": "TRANQUILA"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "2",
            "field": "9",
            "beaten": "0L",
            "wt": "57",
            "odds": "11/10",
            "winner": "SILVER STRIKE"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "2",
            "field": "10",
            "beaten": "1.25L",
            "wt": "56",
            "odds": "13/4",
            "winner": "SPOTLIGHT"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Moonlight Kiss (RB) 53 600/40 Easy"
          },
          {
            "date": "07 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-10)",
            "note": "Moonlight Kiss (Avinash) 50 600 In 38 Stretched."
          },
          {
            "date": "25 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Moonlight Kiss (RB) 53 600 41, Easy."
          },
          {
            "date": "24 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Moonlight Kiss (RB) 53 600 40, Unextended."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 7,
        "name": "JAGGER",
        "age": "5y b g",
        "pedigree": "Win Legend(JPN) - Aerona",
        "trainer": "Nosher Cama",
        "jockey": "Dario Vargiu",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "35 / 34",
        "last5": "5-7-1-10-4-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 05 Nov 26 PUN 1400M 10/14 beaten 7 at 12 off 35, 56.5kg. 38 days out. HCP 22. Latest work 07 Dec MUM: Jagger (Vinod), Styx (T.S.Jodha), 1-18 1000/1-03, 800/50, 600/38 Former moved well & finished well clear. outer race grass",
        "similar": "Nearest trip: 05 Nov 26 PUN 1400M Class 4, 10/14 beaten 7 vs TOUCH OF MYSTIC.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "10",
            "field": "14",
            "beaten": "7L",
            "wt": "56.5",
            "odds": "12",
            "winner": "TOUCH OF MYSTIC"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "1",
            "field": "12",
            "beaten": "won",
            "wt": "60",
            "odds": "15",
            "winner": "JAGGER"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "7",
            "field": "9",
            "beaten": "4.5L",
            "wt": "60",
            "odds": "20",
            "winner": "BALENO"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "5",
            "field": "9",
            "beaten": "3.25L",
            "wt": "61",
            "odds": "7",
            "winner": "ABHYANKAR"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-12)",
            "note": "Jagger (Vinod), Styx (T.S.Jodha), 1-18 1000/1-03, 800/50, 600/38 Former moved well & finished well clear. outer race grass"
          },
          {
            "date": "26 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Scorcher (T.S.Jodha), Jagger (Vinod), 1-10 800/55, 600/40 Former finished 3ls ahead"
          },
          {
            "date": "30 Aug",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Jagger (T.S Jodha) 1-07 800 53, 600 40, Pushed."
          },
          {
            "date": "13 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Jagger (T.S.Jodha) 53 600 39, Easy."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 6,
        "name": "BRASILIER",
        "age": "4y b g",
        "pedigree": "Kingda Ka(AUS) - Clymene",
        "trainer": "Himmat Singh",
        "jockey": "C S Jodha",
        "wt": "54",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "35 / 33",
        "last5": "6-7-4-6-5-.",
        "tissue": "143/10",
        "rank": 4,
        "verdict": "Last: 31 Oct 26 PUN 1200M 0/10 beaten 0 at ? off 33, 55.5kg. 43 days out. HCP 29. Latest work 27 Oct PUN: Hari Kripa (Ranjane), Brasilier (T.S.Jodha), 1-09 800 53, 600 40, Pair jumped out smartly & finished level",
        "similar": "Nearest trip: 31 Oct 26 PUN 1200M Class 4, 0/10 beaten 0 vs SNOW GIRL.",
        "form": [
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "0",
            "field": "10",
            "beaten": "0L",
            "wt": "55.5",
            "odds": "",
            "winner": "SNOW GIRL"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "6",
            "field": "13",
            "beaten": "5.75L",
            "wt": "58.5",
            "odds": "10",
            "winner": "SAVAGE PEACOCK"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "4",
            "field": "13",
            "beaten": "1.5L",
            "wt": "54.5",
            "odds": "15",
            "winner": "GIANT GOLD"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "0",
            "field": "9",
            "beaten": "0L",
            "wt": "58",
            "odds": "",
            "winner": "MAJESTICUS"
          }
        ],
        "work": [
          {
            "date": "27 Oct",
            "venue": "PUN",
            "clock": "1000m gate practice (-6)",
            "note": "Hari Kripa (Ranjane), Brasilier (T.S.Jodha), 1-09 800 53, 600 40, Pair jumped out smartly & finished level"
          },
          {
            "date": "24 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Brasilier (Ajinkya) 55 600 40, Easy."
          },
          {
            "date": "10 Aug",
            "venue": "PUN",
            "clock": "1000m gate practice (-4)",
            "note": "Brasilier (T.S.Jodha) 1-11 800 55, 600 41, Good jump."
          },
          {
            "date": "27 Jun",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Brasilier (J.Chinoy) 56 600 41, Urged."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 4,
        "name": "TREASURE GOLD",
        "age": "9y b g",
        "pedigree": "Phoenix Tower(USA) - Tropical Blue",
        "trainer": "Bezan Chenoy",
        "jockey": "Omkar Akhade",
        "wt": "50",
        "al": "5",
        "shoes": "A",
        "eq": "",
        "rtg": "28 / 25",
        "last5": "9-10-10-13-1-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 15 Nov 26 PUN 1600M 13/15 beaten 12 at 20 off 28, 52kg. 28 days out. 5kg claim. HCP -2. Latest work 25 Aug PUN: Treasure Gold (T.S.Jodha) 43 Easy.",
        "similar": "Nearest trip: 29 Aug 26 PUN 1400M Class 4, 9/14 beaten 13 vs ESTEBAN.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "13",
            "field": "15",
            "beaten": "12L",
            "wt": "52",
            "odds": "20",
            "winner": "RAINBOW CONNECTION"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "10",
            "field": "13",
            "beaten": "9.75L",
            "wt": "56.5",
            "odds": "20",
            "winner": "SAVAGE PEACOCK"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "10",
            "field": "13",
            "beaten": "9.75L",
            "wt": "54",
            "odds": "20",
            "winner": "GIANT GOLD"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "9",
            "field": "14",
            "beaten": "13L",
            "wt": "57",
            "odds": "20",
            "winner": "ESTEBAN"
          }
        ],
        "work": [
          {
            "date": "25 Aug",
            "venue": "PUN",
            "clock": "600m inner sand (-2)",
            "note": "Treasure Gold (T.S.Jodha) 43 Easy."
          }
        ]
      }
    ]
  },
  {
    "no": 3,
    "official": 24,
    "name": "The Amateur Riders' Club Trophy",
    "class": "Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
    "dist": "1000m",
    "time": "03:30 PM",
    "purse": "₹650000",
    "record": "16 Feb 2025 ESPERANZA 59 Kgs 0:56.51 Secs",
    "shape": "6-runner. Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
    "similarRace": "IndiaRace: 1. ADMIRABLE (2) 2. DREAMS COME TRUE (6) 3. SPOTLIGHT (1). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win SPOTLIGHT (1).",
    "irPick": "1. ADMIRABLE (2) 2. DREAMS COME TRUE (6) 3. SPOTLIGHT (1)",
    "ourPick": "SPOTLIGHT (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 5,
        "name": "SPOTLIGHT",
        "age": "5y b m",
        "pedigree": "Admiralty - Light Dubai(IRE)",
        "trainer": "Aman Hussain",
        "jockey": "Omkar Akhade",
        "wt": "61.5",
        "al": "5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "57 / 65",
        "last5": "2-1-1-1-6-.",
        "tissue": "2/5",
        "rank": 1,
        "verdict": "Last: 25 Oct 26 MYS 1200M 1/16 beaten won at 7/2 off 57, 58.5kg. 49 days out. 5kg claim. HCP 75. Latest work 29 Nov MUM: Spotlight (Shubham) 37 Unextended",
        "similar": "Nearest trip: 25 Oct 26 MYS 1200M Class 3, 1/16 beaten 0 vs SPOTLIGHT.",
        "form": [
          {
            "date": "25 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "1",
            "field": "16",
            "beaten": "won",
            "wt": "58.5",
            "odds": "7/2",
            "winner": "SPOTLIGHT"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "1",
            "field": "10",
            "beaten": "won",
            "wt": "60",
            "odds": "18/10",
            "winner": "SPOTLIGHT"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "1",
            "field": "14",
            "beaten": "won",
            "wt": "52",
            "odds": "17/10",
            "winner": "SPOTLIGHT"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "2",
            "field": "10",
            "beaten": "1.25L",
            "wt": "56.5",
            "odds": "16/10",
            "winner": "ESTEBAN"
          }
        ],
        "work": [
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "600m inner sand (-8)",
            "note": "Spotlight (Shubham) 37 Unextended"
          },
          {
            "date": "21 Oct",
            "venue": "BAN",
            "clock": "600m inner sand (-6)",
            "note": "Spotlight (Akshay Gaikwad) 38.5 Speedy."
          },
          {
            "date": "08 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-6)",
            "note": "Spotlight (App) 39 Easy."
          },
          {
            "date": "05 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Spotlight (Akshay G) 53 600 40, Easy."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 1,
        "name": "ADMIRABLE",
        "age": "3y b f",
        "pedigree": "Well Done Fox(GB) - Sparkling Crystal(IRE)",
        "trainer": "P S Chouhan",
        "jockey": "S Siddharth",
        "wt": "58.5",
        "al": "2.5",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "48 / 59",
        "last5": "9-2-4-1-1-.",
        "tissue": "16/5",
        "rank": 2,
        "verdict": "Last: 22 Oct 26 PUN 1200M 1/8 beaten won at 4 off 48, 51kg. 52 days out. 2.5kg claim. HCP 64. Latest work 06 Dec MUM: Admirable (Kaviraj) 1-04 800/50, 600/38 Retains form",
        "similar": "Nearest trip: 22 Oct 26 PUN 1200M Class 3, 1/8 beaten 0 vs ADMIRABLE.",
        "form": [
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "51",
            "odds": "4",
            "winner": "ADMIRABLE"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "4",
            "field": "13",
            "beaten": "1.25L",
            "wt": "52.5",
            "odds": "7/2",
            "winner": "SKANDHA"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 3",
            "pos": "2",
            "field": "8",
            "beaten": "2L",
            "wt": "53.5",
            "odds": "5",
            "winner": "DARCY"
          },
          {
            "date": "17 Jul 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "9",
            "field": "13",
            "beaten": "13.5L",
            "wt": "51.5",
            "odds": "10",
            "winner": "LADY SCARLET"
          }
        ],
        "work": [
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-11)",
            "note": "Admirable (Kaviraj) 1-04 800/50, 600/38 Retains form"
          },
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-12)",
            "note": "Admirable (Bhawani), Priority Road (Kaviraj), 1-03 800/48, 600/36 Pair moved impressively"
          },
          {
            "date": "24 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-10)",
            "note": "Admirable (Kaviraj) 1-05 800/52, 600/41 Easy"
          },
          {
            "date": "20 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-3)",
            "note": "Admirable (N.B.Kuldeep) 42 Easy."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 3,
        "name": "NEPTUNE",
        "age": "4y dkb f",
        "pedigree": "Dali(USA) - Bravia(GB)",
        "trainer": "Adhiraj S Jodha",
        "jockey": "Sam James",
        "wt": "55.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "53 / 53",
        "last5": "3-1-2-4-4-.",
        "tissue": "58/5",
        "rank": 4,
        "verdict": "Last: 05 Nov 26 PUN 1000M 4/8 beaten 1.5 at 11/2 off 53, 56.5kg. 38 days out. HCP 53. Latest work 31 Oct PUN: Neptune (Ramswarup) 42 Easy.",
        "similar": "Nearest trip: 05 Nov 26 PUN 1000M Class 3, 4/8 beaten 1.5 vs STARIA.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 3",
            "pos": "4",
            "field": "8",
            "beaten": "1.5L",
            "wt": "56.5",
            "odds": "11/2",
            "winner": "STARIA"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "2",
            "field": "13",
            "beaten": "0.75L",
            "wt": "54",
            "odds": "10",
            "winner": "SKANDHA"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 4",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "60",
            "odds": "12/10",
            "winner": "NEPTUNE"
          },
          {
            "date": "24 Jul 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "3",
            "field": "12",
            "beaten": "4.25L",
            "wt": "60",
            "odds": "12",
            "winner": "PINNACLE"
          }
        ],
        "work": [
          {
            "date": "31 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-3)",
            "note": "Neptune (Ramswarup) 42 Easy."
          },
          {
            "date": "22 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-5)",
            "note": "Neptune (Ajinkya) 1-10 800/54, 600/40, moved freely."
          },
          {
            "date": "06 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Neptune (Santosh G) 54 600 40, Easy."
          },
          {
            "date": "12 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Neptune (Ramswarup), Sweet Town (Neeraj), 54 600 40, Pair level."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 6,
        "name": "STORM CLOUD",
        "age": "5y b h",
        "pedigree": "Leitir Mor(IRE) - Priceless Art",
        "trainer": "Narendra Lagad",
        "jockey": "Avinash Paswan",
        "wt": "53.5",
        "al": "5",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "50 / 49",
        "last5": "6-6-3-6-3-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 15 Nov 26 PUN 1400M 6/9 beaten 13.5 at 12 off 50, 56kg. 28 days out. 5kg claim. HCP 31. Latest work 08 Dec MUM: Storm Cloud (Avinash) 53 600/38 Moved freely",
        "similar": "Nearest trip: 05 Nov 26 PUN 1000M Class 3, 3/8 beaten 1.5 vs STARIA.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "6",
            "field": "9",
            "beaten": "13.5L",
            "wt": "56",
            "odds": "12",
            "winner": "VORTEX"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 3",
            "pos": "3",
            "field": "8",
            "beaten": "1.5L",
            "wt": "54.5",
            "odds": "15",
            "winner": "STARIA"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "6",
            "field": "11",
            "beaten": "4.25L",
            "wt": "55",
            "odds": "20",
            "winner": "WIND DANCER"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "6",
            "field": "7",
            "beaten": "13.5L",
            "wt": "54.5",
            "odds": "15",
            "winner": "BISHOP"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Storm Cloud (Avinash) 53 600/38 Moved freely"
          },
          {
            "date": "19 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Sequential (J.Chinoy), Storm Cloud (Avinash), 1-07 800 52, 600 40, Former started 2Ls behind & finished 2Ls ahead."
          },
          {
            "date": "29 Jul",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Storm Cloud (J.Chinoy) 54 600 40, Easy."
          },
          {
            "date": "13 Jul",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Lucky Diamond (C.S.Jodha), Storm Cloud (J.Chinoy), 52 600 39, Former moved nicely & finished 3Ls ahead."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 2,
        "name": "UNDERCOVER",
        "age": "4y ch c",
        "pedigree": "Excellent Art(GB) - Common Wealth",
        "trainer": "Faisal A Abbas",
        "jockey": "C Umesh",
        "wt": "53",
        "al": "",
        "shoes": "A",
        "eq": "EP-TS",
        "rtg": "46 / 48",
        "last5": "3-2-1-2-2-.",
        "tissue": "59/10",
        "rank": 3,
        "verdict": "Last: 02 Oct 26 PUN 1200M 0/11 beaten 0 at ? off 48, 53.5kg. 72 days out. HCP 59. Latest work 27 Sep PUN: Undercover (Umesh) 51 600 37, Pleased.",
        "similar": "Nearest trip: 02 Oct 26 PUN 1200M Class 3, 0/11 beaten 0 vs WIND DANCER.",
        "form": [
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "0",
            "field": "11",
            "beaten": "0L",
            "wt": "53.5",
            "odds": "",
            "winner": "WIND DANCER"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "2",
            "field": "11",
            "beaten": "0L",
            "wt": "61.5",
            "odds": "6/10",
            "winner": "SANTANA ROW"
          },
          {
            "date": "29 Mar 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "57",
            "odds": "53/100",
            "winner": "UNDERCOVER"
          },
          {
            "date": "07 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "13",
            "beaten": "0.5L",
            "wt": "55.5",
            "odds": "75/100",
            "winner": "MANWAR"
          }
        ],
        "work": [
          {
            "date": "27 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Undercover (Umesh) 51 600 37, Pleased."
          },
          {
            "date": "19 Sep",
            "venue": "PUN",
            "clock": "1200m inner sand (-13)",
            "note": "Undercover (Umesh) 1-17 1000 1-03, 800 50, 600 36 Impressed."
          },
          {
            "date": "22 Aug",
            "venue": "PUN",
            "clock": "1000m inner sand (-12)",
            "note": "Undercover (Umesh) 1-03 800 50, 600 38, Stretched out well."
          },
          {
            "date": "03 Aug",
            "venue": "PUN",
            "clock": "1000m inner sand (-11)",
            "note": "Undercover (Umesh), Silver Strike (Amyn), 1-04 800 50, 600 38, Former moved nicely & finished 3Ls ahead."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 4,
        "name": "DREAMS COME TRUE",
        "age": "3y dkb f",
        "pedigree": "Win Legend(JPN) - Skyliner",
        "trainer": "Sanjay Kolse",
        "jockey": "Neeraj Rawal",
        "wt": "51.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "43 / 45",
        "last5": "2-4-2-2-5-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 05 Nov 26 PUN 1000M 2/8 beaten 1.5 at 11/10 off 43, 51.5kg. 38 days out. HCP 35. Latest work 04 Dec MUM: Dreams Come True (Gore) 36 Moved well",
        "similar": "Nearest trip: 05 Nov 26 PUN 1000M Class 3, 2/8 beaten 1.5 vs STARIA.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 3",
            "pos": "2",
            "field": "8",
            "beaten": "1.5L",
            "wt": "51.5",
            "odds": "11/10",
            "winner": "STARIA"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "2",
            "field": "12",
            "beaten": "0.75L",
            "wt": "59.5",
            "odds": "11/4",
            "winner": "YINSIRUK"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "4",
            "field": "11",
            "beaten": "3.75L",
            "wt": "54.5",
            "odds": "7",
            "winner": "ZAYYAN"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "2",
            "field": "10",
            "beaten": "2.75L",
            "wt": "58",
            "odds": "13/4",
            "winner": "STORM MAJESTY"
          }
        ],
        "work": [
          {
            "date": "04 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-9)",
            "note": "Dreams Come True (Gore) 36 Moved well"
          },
          {
            "date": "30 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-10)",
            "note": "Dreams Come True (Gore) 50 600 In 37 Pleased."
          },
          {
            "date": "30 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-10)",
            "note": "Baillee (V.Walkar), Dreams Come True (Gore), 50 600 37, Latter moved nicely."
          },
          {
            "date": "10 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Dreams Come True (V.Walkar) 51 600 39, Pleased."
          }
        ]
      }
    ]
  },
  {
    "no": 4,
    "official": 25,
    "name": "The A. C. Ardeshir Trophy (Gr.3)",
    "class": "Term Race / For Horses 3 years old and over (No allowance can be claimed)",
    "dist": "1600m",
    "time": "04:00 PM",
    "purse": "₹1500000",
    "record": "15 Mar 2026 ZUCCARO 53.5 Kgs 1:33.96 Secs",
    "shape": "8-runner. Term Race / For Horses 3 years old and over (No allowance can be claimed)",
    "similarRace": "IndiaRace: 1. FYNBOS (1) 2. KAVYA (2) 3. SOVEREIGN KING (3). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win KAVYA (2).",
    "irPick": "1. FYNBOS (1) 2. KAVYA (2) 3. SOVEREIGN KING (3)",
    "ourPick": "KAVYA (2)",
    "nap": true,
    "runners": [
      {
        "cloth": 1,
        "draw": 5,
        "name": "FYNBOS",
        "age": "4y b f",
        "pedigree": "Kingda Ka(AUS) - Mahali",
        "trainer": "P Shroff",
        "jockey": "Vivek G",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS-HOOD",
        "rtg": "113 / 116",
        "last5": "1-2-2-1-2-.",
        "tissue": "27/10",
        "rank": 2,
        "verdict": "Last: 15 Nov 26 PUN 2000M 1/4 beaten won at 26/100 off 113, 59kg. 28 days out. HCP 116. Latest work 05 Dec MUM: Fynbos (Kirtish) 1-48 1400/1-32, 1200/1-17, 1000/1-03, 800/49, 600/38 Impressed",
        "similar": "Nearest trip: 14 Dec 25 MUM 1600M Term Race, 2/8 beaten 0.5 vs KAVYA.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "1",
            "field": "4",
            "beaten": "won",
            "wt": "59",
            "odds": "26/100",
            "winner": "FYNBOS"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "2800m",
            "cls": "Term Race",
            "pos": "2",
            "field": "7",
            "beaten": "0.5L",
            "wt": "55.5",
            "odds": "40/100",
            "winner": "RED BISHOP"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "2400m",
            "cls": "For Horses",
            "pos": "2",
            "field": "6",
            "beaten": "0.75L",
            "wt": "56.5",
            "odds": "5/10",
            "winner": "DUKE OF TUSCANY"
          },
          {
            "date": "01 Feb 26",
            "venue": "MUM",
            "dist": "2400m",
            "cls": "Term Race",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "55.5",
            "odds": "15/10",
            "winner": "FYNBOS"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1600m inner sand (-12)",
            "note": "Fynbos (Kirtish) 1-48 1400/1-32, 1200/1-17, 1000/1-03, 800/49, 600/38 Impressed"
          },
          {
            "date": "12 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-6)",
            "note": "Fynbos (Yash) 1-9 800 In 55 600 In 41 Moved on the bit."
          },
          {
            "date": "08 Nov",
            "venue": "PUN",
            "clock": "1400m inner sand (-8)",
            "note": "Fynbos (Yash) 1-37 1200 In 1-21 1000 In 1-6 800 In 51 600 In 37 Impressed."
          },
          {
            "date": "01 Nov",
            "venue": "PUN",
            "clock": "1400m inner sand (-9)",
            "note": "Fynbos (Vivek G) 1-36 1200 In 1-20 1000 In 1-5 800 In 50 600 In 37 Impressed."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 7,
        "name": "KAVYA",
        "age": "4y b f",
        "pedigree": "Win Legend(JPN) - Maun Vrat(IRE)",
        "trainer": "M K Jadhav",
        "jockey": "N S Parmar",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "113 / 111",
        "last5": "2-3-1-2-3-.",
        "tissue": "7/8",
        "rank": 1,
        "verdict": "Last: 02 Oct 26 PUN 1800M 2/7 beaten 0.75 at 90/100 off 113, 59kg. 72 days out. HCP 123. Latest work 05 Dec MUM: Kavya (Parmar) 50 600/37 Moved well",
        "similar": "Nearest trip: 02 Oct 26 PUN 1800M Term Race, 2/7 beaten 0.75 vs ELYSIUM.",
        "form": [
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1800m",
            "cls": "Term Race",
            "pos": "2",
            "field": "7",
            "beaten": "0.75L",
            "wt": "59",
            "odds": "90/100",
            "winner": "ELYSIUM"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "For Horses",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "57.5",
            "odds": "7/2",
            "winner": "KAVYA"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "3",
            "field": "5",
            "beaten": "2.75L",
            "wt": "59",
            "odds": "9/2",
            "winner": "ULTIMO"
          },
          {
            "date": "17 Jul 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 1",
            "pos": "2",
            "field": "5",
            "beaten": "0L",
            "wt": "51.5",
            "odds": "17/4",
            "winner": "SOVEREIGN KING"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-10)",
            "note": "Kavya (Parmar) 50 600/37 Moved well"
          },
          {
            "date": "29 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Kavya (Parmar) 51 600 38, Retains form."
          },
          {
            "date": "25 Sep",
            "venue": "PUN",
            "clock": "1200m inner sand (-12)",
            "note": "Kavya (Parmar) 1-18 1000 1-04, 800 50, 600 38, Impressed."
          },
          {
            "date": "09 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-11)",
            "note": "Kavya (N S Parmar) 49 600 35, Excelled."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 3,
        "name": "SOVEREIGN KING",
        "age": "4y b c",
        "pedigree": "Top Class(USA) - Starlet",
        "trainer": "Adhiraj S Jodha",
        "jockey": "Antony Raj S",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "110 / 110",
        "last5": "1-1-3-4-6-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 25 Oct 26 MYS 2400M 4/7 beaten 14.5 at 12 off 110, 57kg. 49 days out. HCP 60. Latest work 04 Dec MUM: Sovereign King (Ramswarup) 1-18 1000/1-04, 800/50, 600/37 Worked well",
        "similar": "Nearest trip: 12 Sep 26 PUN 1600M For Horses, 3/6 beaten 3.25 vs KAVYA.",
        "form": [
          {
            "date": "25 Oct 26",
            "venue": "MYS",
            "dist": "2400m",
            "cls": "Term Race",
            "pos": "4",
            "field": "7",
            "beaten": "14.5L",
            "wt": "57",
            "odds": "12",
            "winner": "ZUCCARO"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "For Horses",
            "pos": "3",
            "field": "6",
            "beaten": "3.25L",
            "wt": "59",
            "odds": "17/4",
            "winner": "KAVYA"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 1",
            "pos": "1",
            "field": "5",
            "beaten": "won",
            "wt": "58.5",
            "odds": "4/10",
            "winner": "SOVEREIGN KING"
          },
          {
            "date": "17 Jul 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 1",
            "pos": "1",
            "field": "5",
            "beaten": "won",
            "wt": "51.5",
            "odds": "45/100",
            "winner": "SOVEREIGN KING"
          }
        ],
        "work": [
          {
            "date": "04 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-12)",
            "note": "Sovereign King (Ramswarup) 1-18 1000/1-04, 800/50, 600/37 Worked well"
          },
          {
            "date": "24 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Sovereign King (Ramswarup) 1-06 800/51, 600/37 Moved well"
          },
          {
            "date": "18 Oct",
            "venue": "BAN",
            "clock": "1600m outer sand (-5)",
            "note": "Sovereign King (Santhosh.G) 1-55 1400 In 1-39.5, 1200 In 1-25.5, 1000 In 1-10.5, 600 In 41 Good."
          },
          {
            "date": "17 Oct",
            "venue": "BAN",
            "clock": "1400m outer sand (Even)",
            "note": "Sovereign King (Antony Raj) 1-45 1200 In 1-30.5 1000 In 1-15.5 600 In 45.5 Easedup."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 1,
        "name": "DREAM ALLIANCE",
        "age": "6y b g",
        "pedigree": "Planetaire(GB) - Shaktiroop",
        "trainer": "Imtiaz A Sait",
        "jockey": "Neeraj Rawal",
        "wt": "52",
        "al": "",
        "shoes": "A",
        "eq": "EP-PACI",
        "rtg": "103 / 103",
        "last5": "2-4-2-3-8-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 24 Oct 26 MYS 3000M 3/6 beaten 6 at 12 off 103, 57kg. 50 days out. HCP 83. Latest work 06 Dec MUM: Dream Alliance (C.S.Jodha) 1-07 800/54, 600/41 Easy",
        "similar": "Nearest trip: 12 Sep 26 PUN 1600M For Horses, 2/6 beaten 2.5 vs KAVYA.",
        "form": [
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "3000m",
            "cls": "Term Race",
            "pos": "3",
            "field": "6",
            "beaten": "6L",
            "wt": "57",
            "odds": "12",
            "winner": "DYF"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "For Horses",
            "pos": "2",
            "field": "6",
            "beaten": "2.5L",
            "wt": "54.5",
            "odds": "6",
            "winner": "KAVYA"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "2400m",
            "cls": "For Horses",
            "pos": "4",
            "field": "6",
            "beaten": "3.5L",
            "wt": "51.5",
            "odds": "12",
            "winner": "DUKE OF TUSCANY"
          },
          {
            "date": "02 Aug 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "2",
            "field": "4",
            "beaten": "1L",
            "wt": "59",
            "odds": "17/4",
            "winner": "KINGS GAMBIT"
          }
        ],
        "work": [
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Dream Alliance (C.S.Jodha) 1-07 800/54, 600/41 Easy"
          },
          {
            "date": "23 Oct",
            "venue": "MYS",
            "clock": "600m outer sand (Even)",
            "note": "Dream Alliance (Faiz) 45 Looks Fit."
          },
          {
            "date": "14 Oct",
            "venue": "PUN",
            "clock": "1600m inner sand (-7)",
            "note": "Dream Alliance (C.S.Jodha) 1-53 1400 1-37, 1200 1-22, 1000 1-08, 800 55, 600 42, Easy."
          },
          {
            "date": "08 Oct",
            "venue": "PUN",
            "clock": "1400m inner sand (-8)",
            "note": "Dream Alliance (C.S.Jodha) 1-37 1200 1-22, 1000 1-08, 800 54, 600 41, Easy."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 6,
        "name": "ONCE YOU GO BLACK",
        "age": "7y dkb h",
        "pedigree": "Win Legend(JPN) - Aksinya",
        "trainer": "James Mckeown",
        "jockey": "Dario Vargiu",
        "wt": "52",
        "al": "",
        "shoes": "A",
        "eq": "CNB-BB",
        "rtg": "107 / 104",
        "last5": "3-8-3-6-5-.",
        "tissue": "125/8",
        "rank": 4,
        "verdict": "Last: 08 Nov 26 BAN 1400M 6/7 beaten 7 at 4 off 107, 59.5kg. 35 days out. HCP 101. Latest work 05 Dec BAN: Once You Go Black (Ritesh.G) 1-41.5 1200 In 1-24 1000 In 1-10 600 In 44 Stretched In The Last Part.",
        "similar": "Nearest trip: 08 Nov 26 BAN 1400M For Horses, 6/7 beaten 7 vs EFFICACY.",
        "form": [
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "For Horses",
            "pos": "6",
            "field": "7",
            "beaten": "7L",
            "wt": "59.5",
            "odds": "4",
            "winner": "EFFICACY"
          },
          {
            "date": "25 Oct 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "0",
            "field": "7",
            "beaten": "0L",
            "wt": "57",
            "odds": "",
            "winner": "ECHOES OF TIME"
          },
          {
            "date": "25 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "3",
            "field": "9",
            "beaten": "1.25L",
            "wt": "55.5",
            "odds": "",
            "winner": "SHAMROCK"
          },
          {
            "date": "26 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "For Horses",
            "pos": "8",
            "field": "8",
            "beaten": "10.5L",
            "wt": "55",
            "odds": "11/2",
            "winner": "ALFONSINE"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (-3)",
            "note": "Once You Go Black (Ritesh.G) 1-41.5 1200 In 1-24 1000 In 1-10 600 In 44 Stretched In The Last Part."
          },
          {
            "date": "29 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (Even)",
            "note": "Once You Go Black (Ritesh G) 1-45 1200 In 1-26 1000 In 1-10 600 In 43 Stretched Out Well."
          },
          {
            "date": "21 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-3)",
            "note": "Once You Go Black (Ritesh.g) 1-26.5 1000/1-10, 600/42 Good"
          },
          {
            "date": "28 Oct",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Once You Go Black (Ritesh.G) 1-28.5 1000 In 1-11.5 600 In 42 Improved"
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 2,
        "name": "PRIDE'S PRINCE",
        "age": "6y ch g",
        "pedigree": "Excellent Art(GB) - Polished Chrome",
        "trainer": "Imtiaz A Sait",
        "jockey": "Akshay Kumar",
        "wt": "52",
        "al": "",
        "shoes": "A",
        "eq": "TS-EP",
        "rtg": "110 / 110",
        "last5": "4-5-4-2-7-.",
        "tissue": "31/10",
        "rank": 3,
        "verdict": "Last: 25 Oct 26 MYS 1600M 2/7 beaten 0 at 12 off 110, 57kg. 49 days out. HCP 115. Latest work 06 Dec MUM: Pride's Prince (C.S.Jodha) 1-18 1000/1-04, 800/51, 600/38 Impressed",
        "similar": "Nearest trip: 25 Oct 26 MYS 1600M Term Race, 2/7 beaten 0 vs ECHOES OF TIME.",
        "form": [
          {
            "date": "25 Oct 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "2",
            "field": "7",
            "beaten": "0L",
            "wt": "57",
            "odds": "12",
            "winner": "ECHOES OF TIME"
          },
          {
            "date": "25 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "4",
            "field": "9",
            "beaten": "2.5L",
            "wt": "55.5",
            "odds": "",
            "winner": "SHAMROCK"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "5",
            "field": "5",
            "beaten": "4.5L",
            "wt": "56",
            "odds": "20",
            "winner": "ULTIMO"
          },
          {
            "date": "15 Mar 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "4",
            "field": "7",
            "beaten": "3L",
            "wt": "54",
            "odds": "11/2",
            "winner": "ZUCCARO"
          }
        ],
        "work": [
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-12)",
            "note": "Pride's Prince (C.S.Jodha) 1-18 1000/1-04, 800/51, 600/38 Impressed"
          },
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-11)",
            "note": "Pride's Prince (Hamir) 1-04 800/51, 600/38 Moved fluently"
          },
          {
            "date": "22 Oct",
            "venue": "MYS",
            "clock": "1000m outer sand (-8)",
            "note": "Pride's Prince (Rb) 1-07 800/51, 600/38, Worked Well."
          },
          {
            "date": "19 Oct",
            "venue": "MYS",
            "clock": "1400m outer sand (-4)",
            "note": "Pride's Prince (Faiz) 1-41 1200/1-24, 1000/1-08, 800/53, 600/38, Slightly Extended."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 4,
        "name": "BREAK POINT",
        "age": "5y b g",
        "pedigree": "Dreamfield(GB) - Sweet Caroline",
        "trainer": "P S Chouhan",
        "jockey": "P S Kaviraj",
        "wt": "50.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-VISOR",
        "rtg": "96 / 95",
        "last5": "1-3-1-3-1-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 29 Nov 26 MUM 1400M 3/3 beaten 4.75 at 12 off 96, 55.5kg. 14 days out. HCP 86. Latest work 25 Oct PUN: Break Point (Kaviraj) 50 600 38, Good.",
        "similar": "Nearest trip: 29 Nov 26 MUM 1400M Class 1, 3/3 beaten 4.75 vs THE MILENIUM FORCE.",
        "form": [
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 1",
            "pos": "3",
            "field": "3",
            "beaten": "4.75L",
            "wt": "55.5",
            "odds": "12",
            "winner": "THE MILENIUM FORCE"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 1",
            "pos": "1",
            "field": "4",
            "beaten": "won",
            "wt": "50",
            "odds": "1",
            "winner": "BREAK POINT"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "0",
            "field": "4",
            "beaten": "0L",
            "wt": "60.5",
            "odds": "",
            "winner": "DREAMER"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "3",
            "field": "5",
            "beaten": "4.5L",
            "wt": "60.5",
            "odds": "13/4",
            "winner": "ROSARIO"
          }
        ],
        "work": [
          {
            "date": "25 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-10)",
            "note": "Break Point (Kaviraj) 50 600 38, Good."
          },
          {
            "date": "23 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-3)",
            "note": "Break Point (Kaviraj) 57 600/43 easy."
          },
          {
            "date": "20 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-3)",
            "note": "Break Point (S. Kamble) 57 600 42 Unextended."
          },
          {
            "date": "10 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-4)",
            "note": "Break Point (Dashrath) 1-11 800 56, 600 42, Unextended."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 8,
        "name": "CHAGALL",
        "age": "6y ch h",
        "pedigree": "Cougar Mountain(IRE) - Heather",
        "trainer": "P Shroff",
        "jockey": "P P Dhebe",
        "wt": "50.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "89 / 102",
        "last5": "2-5-1-2-4-.",
        "tissue": "125/8",
        "rank": 5,
        "verdict": "Last: 31 Oct 26 PUN 1600M 2/4 beaten 4 at 4 off 101, 59kg. 43 days out. HCP 101. Latest work 08 Dec MUM: Chagall (Ajinkya), Namiri (Neeraj), 39 Pair moved together",
        "similar": "Nearest trip: 31 Oct 26 PUN 1600M Class 1, 2/4 beaten 4 vs BREAK POINT.",
        "form": [
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 1",
            "pos": "2",
            "field": "4",
            "beaten": "4L",
            "wt": "59",
            "odds": "4",
            "winner": "BREAK POINT"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 1",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "51.5",
            "odds": "70/100",
            "winner": "CHAGALL"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "For Horses",
            "pos": "5",
            "field": "6",
            "beaten": "4.75L",
            "wt": "53",
            "odds": "6",
            "winner": "KAVYA"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 1",
            "pos": "2",
            "field": "5",
            "beaten": "0.5L",
            "wt": "54",
            "odds": "7",
            "winner": "SOVEREIGN KING"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-6)",
            "note": "Chagall (Ajinkya), Namiri (Neeraj), 39 Pair moved together"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-5)",
            "note": "Chagall (Dhebe) 1-25 1000/1-09, 800/55, 600/41 Easy"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "1200m inner sand (-7)",
            "note": "Chagall (Ajinkya) 1-23 1000/1-08, 800/53, 600/39 Moved freely"
          },
          {
            "date": "28 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Chagall (Kirtish) 52 600 38, Moved freely"
          }
        ]
      }
    ]
  },
  {
    "no": 5,
    "official": 26,
    "name": "The Vijaypat Singhania Trophy",
    "class": "Class 2 / Horses Rated 60 to 86 (40 to 59 eligible)",
    "dist": "1600m",
    "time": "04:30 PM",
    "purse": "₹750000",
    "record": "15 Mar 2026 ZUCCARO 53.5 Kgs 1:33.96 Secs",
    "shape": "4-runner. Class 2 / Horses Rated 60 to 86 (40 to 59 eligible)",
    "similarRace": "IndiaRace: 1. ZACHARIAS (1) 2. NAMIRI (2) 3. BEE MAGICAL (3). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win BEE MAGICAL (3).",
    "irPick": "1. ZACHARIAS (1) 2. NAMIRI (2) 3. BEE MAGICAL (3)",
    "ourPick": "BEE MAGICAL (3)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 4,
        "name": "ZACHARIAS",
        "age": "4y dkb c",
        "pedigree": "Western Aristocrat(USA) - Watchmyscript",
        "trainer": "P Shroff",
        "jockey": "Vivek G",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "78 / 77",
        "last5": "2-6-2-4-3-.",
        "tissue": "7/2",
        "rank": 2,
        "verdict": "Last: 08 Aug 26 PUN 1800M 4/5 beaten 10.75 at 17/10 off 78, 58.5kg. 127 days out. HCP 56. Latest work 05 Dec MUM: Zacharias (Yash) 1-24 1000/1-08, 800/53, 600/39 Easy",
        "similar": "Nearest trip: 08 Aug 26 PUN 1800M Class 2, 4/5 beaten 10.75 vs BREAK POINT.",
        "form": [
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1800m",
            "cls": "Class 2",
            "pos": "4",
            "field": "5",
            "beaten": "10.75L",
            "wt": "58.5",
            "odds": "17/10",
            "winner": "BREAK POINT"
          },
          {
            "date": "15 Mar 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "2",
            "field": "7",
            "beaten": "0.5L",
            "wt": "57",
            "odds": "16/10",
            "winner": "BREAK POINT"
          },
          {
            "date": "01 Feb 26",
            "venue": "MUM",
            "dist": "2400m",
            "cls": "Term Race",
            "pos": "6",
            "field": "11",
            "beaten": "11.25L",
            "wt": "57",
            "odds": "9/2",
            "winner": "FYNBOS"
          },
          {
            "date": "10 Jan 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "2",
            "field": "7",
            "beaten": "2.25L",
            "wt": "57",
            "odds": "16/10",
            "winner": "BAYCHIMO"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-6)",
            "note": "Zacharias (Yash) 1-24 1000/1-08, 800/53, 600/39 Easy"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "1200m inner sand (-11)",
            "note": "Zacharias (Vivek G) 1-19 1000/1-05, 800/51, 600/38 Moved attractively"
          },
          {
            "date": "16 Nov",
            "venue": "PUN",
            "clock": "1400m gate practice (-16)",
            "note": "D'Artagnan (Kirtish), Cosmology (app), Zacharias (P.Dhebe), Delilah (Ajinkya), Golden Heart (Gore), Western Star (Avinash), Nicolo (Md Akram), Gray (Vishal), Thunder (Siddharth), Word Of Honour (S.J.Sunil), 1-29:65 600/35 3, 4, 5, 2 & 5, Thunder & Word Of Honour were slowly off from gate. Note D'Artagnan & Cosmology."
          },
          {
            "date": "11 Nov",
            "venue": "PUN",
            "clock": "1000m gate practice (-8)",
            "note": "Final Authority (Yash), Zacharias (Kirtish), 1-7 800 In 52 600 In 39 Pair jumped out well & moved freely."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 1,
        "name": "NAMIRI",
        "age": "4y dkb f",
        "pedigree": "Kingda Ka(AUS) - Oomph",
        "trainer": "P Shroff",
        "jockey": "Yash Narredu",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "71 / 71",
        "last5": "10-3-6-4-1-.",
        "tissue": "81/10",
        "rank": 3,
        "verdict": "Last: 02 Oct 26 PUN 1800M 4/7 beaten 3.25 at 15 off 71, 51kg. 72 days out. HCP 49. Latest work 08 Dec MUM: Chagall (Ajinkya), Namiri (Neeraj), 39 Pair moved together",
        "similar": "Nearest trip: 02 Oct 26 PUN 1800M Term Race, 4/7 beaten 3.25 vs ELYSIUM.",
        "form": [
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1800m",
            "cls": "Term Race",
            "pos": "4",
            "field": "7",
            "beaten": "3.25L",
            "wt": "51",
            "odds": "15",
            "winner": "ELYSIUM"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "6",
            "field": "6",
            "beaten": "8.25L",
            "wt": "55.5",
            "odds": "17/4",
            "winner": "DREAMER"
          },
          {
            "date": "15 Mar 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "3",
            "field": "7",
            "beaten": "2L",
            "wt": "55.5",
            "odds": "15/4",
            "winner": "BREAK POINT"
          },
          {
            "date": "01 Feb 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "10",
            "field": "10",
            "beaten": "6.25L",
            "wt": "46.5",
            "odds": "15/2",
            "winner": "KING KE"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-6)",
            "note": "Chagall (Ajinkya), Namiri (Neeraj), 39 Pair moved together"
          },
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
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Namiri (Neeraj), Cosmology (Siddharth), 56 600/41 Pair easy"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 2,
        "name": "BEE MAGICAL",
        "age": "4y b f",
        "pedigree": "Moonlight Magic(GB) - Bee Quick",
        "trainer": "Imtiaz A Sait",
        "jockey": "Neeraj Rawal",
        "wt": "55",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "60 / 69",
        "last5": "6-3-4-1-2-.",
        "tissue": "1/4",
        "rank": 1,
        "verdict": "Last: 12 Sep 26 PUN 1400M 1/8 beaten won at 9 off 60, 49kg. 92 days out. HCP 69. Latest work 06 Dec MUM: Bee Magical (C.S.Jodha), Age Of Reason (Neeraj), 1-35 1200/1-19, 1000/1-04, 800/51, 600/39 Pair looks fit",
        "similar": "Nearest trip: 12 Sep 26 PUN 1400M Class 2, 1/8 beaten 0 vs BEE MAGICAL.",
        "form": [
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "49",
            "odds": "9",
            "winner": "BEE MAGICAL"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "4",
            "field": "9",
            "beaten": "5L",
            "wt": "50",
            "odds": "7",
            "winner": "ZAFFERANO"
          },
          {
            "date": "24 Jul 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "3",
            "field": "7",
            "beaten": "7L",
            "wt": "50",
            "odds": "15",
            "winner": "ENCINO"
          },
          {
            "date": "30 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "6",
            "field": "8",
            "beaten": "8.25L",
            "wt": "50",
            "odds": "5/2",
            "winner": "ARDAKAN"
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
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-7)",
            "note": "Bee Magical (Neeraj), Market King (C.S. Jodha), 1-23 1000/1-08, 800/54, 600/41 Former finished 2ls ahead"
          },
          {
            "date": "20 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Bee Magical (Neeraj), Rivayat (Hamir), 1-05 800/51, 600/39 Pair moved nicely"
          },
          {
            "date": "14 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Rivayat (C.S.Jodha), Bee Magical (Hamir), 52 600/39 Former finished 3ls ahead"
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 3,
        "name": "LITTLE JOHN",
        "age": "4y b g",
        "pedigree": "Excellent Art(GB) - Alpha Centauri",
        "trainer": "Dallas Todywalla",
        "jockey": "Akshay Kumar",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-HOOD",
        "rtg": "65 / 64",
        "last5": "1-2-2-3-4-.",
        "tissue": "173/10",
        "rank": 4,
        "verdict": "Last: 29 Nov 26 MUM 1600M 3/3 beaten 6 at 25 off 65, 52.5kg. 14 days out. HCP 42. Latest work 23 Nov PUN: Little John (J.Chinoy), Wind Dancer (N.Bhosale), 1-06 800/52, 600/39 Pair moved together",
        "similar": "Nearest trip: 29 Nov 26 MUM 1600M Class 2, 3/3 beaten 6 vs COFFEE AT ELEVEN.",
        "form": [
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "3",
            "field": "3",
            "beaten": "6L",
            "wt": "52.5",
            "odds": "25",
            "winner": "COFFEE AT ELEVEN"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 2",
            "pos": "2",
            "field": "4",
            "beaten": "3.75L",
            "wt": "52.5",
            "odds": "2",
            "winner": "ROSARIO"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "2400m",
            "cls": "Class 3",
            "pos": "2",
            "field": "5",
            "beaten": "3L",
            "wt": "59.5",
            "odds": "18/10",
            "winner": "CACCINI"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "2400m",
            "cls": "Class 3",
            "pos": "1",
            "field": "3",
            "beaten": "won",
            "wt": "59",
            "odds": "90/100",
            "winner": "LITTLE JOHN"
          }
        ],
        "work": [
          {
            "date": "23 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Little John (J.Chinoy), Wind Dancer (N.Bhosale), 1-06 800/52, 600/39 Pair moved together"
          },
          {
            "date": "11 Nov",
            "venue": "PUN",
            "clock": "1200m inner sand (-10)",
            "note": "Little John (Gore) 1-20 1000 In 1-5 800 In 51 600 In 39 Extended."
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Little John (Gore) 54 600 39, Easy."
          },
          {
            "date": "26 Sep",
            "venue": "PUN",
            "clock": "1200m inner sand (-10)",
            "note": "Little John (Gore) 1-20 1000 1-06, 800 51, 600 39, A good display."
          }
        ]
      }
    ]
  },
  {
    "no": 6,
    "official": 27,
    "name": "The Nationalistic Plate",
    "class": "Class 5 / Horses Rated 1 to 26",
    "dist": "1400m",
    "time": "05:00 PM",
    "purse": "₹500000",
    "record": "14 Mar 2021 MIRACLE 54.5 Kgs 1:23.15 Secs",
    "shape": "7-runner. Class 5 / Horses Rated 1 to 26",
    "similarRace": "IndiaRace: 1. FRENZY (6) 2. NEUTRON (1) 3. RED ROSE (2). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win NEUTRON (1).",
    "irPick": "1. FRENZY (6) 2. NEUTRON (1) 3. RED ROSE (2)",
    "ourPick": "NEUTRON (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 2,
        "name": "NEUTRON",
        "age": "4y ch g",
        "pedigree": "New Bay(GB) - Navarra Queen(GB)",
        "trainer": "M K Jadhav",
        "jockey": "N S Parmar",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "26 / 26",
        "last5": "4-8-3-3-1-.",
        "tissue": "1/4",
        "rank": 1,
        "verdict": "Last: 10 Oct 26 PUN 1600M 3/10 beaten 5.5 at 4 off 26, 60kg. 64 days out. HCP 30.",
        "similar": "Nearest trip: 10 Oct 26 PUN 1600M Class 5, 3/10 beaten 5.5 vs TOUCH OF MYSTIC.",
        "form": [
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "3",
            "field": "10",
            "beaten": "5.5L",
            "wt": "60",
            "odds": "4",
            "winner": "TOUCH OF MYSTIC"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "3",
            "field": "10",
            "beaten": "6.75L",
            "wt": "55.5",
            "odds": "20",
            "winner": "GOLD BAR"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "10",
            "beaten": "19.25L",
            "wt": "57",
            "odds": "10",
            "winner": "ESTEBAN"
          },
          {
            "date": "15 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "9",
            "beaten": "7L",
            "wt": "54",
            "odds": "12",
            "winner": "NEUTRALIST"
          }
        ],
        "work": []
      },
      {
        "cloth": 2,
        "draw": 5,
        "name": "RED ROSE",
        "age": "3y b f",
        "pedigree": "Plumatic(GB) - Roses In Bloom",
        "trainer": "Aman Hussain",
        "jockey": "Akshay Kumar",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "27 / 26",
        "last5": "4-4-4-8-4-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 12 Sep 26 PUN 2000M 8/8 beaten 56.5 at 10 off 27, 54.5kg. 92 days out. HCP -3. Latest work 03 Dec MUM: Red Rose (Shubham) 1-08 800/53, 600/40 Moved freely",
        "similar": "Nearest trip: 08 Aug 26 PUN 1600M Maiden, 4/8 beaten 11.25 vs AGE OF REASON.",
        "form": [
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Maiden",
            "pos": "8",
            "field": "8",
            "beaten": "56.5L",
            "wt": "54.5",
            "odds": "10",
            "winner": "GOLDEN EYE"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "4",
            "field": "8",
            "beaten": "11.25L",
            "wt": "54.5",
            "odds": "18/10",
            "winner": "AGE OF REASON"
          },
          {
            "date": "21 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "4",
            "field": "8",
            "beaten": "10.25L",
            "wt": "54.5",
            "odds": "6",
            "winner": "BEAST MODE"
          },
          {
            "date": "12 Feb 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "4",
            "field": "7",
            "beaten": "5.25L",
            "wt": "54.5",
            "odds": "29/5",
            "winner": "ENRICH"
          }
        ],
        "work": [
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Red Rose (Shubham) 1-08 800/53, 600/40 Moved freely"
          },
          {
            "date": "28 Aug",
            "venue": "PUN",
            "clock": "1400m inner sand (-23)",
            "note": "Red Rose (Akshay G) 1-22 1000 1-06, 800 52, 600 38, Worked well."
          },
          {
            "date": "04 Aug",
            "venue": "PUN",
            "clock": "1200m inner sand (-11)",
            "note": "Red Rose (Akshay G) 1-19 1000 1-06, 800 50, 600 38, Moved nicely."
          },
          {
            "date": "29 Jul",
            "venue": "PUN",
            "clock": "1200m inner sand (-21)",
            "note": "Red Rose (Akshay G), Muqaddar (I.Shaikh), 1-09 800 53, 600 39, Former finished 2Ls ahead."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 7,
        "name": "SATYAVAN",
        "age": "3y b g",
        "pedigree": "Multitude - Mahashakti",
        "trainer": "Dallas Todywalla",
        "jockey": "Sam James",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "27 / 25",
        "last5": "4-6-7-5-3-.",
        "tissue": "97/5",
        "rank": 5,
        "verdict": "Last: 22 Oct 26 PUN 1600M 5/6 beaten 9.5 at 12 off 27, 56kg. 52 days out. HCP 2. Latest work 04 Dec MUM: Inheritance (N. Bhosale), Satyavan (Neeraj), 1-05 800/52, 600/39 Former finished 2ls ahead",
        "similar": "Nearest trip: 22 Oct 26 PUN 1600M Maiden, 5/6 beaten 9.5 vs NEW STAR.",
        "form": [
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "5",
            "field": "6",
            "beaten": "9.5L",
            "wt": "56",
            "odds": "12",
            "winner": "NEW STAR"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "7",
            "field": "11",
            "beaten": "7.75L",
            "wt": "56",
            "odds": "20",
            "winner": "BRAVION"
          },
          {
            "date": "22 Feb 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "6",
            "field": "10",
            "beaten": "14.5L",
            "wt": "56",
            "odds": "16",
            "winner": "MINARI"
          },
          {
            "date": "12 Feb 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "4",
            "field": "6",
            "beaten": "1.25L",
            "wt": "56",
            "odds": "9",
            "winner": "LATIOS"
          }
        ],
        "work": [
          {
            "date": "04 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-10)",
            "note": "Inheritance (N. Bhosale), Satyavan (Neeraj), 1-05 800/52, 600/39 Former finished 2ls ahead"
          },
          {
            "date": "11 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-6)",
            "note": "Carrina (Mosin), Satyavan (N.Bhosale), 39 Pair moved together."
          },
          {
            "date": "14 Oct",
            "venue": "PUN",
            "clock": "1000m gate practice (-10)",
            "note": "Romanos (Gore), Satyavan (N.Bhosale), 1-05 800 51, 600 38, Pair jumped out well & moved together."
          },
          {
            "date": "08 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Romanos (Vishal Bunde), Satyavan (N.Bhosale), 1-05 800 50, 600 38, Pair worked well."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 6,
        "name": "HORIZON",
        "age": "3y b f",
        "pedigree": "Phoenix Tower(USA) - Alba",
        "trainer": "M Narredu",
        "jockey": "Saurav Rawat",
        "wt": "58",
        "al": "5",
        "shoes": "A",
        "eq": "BLK-TS",
        "rtg": "26 / 24",
        "last5": "8-7-9-.",
        "tissue": "29/5",
        "rank": 2,
        "verdict": "Last: 05 Nov 26 PUN 1400M 9/14 beaten 7 at 20 off 26, 52kg. 38 days out. 5kg claim. HCP 13. Latest work 05 Dec MUM: Horizon (Vishal) 1-09 800/55, 600/42 Good jump",
        "similar": "Nearest trip: 05 Nov 26 PUN 1400M Class 4, 9/14 beaten 7 vs TOUCH OF MYSTIC.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "9",
            "field": "14",
            "beaten": "7L",
            "wt": "52",
            "odds": "20",
            "winner": "TOUCH OF MYSTIC"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "0",
            "field": "11",
            "beaten": "0L",
            "wt": "51.5",
            "odds": "",
            "winner": "RIZZ"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "7",
            "field": "10",
            "beaten": "19.25L",
            "wt": "54.5",
            "odds": "20",
            "winner": "SUKOON"
          },
          {
            "date": "15 Feb 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "8",
            "field": "8",
            "beaten": "26.5L",
            "wt": "54",
            "odds": "25",
            "winner": "GUNFIRE"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-6)",
            "note": "Horizon (Vishal) 1-09 800/55, 600/42 Good jump"
          },
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "1000m gate practice (-4)",
            "note": "Word Of Honour (S.J. Sunil), Horizon (Vishal), 1-11 800/56, 600/42 Pair jumped out well & finished level"
          },
          {
            "date": "19 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Icefall (RB), Horizon (Vishal), 56 600/41 Former finished a length ahead"
          },
          {
            "date": "28 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Golden Heart (Saurav), Horizon (S.J.Sunil), 52 600 39, Former finished 2Ls ahead"
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 3,
        "name": "IRISH TWIST",
        "age": "3y b f",
        "pedigree": "Plumatic(GB) - Medora",
        "trainer": "Faisal A Abbas",
        "jockey": "C Umesh",
        "wt": "58",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "26 / 24",
        "last5": "9-5-5-.",
        "tissue": "35/2",
        "rank": 4,
        "verdict": "Last: 11 Oct 26 PUN 1400M 5/8 beaten 9.75 at 20 off 26, 54.5kg. 63 days out. HCP 3. Latest work 26 Oct PUN: Irish Twist (Nazil) 1-06 800 52, 600 39, Moved freely",
        "similar": "Nearest trip: 11 Oct 26 PUN 1400M Maiden, 5/8 beaten 9.75 vs SIR CHURCHILL.",
        "form": [
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "5",
            "field": "8",
            "beaten": "9.75L",
            "wt": "54.5",
            "odds": "20",
            "winner": "SIR CHURCHILL"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "5",
            "field": "11",
            "beaten": "6.5L",
            "wt": "54.5",
            "odds": "20",
            "winner": "BRAVION"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "9",
            "field": "11",
            "beaten": "12.5L",
            "wt": "51.5",
            "odds": "20",
            "winner": "ZAYYAN"
          }
        ],
        "work": [
          {
            "date": "26 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Irish Twist (Nazil) 1-06 800 52, 600 39, Moved freely"
          },
          {
            "date": "09 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Irish Twist (Umesh), Umeed (Nazil), 1-06 800 50, 600 37, Former finished 3Ls ahead."
          },
          {
            "date": "03 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Irish Twist (Amyn) 55 600 42, Easy."
          },
          {
            "date": "20 Jul",
            "venue": "PUN",
            "clock": "1000m gate practice (-8)",
            "note": "Irish Twist (Amyn), Regal Warrior (Umesh), 1-07 800 52, 600 39, Pair jumped out well & finished together."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 1,
        "name": "FRENZY",
        "age": "3y ch f",
        "pedigree": "Sanus Per Aquam(IRE) - Silken Touch",
        "trainer": "P S Chouhan",
        "jockey": "P S Kaviraj",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "24 / 22",
        "last5": "11-5-4-10-2-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 15 Nov 26 PUN 1600M 10/15 beaten 11 at 20 off 24, 50kg. 28 days out. HCP -19. Latest work 07 Dec MUM: Frenzy (Kaviraj), Rainbow Connection (Bhawani), 1-04 800/50, 600/37 Former urged & finished 4ls ahead",
        "similar": "Nearest trip: 15 Nov 26 PUN 1600M Class 4, 10/15 beaten 11 vs RAINBOW CONNECTION.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "10",
            "field": "15",
            "beaten": "11L",
            "wt": "50",
            "odds": "20",
            "winner": "RAINBOW CONNECTION"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "4",
            "field": "6",
            "beaten": "7.75L",
            "wt": "54.5",
            "odds": "20",
            "winner": "NEW STAR"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "5",
            "field": "12",
            "beaten": "7L",
            "wt": "54.5",
            "odds": "20",
            "winner": "PURE SOUL"
          },
          {
            "date": "02 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "11",
            "field": "12",
            "beaten": "18L",
            "wt": "54.5",
            "odds": "20",
            "winner": "COFFEE AT ELEVEN"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-11)",
            "note": "Frenzy (Kaviraj), Rainbow Connection (Bhawani), 1-04 800/50, 600/37 Former urged & finished 4ls ahead"
          },
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-6)",
            "note": "Frenzy (Kaviraj), Rainbow Connection (App), 54 600/40 Former started 3ls behind & finished level"
          },
          {
            "date": "09 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Frenzy (Kaviraj), Bezalel (app), 1-07 800 52, 600 38 Former started 2Ls behind & finished level."
          },
          {
            "date": "19 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Frenzy (Kaviraj) 54 600 39, Easy."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 4,
        "name": "LUNA",
        "age": "4y ch f",
        "pedigree": "Moonlight Magic(GB) - Merveilleuse",
        "trainer": "M K Jadhav",
        "jockey": "S J Sunil",
        "wt": "55",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "20 / 18",
        "last5": "10-6-3-8-5-.",
        "tissue": "41/5",
        "rank": 3,
        "verdict": "Last: 12 Sep 26 PUN 1600M 8/9 beaten 9.25 at 8 off 20, 58.5kg. 92 days out. HCP 10. Latest work 06 Dec MUM: Luna (D.A.Naik), Exuma (RB), 1-21 1000/1-07, 800/54, 600/41 Former finished 6ls ahead",
        "similar": "Nearest trip: 12 Sep 26 PUN 1600M Class 5, 8/9 beaten 9.25 vs BALENO.",
        "form": [
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "8",
            "field": "9",
            "beaten": "9.25L",
            "wt": "58.5",
            "odds": "8",
            "winner": "BALENO"
          },
          {
            "date": "29 Mar 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "3",
            "field": "8",
            "beaten": "3.5L",
            "wt": "58",
            "odds": "15",
            "winner": "AEON FLUX"
          },
          {
            "date": "31 Jan 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "6",
            "field": "12",
            "beaten": "6.75L",
            "wt": "60.5",
            "odds": "15",
            "winner": "ALGONQUIN"
          },
          {
            "date": "18 Jan 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "10",
            "field": "14",
            "beaten": "9.75L",
            "wt": "52",
            "odds": "15",
            "winner": "AMERICAN EAGLE"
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
            "date": "07 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Tonto (Dhebe), Luna (Parmar), 52 600 In 39 Pair level."
          },
          {
            "date": "27 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "South Beach (app), Luna (Dhebe), 53 600 39, Former finished 2Ls ahead"
          },
          {
            "date": "14 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Shamara (P.Dhebe), Luna (Ranjane), 1-05 800 51, 600 38, Former pleased & finished 5Ls ahead."
          }
        ]
      }
    ]
  }
];

export const SHEET: SheetMeeting = {
  "banner": "RWITC MUMBAI",
  "title": "HANDICAP ANALYSIS & FORM RATING (LTO)",
  "when": "13-12-2026 - MUM - SUNDAY - 6 CARD",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 13 Dec 26.",
  "note": "BNC RTG is the last published official mark. LTO and HCP use the Indian kg scale: 2 rating points = 1 kg, 1 length ≈ 0.17s, and 1 length = 1 kg at 1200m (scale factor = dist/1200). A beaten horse is mark-ran-off minus that kg-behind times 2. Last-run kg vs the class average (55 kg, or 53 kg in Class 5) is also scaled by dist/1200; maidens skip that so 56 vs 54.5 set-weights are not mixed in. HCP is that last-start figure plus 2 points per kg apprentice claim. Official allotted kg is Base + (Rating − topweight Rating)/2, capped 47–62 kg. Green HCP is well-in versus that allotted weight, red is well-out. First starters and runs beaten 20L+ show ###. Speed RTG is last winning time plus beaten lengths, per 200m (lower is faster). Tissue is a 120% book, not official odds.",
  "races": [
    {
      "no": 1,
      "official": 22,
      "name": "The Rajasthan Royals Plate",
      "class": "Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
      "dist": "2000m",
      "distM": 2000,
      "time": "02:30 PM",
      "timeCode": "2.30",
      "code": "20mC4",
      "field": 5,
      "runners": [
        {
          "cloth": 1,
          "draw": 4,
          "name": "CARADOC",
          "filly": false,
          "trainer": "Dallas Todywalla",
          "jockey": "Akshay Kumar",
          "age": "4y ch c",
          "wt": 59,
          "al": "",
          "bnc": 42,
          "rtgCh": -1,
          "l2": {
            "days": 91,
            "card": "84",
            "pos": 2,
            "odds": "7/2",
            "btl": 4.5,
            "lto": 25,
            "distM": 2400,
            "rtg": 41,
            "cls": "Class 3",
            "wt": 55.5
          },
          "l1": {
            "days": 77,
            "card": "100",
            "pos": 4,
            "odds": "5/2",
            "btl": 4.25,
            "lto": 20,
            "distM": 1600,
            "rtg": 43,
            "cls": "Class 3",
            "wt": 50.5
          },
          "nty": null,
          "open": 7,
          "tissue": "3/1",
          "rank": 2,
          "speed": 12.48,
          "track": 70,
          "distDelta": -400,
          "wtDelta": 8.5,
          "cls": "Class 3",
          "hcp": 20,
          "dp": 11,
          "days": 77,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 5,
          "name": "FLASH MOB",
          "filly": true,
          "trainer": "Faisal A Abbas",
          "jockey": "C Umesh",
          "age": "4y b f",
          "wt": 58,
          "al": "",
          "bnc": 40,
          "rtgCh": 15,
          "l2": {
            "days": 77,
            "card": "106",
            "pos": 1,
            "odds": "4.25",
            "btl": 0,
            "lto": 25,
            "distM": 2000,
            "rtg": 25,
            "cls": "Class 5",
            "wt": 61
          },
          "l1": {
            "days": 43,
            "card": "147",
            "pos": 7,
            "odds": "7/2",
            "btl": 21,
            "lto": "###",
            "distM": 2400,
            "rtg": 40,
            "cls": "Class 4",
            "wt": 59
          },
          "nty": null,
          "open": null,
          "tissue": "7/5",
          "rank": 1,
          "speed": 13.29,
          "track": 70,
          "distDelta": 400,
          "wtDelta": -1,
          "cls": "Class 4",
          "hcp": 25,
          "dp": 6,
          "days": 43,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 3,
          "name": "GOLDEN GUN",
          "filly": false,
          "trainer": "M Narredu",
          "jockey": "Yash Narredu",
          "age": "3y ch c",
          "wt": 53,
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
            "days": 43,
            "card": "146",
            "pos": 7,
            "odds": "20",
            "btl": 5,
            "lto": 18,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": 3,
          "tissue": "39/10",
          "rank": 3,
          "speed": 12.6,
          "track": 50,
          "distDelta": -600,
          "wtDelta": -3,
          "cls": "Maiden",
          "hcp": 18,
          "dp": 6,
          "days": 43,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 2,
          "name": "BRITANNIA",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Vivek G",
          "age": "3y b f",
          "wt": 52.5,
          "al": "",
          "bnc": 29,
          "rtgCh": null,
          "l2": {
            "days": 84,
            "card": "95",
            "pos": 6,
            "odds": "8",
            "btl": 8.75,
            "lto": 10,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 56,
            "card": "136",
            "pos": 2,
            "odds": "1",
            "btl": 3.25,
            "lto": 17,
            "distM": 1600,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 54.5
          },
          "nty": null,
          "open": 0.85,
          "tissue": "22/5",
          "rank": 4,
          "speed": 12.56,
          "track": 50,
          "distDelta": -400,
          "wtDelta": -2,
          "cls": "Class 4",
          "hcp": 17,
          "dp": 8,
          "days": 56,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 1,
          "name": "DELILAH",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Neeraj Rawal",
          "age": "3y ch f",
          "wt": 52,
          "al": "",
          "bnc": 28,
          "rtgCh": 1,
          "l2": {
            "days": 43,
            "card": "146",
            "pos": 12,
            "odds": "15",
            "btl": 8,
            "lto": 11,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 14,
            "card": "4",
            "pos": 3,
            "odds": "7",
            "btl": 0.5,
            "lto": 15,
            "distM": 1600,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 51
          },
          "nty": null,
          "open": 2.5,
          "tissue": "45/8",
          "rank": 5,
          "speed": 12.52,
          "track": 85,
          "distDelta": -400,
          "wtDelta": 1,
          "cls": "Class 4",
          "hcp": 15,
          "dp": 2,
          "days": 14,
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
          3,
          4,
          5
        ],
        "hcpRtg": [
          2,
          1,
          3,
          4
        ],
        "speed": [
          1,
          5,
          4,
          3
        ]
      }
    },
    {
      "no": 2,
      "official": 23,
      "name": "The Indian Navy Trophy",
      "class": "Class 4 / Horses Rated 20 to 46 (0 to 19 eligible), For Horses 4 years old and over",
      "dist": "1200m",
      "distM": 1200,
      "time": "03:00 PM",
      "timeCode": "3.00",
      "code": "12mC4",
      "field": 7,
      "runners": [
        {
          "cloth": 1,
          "draw": 3,
          "name": "EL MORAN",
          "filly": false,
          "trainer": "Narendra Lagad",
          "jockey": "Avinash Paswan",
          "age": "4y b g",
          "wt": 59,
          "al": "5",
          "bnc": 43,
          "rtgCh": -3,
          "l2": {
            "days": 52,
            "card": "140",
            "pos": 6,
            "odds": "12",
            "btl": 9.75,
            "lto": 21,
            "distM": 1200,
            "rtg": 48,
            "cls": "Class 3",
            "wt": 51
          },
          "l1": {
            "days": 28,
            "card": "162",
            "pos": 7,
            "odds": "6",
            "btl": 9.75,
            "lto": 41,
            "distM": 1200,
            "rtg": 46,
            "cls": "Class 4",
            "wt": 62
          },
          "nty": null,
          "open": 2.5,
          "tissue": "7/10",
          "rank": 1,
          "speed": 11.98,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -3,
          "cls": "Class 4",
          "hcp": 51,
          "dp": 4,
          "days": 28,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 2,
          "draw": 5,
          "name": "VICTORIOUS OMEN",
          "filly": true,
          "trainer": "S Waheed",
          "jockey": "Saurav Rawat",
          "age": "4y b f",
          "wt": 58.5,
          "al": "5",
          "bnc": 42,
          "rtgCh": -2,
          "l2": {
            "days": 43,
            "card": "145",
            "pos": 3,
            "odds": "12",
            "btl": 3.5,
            "lto": 51,
            "distM": 1200,
            "rtg": 45,
            "cls": "Class 4",
            "wt": 61.5
          },
          "l1": {
            "days": 28,
            "card": "158",
            "pos": 7,
            "odds": "20",
            "btl": 13.5,
            "lto": 8,
            "distM": 1400,
            "rtg": 44,
            "cls": "Class 3",
            "wt": 53
          },
          "nty": null,
          "open": 7,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.67,
          "track": 50,
          "distDelta": 200,
          "wtDelta": 5.5,
          "cls": "Class 3",
          "hcp": 18,
          "dp": 4,
          "days": 28,
          "tone": "plain",
          "hcpKg": -5
        },
        {
          "cloth": 3,
          "draw": 1,
          "name": "MARIUS",
          "filly": false,
          "trainer": "Aman Hussain",
          "jockey": "S G Prasad",
          "age": "4y b g",
          "wt": 57.5,
          "al": "",
          "bnc": 40,
          "rtgCh": 8,
          "l2": {
            "days": 127,
            "card": "30",
            "pos": 4,
            "odds": "20",
            "btl": 4.5,
            "lto": 26,
            "distM": 1200,
            "rtg": 34,
            "cls": "Class 4",
            "wt": 55.5
          },
          "l1": {
            "days": 63,
            "card": "124",
            "pos": 1,
            "odds": "6",
            "btl": 0,
            "lto": 40,
            "distM": 1400,
            "rtg": 32,
            "cls": "Class 4",
            "wt": 55
          },
          "nty": null,
          "open": 1.8,
          "tissue": "41/10",
          "rank": 3,
          "speed": 12.1,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 2.5,
          "cls": "Class 4",
          "hcp": 40,
          "dp": 9,
          "days": 63,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 2,
          "name": "MOONLIGHT KISS",
          "filly": true,
          "trainer": "Narendra Lagad",
          "jockey": "Ankush",
          "age": "6y b m",
          "wt": 55.5,
          "al": "5",
          "bnc": 36,
          "rtgCh": -1,
          "l2": {
            "days": 56,
            "card": "133",
            "pos": 6,
            "odds": "4",
            "btl": 9.25,
            "lto": 27,
            "distM": 1000,
            "rtg": 38,
            "cls": "Class 4",
            "wt": 57.5
          },
          "l1": {
            "days": 28,
            "card": "159",
            "pos": 3,
            "odds": "10",
            "btl": 4.25,
            "lto": 34,
            "distM": 1200,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 57.5
          },
          "nty": null,
          "open": 4.5,
          "tissue": "12/5",
          "rank": 2,
          "speed": 11.78,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -2,
          "cls": "Class 4",
          "hcp": 44,
          "dp": 4,
          "days": 28,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 5,
          "draw": 7,
          "name": "JAGGER",
          "filly": false,
          "trainer": "Nosher Cama",
          "jockey": "Dario Vargiu",
          "age": "5y b g",
          "wt": 54.5,
          "al": "",
          "bnc": 34,
          "rtgCh": -1,
          "l2": {
            "days": 72,
            "card": "107",
            "pos": 1,
            "odds": "15",
            "btl": 0,
            "lto": 23,
            "distM": 1400,
            "rtg": 23,
            "cls": "Class 5",
            "wt": 60
          },
          "l1": {
            "days": 38,
            "card": "157",
            "pos": 10,
            "odds": "12",
            "btl": 7,
            "lto": 22,
            "distM": 1400,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 56.5
          },
          "nty": null,
          "open": 8,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.57,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -2,
          "cls": "Class 4",
          "hcp": 22,
          "dp": 5,
          "days": 38,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 6,
          "name": "BRASILIER",
          "filly": false,
          "trainer": "Himmat Singh",
          "jockey": "C S Jodha",
          "age": "4y b g",
          "wt": 54,
          "al": "",
          "bnc": 33,
          "rtgCh": -2,
          "l2": {
            "days": 56,
            "card": "136",
            "pos": 6,
            "odds": "10",
            "btl": 5.75,
            "lto": 29,
            "distM": 1600,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 58.5
          },
          "l1": {
            "days": 43,
            "card": "145",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1200,
            "rtg": 33,
            "cls": "Class 4",
            "wt": 55.5
          },
          "nty": null,
          "open": 6,
          "tissue": "143/10",
          "rank": 4,
          "speed": null,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -1.5,
          "cls": "Class 4",
          "hcp": 29,
          "dp": 6,
          "days": 43,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 4,
          "name": "TREASURE GOLD",
          "filly": false,
          "trainer": "Bezan Chenoy",
          "jockey": "Omkar Akhade",
          "age": "9y b g",
          "wt": 50,
          "al": "5",
          "bnc": 25,
          "rtgCh": -3,
          "l2": {
            "days": 56,
            "card": "136",
            "pos": 10,
            "odds": "20",
            "btl": 9.75,
            "lto": 9,
            "distM": 1600,
            "rtg": 31,
            "cls": "Class 4",
            "wt": 56.5
          },
          "l1": {
            "days": 28,
            "card": "165",
            "pos": 13,
            "odds": "20",
            "btl": 12,
            "lto": -12,
            "distM": 1600,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 52
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.91,
          "track": 70,
          "distDelta": 400,
          "wtDelta": -2,
          "cls": "Class 4",
          "hcp": -2,
          "dp": 4,
          "days": 28,
          "tone": "plain",
          "hcpKg": -5
        }
      ],
      "picks": {
        "win": 1,
        "plc": 4,
        "upset": 3,
        "lto": [
          1,
          3,
          4,
          5
        ],
        "hcpRtg": [
          1,
          4,
          3,
          6
        ],
        "speed": [
          4,
          1,
          3,
          5
        ]
      }
    },
    {
      "no": 3,
      "official": 24,
      "name": "The Amateur Riders' Club Trophy",
      "class": "Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
      "dist": "1000m",
      "distM": 1000,
      "time": "03:30 PM",
      "timeCode": "3.30",
      "code": "10mC3",
      "field": 6,
      "runners": [
        {
          "cloth": 1,
          "draw": 5,
          "name": "SPOTLIGHT",
          "filly": true,
          "trainer": "Aman Hussain",
          "jockey": "Omkar Akhade",
          "age": "5y b m",
          "wt": 61.5,
          "al": "5",
          "bnc": 65,
          "rtgCh": 8,
          "l2": {
            "days": 92,
            "card": "77",
            "pos": 1,
            "odds": "18/10",
            "btl": 0,
            "lto": 42,
            "distM": 1100,
            "rtg": 42,
            "cls": "Class 4",
            "wt": 60
          },
          "l1": {
            "days": 49,
            "card": "107",
            "pos": 1,
            "odds": "7/2",
            "btl": 0,
            "lto": 65,
            "distM": 1200,
            "rtg": 57,
            "cls": "Class 3",
            "wt": 58.5
          },
          "nty": null,
          "open": 2,
          "tissue": "2/5",
          "rank": 1,
          "speed": 12.14,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 3,
          "cls": "Class 3",
          "hcp": 75,
          "dp": 7,
          "days": 49,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 2,
          "draw": 1,
          "name": "ADMIRABLE",
          "filly": true,
          "trainer": "P S Chouhan",
          "jockey": "S Siddharth",
          "age": "3y b f",
          "wt": 58.5,
          "al": "2.5",
          "bnc": 59,
          "rtgCh": 11,
          "l2": {
            "days": 91,
            "card": "83",
            "pos": 4,
            "odds": "7/2",
            "btl": 1.25,
            "lto": 41,
            "distM": 1200,
            "rtg": 48,
            "cls": "Class 3",
            "wt": 52.5
          },
          "l1": {
            "days": 52,
            "card": "140",
            "pos": 1,
            "odds": "4",
            "btl": 0,
            "lto": 59,
            "distM": 1200,
            "rtg": 48,
            "cls": "Class 3",
            "wt": 51
          },
          "nty": null,
          "open": 2,
          "tissue": "16/5",
          "rank": 2,
          "speed": 11.37,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 7.5,
          "cls": "Class 3",
          "hcp": 64,
          "dp": 7,
          "days": 52,
          "tone": "pick",
          "hcpKg": -2.5
        },
        {
          "cloth": 3,
          "draw": 3,
          "name": "NEPTUNE",
          "filly": true,
          "trainer": "Adhiraj S Jodha",
          "jockey": "Sam James",
          "age": "4y dkb f",
          "wt": 55.5,
          "al": "",
          "bnc": 53,
          "rtgCh": 0,
          "l2": {
            "days": 91,
            "card": "83",
            "pos": 2,
            "odds": "10",
            "btl": 0.75,
            "lto": 48,
            "distM": 1200,
            "rtg": 51,
            "cls": "Class 3",
            "wt": 54
          },
          "l1": {
            "days": 38,
            "card": "154",
            "pos": 4,
            "odds": "11/2",
            "btl": 1.5,
            "lto": 53,
            "distM": 1000,
            "rtg": 53,
            "cls": "Class 3",
            "wt": 56.5
          },
          "nty": null,
          "open": 6,
          "tissue": "58/5",
          "rank": 4,
          "speed": 11.69,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -1,
          "cls": "Class 3",
          "hcp": 53,
          "dp": 5,
          "days": 38,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 6,
          "name": "STORM CLOUD",
          "filly": false,
          "trainer": "Narendra Lagad",
          "jockey": "Avinash Paswan",
          "age": "5y b h",
          "wt": 53.5,
          "al": "5",
          "bnc": 49,
          "rtgCh": -1,
          "l2": {
            "days": 38,
            "card": "154",
            "pos": 3,
            "odds": "15",
            "btl": 1.5,
            "lto": 46,
            "distM": 1000,
            "rtg": 49,
            "cls": "Class 3",
            "wt": 54.5
          },
          "l1": {
            "days": 28,
            "card": "158",
            "pos": 6,
            "odds": "12",
            "btl": 13.5,
            "lto": 21,
            "distM": 1400,
            "rtg": 50,
            "cls": "Class 3",
            "wt": 56
          },
          "nty": null,
          "open": 6,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.66,
          "track": 70,
          "distDelta": 400,
          "wtDelta": -2.5,
          "cls": "Class 3",
          "hcp": 31,
          "dp": 4,
          "days": 28,
          "tone": "plain",
          "hcpKg": -5
        },
        {
          "cloth": 5,
          "draw": 2,
          "name": "UNDERCOVER",
          "filly": false,
          "trainer": "Faisal A Abbas",
          "jockey": "C Umesh",
          "age": "4y ch c",
          "wt": 53,
          "al": "",
          "bnc": 48,
          "rtgCh": 2,
          "l2": {
            "days": 127,
            "card": "30",
            "pos": 2,
            "odds": "6/10",
            "btl": 0,
            "lto": 59,
            "distM": 1200,
            "rtg": 46,
            "cls": "Class 4",
            "wt": 61.5
          },
          "l1": {
            "days": 72,
            "card": "110",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1200,
            "rtg": 48,
            "cls": "Class 3",
            "wt": 53.5
          },
          "nty": null,
          "open": 6,
          "tissue": "59/10",
          "rank": 3,
          "speed": null,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -0.5,
          "cls": "Class 3",
          "hcp": 59,
          "dp": 10,
          "days": 72,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 4,
          "name": "DREAMS COME TRUE",
          "filly": true,
          "trainer": "Sanjay Kolse",
          "jockey": "Neeraj Rawal",
          "age": "3y dkb f",
          "wt": 51.5,
          "al": "",
          "bnc": 45,
          "rtgCh": 2,
          "l2": {
            "days": 64,
            "card": "118",
            "pos": 2,
            "odds": "11/4",
            "btl": 0.75,
            "lto": 48,
            "distM": 1100,
            "rtg": 41,
            "cls": "Class 4",
            "wt": 59.5
          },
          "l1": {
            "days": 38,
            "card": "154",
            "pos": 2,
            "odds": "11/10",
            "btl": 1.5,
            "lto": 35,
            "distM": 1000,
            "rtg": 43,
            "cls": "Class 3",
            "wt": 51.5
          },
          "nty": null,
          "open": 5,
          "tissue": "24/1",
          "rank": 5,
          "speed": 11.67,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 35,
          "dp": 5,
          "days": 38,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 1,
        "plc": 2,
        "upset": 5,
        "lto": [
          1,
          2,
          3,
          6
        ],
        "hcpRtg": [
          1,
          2,
          5,
          3
        ],
        "speed": [
          2,
          6,
          3,
          1
        ]
      }
    },
    {
      "no": 4,
      "official": 25,
      "name": "The A. C. Ardeshir Trophy (Gr.3)",
      "class": "Term Race / For Horses 3 years old and over (No allowance can be claimed)",
      "dist": "1600m",
      "distM": 1600,
      "time": "04:00 PM",
      "timeCode": "4.00",
      "code": "16mTRM",
      "field": 8,
      "runners": [
        {
          "cloth": 1,
          "draw": 5,
          "name": "FYNBOS",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Vivek G",
          "age": "4y b f",
          "wt": 59,
          "al": "",
          "bnc": 116,
          "rtgCh": 3,
          "l2": {
            "days": 84,
            "card": "96",
            "pos": 2,
            "odds": "40/100",
            "btl": 0.5,
            "lto": 113,
            "distM": 2800,
            "rtg": 113,
            "cls": "Term Race",
            "wt": 55.5
          },
          "l1": {
            "days": 28,
            "card": "163",
            "pos": 1,
            "odds": "26/100",
            "btl": 0,
            "lto": 116,
            "distM": 2000,
            "rtg": 113,
            "cls": "Term Race",
            "wt": 59
          },
          "nty": null,
          "open": 0.3,
          "tissue": "27/10",
          "rank": 2,
          "speed": 12.71,
          "track": 70,
          "distDelta": 400,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 116,
          "dp": 4,
          "days": 28,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 7,
          "name": "KAVYA",
          "filly": true,
          "trainer": "M K Jadhav",
          "jockey": "N S Parmar",
          "age": "4y b f",
          "wt": 57,
          "al": "",
          "bnc": 111,
          "rtgCh": -2,
          "l2": {
            "days": 92,
            "card": "79",
            "pos": 1,
            "odds": "7/2",
            "btl": 0,
            "lto": 110,
            "distM": 1600,
            "rtg": 110,
            "cls": "For Horses",
            "wt": 57.5
          },
          "l1": {
            "days": 72,
            "card": "111",
            "pos": 2,
            "odds": "90/100",
            "btl": 0.75,
            "lto": 123,
            "distM": 1800,
            "rtg": 113,
            "cls": "Term Race",
            "wt": 59
          },
          "nty": null,
          "open": 4,
          "tissue": "7/8",
          "rank": 1,
          "speed": 12.19,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -2,
          "cls": "Term Race",
          "hcp": 123,
          "dp": 10,
          "days": 72,
          "tone": "pick",
          "hcpKg": 0.5
        },
        {
          "cloth": 3,
          "draw": 3,
          "name": "SOVEREIGN KING",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "Antony Raj S",
          "age": "4y b c",
          "wt": 56.5,
          "al": "",
          "bnc": 110,
          "rtgCh": 0,
          "l2": {
            "days": 92,
            "card": "79",
            "pos": 3,
            "odds": "17/4",
            "btl": 3.25,
            "lto": 107,
            "distM": 1600,
            "rtg": 105,
            "cls": "For Horses",
            "wt": 59
          },
          "l1": {
            "days": 49,
            "card": "113",
            "pos": 4,
            "odds": "12",
            "btl": 14.5,
            "lto": 60,
            "distM": 2400,
            "rtg": 110,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": null,
          "open": 8,
          "tissue": "24/1",
          "rank": 8,
          "speed": 13.33,
          "track": 70,
          "distDelta": 800,
          "wtDelta": -0.5,
          "cls": "Term Race",
          "hcp": 60,
          "dp": 7,
          "days": 49,
          "tone": "plain",
          "hcpKg": 0.5
        },
        {
          "cloth": 4,
          "draw": 1,
          "name": "DREAM ALLIANCE",
          "filly": false,
          "trainer": "Imtiaz A Sait",
          "jockey": "Neeraj Rawal",
          "age": "6y b g",
          "wt": 52,
          "al": "",
          "bnc": 103,
          "rtgCh": 0,
          "l2": {
            "days": 92,
            "card": "79",
            "pos": 2,
            "odds": "6",
            "btl": 2.5,
            "lto": 95,
            "distM": 1600,
            "rtg": 103,
            "cls": "For Horses",
            "wt": 54.5
          },
          "l1": {
            "days": 50,
            "card": "105",
            "pos": 3,
            "odds": "12",
            "btl": 6,
            "lto": 83,
            "distM": 3000,
            "rtg": 103,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 14.52,
          "track": 70,
          "distDelta": 1400,
          "wtDelta": -5,
          "cls": "Term Race",
          "hcp": 83,
          "dp": 7,
          "days": 50,
          "tone": "plain",
          "hcpKg": -0.5
        },
        {
          "cloth": 5,
          "draw": 6,
          "name": "ONCE YOU GO BLACK",
          "filly": false,
          "trainer": "James Mckeown",
          "jockey": "Dario Vargiu",
          "age": "7y dkb h",
          "wt": 52,
          "al": "",
          "bnc": 104,
          "rtgCh": -3,
          "l2": {
            "days": 49,
            "card": "112",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1600,
            "rtg": 107,
            "cls": "Term Race",
            "wt": 57
          },
          "l1": {
            "days": 35,
            "card": "5",
            "pos": 6,
            "odds": "4",
            "btl": 7,
            "lto": 101,
            "distM": 1400,
            "rtg": 107,
            "cls": "For Horses",
            "wt": 59.5
          },
          "nty": null,
          "open": null,
          "tissue": "125/8",
          "rank": 4,
          "speed": 12.87,
          "track": 70,
          "distDelta": -200,
          "wtDelta": -7.5,
          "cls": "For Horses",
          "hcp": 101,
          "dp": 5,
          "days": 35,
          "tone": "plain",
          "hcpKg": -1
        },
        {
          "cloth": 6,
          "draw": 2,
          "name": "PRIDE'S PRINCE",
          "filly": false,
          "trainer": "Imtiaz A Sait",
          "jockey": "Akshay Kumar",
          "age": "6y ch g",
          "wt": 52,
          "al": "",
          "bnc": 110,
          "rtgCh": 0,
          "l2": {
            "days": 79,
            "card": "54",
            "pos": 4,
            "odds": null,
            "btl": 2.5,
            "lto": 85,
            "distM": 1600,
            "rtg": null,
            "cls": "Term Race",
            "wt": 55.5
          },
          "l1": {
            "days": 49,
            "card": "112",
            "pos": 2,
            "odds": "12",
            "btl": 0,
            "lto": 115,
            "distM": 1600,
            "rtg": 110,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": null,
          "open": 8,
          "tissue": "31/10",
          "rank": 3,
          "speed": 12.3,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -5,
          "cls": "Term Race",
          "hcp": 115,
          "dp": 7,
          "days": 49,
          "tone": "pick",
          "hcpKg": -4
        },
        {
          "cloth": 7,
          "draw": 4,
          "name": "BREAK POINT",
          "filly": false,
          "trainer": "P S Chouhan",
          "jockey": "P S Kaviraj",
          "age": "5y b g",
          "wt": 50.5,
          "al": "",
          "bnc": 95,
          "rtgCh": -1,
          "l2": {
            "days": 43,
            "card": "144",
            "pos": 1,
            "odds": "1",
            "btl": 0,
            "lto": 83,
            "distM": 1600,
            "rtg": 83,
            "cls": "Class 1",
            "wt": 50
          },
          "l1": {
            "days": 14,
            "card": "3",
            "pos": 3,
            "odds": "12",
            "btl": 4.75,
            "lto": 86,
            "distM": 1400,
            "rtg": 96,
            "cls": "Class 1",
            "wt": 55.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.51,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -5,
          "cls": "Class 1",
          "hcp": 86,
          "dp": 2,
          "days": 14,
          "tone": "plain",
          "hcpKg": 2
        },
        {
          "cloth": 8,
          "draw": 8,
          "name": "CHAGALL",
          "filly": false,
          "trainer": "P Shroff",
          "jockey": "P P Dhebe",
          "age": "6y ch h",
          "wt": 50.5,
          "al": "",
          "bnc": 102,
          "rtgCh": 13,
          "l2": {
            "days": 77,
            "card": "102",
            "pos": 1,
            "odds": "70/100",
            "btl": 0,
            "lto": 89,
            "distM": 1400,
            "rtg": 89,
            "cls": "Class 1",
            "wt": 51.5
          },
          "l1": {
            "days": 43,
            "card": "144",
            "pos": 2,
            "odds": "4",
            "btl": 4,
            "lto": 101,
            "distM": 1600,
            "rtg": 101,
            "cls": "Class 1",
            "wt": 59
          },
          "nty": null,
          "open": null,
          "tissue": "125/8",
          "rank": 5,
          "speed": 12.44,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -8.5,
          "cls": "Class 1",
          "hcp": 101,
          "dp": 6,
          "days": 43,
          "tone": "plain",
          "hcpKg": -1.5
        }
      ],
      "picks": {
        "win": 2,
        "plc": 1,
        "upset": 6,
        "lto": [
          2,
          1,
          6,
          5
        ],
        "hcpRtg": [
          2,
          1,
          6,
          5
        ],
        "speed": [
          2,
          6,
          8,
          7
        ]
      }
    },
    {
      "no": 5,
      "official": 26,
      "name": "The Vijaypat Singhania Trophy",
      "class": "Class 2 / Horses Rated 60 to 86 (40 to 59 eligible)",
      "dist": "1600m",
      "distM": 1600,
      "time": "04:30 PM",
      "timeCode": "4.30",
      "code": "16mC2",
      "field": 4,
      "runners": [
        {
          "cloth": 1,
          "draw": 4,
          "name": "ZACHARIAS",
          "filly": false,
          "trainer": "P Shroff",
          "jockey": "Vivek G",
          "age": "4y dkb c",
          "wt": 59,
          "al": "",
          "bnc": 77,
          "rtgCh": -1,
          "l2": {
            "days": 273,
            "card": "150",
            "pos": 2,
            "odds": "16/10",
            "btl": 0.5,
            "lto": 80,
            "distM": 1600,
            "rtg": 76,
            "cls": "Class 2",
            "wt": 57
          },
          "l1": {
            "days": 127,
            "card": "27",
            "pos": 4,
            "odds": "17/10",
            "btl": 10.75,
            "lto": 56,
            "distM": 1800,
            "rtg": 78,
            "cls": "Class 2",
            "wt": 58.5
          },
          "nty": null,
          "open": 0.9,
          "tissue": "7/2",
          "rank": 2,
          "speed": 12.75,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 0.5,
          "cls": "Class 2",
          "hcp": 56,
          "dp": 18,
          "days": 127,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 1,
          "name": "NAMIRI",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Yash Narredu",
          "age": "4y dkb f",
          "wt": 56,
          "al": "",
          "bnc": 71,
          "rtgCh": 0,
          "l2": {
            "days": 113,
            "card": "53",
            "pos": 6,
            "odds": "17/4",
            "btl": 8.25,
            "lto": 52,
            "distM": 1600,
            "rtg": 73,
            "cls": "Class 2",
            "wt": 55.5
          },
          "l1": {
            "days": 72,
            "card": "111",
            "pos": 4,
            "odds": "15",
            "btl": 3.25,
            "lto": 49,
            "distM": 1800,
            "rtg": 71,
            "cls": "Term Race",
            "wt": 51
          },
          "nty": null,
          "open": 1.4,
          "tissue": "81/10",
          "rank": 3,
          "speed": 12.28,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 5,
          "cls": "Term Race",
          "hcp": 49,
          "dp": 10,
          "days": 72,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 2,
          "name": "BEE MAGICAL",
          "filly": true,
          "trainer": "Imtiaz A Sait",
          "jockey": "Neeraj Rawal",
          "age": "4y b f",
          "wt": 55,
          "al": "",
          "bnc": 69,
          "rtgCh": 9,
          "l2": {
            "days": 119,
            "card": "48",
            "pos": 4,
            "odds": "7",
            "btl": 5,
            "lto": 39,
            "distM": 1400,
            "rtg": 62,
            "cls": "Class 2",
            "wt": 50
          },
          "l1": {
            "days": 92,
            "card": "76",
            "pos": 1,
            "odds": "9",
            "btl": 0,
            "lto": 69,
            "distM": 1400,
            "rtg": 60,
            "cls": "Class 2",
            "wt": 49
          },
          "nty": null,
          "open": 10,
          "tissue": "1/4",
          "rank": 1,
          "speed": 12.08,
          "track": 70,
          "distDelta": -200,
          "wtDelta": 6,
          "cls": "Class 2",
          "hcp": 69,
          "dp": 13,
          "days": 92,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 3,
          "name": "LITTLE JOHN",
          "filly": false,
          "trainer": "Dallas Todywalla",
          "jockey": "Akshay Kumar",
          "age": "4y b g",
          "wt": 52.5,
          "al": "",
          "bnc": 64,
          "rtgCh": -1,
          "l2": {
            "days": 56,
            "card": "130",
            "pos": 2,
            "odds": "2",
            "btl": 3.75,
            "lto": 42,
            "distM": 2000,
            "rtg": 63,
            "cls": "Class 2",
            "wt": 52.5
          },
          "l1": {
            "days": 14,
            "card": "2",
            "pos": 3,
            "odds": "25",
            "btl": 6,
            "lto": 42,
            "distM": 1600,
            "rtg": 65,
            "cls": "Class 2",
            "wt": 52.5
          },
          "nty": null,
          "open": 10,
          "tissue": "173/10",
          "rank": 4,
          "speed": 12.44,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 42,
          "dp": 2,
          "days": 14,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 3,
        "plc": 1,
        "upset": 2,
        "lto": [
          3,
          1,
          2,
          4
        ],
        "hcpRtg": [
          3,
          1,
          2,
          4
        ],
        "speed": [
          3,
          2,
          4,
          1
        ]
      }
    },
    {
      "no": 6,
      "official": 27,
      "name": "The Nationalistic Plate",
      "class": "Class 5 / Horses Rated 1 to 26",
      "dist": "1400m",
      "distM": 1400,
      "time": "05:00 PM",
      "timeCode": "5.00",
      "code": "14mC5",
      "field": 7,
      "runners": [
        {
          "cloth": 1,
          "draw": 2,
          "name": "NEUTRON",
          "filly": false,
          "trainer": "M K Jadhav",
          "jockey": "N S Parmar",
          "age": "4y ch g",
          "wt": 59,
          "al": "",
          "bnc": 26,
          "rtgCh": 0,
          "l2": {
            "days": 84,
            "card": "92",
            "pos": 3,
            "odds": "20",
            "btl": 6.75,
            "lto": 15,
            "distM": 1200,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 55.5
          },
          "l1": {
            "days": 64,
            "card": "114",
            "pos": 3,
            "odds": "4",
            "btl": 5.5,
            "lto": 30,
            "distM": 1600,
            "rtg": 26,
            "cls": "Class 5",
            "wt": 60
          },
          "nty": null,
          "open": 4,
          "tissue": "1/4",
          "rank": 1,
          "speed": 12.8,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -1,
          "cls": "Class 5",
          "hcp": 30,
          "dp": 9,
          "days": 64,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 5,
          "name": "RED ROSE",
          "filly": true,
          "trainer": "Aman Hussain",
          "jockey": "Akshay Kumar",
          "age": "3y b f",
          "wt": 59,
          "al": "",
          "bnc": 26,
          "rtgCh": -1,
          "l2": {
            "days": 127,
            "card": "32",
            "pos": 4,
            "odds": "18/10",
            "btl": 11.25,
            "lto": -3,
            "distM": 1600,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 92,
            "card": "80",
            "pos": 8,
            "odds": "10",
            "btl": 56.5,
            "lto": "###",
            "distM": 2000,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": 2.5,
          "tissue": "24/1",
          "rank": 6,
          "speed": 14.41,
          "track": 70,
          "distDelta": 600,
          "wtDelta": 4.5,
          "cls": "Maiden",
          "hcp": -3,
          "dp": 13,
          "days": 92,
          "tone": "risk",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 7,
          "name": "SATYAVAN",
          "filly": false,
          "trainer": "Dallas Todywalla",
          "jockey": "Sam James",
          "age": "3y b g",
          "wt": 58.5,
          "al": "",
          "bnc": 25,
          "rtgCh": -2,
          "l2": {
            "days": 77,
            "card": "103",
            "pos": 7,
            "odds": "20",
            "btl": 7.75,
            "lto": 14,
            "distM": 1200,
            "rtg": 29,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 52,
            "card": "139",
            "pos": 5,
            "odds": "12",
            "btl": 9.5,
            "lto": 2,
            "distM": 1600,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": 6,
          "tissue": "97/5",
          "rank": 5,
          "speed": 12.81,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 2.5,
          "cls": "Maiden",
          "hcp": 2,
          "dp": 7,
          "days": 52,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 6,
          "name": "HORIZON",
          "filly": true,
          "trainer": "M Narredu",
          "jockey": "Saurav Rawat",
          "age": "3y b f",
          "wt": 58,
          "al": "5",
          "bnc": 24,
          "rtgCh": -2,
          "l2": {
            "days": 84,
            "card": "97",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1200,
            "rtg": 26,
            "cls": "Class 4",
            "wt": 51.5
          },
          "l1": {
            "days": 38,
            "card": "157",
            "pos": 9,
            "odds": "20",
            "btl": 7,
            "lto": 3,
            "distM": 1400,
            "rtg": 26,
            "cls": "Class 4",
            "wt": 52
          },
          "nty": null,
          "open": 6,
          "tissue": "29/5",
          "rank": 2,
          "speed": 12.56,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 6,
          "cls": "Class 4",
          "hcp": 13,
          "dp": 5,
          "days": 38,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 5,
          "draw": 3,
          "name": "IRISH TWIST",
          "filly": true,
          "trainer": "Faisal A Abbas",
          "jockey": "C Umesh",
          "age": "3y b f",
          "wt": 58,
          "al": "",
          "bnc": 24,
          "rtgCh": -2,
          "l2": {
            "days": 77,
            "card": "103",
            "pos": 5,
            "odds": "20",
            "btl": 6.5,
            "lto": 14,
            "distM": 1200,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 63,
            "card": "123",
            "pos": 5,
            "odds": "20",
            "btl": 9.75,
            "lto": 3,
            "distM": 1400,
            "rtg": 26,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "35/2",
          "rank": 4,
          "speed": 12.55,
          "track": 50,
          "distDelta": 0,
          "wtDelta": 3.5,
          "cls": "Maiden",
          "hcp": 3,
          "dp": 9,
          "days": 63,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 1,
          "name": "FRENZY",
          "filly": true,
          "trainer": "P S Chouhan",
          "jockey": "P S Kaviraj",
          "age": "3y ch f",
          "wt": 57,
          "al": "",
          "bnc": 22,
          "rtgCh": -2,
          "l2": {
            "days": 52,
            "card": "139",
            "pos": 4,
            "odds": "20",
            "btl": 7.75,
            "lto": 5,
            "distM": 1600,
            "rtg": 26,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 28,
            "card": "165",
            "pos": 10,
            "odds": "20",
            "btl": 11,
            "lto": -19,
            "distM": 1600,
            "rtg": 24,
            "cls": "Class 4",
            "wt": 50
          },
          "nty": null,
          "open": 1.6,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.85,
          "track": 50,
          "distDelta": 200,
          "wtDelta": 7,
          "cls": "Class 4",
          "hcp": -19,
          "dp": 4,
          "days": 28,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 4,
          "name": "LUNA",
          "filly": true,
          "trainer": "M K Jadhav",
          "jockey": "S J Sunil",
          "age": "4y ch f",
          "wt": 55,
          "al": "",
          "bnc": 18,
          "rtgCh": -2,
          "l2": {
            "days": 259,
            "card": "180",
            "pos": 3,
            "odds": "15",
            "btl": 3.5,
            "lto": 24,
            "distM": 1200,
            "rtg": 21,
            "cls": "Class 5",
            "wt": 58
          },
          "l1": {
            "days": 92,
            "card": "81",
            "pos": 8,
            "odds": "8",
            "btl": 9.25,
            "lto": 10,
            "distM": 1600,
            "rtg": 20,
            "cls": "Class 5",
            "wt": 58.5
          },
          "nty": null,
          "open": null,
          "tissue": "41/5",
          "rank": 3,
          "speed": 13.28,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -3.5,
          "cls": "Class 5",
          "hcp": 10,
          "dp": 13,
          "days": 92,
          "tone": "pick",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 1,
        "plc": 4,
        "upset": 7,
        "lto": [
          1,
          7,
          4,
          5
        ],
        "hcpRtg": [
          1,
          4,
          7,
          5
        ],
        "speed": [
          5,
          4,
          1,
          3
        ]
      }
    }
  ]
};

export const NIGHT = {
  "banner": "RWITC MUMBAI",
  "title": "NIGHT / MORNING / OPENING ODDS",
  "version": "AUTO",
  "when": "13-12-2026 - MUM - SUNDAY - 6 CARD",
  "source": "IndiaRace odds page: Night Odds, Morning Odds and Opening Odds, converted to the same to-1 scale.",
  "note": "Green is a positive night call (two shortest), red is a fade (two longest), yellow is a watch. Morning and opening fill when IndiaRace posts them. After the race, Morning falls back to official SP.",
  "odds": {
    "1": [
      {
        "cloth": 1,
        "night": null,
        "morning": 6,
        "opening": 7,
        "call": "neg"
      },
      {
        "cloth": 3,
        "night": null,
        "morning": 2.5,
        "opening": 3,
        "call": "neg"
      },
      {
        "cloth": 4,
        "night": null,
        "morning": 0.8,
        "opening": 0.85,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": null,
        "morning": 1.8,
        "opening": 2.5,
        "call": "pos"
      }
    ],
    "2": [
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
        "morning": 6,
        "opening": 7,
        "call": "neg"
      },
      {
        "cloth": 3,
        "night": null,
        "morning": 1.6,
        "opening": 1.8,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": null,
        "morning": 4,
        "opening": 4.5,
        "call": "watch"
      },
      {
        "cloth": 5,
        "night": null,
        "morning": 7,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 6,
        "night": null,
        "morning": 5,
        "opening": 6,
        "call": "watch"
      }
    ],
    "3": [
      {
        "cloth": 1,
        "night": null,
        "morning": 1.7,
        "opening": 2,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 1.7,
        "opening": 2,
        "call": "pos"
      },
      {
        "cloth": 3,
        "night": null,
        "morning": 5,
        "opening": 6,
        "call": "watch"
      },
      {
        "cloth": 4,
        "night": null,
        "morning": 5,
        "opening": 6,
        "call": "neg"
      },
      {
        "cloth": 5,
        "night": null,
        "morning": 5,
        "opening": 6,
        "call": "neg"
      },
      {
        "cloth": 6,
        "night": null,
        "morning": 4,
        "opening": 5,
        "call": "watch"
      }
    ],
    "4": [
      {
        "cloth": 1,
        "night": null,
        "morning": 0.35,
        "opening": 0.3,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 3.25,
        "opening": 4,
        "call": "pos"
      },
      {
        "cloth": 3,
        "night": null,
        "morning": 7,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 6,
        "night": null,
        "morning": 8,
        "opening": 8,
        "call": "neg"
      }
    ],
    "5": [
      {
        "cloth": 1,
        "night": null,
        "morning": 0.85,
        "opening": 0.9,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 1.2,
        "opening": 1.4,
        "call": "pos"
      },
      {
        "cloth": 3,
        "night": null,
        "morning": 8,
        "opening": 10,
        "call": "neg"
      },
      {
        "cloth": 4,
        "night": null,
        "morning": 8,
        "opening": 10,
        "call": "neg"
      }
    ],
    "6": [
      {
        "cloth": 1,
        "night": null,
        "morning": 3.5,
        "opening": 4,
        "call": "watch"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 2.75,
        "opening": 2.5,
        "call": "pos"
      },
      {
        "cloth": 3,
        "night": null,
        "morning": 5,
        "opening": 6,
        "call": "neg"
      },
      {
        "cloth": 4,
        "night": null,
        "morning": 5,
        "opening": 6,
        "call": "neg"
      },
      {
        "cloth": 6,
        "night": null,
        "morning": 1.4,
        "opening": 1.6,
        "call": "pos"
      }
    ]
  },
  "gridCloths": [
    1,
    2,
    3,
    4,
    5,
    6
  ]
};
