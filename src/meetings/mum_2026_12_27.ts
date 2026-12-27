import type { Race } from "../data.ts";
import type { SheetMeeting } from "../lto.ts";

export const MEETING = {
  "venue": "MUMBAI (MUM)",
  "date": "Sunday 27 December 2026",
  "first": "02:00 PM",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 27 Dec 26.",
  "going": "Mumbai turf. Auto-built from the IndiaRace card; going is not independently verified.",
  "dayBest": "D'ARTAGNAN",
  "dayBestRace": 5,
  "nextBest": "FOXY",
  "longshot": "MERLET",
  "irDayBest": "GUNFIRE 3 (6)",
  "feature": "The Indian 2000 Guineas (Gr.1)"
};

export const races: Race[] = [
  {
    "no": 1,
    "official": 43,
    "name": "The \"art Of The Brew\" Trophy",
    "class": "Class 5 / Horses Rated 1 to 26",
    "dist": "1200m",
    "time": "02:00 PM",
    "purse": "₹500000",
    "record": "17 Dec 2023 MARKET KING 58.5 Kgs 1:08.65 Secs",
    "shape": "9-runner. Class 5 / Horses Rated 1 to 26",
    "similarRace": "IndiaRace: 1. POWEROFATTITUDE (1) 2. BAILLEE (5) 3. SATYAVAN (2). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win LUCKY DIAMOND (3).",
    "irPick": "1. POWEROFATTITUDE (1) 2. BAILLEE (5) 3. SATYAVAN (2)",
    "ourPick": "LUCKY DIAMOND (3)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 7,
        "name": "POWEROFATTITUDE",
        "age": "3y b f",
        "pedigree": "Plumatic(GB) - Great Attitude",
        "trainer": "Adhiraj S Jodha",
        "jockey": "A Sandesh",
        "wt": "59.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "22 / 23",
        "last5": "5-7-4-3-5-.",
        "tissue": "34/5",
        "rank": 3,
        "verdict": "Last: 27 Dec 26 MUM 1200M 5/9 beaten 5.75 at 75/100 off 23, 59.5kg. 0 days out. HCP 25. Latest work 22 Dec MUM: Powerofattitude (Shekhawat) 52 600/38 Moved freely",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Class 5, 5/9 beaten 5.75 vs SATYAVAN.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "5",
            "field": "9",
            "beaten": "5.75L",
            "wt": "59.5",
            "odds": "75/100",
            "winner": "SATYAVAN"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "3",
            "field": "11",
            "beaten": "2.75L",
            "wt": "50",
            "odds": "20",
            "winner": "RULES"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "4",
            "field": "11",
            "beaten": "6.5L",
            "wt": "54.5",
            "odds": "10",
            "winner": "ABSOLUTE EMPEROR"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "7",
            "field": "12",
            "beaten": "11.75L",
            "wt": "54.5",
            "odds": "20",
            "winner": "PURE SOUL"
          }
        ],
        "work": [
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Powerofattitude (Shekhawat) 52 600/38 Moved freely"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Powerofattitude (Shekhawat) 52 600/38 Moved freely"
          },
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-6)",
            "note": "Astonius (Shekhawat), Powerofattitude (Md Akram), Winning Whisper (Ajinkya), 1-09 800/54, 600/38 Trio finished in close order"
          },
          {
            "date": "05 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Powerofattitude (Shekhawat), Shimmer (Md Akram), 55 600 In 41 Pair easy."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 9,
        "name": "SATYAVAN",
        "age": "3y b g",
        "pedigree": "Multitude - Mahashakti",
        "trainer": "Dallas Todywalla",
        "jockey": "P Trevor",
        "wt": "59.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "25 / 23",
        "last5": "6-7-5-3-1-.",
        "tissue": "17/2",
        "rank": 4,
        "verdict": "Last: 27 Dec 26 MUM 1200M 1/9 beaten won at 13 off 23, 59.5kg. 0 days out. HCP 23. Latest work 04 Dec MUM: Inheritance (N. Bhosale), Satyavan (Neeraj), 1-05 800/52, 600/39 Former finished 2ls ahead",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Class 5, 1/9 beaten 0 vs SATYAVAN.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "59.5",
            "odds": "13",
            "winner": "SATYAVAN"
          },
          {
            "date": "13 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "3",
            "field": "7",
            "beaten": "7.5L",
            "wt": "58.5",
            "odds": "7",
            "winner": "NEUTRON"
          },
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
        "cloth": 3,
        "draw": 6,
        "name": "LUCKY DIAMOND",
        "age": "3y b g",
        "pedigree": "Top Class(USA) - Lucky",
        "trainer": "Narendra Lagad",
        "jockey": "Bharat Singh",
        "wt": "59",
        "al": "5",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "25 / 22",
        "last5": "2-6-4-4-3-.",
        "tissue": "3/5",
        "rank": 1,
        "verdict": "Last: 27 Dec 26 MUM 1200M 3/9 beaten 1.75 at 10 off 22, 59kg. 0 days out. 5kg claim. HCP 41. Latest work 01 Oct PUN: Lucky Diamond (J.Chinoy) 50 600 37, Impressed.",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Class 5, 3/9 beaten 1.75 vs SATYAVAN.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "3",
            "field": "9",
            "beaten": "1.75L",
            "wt": "59",
            "odds": "10",
            "winner": "SATYAVAN"
          },
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "4",
            "field": "7",
            "beaten": "7.25L",
            "wt": "59.5",
            "odds": "5",
            "winner": "G VALENTINO"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "6",
            "beaten": "6L",
            "wt": "51.5",
            "odds": "12",
            "winner": "SAINT SIZZLE"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "6",
            "field": "11",
            "beaten": "7.75L",
            "wt": "56",
            "odds": "18/10",
            "winner": "ABSOLUTE EMPEROR"
          }
        ],
        "work": [
          {
            "date": "01 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-10)",
            "note": "Lucky Diamond (J.Chinoy) 50 600 37, Impressed."
          },
          {
            "date": "25 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Lucky Diamond (J.Chinoy) 51 600 38, Pleased."
          },
          {
            "date": "19 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-6)",
            "note": "Lucky Diamond (RB) 1-09 800 53, 600 40 Easy."
          },
          {
            "date": "01 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-6)",
            "note": "Lucky Diamond (Neeraj), Son Of A Gun (Avinash), 1-09 800 56, 600 44, Former finished dist ahead."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 5,
        "name": "HORIZON",
        "age": "3y b f",
        "pedigree": "Phoenix Tower(USA) - Alba",
        "trainer": "M Narredu",
        "jockey": "Saurav Rawat",
        "wt": "58.5",
        "al": "5",
        "shoes": "A",
        "eq": "BLK-TS",
        "rtg": "24 / 21",
        "last5": "8-7-9-6-7-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 27 Dec 26 MUM 1200M 7/9 beaten 16.25 at 20 off 21, 58.5kg. 0 days out. 5kg claim. HCP 10. Latest work 23 Dec MUM: Word Of Honour (Vishal), Horizon (rb), 1-08 800/54, 600/40 Pair jumped out well & moved together",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Class 5, 7/9 beaten 16.25 vs SATYAVAN.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "7",
            "field": "9",
            "beaten": "16.25L",
            "wt": "58.5",
            "odds": "20",
            "winner": "SATYAVAN"
          },
          {
            "date": "13 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "6",
            "field": "7",
            "beaten": "12L",
            "wt": "58",
            "odds": "12",
            "winner": "NEUTRON"
          },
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
          }
        ],
        "work": [
          {
            "date": "23 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-7)",
            "note": "Word Of Honour (Vishal), Horizon (rb), 1-08 800/54, 600/40 Pair jumped out well & moved together"
          },
          {
            "date": "10 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-6)",
            "note": "Horizon (Saurav) 54 600/40 Easy"
          },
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
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 4,
        "name": "BAILLEE",
        "age": "3y b f",
        "pedigree": "Oasis Dream(GB) - Holley Shiftwell(GB)",
        "trainer": "Sanjay Kolse",
        "jockey": "Antony Raj S",
        "wt": "58",
        "al": "",
        "shoes": "A",
        "eq": "CNB",
        "rtg": "22 / 20",
        "last5": "6-8-5-6-2-.",
        "tissue": "17/4",
        "rank": 2,
        "verdict": "Last: 27 Dec 26 MUM 1200M 2/9 beaten 0.75 at 10 off 20, 58kg. 0 days out. HCP 29. Latest work 24 Dec MUM: Baillee (Antony Raj), Eastern Monarch (V.Walkar), 1-07 800/53, 600/39 Former finished a length ahead",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Class 5, 2/9 beaten 0.75 vs SATYAVAN.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "2",
            "field": "9",
            "beaten": "0.75L",
            "wt": "58",
            "odds": "10",
            "winner": "SATYAVAN"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "6",
            "field": "14",
            "beaten": "6.5L",
            "wt": "54.5",
            "odds": "12",
            "winner": "STYX"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "5",
            "field": "11",
            "beaten": "7L",
            "wt": "54.5",
            "odds": "20",
            "winner": "ABSOLUTE EMPEROR"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "8",
            "field": "12",
            "beaten": "12.5L",
            "wt": "54.5",
            "odds": "15",
            "winner": "PURE SOUL"
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Baillee (Antony Raj), Eastern Monarch (V.Walkar), 1-07 800/53, 600/39 Former finished a length ahead"
          },
          {
            "date": "13 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Ashwa Gypsy (Gore), Baillee (V.Walkar), 1-07 800/51, 600/39 Pair moved well"
          },
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-6)",
            "note": "Baillee (Sam James) 54 600/40 Easy"
          },
          {
            "date": "12 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Baillee (V.Walker) 56 600 In 41 Easy."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 8,
        "name": "HAGIBIS",
        "age": "7y b g",
        "pedigree": "Sussex(GB) - Bling",
        "trainer": "Nirad Karanjawala",
        "jockey": "K Nazil",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "20 / 19",
        "last5": "7-9-4-3-4-.",
        "tissue": "19/2",
        "rank": 5,
        "verdict": "Last: 27 Dec 26 MUM 1200M 4/9 beaten 3 at 7/2 off 19, 57.5kg. 0 days out. HCP 22. Latest work 19 Dec MUM: Hagibis (RB) 1-07 Easy",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Class 5, 4/9 beaten 3 vs SATYAVAN.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "4",
            "field": "9",
            "beaten": "3L",
            "wt": "57.5",
            "odds": "7/2",
            "winner": "SATYAVAN"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "3",
            "field": "8",
            "beaten": "2L",
            "wt": "57.5",
            "odds": "13/10",
            "winner": "LICKETY SPLIT"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "11",
            "beaten": "4.25L",
            "wt": "50",
            "odds": "7",
            "winner": "CRIMSON PIRATE"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "9",
            "field": "12",
            "beaten": "8.25L",
            "wt": "50",
            "odds": "20",
            "winner": "VORTEX"
          }
        ],
        "work": [
          {
            "date": "19 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Hagibis (RB) 1-07 Easy"
          },
          {
            "date": "27 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Hagibis (RB) 1-07 800/53, 600/39 Moved well"
          },
          {
            "date": "18 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Hagibis (RB) 1-05 800/51, 600/39 Pleased"
          },
          {
            "date": "21 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-6)",
            "note": "Hagibis (RB) 1-09 1600 to 600 Easy."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 1,
        "name": "ECHO",
        "age": "3y b f",
        "pedigree": "Sporting Chance(GB) - Summer Express",
        "trainer": "Faisal A Abbas",
        "jockey": "Amyn Merchant",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "20 / 18",
        "last5": "11-7-8-9-8-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 27 Dec 26 MUM 1200M 8/9 beaten 17.5 at 30 off 18, 57kg. 0 days out. HCP -9. Latest work 23 Dec MUM: Echo (Nazil) 51 600/38 Easy",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Class 5, 8/9 beaten 17.5 vs SATYAVAN.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "8",
            "field": "9",
            "beaten": "17.5L",
            "wt": "57",
            "odds": "30",
            "winner": "SATYAVAN"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "9",
            "field": "14",
            "beaten": "8L",
            "wt": "54.5",
            "odds": "20",
            "winner": "STYX"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "10",
            "beaten": "11L",
            "wt": "50",
            "odds": "17/4",
            "winner": "SNOW GIRL"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "7",
            "field": "10",
            "beaten": "10.25L",
            "wt": "54.5",
            "odds": "20",
            "winner": "SAINT SIZZLE"
          }
        ],
        "work": [
          {
            "date": "23 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-9)",
            "note": "Echo (Nazil) 51 600/38 Easy"
          },
          {
            "date": "17 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Philatelist (Umesh), Echo (Nazil), 52 600/39 Former finished 3ls ahead"
          },
          {
            "date": "07 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Expedite (Amyn), Echo (Umesh), 1-06 800 52, 600 39, Former finished 2Ls ahead."
          },
          {
            "date": "16 Aug",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Desert Diamond (Amyn), Echo (Umesh), 1-06 800 52, 600 40, Pair easy."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 3,
        "name": "LUMINOSITY",
        "age": "10y b g",
        "pedigree": "Sussex(GB) - Bling",
        "trainer": "Nirad Karanjawala",
        "jockey": "Ramswarup",
        "wt": "55.5",
        "al": "1.5",
        "shoes": "A",
        "eq": "BLK",
        "rtg": "17 / 15",
        "last5": "7-8-4-3-6-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 27 Dec 26 MUM 1200M 6/9 beaten 10.75 at 12 off 15, 55.5kg. 0 days out. 1.5kg claim. HCP 2. Latest work 17 Sep PUN: Luminosity (Pranil) 53 600 40, Moved freely.",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Class 5, 6/9 beaten 10.75 vs SATYAVAN.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "6",
            "field": "9",
            "beaten": "10.75L",
            "wt": "55.5",
            "odds": "12",
            "winner": "SATYAVAN"
          },
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "3",
            "field": "6",
            "beaten": "6L",
            "wt": "55",
            "odds": "10",
            "winner": "MARATHA ADMIRAL"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "4",
            "field": "8",
            "beaten": "3.5L",
            "wt": "55.5",
            "odds": "20",
            "winner": "MOMENT OF MADNESS"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "8",
            "field": "12",
            "beaten": "7.25L",
            "wt": "58.5",
            "odds": "5/2",
            "winner": "JAGGER"
          }
        ],
        "work": [
          {
            "date": "17 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Luminosity (Pranil) 53 600 40, Moved freely."
          },
          {
            "date": "28 Aug",
            "venue": "PUN",
            "clock": "1000m inner sand (-6)",
            "note": "Luminosity (RB) 1-09 800 54, 600 41, Easy."
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 2,
        "name": "HIGHGROUND",
        "age": "5y b m",
        "pedigree": "Speaking Of Which(IRE) - Armaity",
        "trainer": "Vijay Kasbekar",
        "jockey": "S Siddharth",
        "wt": "50",
        "al": "2.5",
        "shoes": "S",
        "eq": "TS-HOOD",
        "rtg": "4 / 4",
        "last5": "3-2-5-3-9-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 27 Dec 26 MUM 1200M 9/9 beaten 22.5 at 30 off 4, 50kg. 0 days out. 2.5kg claim. HCP -18. Latest work 19 Dec MUM: Highground (RB), Ma Cherie (Bhawani), 1-11 800/56, 600/42 Level jump, former finished 4ls ahead",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Class 5, 9/9 beaten 22.5 vs SATYAVAN.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "9",
            "field": "9",
            "beaten": "22.5L",
            "wt": "50",
            "odds": "30",
            "winner": "SATYAVAN"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "3",
            "field": "7",
            "beaten": "8L",
            "wt": "51",
            "odds": "12",
            "winner": "ROYAL CHAMP"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "5",
            "field": "7",
            "beaten": "10.25L",
            "wt": "50",
            "odds": "5",
            "winner": "BEYOND STARS"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "2",
            "field": "12",
            "beaten": "3L",
            "wt": "50",
            "odds": "12",
            "winner": "JAGGER"
          }
        ],
        "work": [
          {
            "date": "19 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-4)",
            "note": "Highground (RB), Ma Cherie (Bhawani), 1-11 800/56, 600/42 Level jump, former finished 4ls ahead"
          },
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-5)",
            "note": "Highground (RB) 1-10 800/54, 600/42 Good jump"
          },
          {
            "date": "01 Nov",
            "venue": "PUN",
            "clock": "1000m gate practice (-12)",
            "note": "Highground (Siddharth) 1-3 800 In 49 600 In 37 Jumped out well & was pushed."
          },
          {
            "date": "26 Oct",
            "venue": "PUN",
            "clock": "1000m gate practice (-11)",
            "note": "Highground (Siddharth) 1-04 800 49, 600 37, Jumped out well & was extended"
          }
        ]
      }
    ]
  },
  {
    "no": 2,
    "official": 44,
    "name": "The Korea Racing Authority Trophy",
    "class": "Class 3 / Horses Rated 40 to 66, (20 to 39 eligible)",
    "dist": "2000m",
    "time": "02:30 PM",
    "purse": "₹650000",
    "record": "10 Jan 2026 BAYCHIMO 57 Kgs 1:59.25 Secs",
    "shape": "6-runner. Class 3 / Horses Rated 40 to 66, (20 to 39 eligible)",
    "similarRace": "IndiaRace: 1. AGE OF REASON (2) 2. ENRICH (3) 3. SHAANDAAR (4). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win ENRICH (3).",
    "irPick": "1. AGE OF REASON (2) 2. ENRICH (3) 3. SHAANDAAR (4)",
    "ourPick": "ENRICH (3)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 3,
        "name": "ALEXIOS",
        "age": "3y b g",
        "pedigree": "Top Class(USA) - Miss Pareil",
        "trainer": "Sanjay Kolse",
        "jockey": "Antony Raj S",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "56 / 56",
        "last5": "3-2-1-8-1-.",
        "tissue": "2/1",
        "rank": 2,
        "verdict": "Last: 27 Dec 26 MUM 2000M 1/6 beaten won at 4 off 56, 59kg. 0 days out. HCP 56. Latest work 19 Dec MUM: Alexios (Sam James) 1-39 800/55, 600/42 Easy",
        "similar": "Nearest trip: 27 Dec 26 MUM 2000M Class 3, 1/6 beaten 0 vs ALEXIOS.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "59",
            "odds": "4",
            "winner": "ALEXIOS"
          },
          {
            "date": "04 Oct 26",
            "venue": "HYD",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "8",
            "field": "14",
            "beaten": "4.25L",
            "wt": "56",
            "odds": "8",
            "winner": "BUDDY"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "60.5",
            "odds": "7/2",
            "winner": "ALEXIOS"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "2",
            "field": "12",
            "beaten": "0.75L",
            "wt": "61",
            "odds": "8",
            "winner": "VORTEX"
          }
        ],
        "work": [
          {
            "date": "19 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-6)",
            "note": "Alexios (Sam James) 1-39 800/55, 600/42 Easy"
          },
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-3)",
            "note": "Alexios (Gore) 42 Easy"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-4)",
            "note": "Alexios (Sam James) 1-41 1200/1-26, 1000/1-10, 800/56, 600/42 Easy"
          },
          {
            "date": "20 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Alexios (Gore) 1-06 800/53, 600/40 Easy"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 2,
        "name": "AGE OF REASON",
        "age": "3y b f",
        "pedigree": "Study Of Man(IRE) - Villanueva(IRE)",
        "trainer": "Imtiaz A Sait",
        "jockey": "Neeraj Rawal",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "EB",
        "rtg": "38 / 55",
        "last5": "1-3-1-1-5-.",
        "tissue": "10/1",
        "rank": 4,
        "verdict": "Last: 27 Dec 26 MUM 2000M 5/6 beaten 7.25 at 7/2 off 55, 58.5kg. 0 days out. HCP 43. Latest work 23 Dec MUM: Age Of Reason (Neeraj) 1-24 1000/1-08, 800/53, 600/40 Retains form",
        "similar": "Nearest trip: 27 Dec 26 MUM 2000M Class 3, 5/6 beaten 7.25 vs ALEXIOS.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "5",
            "field": "6",
            "beaten": "7.25L",
            "wt": "58.5",
            "odds": "7/2",
            "winner": "ALEXIOS"
          },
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
          }
        ],
        "work": [
          {
            "date": "23 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-6)",
            "note": "Age Of Reason (Neeraj) 1-24 1000/1-08, 800/53, 600/40 Retains form"
          },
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
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 4,
        "name": "ENRICH",
        "age": "3y ch c",
        "pedigree": "Ulysses(IRE) - Aertex(IRE)",
        "trainer": "M Narredu",
        "jockey": "Yash Narredu",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "45 / 55",
        "last5": "2-4-6-1-2-.",
        "tissue": "4/5",
        "rank": 1,
        "verdict": "Last: 27 Dec 26 MUM 2000M 2/6 beaten 1.75 at 3 off 55, 58.5kg. 0 days out. HCP 61. Latest work 20 Dec MUM: Enrich (Yash) 1-24 800/53, 600/40 Moved freely",
        "similar": "Nearest trip: 27 Dec 26 MUM 2000M Class 3, 2/6 beaten 1.75 vs ALEXIOS.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "2",
            "field": "6",
            "beaten": "1.75L",
            "wt": "58.5",
            "odds": "3",
            "winner": "ALEXIOS"
          },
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
          }
        ],
        "work": [
          {
            "date": "20 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-6)",
            "note": "Enrich (Yash) 1-24 800/53, 600/40 Moved freely"
          },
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
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 5,
        "name": "SHAANDAAR",
        "age": "3y b c",
        "pedigree": "Deauville(IRE) - China Creek(IRE)",
        "trainer": "P Shroff",
        "jockey": "Vivek G",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "41 / 51",
        "last5": "1-3-2-2-4-.",
        "tissue": "9/2",
        "rank": 3,
        "verdict": "Last: 27 Dec 26 MUM 2000M 4/6 beaten 1.75 at 6 off 51, 56.5kg. 0 days out. HCP 50. Latest work 24 Dec MUM: Shaandaar (Vivek G) 1-10 800/55, 600/41 Moved freely",
        "similar": "Nearest trip: 27 Dec 26 MUM 2000M Class 3, 4/6 beaten 1.75 vs ALEXIOS.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "4",
            "field": "6",
            "beaten": "1.75L",
            "wt": "56.5",
            "odds": "6",
            "winner": "ALEXIOS"
          },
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
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Shaandaar (Vivek G) 1-10 800/55, 600/41 Moved freely"
          },
          {
            "date": "23 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-6)",
            "note": "Shaandaar (Vivek G), Legadema (Siddharth), 1-39 1200/1-24, 1000/1-09, 800/55, 600/40 Pair finished level"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1800m inner sand (-8)",
            "note": "Legadema (Siddharth), Shaandaar (Ajinkya), 2-07 1600/1-52, 1400/1-37, 1200/1-23, 1000/1-09, 800/55, 600/41 Pair moved together"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1800m inner sand (-8)",
            "note": "Legadema (Siddharth), Shaandaar (Ajinkya), 2-07 1600/1-52, 1400/1-37, 1200/1-23, 1000/1-09, 800/55, 600/41 Pair moved together"
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 6,
        "name": "LAND OF PLENTY",
        "age": "5y ch h",
        "pedigree": "Desert God - Dahlois",
        "trainer": "Subhag Singh",
        "jockey": "Ramswarup",
        "wt": "54.5",
        "al": "1.5",
        "shoes": "A",
        "eq": "",
        "rtg": "48 / 47",
        "last5": "2-4-2-5-6-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 27 Dec 26 MUM 2000M 6/6 beaten 8.5 at 25 off 47, 54.5kg. 0 days out. 1.5kg claim. HCP 20. Latest work 21 Dec MUM: Land Of Plenty (Ramswarup) 1-10 600/42 Easy",
        "similar": "Nearest trip: 27 Dec 26 MUM 2000M Class 3, 6/6 beaten 8.5 vs ALEXIOS.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "6",
            "field": "6",
            "beaten": "8.5L",
            "wt": "54.5",
            "odds": "25",
            "winner": "ALEXIOS"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "5",
            "field": "7",
            "beaten": "5.25L",
            "wt": "53",
            "odds": "11/2",
            "winner": "GOLDEN EYE"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "2400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "7",
            "beaten": "1.75L",
            "wt": "62",
            "odds": "13/4",
            "winner": "EXOTIC STAR"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "2400m",
            "cls": "Class 3",
            "pos": "4",
            "field": "5",
            "beaten": "5L",
            "wt": "51.5",
            "odds": "9",
            "winner": "CACCINI"
          }
        ],
        "work": [
          {
            "date": "21 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Land Of Plenty (Ramswarup) 1-10 600/42 Easy"
          },
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-6)",
            "note": "Luke The Nuke (App), Land Of Plenty (Ramswarup), 54 600/40 Former finished dist ahead"
          },
          {
            "date": "11 Aug",
            "venue": "PUN",
            "clock": "1200m inner sand (-8)",
            "note": "Land Of Plenty (App), Looking Like A Wow (Ramswarup), 1-22 1000 1-07, 800 52, 600 40, Former urged & finished ahead."
          },
          {
            "date": "03 Aug",
            "venue": "PUN",
            "clock": "1000m gate practice (-6)",
            "note": "Taabiir (rb), Land Of Plenty (Ramswarup), 1-09 800 55, 600 42, Level jump, former finished well clear."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 1,
        "name": "ASTERION",
        "age": "3y dkb g",
        "pedigree": "Leitir Mor(IRE) - Starry Eyes",
        "trainer": "Karthik Ganapathy",
        "jockey": "P Trevor",
        "wt": "53.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "43 / 45",
        "last5": "2-1-4-2-3-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 27 Dec 26 MUM 2000M 3/6 beaten 1.75 at 15/4 off 45, 53.5kg. 0 days out. HCP 34. Latest work 24 Dec MUM: Asterion (Bhawani) 52 600/39 Easy",
        "similar": "Nearest trip: 27 Dec 26 MUM 2000M Class 3, 3/6 beaten 1.75 vs ALEXIOS.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "3",
            "field": "6",
            "beaten": "1.75L",
            "wt": "53.5",
            "odds": "15/4",
            "winner": "ALEXIOS"
          },
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "10",
            "beaten": "1.25L",
            "wt": "60.5",
            "odds": "4",
            "winner": "CHERUBINE"
          },
          {
            "date": "05 Sep 26",
            "venue": "HYD",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "4",
            "field": "8",
            "beaten": "9L",
            "wt": "56",
            "odds": "10",
            "winner": "IRON MIRAGE"
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "1",
            "field": "10",
            "beaten": "won",
            "wt": "56",
            "odds": "9/4",
            "winner": "ASTERION"
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Asterion (Bhawani) 52 600/39 Easy"
          },
          {
            "date": "20 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Asterion (Bhawani) 52 600/39 Urged"
          },
          {
            "date": "13 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Asterion (Bhawani) 1-08 800/53, 600/40 Easy"
          },
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Asterion (Bhawani) 52 600/39 Moved freely"
          }
        ]
      }
    ]
  },
  {
    "no": 3,
    "official": 45,
    "name": "The K. M. Munshi Trophy",
    "class": "Class 2 / Horses Rated 60 to 86, (40 to 59 eligible)",
    "dist": "1000m",
    "time": "03:00 PM",
    "purse": "₹750000",
    "record": "16 Feb 2025 ESPERANZA 59 Kgs 0:56.51 Secs",
    "shape": "6-runner. Class 2 / Horses Rated 60 to 86, (40 to 59 eligible)",
    "similarRace": "IndiaRace: 1. GUNFIRE (6) 2. DARCY (2) 3. AZURE (5). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win FOXY (1).",
    "irPick": "1. GUNFIRE (6) 2. DARCY (2) 3. AZURE (5)",
    "ourPick": "FOXY (1)",
    "nap": false,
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
        "rtg": "71 / 83",
        "last5": "4-1-1-3-3-.",
        "tissue": "2/5",
        "rank": 1,
        "verdict": "Last: 27 Dec 26 MUM 1000M 3/6 beaten 1.25 at 7/2 off 83, 59kg. 0 days out. HCP 88. Latest work 04 Dec MUM: Foxy (Dario Vargiu) 1-02 800/49, 600/37 Impressed",
        "similar": "Nearest trip: 27 Dec 26 MUM 1000M Class 2, 3/6 beaten 1.25 vs ADMIRABLE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 2",
            "pos": "3",
            "field": "6",
            "beaten": "1.25L",
            "wt": "59",
            "odds": "7/2",
            "winner": "ADMIRABLE"
          },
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
        "draw": 2,
        "name": "DARCY",
        "age": "4y b f",
        "pedigree": "Sanus Per Aquam(IRE) - St Pauli Girl",
        "trainer": "Faisal A Abbas",
        "jockey": "C Umesh",
        "wt": "54",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "60 / 73",
        "last5": "1-3-2-1-2-.",
        "tissue": "83/10",
        "rank": 4,
        "verdict": "Last: 27 Dec 26 MUM 1000M 2/6 beaten 1.25 at 7 off 73, 54kg. 0 days out. HCP 69. Latest work 22 Dec MUM: Darcy (Umesh) 1-04 800/49, 600/38 Stretched out well",
        "similar": "Nearest trip: 27 Dec 26 MUM 1000M Class 2, 2/6 beaten 1.25 vs ADMIRABLE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 2",
            "pos": "2",
            "field": "6",
            "beaten": "1.25L",
            "wt": "54",
            "odds": "7",
            "winner": "ADMIRABLE"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "50",
            "odds": "17/10",
            "winner": "DARCY"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 2",
            "pos": "2",
            "field": "7",
            "beaten": "1L",
            "wt": "49",
            "odds": "16/10",
            "winner": "GUNFIRE"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "3",
            "field": "13",
            "beaten": "0.75L",
            "wt": "58",
            "odds": "16/10",
            "winner": "SKANDHA"
          }
        ],
        "work": [
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-11)",
            "note": "Darcy (Umesh) 1-04 800/49, 600/38 Stretched out well"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-11)",
            "note": "Darcy (Umesh) 1-04 800/49, 600/38 Stretched out well"
          },
          {
            "date": "15 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-9)",
            "note": "Darcy (C. Umesh) 51 600/38 Urged"
          },
          {
            "date": "27 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Darcy (Zameer) 1-07 800 54, 600 41, Easy"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 1,
        "name": "MERLET",
        "age": "4y b f",
        "pedigree": "Leitir Mor(IRE) - Merletta(GB)",
        "trainer": "S Waheed",
        "jockey": "Ankush",
        "wt": "53.5",
        "al": "5",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "83 / 72",
        "last5": "4-11-5-6-5-.",
        "tissue": "37/5",
        "rank": 3,
        "verdict": "Last: 27 Dec 26 MUM 1000M 5/6 beaten 6 at 20 off 72, 53.5kg. 0 days out. 5kg claim. HCP 70. Latest work 24 Dec MUM: Merlet (Mosin) 51 600/39 Easy",
        "similar": "Nearest trip: 27 Dec 26 MUM 1000M Class 2, 5/6 beaten 6 vs ADMIRABLE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 2",
            "pos": "5",
            "field": "6",
            "beaten": "6L",
            "wt": "53.5",
            "odds": "20",
            "winner": "ADMIRABLE"
          },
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
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-9)",
            "note": "Merlet (Mosin) 51 600/39 Easy"
          },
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
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 4,
        "name": "ADMIRABLE",
        "age": "3y b f",
        "pedigree": "Well Done Fox(GB) - Sparkling Crystal(IRE)",
        "trainer": "P S Chouhan",
        "jockey": "S Siddharth",
        "wt": "52",
        "al": "2.5",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "59 / 69",
        "last5": "2-4-1-1-1-.",
        "tissue": "37/8",
        "rank": 2,
        "verdict": "Last: 27 Dec 26 MUM 1000M 1/6 beaten won at 9/4 off 69, 52kg. 0 days out. 2.5kg claim. HCP 74. Latest work 24 Dec MUM: Admirable (Kaviraj) 1-05 800/52, 600/40 A fine display",
        "similar": "Nearest trip: 27 Dec 26 MUM 1000M Class 2, 1/6 beaten 0 vs ADMIRABLE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 2",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "52",
            "odds": "9/4",
            "winner": "ADMIRABLE"
          },
          {
            "date": "13 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 3",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "58.5",
            "odds": "8/10",
            "winner": "ADMIRABLE"
          },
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
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-10)",
            "note": "Admirable (Kaviraj) 1-05 800/52, 600/40 A fine display"
          },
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
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 5,
        "name": "AZURE",
        "age": "4y dkb f",
        "pedigree": "Fiero(JPN) - Fjord",
        "trainer": "Imtiaz A Sait",
        "jockey": "Neeraj Rawal",
        "wt": "50.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "66 / 66",
        "last5": "1-4-5-4-6-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 27 Dec 26 MUM 1000M 6/6 beaten 14.25 at 20 off 66, 50.5kg. 0 days out. HCP 35. Latest work 23 Dec MUM: Azure (Neeraj) 1-10 800/57, 600/44 Good jump",
        "similar": "Nearest trip: 27 Dec 26 MUM 1000M Class 2, 6/6 beaten 14.25 vs ADMIRABLE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 2",
            "pos": "6",
            "field": "6",
            "beaten": "14.25L",
            "wt": "50.5",
            "odds": "20",
            "winner": "ADMIRABLE"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 2",
            "pos": "4",
            "field": "7",
            "beaten": "4.25L",
            "wt": "52",
            "odds": "9",
            "winner": "GUNFIRE"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "5",
            "field": "5",
            "beaten": "10.5L",
            "wt": "59",
            "odds": "6",
            "winner": "CHALLENGE ACCEPTED"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 2",
            "pos": "4",
            "field": "5",
            "beaten": "4L",
            "wt": "53.5",
            "odds": "9/2",
            "winner": "FOXY"
          }
        ],
        "work": [
          {
            "date": "23 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-5)",
            "note": "Azure (Neeraj) 1-10 800/57, 600/44 Good jump"
          },
          {
            "date": "10 Aug",
            "venue": "PUN",
            "clock": "1000m gate practice (-9)",
            "note": "Tyrannus (C.S.Jodha), Azure (Shelar), 1-06 800 52, 600 39, Level jump, former finished 4Ls ahead."
          },
          {
            "date": "03 Aug",
            "venue": "PUN",
            "clock": "1000m gate practice (-8)",
            "note": "Market King (C.S.Jodha), Azure (Shelar), 1-07 800 52, 600 40, Pair jumped out well & finished together."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 3,
        "name": "GUNFIRE",
        "age": "3y ch f",
        "pedigree": "Leitir Mor(IRE) - Belliflore(FR)",
        "trainer": "M Narredu",
        "jockey": "Omkar Akhade",
        "wt": "50.5",
        "al": "5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "57 / 66",
        "last5": "1-4-1-4-4-.",
        "tissue": "103/8",
        "rank": 5,
        "verdict": "Last: 27 Dec 26 MUM 1000M 4/6 beaten 2.25 at 2 off 66, 50.5kg. 0 days out. 5kg claim. HCP 65. Latest work 22 Dec MUM: Gunfire (S.J.Sunil) 50 600/36 Impressed",
        "similar": "Nearest trip: 27 Dec 26 MUM 1000M Class 2, 4/6 beaten 2.25 vs ADMIRABLE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 2",
            "pos": "4",
            "field": "6",
            "beaten": "2.25L",
            "wt": "50.5",
            "odds": "2",
            "winner": "ADMIRABLE"
          },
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
          }
        ],
        "work": [
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-10)",
            "note": "Gunfire (S.J.Sunil) 50 600/36 Impressed"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-10)",
            "note": "Gunfire (S.J.Sunil) 50 600/36 Impressed"
          },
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
          }
        ]
      }
    ]
  },
  {
    "no": 4,
    "official": 46,
    "name": "The Faiz Jasdanwalla Trophy",
    "class": "Maiden / For Horses 2 years old only (No allowance can be claimed)",
    "dist": "1200m",
    "time": "03:30 PM",
    "purse": "₹1200000",
    "record": "17 Dec 2023 MARKET KING 58.5 Kgs 1:08.65 Secs",
    "shape": "9-runner. Maiden / For Horses 2 years old only (No allowance can be claimed)",
    "similarRace": "IndiaRace: 1. MACH ONE (3) 2. GOLDEN SERENADE (7) 3. SUNSNOW (9). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win MACH ONE (3).",
    "irPick": "1. MACH ONE (3) 2. GOLDEN SERENADE (7) 3. SUNSNOW (9)",
    "ourPick": "MACH ONE (3)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 1,
        "name": "BLUEY",
        "age": "2y dkb g",
        "pedigree": "Dali(USA) - Renala",
        "trainer": "Sanjay Kolse",
        "jockey": "S J Sunil",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "5-.",
        "tissue": "44/5",
        "rank": 5,
        "verdict": "Last: 27 Dec 26 MUM 1200M 5/9 beaten 9.5 at 40 off ?, 56kg. 0 days out. HCP 11. Latest work 24 Dec MUM: Sirius (Gore), Bluey (P.Dhebe), 1-26 1000/1-11, 800/57, 600/43 Former finished 2ls ahead",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Maiden, 5/9 beaten 9.5 vs MACH ONE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "5",
            "field": "9",
            "beaten": "9.5L",
            "wt": "56",
            "odds": "40",
            "winner": "MACH ONE"
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-19)",
            "note": "Sirius (Gore), Bluey (P.Dhebe), 1-26 1000/1-11, 800/57, 600/43 Former finished 2ls ahead"
          },
          {
            "date": "20 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-4)",
            "note": "Sirius (Gore), Bluey (Sam James), 1-26 800/56, 600/42 Pair easy"
          },
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-5)",
            "note": "Sirius (Sam James), Bluey (Gore), 1-10 800/55, 600/42 Pair jumped out well & finished level"
          },
          {
            "date": "09 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Sirius (Sam James), Bluey (Gore), 56 600/42 Pair level"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 4,
        "name": "BRIGHTER THAN EVER",
        "age": "2y gr c",
        "pedigree": "Shine So Bright(GB) - My Precious",
        "trainer": "Deepesh Narredu",
        "jockey": "Kirtish Bhagat",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "6-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 27 Dec 26 MUM 1200M 6/9 beaten 22 at 30 off ?, 56kg. 0 days out. Latest work 23 Dec MUM: Brighter Than Ever (S.J.Sunil), Silver Edge (Vishal), 40 Former finished 4ls ahead",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Maiden, 6/9 beaten 22 vs MACH ONE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "6",
            "field": "9",
            "beaten": "22L",
            "wt": "56",
            "odds": "30",
            "winner": "MACH ONE"
          }
        ],
        "work": [
          {
            "date": "23 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-5)",
            "note": "Brighter Than Ever (S.J.Sunil), Silver Edge (Vishal), 40 Former finished 4ls ahead"
          },
          {
            "date": "12 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-6)",
            "note": "Brighter Than Ever (Gore), Portamento / Completely (S.J.Sunil), 54 600/40 Pair moved together"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-6)",
            "note": "Cambridge (S.J. Sunil), Brighter Than Ever (Vishal), 1-09 800/55, 600/41 Level jump, former finished 3ls in front"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 7,
        "name": "MACH ONE",
        "age": "2y b c",
        "pedigree": "Megallan(GB) - Enigma",
        "trainer": "P Shroff",
        "jockey": "Vivek G",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "1-.",
        "tissue": "1/2",
        "rank": 1,
        "verdict": "Last: 27 Dec 26 MUM 1200M 1/9 beaten won at 75/100 off ?, 56kg. 0 days out. HCP 30. Latest work 23 Dec MUM: Montalvo (Kirtish), Mach One (Vivek G), 1-37 1200/1-23, 1000/1-08, 800/54, 600/40 Pair moved together",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Maiden, 1/9 beaten 0 vs MACH ONE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "56",
            "odds": "75/100",
            "winner": "MACH ONE"
          }
        ],
        "work": [
          {
            "date": "23 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-8)",
            "note": "Montalvo (Kirtish), Mach One (Vivek G), 1-37 1200/1-23, 1000/1-08, 800/54, 600/40 Pair moved together"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Montalvo (Siddharth), Mach One (Kirtish), 56 600/41 Pair easy"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Montalvo (Siddharth), Mach One (Kirtish), 56 600/41 Pair easy"
          },
          {
            "date": "21 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Acropolis (App), Mach One (Kirtish), 1-10 800/55, 600/41 Pair moved together"
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 8,
        "name": "SIRIUS",
        "age": "2y b c",
        "pedigree": "Dali(USA) - Kamilah",
        "trainer": "Sanjay Kolse",
        "jockey": "Haridas Gore",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "4-.",
        "tissue": "25/4",
        "rank": 2,
        "verdict": "Last: 27 Dec 26 MUM 1200M 4/9 beaten 8 at 20 off ?, 56kg. 0 days out. HCP 14. Latest work 24 Dec MUM: Sirius (Gore), Bluey (P.Dhebe), 1-26 1000/1-11, 800/57, 600/43 Former finished 2ls ahead",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Maiden, 4/9 beaten 8 vs MACH ONE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "4",
            "field": "9",
            "beaten": "8L",
            "wt": "56",
            "odds": "20",
            "winner": "MACH ONE"
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-19)",
            "note": "Sirius (Gore), Bluey (P.Dhebe), 1-26 1000/1-11, 800/57, 600/43 Former finished 2ls ahead"
          },
          {
            "date": "20 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-4)",
            "note": "Sirius (Gore), Bluey (Sam James), 1-26 800/56, 600/42 Pair easy"
          },
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-5)",
            "note": "Sirius (Sam James), Bluey (Gore), 1-10 800/55, 600/42 Pair jumped out well & finished level"
          },
          {
            "date": "09 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Sirius (Sam James), Bluey (Gore), 56 600/42 Pair level"
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 3,
        "name": "ANZARIA",
        "age": "2y b f",
        "pedigree": "Tokyo Gold(FR) - Anjeze",
        "trainer": "P Shroff",
        "jockey": "P P Dhebe",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "9-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 27 Dec 26 MUM 1200M 9/9 beaten 28.25 at 20 off ?, 54.5kg. 0 days out. Latest work 18 Dec MUM: Zimbiri (Neeraj), Anzaria (Siddharth), 56 600/41 Pair moved together",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Maiden, 9/9 beaten 28.25 vs MACH ONE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "9",
            "field": "9",
            "beaten": "28.25L",
            "wt": "54.5",
            "odds": "20",
            "winner": "MACH ONE"
          }
        ],
        "work": [
          {
            "date": "18 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Zimbiri (Neeraj), Anzaria (Siddharth), 56 600/41 Pair moved together"
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 5,
        "name": "CIAO BELLA",
        "age": "2y b f",
        "pedigree": "Dali(USA) - Seek The Moon(USA)",
        "trainer": "Faisal A Abbas",
        "jockey": "C Umesh",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "8-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 27 Dec 26 MUM 1200M 8/9 beaten 27.75 at 20 off ?, 54.5kg. 0 days out. Latest work 21 Dec MUM: Ciao Bella (Nazil), Abracadabra (Amyn), 1-07 800/53, 600/41 Level jump, former finished 6ls ahead",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Maiden, 8/9 beaten 27.75 vs MACH ONE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "8",
            "field": "9",
            "beaten": "27.75L",
            "wt": "54.5",
            "odds": "20",
            "winner": "MACH ONE"
          }
        ],
        "work": [
          {
            "date": "21 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-8)",
            "note": "Ciao Bella (Nazil), Abracadabra (Amyn), 1-07 800/53, 600/41 Level jump, former finished 6ls ahead"
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 6,
        "name": "GOLDEN SERENADE",
        "age": "2y b f",
        "pedigree": "Top Class(USA) - Indian Serenade",
        "trainer": "Aman Hussain",
        "jockey": "Suraj Narredu",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "2-.",
        "tissue": "25/4",
        "rank": 3,
        "verdict": "Last: 27 Dec 26 MUM 1200M 2/9 beaten 8 at 3 off ?, 54.5kg. 0 days out. HCP 14. Latest work 19 Dec MUM: Golden Serenade (Prasad), Magileto (Shubham), 1-04 800/50, 600/38 Former jumped out well & finished 6ls ahead, one to note",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Maiden, 2/9 beaten 8 vs MACH ONE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "2",
            "field": "9",
            "beaten": "8L",
            "wt": "54.5",
            "odds": "3",
            "winner": "MACH ONE"
          }
        ],
        "work": [
          {
            "date": "19 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-11)",
            "note": "Golden Serenade (Prasad), Magileto (Shubham), 1-04 800/50, 600/38 Former jumped out well & finished 6ls ahead, one to note"
          },
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-11)",
            "note": "Golden Serenade (Prasad), Manor House (Akshay G), 1-04 600/34 Former worked well & finished dist ahead"
          },
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-11)",
            "note": "Golden Serenade (Prasad), Manor House (Akshay G), 1-04 600/34 Former impressed & finished dist ahead"
          },
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "1000m gate practice (-10)",
            "note": "Golden Serenade (Prasad), Quickstar (A. Gaikwad), 1-05 800/51, 600/38 Pair jumped out well &d finished level"
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 2,
        "name": "MORGANA",
        "age": "2y dkb f",
        "pedigree": "Cable Bay(IRE) - Everybreakingwave",
        "trainer": "P Shroff",
        "jockey": "R Ajinkya",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-HD",
        "rtg": "0 / 0",
        "last5": "7-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 27 Dec 26 MUM 1200M 7/9 beaten 25.25 at 20 off ?, 54.5kg. 0 days out. Latest work 18 Dec MUM: Hunterwalli (Vivek G), Morgana (Yash), 56 600/42 Latter started 2ls behind & finished level",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Maiden, 7/9 beaten 25.25 vs MACH ONE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "7",
            "field": "9",
            "beaten": "25.25L",
            "wt": "54.5",
            "odds": "20",
            "winner": "MACH ONE"
          }
        ],
        "work": [
          {
            "date": "18 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Hunterwalli (Vivek G), Morgana (Yash), 56 600/42 Latter started 2ls behind & finished level"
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
        "cloth": 9,
        "draw": 9,
        "name": "SUNSNOW",
        "age": "2y gr f",
        "pedigree": "Leitir Mor(IRE) - Kunwari",
        "trainer": "Dallas Todywalla",
        "jockey": "Antony Raj S",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "3-3-.",
        "tissue": "25/4",
        "rank": 4,
        "verdict": "Last: 27 Dec 26 MUM 1200M 3/9 beaten 8 at 6 off ?, 54.5kg. 0 days out. HCP 14. Latest work 21 Dec MUM: Sunsnow (Mosin) 49 600/37 Moved well",
        "similar": "Nearest trip: 27 Dec 26 MUM 1200M Maiden, 3/9 beaten 8 vs MACH ONE.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "3",
            "field": "9",
            "beaten": "8L",
            "wt": "54.5",
            "odds": "6",
            "winner": "MACH ONE"
          },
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
            "date": "21 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-11)",
            "note": "Sunsnow (Mosin) 49 600/37 Moved well"
          },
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
          }
        ]
      }
    ]
  },
  {
    "no": 5,
    "official": 47,
    "name": "The Indian 2000 Guineas (Gr.1)",
    "class": "Term Race / For Horses 3 years old only (No allowance can be claimed)",
    "dist": "1600m",
    "time": "04:00 PM",
    "purse": "₹7500000",
    "record": "15 Mar 2026 ZUCCARO 53.5 Kgs 1:33.96 Secs",
    "shape": "9-runner. Term Race / For Horses 3 years old only (No allowance can be claimed)",
    "similarRace": "IndiaRace: 1. JAANDAAR (6) 2. D'ARTAGNAN (5) 3. BUCKINGHAM (3). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win D'ARTAGNAN (5).",
    "irPick": "1. JAANDAAR (6) 2. D'ARTAGNAN (5) 3. BUCKINGHAM (3)",
    "ourPick": "D'ARTAGNAN (5)",
    "nap": true,
    "runners": [
      {
        "cloth": 1,
        "draw": 4,
        "name": "AVENER",
        "age": "3y b c",
        "pedigree": "Space Blues(IRE) - Hokkaido(GB)",
        "trainer": "Adhiraj S Jodha",
        "jockey": "Antony Raj S",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "58 / 75",
        "last5": "1-1-2-2-5-.",
        "tissue": "157/8",
        "rank": 4,
        "verdict": "Last: 27 Dec 26 MUM 1600M 5/9 beaten 4.75 at 10 off 75, 57kg. 0 days out. HCP 68. Latest work 24 Dec MUM: Avener (Antony Raj) 1-07 800/52, 600/39 Moved well",
        "similar": "Nearest trip: 27 Dec 26 MUM 1600M Term Race, 5/9 beaten 4.75 vs BUCKINGHAM.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "5",
            "field": "9",
            "beaten": "4.75L",
            "wt": "57",
            "odds": "10",
            "winner": "BUCKINGHAM"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "2",
            "field": "6",
            "beaten": "0.75L",
            "wt": "56",
            "odds": "12",
            "winner": "JAANDAAR"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "2",
            "field": "7",
            "beaten": "5.75L",
            "wt": "55",
            "odds": "15/4",
            "winner": "JAANDAAR"
          },
          {
            "date": "11 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "61",
            "odds": "70/100",
            "winner": "AVENER"
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Avener (Antony Raj) 1-07 800/52, 600/39 Moved well"
          },
          {
            "date": "20 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-9)",
            "note": "Avener (Sam James), Rizz (Santosh G), 1-21 800/53, 600/41 Former started 3ls behind & finished 2ls ahead"
          },
          {
            "date": "06 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-10)",
            "note": "Avener (Sam James), Dyf (Santosh G), 1-35 1200/1-20, 1000/1-06, 800/52, 600/39 Former moved nicely & finished 5ls ahead"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Avener (Ramswarup), Vermeer (Akram), 1-08 800/53, 600/39 Former moved well & finished level"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 8,
        "name": "BEAST MODE",
        "age": "3y ch g",
        "pedigree": "Plumatic(GB) - Woman O War",
        "trainer": "M K Jadhav",
        "jockey": "N S Parmar",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "71 / 71",
        "last5": "1-1-1-3-6-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 27 Dec 26 MUM 1600M 6/9 beaten 7.25 at 15 off 71, 57kg. 0 days out. HCP 57. Latest work 23 Dec MUM: Beast Mode (Parmar), Fighton (D.A.Naik), 1-01 800/49, 600/37 Level jump, former moved well & finished dist ahead",
        "similar": "Nearest trip: 27 Dec 26 MUM 1600M Term Race, 6/9 beaten 7.25 vs BUCKINGHAM.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "6",
            "field": "9",
            "beaten": "7.25L",
            "wt": "57",
            "odds": "15",
            "winner": "BUCKINGHAM"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "3",
            "field": "6",
            "beaten": "4.25L",
            "wt": "56",
            "odds": "13/4",
            "winner": "JAANDAAR"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1800m",
            "cls": "Class 3",
            "pos": "1",
            "field": "4",
            "beaten": "won",
            "wt": "55.5",
            "odds": "40/100",
            "winner": "BEAST MODE"
          },
          {
            "date": "17 Jul 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "1",
            "field": "10",
            "beaten": "won",
            "wt": "61",
            "odds": "25/100",
            "winner": "BEAST MODE"
          }
        ],
        "work": [
          {
            "date": "23 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-14)",
            "note": "Beast Mode (Parmar), Fighton (D.A.Naik), 1-01 800/49, 600/37 Level jump, former moved well & finished dist ahead"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-11)",
            "note": "Beast Mode (Ramswarup), Fighton (Parmar), 1-04 800/51, 600/39 Former moved well & finished dist ahead"
          },
          {
            "date": "23 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-11)",
            "note": "Beast Mode (Ranjane), Fighton (Parmar), 1-04 800/49, 600/37 Former moved impressed & finished 5ls ahead"
          },
          {
            "date": "20 Nov",
            "venue": "PUN",
            "clock": "1200m inner sand (-8)",
            "note": "Beast Mode (Ranjane), Fighton (Parmar), 1-22 1000/1-07, 800/53, 600/40 Former started 2ls behind & moved well to finished 3ls ahead"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 7,
        "name": "BUCKINGHAM",
        "age": "3y b g",
        "pedigree": "Holy Roman Emperor(IRE) - Thanielle(FR)",
        "trainer": "P Shroff",
        "jockey": "P Trevor",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "53 / 64",
        "last5": "1-3-3-1-1-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 27 Dec 26 MUM 1600M 1/9 beaten won at 7 off 64, 57kg. 0 days out. HCP 64. Latest work 24 Dec MUM: Buckingham (Ajinkya) 1-34 1200/1-19, 1000/1-04, 800/51, 600/37 A good display",
        "similar": "Nearest trip: 27 Dec 26 MUM 1600M Term Race, 1/9 beaten 0 vs BUCKINGHAM.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "57",
            "odds": "7",
            "winner": "BUCKINGHAM"
          },
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "54.5",
            "odds": "45/100",
            "winner": "BUCKINGHAM"
          },
          {
            "date": "31 May 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "3",
            "field": "6",
            "beaten": "10.5L",
            "wt": "54",
            "odds": "18/10",
            "winner": "D'ARTAGNAN"
          },
          {
            "date": "22 Feb 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "3",
            "field": "9",
            "beaten": "2.25L",
            "wt": "56",
            "odds": "92/100",
            "winner": "MARGARETTA"
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-11)",
            "note": "Buckingham (Ajinkya) 1-34 1200/1-19, 1000/1-04, 800/51, 600/37 A good display"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1600m inner sand (-7)",
            "note": "Money Spinner (Kirtish), Buckingham (Ajinkya), 1-53 1400/1-38, 1200/1-23, 1000/1-09, 800/55, 600/42 Latter started 2ls behind & finished level"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1600m inner sand (-7)",
            "note": "Money Spinner (Kirtish), Buckingham (Ajinkya), 1-53 1400/1-38, 1200/1-23, 1000/1-09, 800/55, 600/42 Latter started 2ls behind & finished level"
          },
          {
            "date": "18 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-8)",
            "note": "Buckingham (Ajinkya) 1-37 800/52, 600/39 Stretched out well"
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 6,
        "name": "COFFEE AT ELEVEN",
        "age": "3y ch c",
        "pedigree": "Planetaire(GB) - Madeleine",
        "trainer": "Aman Hussain",
        "jockey": "A Sandesh",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "67 / 76",
        "last5": "1-1-1-1-4-.",
        "tissue": "141/8",
        "rank": 3,
        "verdict": "Last: 27 Dec 26 MUM 1600M 4/9 beaten 4.75 at 8 off 76, 57kg. 0 days out. HCP 69. Latest work 21 Dec MUM: Coffee At Eleven (Prasad) 1-35 1200/1-19, 1000/1-04, 800/52, 600/39 Impressed",
        "similar": "Nearest trip: 27 Dec 26 MUM 1600M Term Race, 4/9 beaten 4.75 vs BUCKINGHAM.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "4",
            "field": "9",
            "beaten": "4.75L",
            "wt": "57",
            "odds": "8",
            "winner": "BUCKINGHAM"
          },
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "1",
            "field": "3",
            "beaten": "won",
            "wt": "53.5",
            "odds": "9/2",
            "winner": "COFFEE AT ELEVEN"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "56.5",
            "odds": "4",
            "winner": "COFFEE AT ELEVEN"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "60.5",
            "odds": "16/10",
            "winner": "COFFEE AT ELEVEN"
          }
        ],
        "work": [
          {
            "date": "21 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-10)",
            "note": "Coffee At Eleven (Prasad) 1-35 1200/1-19, 1000/1-04, 800/52, 600/39 Impressed"
          },
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-10)",
            "note": "Coffee At Eleven (A. Gaikwad) 1-05 800/52, 600/39 Jumped out well & moved freely"
          },
          {
            "date": "27 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-6)",
            "note": "Coffee At Eleven (Akshay G) 1-09 800/54, 600/40 Easy"
          },
          {
            "date": "22 Nov",
            "venue": "PUN",
            "clock": "1200m inner sand (-9)",
            "note": "Coffee At Eleven (Prasad) 1-21 1000/1-06, 800/52, 600/39 Stretched out well"
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 2,
        "name": "D'ARTAGNAN",
        "age": "3y dkb c",
        "pedigree": "Deauville(IRE) - Exception",
        "trainer": "P Shroff",
        "jockey": "Yash Narredu",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "85 / 94",
        "last5": "1-1-1-2-2-.",
        "tissue": "1/2",
        "rank": 1,
        "verdict": "Last: 27 Dec 26 MUM 1600M 2/9 beaten 2 at 17/4 off 94, 57kg. 0 days out. HCP 94. Latest work 18 Dec MUM: D'Artagnan (Kirtish) 1-33 800/50, 600/38 Worked well",
        "similar": "Nearest trip: 27 Dec 26 MUM 1600M Term Race, 2/9 beaten 2 vs BUCKINGHAM.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "2",
            "field": "9",
            "beaten": "2L",
            "wt": "57",
            "odds": "17/4",
            "winner": "BUCKINGHAM"
          },
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 1",
            "pos": "2",
            "field": "3",
            "beaten": "0L",
            "wt": "50",
            "odds": "",
            "winner": "THE MILENIUM FORCE"
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "56",
            "odds": "13/4",
            "winner": "D'ARTAGNAN"
          },
          {
            "date": "21 Jun 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "56",
            "odds": "Even",
            "winner": "D'ARTAGNAN"
          }
        ],
        "work": [
          {
            "date": "18 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-12)",
            "note": "D'Artagnan (Kirtish) 1-33 800/50, 600/38 Worked well"
          },
          {
            "date": "13 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "D'artagnan (Kirtish) 1-06 800/52, 600/38 Moved fluently"
          },
          {
            "date": "26 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "D'Artagnan (Yash) 1-08 800/53, 600/39 Moved freely"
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
        "cloth": 6,
        "draw": 5,
        "name": "JAANDAAR",
        "age": "3y b c",
        "pedigree": "Earthlight(IRE) - Dance Awhile(IRE)",
        "trainer": "P Shroff",
        "jockey": "Vivek G",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "83 / 91",
        "last5": "1-1-1-1-3-.",
        "tissue": "3/2",
        "rank": 2,
        "verdict": "Last: 27 Dec 26 MUM 1600M 3/9 beaten 2.75 at 13/10 off 91, 57kg. 0 days out. HCP 89. Latest work 24 Dec MUM: Jaandaar (Vivek G) 1-25 1000/1-10, 800/55, 600/41 Easy",
        "similar": "Nearest trip: 27 Dec 26 MUM 1600M Term Race, 3/9 beaten 2.75 vs BUCKINGHAM.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "3",
            "field": "9",
            "beaten": "2.75L",
            "wt": "57",
            "odds": "13/10",
            "winner": "BUCKINGHAM"
          },
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "60.5",
            "odds": "",
            "winner": "JAANDAAR"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "56",
            "odds": "13/10",
            "winner": "JAANDAAR"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "58",
            "odds": "90/10",
            "winner": "JAANDAAR"
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-5)",
            "note": "Jaandaar (Vivek G) 1-25 1000/1-10, 800/55, 600/41 Easy"
          },
          {
            "date": "21 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-3)",
            "note": "Jaandaar (Kirtish), Money Spinner (App), 1-12 800/57, 600/42 Pair easy"
          },
          {
            "date": "18 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-8)",
            "note": "Jaandaar (Vivek G), Money Spinner (Kirtish), 1-37 800/53, 600/39 Former started 2ls behind & trounced latter"
          },
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-7)",
            "note": "Jaandaar (Vivek G), Bishop (Siddharth), 1-38 1200/1-23, 1000/1-08, 800/53, 600/39 Pair moved freely"
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 1,
        "name": "MONEY SPINNER",
        "age": "3y dkb g",
        "pedigree": "Plumatic(GB) - Armaity",
        "trainer": "P Shroff",
        "jockey": "Kirtish Bhagat",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "30 / 30",
        "last5": "11-5-9-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 27 Dec 26 MUM 1600M 9/9 beaten 33.75 at 25 off 30, 57kg. 0 days out. HCP 11. Latest work 22 Dec MUM: Money Spinner (Kirtish), Buckingham (Ajinkya), 1-53 1400/1-38, 1200/1-23, 1000/1-09, 800/55, 600/42 Latter started 2ls behind & finished level",
        "similar": "Nearest trip: 27 Dec 26 MUM 1600M Term Race, 9/9 beaten 33.75 vs BUCKINGHAM.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "9",
            "field": "9",
            "beaten": "33.75L",
            "wt": "57",
            "odds": "25",
            "winner": "BUCKINGHAM"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "5",
            "field": "15",
            "beaten": "5L",
            "wt": "53",
            "odds": "15",
            "winner": "RAINBOW CONNECTION"
          },
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "0",
            "field": "14",
            "beaten": "0L",
            "wt": "54",
            "odds": "",
            "winner": "TOUCH OF MYSTIC"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "11",
            "field": "12",
            "beaten": "22L",
            "wt": "56",
            "odds": "20",
            "winner": "PURE SOUL"
          }
        ],
        "work": [
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1600m inner sand (-7)",
            "note": "Money Spinner (Kirtish), Buckingham (Ajinkya), 1-53 1400/1-38, 1200/1-23, 1000/1-09, 800/55, 600/42 Latter started 2ls behind & finished level"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1600m inner sand (-7)",
            "note": "Money Spinner (Kirtish), Buckingham (Ajinkya), 1-53 1400/1-38, 1200/1-23, 1000/1-09, 800/55, 600/42 Latter started 2ls behind & finished level"
          },
          {
            "date": "21 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-3)",
            "note": "Jaandaar (Kirtish), Money Spinner (App), 1-12 800/57, 600/42 Pair easy"
          },
          {
            "date": "18 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-8)",
            "note": "Jaandaar (Vivek G), Money Spinner (Kirtish), 1-37 800/53, 600/39 Former started 2ls behind & trounced latter"
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 9,
        "name": "NEW STAR",
        "age": "3y ch g",
        "pedigree": "Plumatic(GB) - New Creation",
        "trainer": "M Narredu",
        "jockey": "Suraj Narredu",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "43 / 51",
        "last5": "2-1-1-8-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 27 Dec 26 MUM 1600M 8/9 beaten 18.75 at 20 off 51, 57kg. 0 days out. HCP 6. Latest work 22 Dec MUM: New Star (S.J.Sunil) 1-03 800/50, 600/37 A good display",
        "similar": "Nearest trip: 27 Dec 26 MUM 1600M Term Race, 8/9 beaten 18.75 vs BUCKINGHAM.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "8",
            "field": "9",
            "beaten": "18.75L",
            "wt": "57",
            "odds": "20",
            "winner": "BUCKINGHAM"
          },
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "59",
            "odds": "16/10",
            "winner": "NEW STAR"
          },
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "56",
            "odds": "2",
            "winner": "NEW STAR"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "2",
            "field": "12",
            "beaten": "4.25L",
            "wt": "56",
            "odds": "10",
            "winner": "PURE SOUL"
          }
        ],
        "work": [
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-12)",
            "note": "New Star (S.J.Sunil) 1-03 800/50, 600/37 A good display"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-12)",
            "note": "New Star (S.J.Sunil) 1-03 800/50, 600/37 A good display"
          },
          {
            "date": "15 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-9)",
            "note": "New Star (Yash) 51 600/38 Retains form"
          },
          {
            "date": "08 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-12)",
            "note": "New Star (S.J.Sunil) 1-03 800/50, 600/37 Impressed"
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 3,
        "name": "RAMPAGE",
        "age": "3y dkb c",
        "pedigree": "Sanus Per Aquam(IRE) - Hokkaido",
        "trainer": "Shazaan Shah",
        "jockey": "Dario Vargiu",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "53 / 55",
        "last5": "3-2-2-3-7-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 27 Dec 26 MUM 1600M 7/9 beaten 18 at 20 off 55, 57kg. 0 days out. HCP 12. Latest work 30 Oct PUN: Rampage (Zeeshan) 1-5 800 In 51 600 In 39 Easy.",
        "similar": "Nearest trip: 27 Dec 26 MUM 1600M Term Race, 7/9 beaten 18 vs BUCKINGHAM.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "7",
            "field": "9",
            "beaten": "18L",
            "wt": "57",
            "odds": "20",
            "winner": "BUCKINGHAM"
          },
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
      }
    ]
  },
  {
    "no": 6,
    "official": 48,
    "name": "The P. D. Avasia Trophy",
    "class": "Class 4 / Horses Rated 20 to 46, Maiden 3 years old only, (0 to 19 eligible)",
    "dist": "1400m",
    "time": "04:30 PM",
    "purse": "₹550000",
    "record": "14 Mar 2021 MIRACLE 54.5 Kgs 1:23.15 Secs",
    "shape": "14-runner. Class 4 / Horses Rated 20 to 46, Maiden 3 years old only, (0 to 19 eligible)",
    "similarRace": "IndiaRace: 1. CASTLE PRINCESS (9) 2. CASHEL KING (1) 3. CORNUCOPIA (4). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win RADIANT REIGN (2).",
    "irPick": "1. CASTLE PRINCESS (9) 2. CASHEL KING (1) 3. CORNUCOPIA (4)",
    "ourPick": "RADIANT REIGN (2)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 13,
        "name": "CASHEL KING",
        "age": "3y b g",
        "pedigree": "Fiero(JPN) - Little Treasure(FR)",
        "trainer": "Adhiraj S Jodha",
        "jockey": "R Ajinkya",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "30 / 31",
        "last5": "3-9-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 06 Dec 26 MUM 1200M 3/11 beaten 6.75 at 15 off 30, 58.5kg. 21 days out. HCP 17. Latest work 22 Dec MUM: Gray (Ramswarup), Cashel King (Ajinkya), 1-10 800/54, 600/39 Former finished a length ahead",
        "similar": "Nearest trip: 06 Dec 26 MUM 1200M Maiden, 3/11 beaten 6.75 vs PRIORITY ROAD.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "3",
            "field": "11",
            "beaten": "6.75L",
            "wt": "58.5",
            "odds": "15",
            "winner": "PRIORITY ROAD"
          }
        ],
        "work": [
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Gray (Ramswarup), Cashel King (Ajinkya), 1-10 800/54, 600/39 Former finished a length ahead"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Gray (Ramswarup), Cashel King (Ajinkya), 1-10 800/54, 600/39 Former finished a length ahead"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Lopez Y Fernandez/Indrahar (Mustakim), Cashel King (Ramswarup), 1-10 800/56, 600/42 Former finished 2ls ahead"
          },
          {
            "date": "05 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Gray (Ramswarup), Cashel King (Sandesh), 1-8 800 In 53 600 In 39 Pair moved freely."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 2,
        "name": "RADIANT REIGN",
        "age": "3y ch f",
        "pedigree": "Leitir Mor(IRE) - Thurayaat(GB)",
        "trainer": "Dallas Todywalla",
        "jockey": "Mustakim Alam",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 31",
        "last5": "5-2-8-.",
        "tissue": "1/4",
        "rank": 1,
        "verdict": "Last: 15 Feb 26 MUM 1600M 0/6 beaten 0 at ? off ?, 54.5kg. 315 days out. HCP 80. Latest work 21 Dec MUM: Radiant Reign (N.Bhosale) 1-06 800/50, 600/36 Easy",
        "similar": "Nearest trip: 15 Feb 26 MUM 1600M Maiden, 0/6 beaten 0 vs ANGELISA.",
        "form": [
          {
            "date": "15 Feb 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "0",
            "field": "6",
            "beaten": "0L",
            "wt": "54.5",
            "odds": "",
            "winner": "ANGELISA"
          },
          {
            "date": "01 Feb 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "2",
            "field": "7",
            "beaten": "3.25L",
            "wt": "54.5",
            "odds": "25",
            "winner": "ALEXIOS"
          },
          {
            "date": "21 Dec 25",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "5",
            "field": "8",
            "beaten": "7.25L",
            "wt": "54.5",
            "odds": "2",
            "winner": "ADMIRABLE"
          }
        ],
        "work": [
          {
            "date": "21 Dec",
            "venue": "MUM",
            "clock": "1000m outer race grass (-9)",
            "note": "Radiant Reign (N.Bhosale) 1-06 800/50, 600/36 Easy"
          },
          {
            "date": "27 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "Radiant Reign (N.Bhosale), Carrina (Gore), 1-06 800/52, 600/39 Former finished 2ls ahead"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 5,
        "name": "SEQUENTIAL",
        "age": "3y b c",
        "pedigree": "Excellent Art(GB) - Paso Robles",
        "trainer": "Narendra Lagad",
        "jockey": "J Chinoy",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "33 / 31",
        "last5": "6-2-4-4-11-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 27 Sep 26 PUN 1200M 4/11 beaten 3.75 at 17/4 off 33, 56kg. 91 days out. HCP 26. Latest work 23 Dec MUM: Sequential (Neeraj) 53 600/39 Moved nicely",
        "similar": "Nearest trip: 27 Sep 26 PUN 1200M Maiden, 4/11 beaten 3.75 vs BRAVION.",
        "form": [
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "4",
            "field": "11",
            "beaten": "3.75L",
            "wt": "56",
            "odds": "17/4",
            "winner": "BRAVION"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "9",
            "beaten": "2.5L",
            "wt": "55",
            "odds": "10",
            "winner": "COFFEE AT ELEVEN"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "2",
            "field": "10",
            "beaten": "0L",
            "wt": "56",
            "odds": "9",
            "winner": "SUKOON"
          },
          {
            "date": "15 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "6",
            "field": "11",
            "beaten": "6.75L",
            "wt": "57",
            "odds": "30",
            "winner": "RAMBO"
          }
        ],
        "work": [
          {
            "date": "23 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Sequential (Neeraj) 53 600/39 Moved nicely"
          },
          {
            "date": "15 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Sequential (Neeraj), Red Merlot (RB), 56 600/42 Former finished dist ahead"
          },
          {
            "date": "08 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-10)",
            "note": "Sequential (Neeraj) 1-05 800/51, 600/38 Moved fluently"
          },
          {
            "date": "19 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Sequential (J.Chinoy), Storm Cloud (Avinash), 1-07 800 52, 600 40, Former started 2Ls behind & finished 2Ls ahead."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 6,
        "name": "CORNUCOPIA",
        "age": "3y b c",
        "pedigree": "Moonlight Magic(GB) - Zazou",
        "trainer": "M Narredu",
        "jockey": "Dario Vargiu",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "30 / 30",
        "last5": "2-3-1-.",
        "tissue": "24/1",
        "rank": 4,
        "verdict": "Last: 27 Dec 26 MUM 1400M 1/5 beaten won at 7/4 off 30, 58.5kg. 0 days out. HCP 30. Latest work 20 Dec MUM: Cornucopia (Dario Vargiu) 1-22 800/53, 600/39 Impressed",
        "similar": "Nearest trip: 27 Dec 26 MUM 1400M Class 4, 1/5 beaten 0 vs CORNUCOPIA.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "1",
            "field": "5",
            "beaten": "won",
            "wt": "58.5",
            "odds": "7/4",
            "winner": "CORNUCOPIA"
          },
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "3",
            "field": "10",
            "beaten": "3.75L",
            "wt": "54",
            "odds": "4",
            "winner": "CHERUBINE"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "2",
            "field": "14",
            "beaten": "2.25L",
            "wt": "56",
            "odds": "11/4",
            "winner": "QUEEN'S COVENANT"
          }
        ],
        "work": [
          {
            "date": "20 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-8)",
            "note": "Cornucopia (Dario Vargiu) 1-22 800/53, 600/39 Impressed"
          },
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-9)",
            "note": "Cornucopia (Vivek G) 1-21 1000/1-06, 800/52, 600/39 Worked well"
          },
          {
            "date": "24 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Ocean Of Love (S.J.Sunil), Cornucopia (Parmar), 1-07 800/52, 600/40 Former moved fluently & finished 6ls ahead"
          },
          {
            "date": "10 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-6)",
            "note": "Cornucopia (Yash), Paloma (S.J. Sunil), 1-09 800 53, 600 39 Former started 3Ls behind & finished together."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 7,
        "name": "FIELD OF GOLD",
        "age": "3y b c",
        "pedigree": "Excellent Art(GB) - Stagehand(GB)",
        "trainer": "Aman Hussain",
        "jockey": "N S Parmar",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 30",
        "last5": "10-12-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 31 Oct 26 PUN 1400M 10/14 beaten 8 at 15 off ?, 56kg. 57 days out. HCP 11. Latest work 23 Dec MUM: Field Of Gold (Akshay G) 1-08 800/54, 600/41 Easy",
        "similar": "Nearest trip: 31 Oct 26 PUN 1400M Maiden, 10/14 beaten 8 vs MYRINA.",
        "form": [
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "10",
            "field": "14",
            "beaten": "8L",
            "wt": "56",
            "odds": "15",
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
            "date": "23 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Field Of Gold (Akshay G) 1-08 800/54, 600/41 Easy"
          },
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Queen Of Dreams (App), Field Of Gold (Shubham), 52 600/36 Former finished 2ls ahead"
          },
          {
            "date": "05 Dec",
            "venue": "MUM",
            "clock": "1600m inner sand (-5)",
            "note": "Field Of Gold (App) 1-55 1400/1-41, 1200/1-27, 1000/1-12, 800/58, 600/44 Easy"
          },
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "800m outer sand (-12)",
            "note": "Ironheart (Prasad), Field Of Gold (App), 48 600/33 Former pleased & finished 2ls ahead"
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 11,
        "name": "GRAY",
        "age": "2y gr g",
        "pedigree": "Territories(IRE) - Star Of Africa(IRE)",
        "trainer": "Adhiraj S Jodha",
        "jockey": "G S Shekhawat",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 30",
        "last5": "14-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 30.",
        "similar": "No race form.",
        "form": [],
        "work": [
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Gray (Ramswarup), Cashel King (Ajinkya), 1-10 800/54, 600/39 Former finished a length ahead"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Gray (Ramswarup), Cashel King (Ajinkya), 1-10 800/54, 600/39 Former finished a length ahead"
          },
          {
            "date": "16 Nov",
            "venue": "PUN",
            "clock": "1400m gate practice (-16)",
            "note": "D'Artagnan (Kirtish), Cosmology (app), Zacharias (P.Dhebe), Delilah (Ajinkya), Golden Heart (Gore), Western Star (Avinash), Nicolo (Md Akram), Gray (Vishal), Thunder (Siddharth), Word Of Honour (S.J.Sunil), 1-29:65 600/35 3, 4, 5, 2 & 5, Thunder & Word Of Honour were slowly off from gate. Note D'Artagnan & Cosmology."
          },
          {
            "date": "05 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Gray (Ramswarup), Cashel King (Sandesh), 1-8 800 In 53 600 In 39 Pair moved freely."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 4,
        "name": "FIRE AWAY",
        "age": "3y dkb g",
        "pedigree": "Leitir Mor(IRE) - Enflame",
        "trainer": "P S Chouhan",
        "jockey": "A Sandesh",
        "wt": "58",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "31 / 29",
        "last5": "2-4-4-4-3-.",
        "tissue": "24/1",
        "rank": 3,
        "verdict": "Last: 27 Dec 26 MUM 1400M 3/5 beaten 1.25 at 9/2 off 29, 58kg. 0 days out. HCP 33. Latest work 21 Dec MUM: Rainbow Connection (Zervan), Fire Away (Kaviraj), 1-20 1000/1-05, 800/51, 600/38 Pair moved together",
        "similar": "Nearest trip: 27 Dec 26 MUM 1400M Class 4, 3/5 beaten 1.25 vs CORNUCOPIA.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "3",
            "field": "5",
            "beaten": "1.25L",
            "wt": "58",
            "odds": "9/2",
            "winner": "CORNUCOPIA"
          },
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
          }
        ],
        "work": [
          {
            "date": "21 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-10)",
            "note": "Rainbow Connection (Zervan), Fire Away (Kaviraj), 1-20 1000/1-05, 800/51, 600/38 Pair moved together"
          },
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
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 14,
        "name": "ROMANOS",
        "age": "3y b c",
        "pedigree": "Top Class(USA) - Roman Flame",
        "trainer": "Dallas Todywalla",
        "jockey": "Antony Raj S",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 28",
        "last5": "6-11-6-8-2-.",
        "tissue": "24/1",
        "rank": 2,
        "verdict": "Last: 27 Dec 26 MUM 1400M 2/5 beaten 0 at 7 off 28, 57.5kg. 0 days out. HCP 34. Latest work 22 Dec MUM: Romanos (N.Bhosale) 1-01 800/48, 600/37 Good jump & moved nicely",
        "similar": "Nearest trip: 27 Dec 26 MUM 1400M Class 4, 2/5 beaten 0 vs CORNUCOPIA.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "5",
            "beaten": "0L",
            "wt": "57.5",
            "odds": "7",
            "winner": "CORNUCOPIA"
          },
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
          }
        ],
        "work": [
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-14)",
            "note": "Romanos (N.Bhosale) 1-01 800/48, 600/37 Good jump & moved nicely"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-14)",
            "note": "Romanos (N.Bhosale) 1-01 800/48, 600/37 Good jump & moved nicely"
          },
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
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 10,
        "name": "CASTLE PRINCESS",
        "age": "3y b f",
        "pedigree": "Sanus Per Aquam(IRE) - Castle Queen",
        "trainer": "M Narredu",
        "jockey": "Yash Narredu",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 27",
        "last5": "10-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 27.",
        "similar": "No race form.",
        "form": [],
        "work": [
          {
            "date": "20 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Castle Princess (Yash), Paloma (S.J.Sunil), 53 600/39 Former started 3ls ahead & moved well to finished 2ls ahead."
          },
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-9)",
            "note": "Castle Princess (S.J. Sunil), Golden Heart (Gore), 1-06 800/52, 600/39 Level jump, former finished 4ls ahead"
          },
          {
            "date": "12 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-3)",
            "note": "Castle Princess (Saurav) 57 600/42 Easy"
          },
          {
            "date": "08 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Golden Heart (S.J.Sunil), Castle Princess (Yash), 1-08 800/53, 600/39 Pair moved together"
          }
        ]
      },
      {
        "cloth": 10,
        "draw": 12,
        "name": "GOLD CLASSIC",
        "age": "3y b f",
        "pedigree": "Sanus Per Aquam(IRE) - Angel Child",
        "trainer": "Aman Hussain",
        "jockey": "Akshay Gaikwad",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "27 / 27",
        "last5": "5-7-.",
        "tissue": "24/1",
        "rank": 12,
        "verdict": "Last: 06 Dec 26 MUM 1200M 5/11 beaten 8.5 at 15 off 27, 57kg. 21 days out. HCP 10. Latest work 03 Dec MUM: Gold Classic (A. Gaikwad) 52 600/38 Moved well",
        "similar": "Nearest trip: 06 Dec 26 MUM 1200M Maiden, 5/11 beaten 8.5 vs PRIORITY ROAD.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "5",
            "field": "11",
            "beaten": "8.5L",
            "wt": "57",
            "odds": "15",
            "winner": "PRIORITY ROAD"
          }
        ],
        "work": [
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Gold Classic (A. Gaikwad) 52 600/38 Moved well"
          },
          {
            "date": "13 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-3)",
            "note": "Gold Classic (Shubham) 42 Easy."
          },
          {
            "date": "30 Jul",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Gold Classic (Shubham) 55 600 41, Unextended."
          },
          {
            "date": "16 Jul",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Mother's Gift (Prasad), Gold Classic (app), 52 600 37, Former started 2Ls behind & trounced latter."
          }
        ]
      },
      {
        "cloth": 11,
        "draw": 8,
        "name": "VALLE'E DELA LOIRE",
        "age": "3y b f",
        "pedigree": "Moonlight Magic(GB) - Hidden Valley(GB)",
        "trainer": "P Shroff",
        "jockey": "Neeraj Rawal",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "27 / 27",
        "last5": "9-13-.",
        "tissue": "24/1",
        "rank": 13,
        "verdict": "Last: 06 Dec 26 MUM 1200M 9/11 beaten 10.5 at 10 off 27, 57kg. 21 days out. HCP 6. Latest work 24 Dec MUM: Valle'e Dela Loire (Neeraj) 1-26 1000/1-10, 800/55, 600/41 Easy",
        "similar": "Nearest trip: 06 Dec 26 MUM 1200M Maiden, 9/11 beaten 10.5 vs PRIORITY ROAD.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "9",
            "field": "11",
            "beaten": "10.5L",
            "wt": "57",
            "odds": "10",
            "winner": "PRIORITY ROAD"
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-4)",
            "note": "Valle'e Dela Loire (Neeraj) 1-26 1000/1-10, 800/55, 600/41 Easy"
          },
          {
            "date": "23 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-3)",
            "note": "Valle'e Dela Loire (Neeraj), Zanele (Vivek G), 1-27 1000/1-12, 800/58, 600/43 Pair easy"
          },
          {
            "date": "20 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-6)",
            "note": "Valle'e Dela Loire (Neeraj), Bishop (P.Dhebe), 1-24 800/54, 600/41 Former started 2ls behind & finished 4ls ahead"
          },
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Cosmology (Siddharth), Valle'e Dela Loire (Neeraj), 1-07 800/52, 600/39 Former moved well"
          }
        ]
      },
      {
        "cloth": 12,
        "draw": 3,
        "name": "WHISPERING ANGEL",
        "age": "3y b f",
        "pedigree": "Kingda Ka(AUS) - Clymene",
        "trainer": "Shazaan Shah",
        "jockey": "S Siddharth",
        "wt": "56.5",
        "al": "2.5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "27 / 26",
        "last5": "6-11-5-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 27 Dec 26 MUM 1400M 5/5 beaten 6.75 at 20 off 26, 56.5kg. 0 days out. 2.5kg claim. HCP 19. Latest work 21 Dec MUM: Whispering Angel (Zeeshan) 52 600/39 Easy",
        "similar": "Nearest trip: 27 Dec 26 MUM 1400M Class 4, 5/5 beaten 6.75 vs CORNUCOPIA.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "5",
            "field": "5",
            "beaten": "6.75L",
            "wt": "56.5",
            "odds": "20",
            "winner": "CORNUCOPIA"
          },
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "11",
            "field": "11",
            "beaten": "14.5L",
            "wt": "57",
            "odds": "10",
            "winner": "PRIORITY ROAD"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "6",
            "field": "14",
            "beaten": "10.25L",
            "wt": "54.5",
            "odds": "12",
            "winner": "QUEEN'S COVENANT"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "0",
            "field": "11",
            "beaten": "0L",
            "wt": "54.5",
            "odds": "",
            "winner": "ABSOLUTE EMPEROR"
          }
        ],
        "work": [
          {
            "date": "21 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Whispering Angel (Zeeshan) 52 600/39 Easy"
          },
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-6)",
            "note": "Whispering Angel (Vivek G) 39 Moved freely"
          },
          {
            "date": "28 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-10)",
            "note": "Dash (RB), Whispering Angel (Aditya), 1-05 800/51, 600/38 Pair moved together"
          },
          {
            "date": "27 Nov",
            "venue": "MUM",
            "clock": "600m inner sand (-3)",
            "note": "Whispering Angel (Aditya) 42 Easy"
          }
        ]
      },
      {
        "cloth": 13,
        "draw": 9,
        "name": "SILVER DYNAMITE",
        "age": "3y gr c",
        "pedigree": "Leitir Mor(IRE) - Kunwari",
        "trainer": "Shazaan Shah",
        "jockey": "K Nazil",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "27 / 25",
        "last5": "9-8-9-6-6-.",
        "tissue": "24/1",
        "rank": 14,
        "verdict": "Last: 29 Nov 26 MUM 1600M 6/8 beaten 8.75 at 20 off 27, 51kg. 28 days out. HCP -7. Latest work 22 Dec MUM: Silver Dynamite (RB) 1-41 1200/1-27, 1000/1-12, 800/58, 600/44 Easy",
        "similar": "Nearest trip: 29 Nov 26 MUM 1600M Class 4, 6/8 beaten 8.75 vs NEW STAR.",
        "form": [
          {
            "date": "29 Nov 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "6",
            "field": "8",
            "beaten": "8.75L",
            "wt": "51",
            "odds": "20",
            "winner": "NEW STAR"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "9",
            "field": "14",
            "beaten": "5.5L",
            "wt": "56",
            "odds": "20",
            "winner": "MYRINA"
          },
          {
            "date": "26 Feb 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "8",
            "field": "10",
            "beaten": "12L",
            "wt": "56",
            "odds": "25",
            "winner": "MENORCA"
          },
          {
            "date": "18 Jan 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "9",
            "field": "10",
            "beaten": "16.25L",
            "wt": "56",
            "odds": "20",
            "winner": "INVICTOR"
          }
        ],
        "work": [
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-4)",
            "note": "Silver Dynamite (RB) 1-41 1200/1-27, 1000/1-12, 800/58, 600/44 Easy"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-4)",
            "note": "Silver Dynamite (RB) 1-41 1200/1-27, 1000/1-12, 800/58, 600/44 Easy"
          },
          {
            "date": "20 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Silver Dynamite (Neeraj), Sacred Flash (Aditya), 1-07 800/53, 600/40 Latter urged & finished level"
          },
          {
            "date": "27 Oct",
            "venue": "PUN",
            "clock": "1000m gate practice (-10)",
            "note": "Silver Dynamite (Zeeshan), Sacred Fire (Aditya), 1-05 800 50, 600 38, Pair jumped out well & finished together"
          }
        ]
      },
      {
        "cloth": 14,
        "draw": 1,
        "name": "SABI SANDS",
        "age": "3y b f",
        "pedigree": "Phoenix Tower(USA) - Ha Ha Tonka(USA)",
        "trainer": "Imtiaz A Sait",
        "jockey": "P Trevor",
        "wt": "55.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "27 / 24",
        "last5": "8-8-3-4-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 27 Dec 26 MUM 1400M 4/5 beaten 3.75 at 8 off 24, 55.5kg. 0 days out. HCP 16. Latest work 23 Dec MUM: Wise Approach (App), Sabi Sands (Ajinkya), 1-09 800/53, 600/38 Pair moved together",
        "similar": "Nearest trip: 27 Dec 26 MUM 1400M Class 4, 4/5 beaten 3.75 vs CORNUCOPIA.",
        "form": [
          {
            "date": "27 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "5",
            "beaten": "3.75L",
            "wt": "55.5",
            "odds": "8",
            "winner": "CORNUCOPIA"
          },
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
            "date": "23 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-6)",
            "note": "Wise Approach (App), Sabi Sands (Ajinkya), 1-09 800/53, 600/38 Pair moved together"
          },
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
          }
        ]
      }
    ]
  },
  {
    "no": 7,
    "official": 49,
    "name": "The Maharaja Sir Pratapsingh Gaekwad Trophy",
    "class": "Class 4 / Horses Rated 20 to 46, (0 to 19 eligible)",
    "dist": "1600m",
    "time": "05:00 PM",
    "purse": "₹550000",
    "record": "15 Mar 2026 ZUCCARO 53.5 Kgs 1:33.96 Secs",
    "shape": "13-runner. Class 4 / Horses Rated 20 to 46, (0 to 19 eligible)",
    "similarRace": "IndiaRace: 1. ZANELE (8) 2. LION HEART (11) 3. RAINBOW CONNECTION (3). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win RAINBOW CONNECTION (3).",
    "irPick": "1. ZANELE (8) 2. LION HEART (11) 3. RAINBOW CONNECTION (3)",
    "ourPick": "RAINBOW CONNECTION (3)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 12,
        "name": "RAMBLER",
        "age": "9y b g",
        "pedigree": "Leitir Mor(IRE) - Stravella(IRE)",
        "trainer": "Shazaan Shah",
        "jockey": "H Zeeshan",
        "wt": "60",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "49 / 42",
        "last5": "4-4-6-9-11-.",
        "tissue": "33/4",
        "rank": 5,
        "verdict": "Last: 10 Dec 26 MUM 1600M 9/11 beaten 12.25 at 25 off 45, 60.5kg. 17 days out. HCP 27. Latest work 07 Nov PUN: Rambler (Zeeshan) 56 600 In 41 Moved freely.",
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
        "draw": 7,
        "name": "LOOKING LIKE A WOW",
        "age": "5y b h",
        "pedigree": "Dreamfield(GB) - Fly With The Wind",
        "trainer": "Subhag Singh",
        "jockey": "P Trevor",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "39 / 40",
        "last5": "5-4-2-5-1-.",
        "tissue": "18/5",
        "rank": 3,
        "verdict": "Last: 10 Dec 26 MUM 1600M 5/11 beaten 6.25 at 12 off 41, 58.5kg. 17 days out. HCP 34. Latest work 21 Dec MUM: Looking Like A Wow (Ramswarup) 1-11 800/56, 600/42 Easy",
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
            "date": "21 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-4)",
            "note": "Looking Like A Wow (Ramswarup) 1-11 800/56, 600/42 Easy"
          },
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
        "cloth": 3,
        "draw": 3,
        "name": "RAINBOW CONNECTION",
        "age": "3y b g",
        "pedigree": "Dreamfield(GB) - Petite Pois",
        "trainer": "P S Chouhan",
        "jockey": "Antony Raj S",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-EP",
        "rtg": "24 / 36",
        "last5": "6-7-5-1-3-.",
        "tissue": "11/4",
        "rank": 1,
        "verdict": "Last: 15 Nov 26 PUN 1600M 1/15 beaten won at 10 off 24, 50kg. 42 days out. HCP 36. Latest work 21 Dec MUM: Rainbow Connection (Zervan), Fire Away (Kaviraj), 1-20 1000/1-05, 800/51, 600/38 Pair moved together",
        "similar": "Nearest trip: 15 Nov 26 PUN 1600M Class 4, 1/15 beaten 0 vs RAINBOW CONNECTION.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "1",
            "field": "15",
            "beaten": "won",
            "wt": "50",
            "odds": "10",
            "winner": "RAINBOW CONNECTION"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "5",
            "field": "13",
            "beaten": "5.75L",
            "wt": "54",
            "odds": "20",
            "winner": "SAVAGE PEACOCK"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Maiden",
            "pos": "7",
            "field": "8",
            "beaten": "28.75L",
            "wt": "56",
            "odds": "15",
            "winner": "GOLDEN EYE"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "0",
            "field": "10",
            "beaten": "0L",
            "wt": "52",
            "odds": "",
            "winner": "FLOYD"
          }
        ],
        "work": [
          {
            "date": "21 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-10)",
            "note": "Rainbow Connection (Zervan), Fire Away (Kaviraj), 1-20 1000/1-05, 800/51, 600/38 Pair moved together"
          },
          {
            "date": "15 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Rainbow Connection (Bhawani) 52 600/39 Worked well"
          },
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
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 1,
        "name": "NEUTRON",
        "age": "4y ch g",
        "pedigree": "New Bay(GB) - Navarra Queen(GB)",
        "trainer": "M K Jadhav",
        "jockey": "N S Parmar",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "26 / 35",
        "last5": "8-3-3-1-4-.",
        "tissue": "25/8",
        "rank": 2,
        "verdict": "Last: 13 Dec 26 MUM 1400M 1/7 beaten won at 7/2 off 26, 59kg. 14 days out. HCP 35.",
        "similar": "Nearest trip: 13 Dec 26 MUM 1400M Class 5, 1/7 beaten 0 vs NEUTRON.",
        "form": [
          {
            "date": "13 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "59",
            "odds": "7/2",
            "winner": "NEUTRON"
          },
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
          }
        ],
        "work": []
      },
      {
        "cloth": 5,
        "draw": 9,
        "name": "GIANT GOLD",
        "age": "4y b f",
        "pedigree": "Top Class(USA) - Marilyn",
        "trainer": "Shazaan Shah",
        "jockey": "Ankush",
        "wt": "55.5",
        "al": "5",
        "shoes": "A",
        "eq": "TS-HOOD",
        "rtg": "36 / 33",
        "last5": "5-1-8-6-8-.",
        "tissue": "47/8",
        "rank": 4,
        "verdict": "Last: 10 Dec 26 MUM 1600M 6/11 beaten 6.25 at 12 off 35, 55.5kg. 17 days out. 5kg claim. HCP 30. Latest work 05 Dec MUM: Sacred Flash (Mosin), Giant Gold (Aditya), 1-36 1200/1-20, 1000/1-05, 800/53, 600/40 Former moved well & finished 6ls ahead",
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
        "cloth": 6,
        "draw": 11,
        "name": "BOHEMIAN RHAPSODY",
        "age": "5y b m",
        "pedigree": "Tenth Star(IRE) - Outrageous",
        "trainer": "Hosidar Daji",
        "jockey": "K Nazil",
        "wt": "55",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "35 / 32",
        "last5": "9-4-4-7-9-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 06 Dec 26 MUM 1400M 7/10 beaten 11.5 at 10 off 35, 56.5kg. 21 days out. HCP 12. Latest work 28 Oct PUN: Bohemian Rhapsody (Nazil) 41 Easy",
        "similar": "Nearest trip: 06 Dec 26 MUM 1400M Class 4, 7/10 beaten 11.5 vs CHERUBINE.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "7",
            "field": "10",
            "beaten": "11.5L",
            "wt": "56.5",
            "odds": "10",
            "winner": "CHERUBINE"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "10",
            "beaten": "0.75L",
            "wt": "56.5",
            "odds": "12",
            "winner": "APPALACHIAN"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "10",
            "beaten": "4L",
            "wt": "57.5",
            "odds": "12",
            "winner": "MARIUS"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "9",
            "field": "11",
            "beaten": "11.75L",
            "wt": "59",
            "odds": "8",
            "winner": "CRIMSON PIRATE"
          }
        ],
        "work": [
          {
            "date": "28 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-4)",
            "note": "Bohemian Rhapsody (Nazil) 41 Easy"
          },
          {
            "date": "21 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Bohemian Rhapsody (Nazil) 56 600 40, Moved freely."
          },
          {
            "date": "23 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Bohemian Rhapsody (Sharukh) 1-07 800 53, 600 41, Easy."
          },
          {
            "date": "17 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Bohemian Rhapsody (Sharukh) 52 600 37, Stretched."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 2,
        "name": "GONZALO",
        "age": "3y dkb c",
        "pedigree": "Top Class(USA) - Jersey Beauty",
        "trainer": "Adhiraj S Jodha",
        "jockey": "Mustakim Alam",
        "wt": "53.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "30 / 29",
        "last5": "12-8-.",
        "tissue": "24/1",
        "rank": 12,
        "verdict": "Last: 15 Aug 26 PUN 1400M 8/8 beaten 15.5 at 20 off 30, 56kg. 134 days out. HCP -6. Latest work 14 Dec MUM: Leros (Santosh), Gonzalo (Ramswarup), 55 600/41 Former started 3ls behind & finished 2ls ahead",
        "similar": "Nearest trip: 15 Aug 26 PUN 1400M Maiden, 8/8 beaten 15.5 vs REMARKABLE.",
        "form": [
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "8",
            "field": "8",
            "beaten": "15.5L",
            "wt": "56",
            "odds": "20",
            "winner": "REMARKABLE"
          },
          {
            "date": "02 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "12",
            "field": "12",
            "beaten": "18.5L",
            "wt": "56",
            "odds": "20",
            "winner": "COFFEE AT ELEVEN"
          },
          {
            "date": "17 Jul 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "0",
            "field": "10",
            "beaten": "0L",
            "wt": "56",
            "odds": "",
            "winner": "INVINCIBLE FORCE"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-5)",
            "note": "Leros (Santosh), Gonzalo (Ramswarup), 55 600/41 Former started 3ls behind & finished 2ls ahead"
          },
          {
            "date": "07 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "Gonzalo (Ajinkya), Gold Bar (Santosh), Lotus (Ramswarup), 1-06 800/51, 600/36 Trio moved together"
          },
          {
            "date": "01 Nov",
            "venue": "PUN",
            "clock": "1000m gate practice (-3)",
            "note": "Gonzalo (Shekhawat) 1-12 800 In 57 600 In 44 Good jump."
          },
          {
            "date": "22 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-5)",
            "note": "Ange Raphael (Ramswarup), Gonzalo (Shekhawat), 1-10 800/56, 600/42, former started & finished 3Ls ahead."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 8,
        "name": "ZANELE",
        "age": "3y dkb f",
        "pedigree": "Sioux Nation(USA) - Princess Cleopatra(USA)",
        "trainer": "P Shroff",
        "jockey": "Vivek G",
        "wt": "53.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 29",
        "last5": "6-2-.",
        "tissue": "103/10",
        "rank": 6,
        "verdict": "Last: 10 Dec 26 MUM 1400M 2/12 beaten 2.75 at 12 off 27, 57kg. 17 days out. HCP 25. Latest work 23 Dec MUM: Valle'e Dela Loire (Neeraj), Zanele (Vivek G), 1-27 1000/1-12, 800/58, 600/43 Pair easy",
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
            "date": "23 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-3)",
            "note": "Valle'e Dela Loire (Neeraj), Zanele (Vivek G), 1-27 1000/1-12, 800/58, 600/43 Pair easy"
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
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-5)",
            "note": "Valle'e Dela Loire (Neeraj), Zanele (Yash), 1-25 1000/1-10, 800/55, 600/41 Pair level"
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 5,
        "name": "MONTEREY",
        "age": "3y b c",
        "pedigree": "French Navy(GB) - Moringa",
        "trainer": "Adhiraj S Jodha",
        "jockey": "C S Jodha",
        "wt": "53",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "32 / 28",
        "last5": "2-3-3-6-6-.",
        "tissue": "87/4",
        "rank": 7,
        "verdict": "Last: 10 Dec 26 MUM 1400M 6/12 beaten 8.75 at 12 off 30, 58.5kg. 17 days out. HCP 18. Latest work 20 Dec MUM: Monterey (Ajinkya), Guliver (Sam James), 54 600/41 Latter finished a length ahead",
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
            "date": "20 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-6)",
            "note": "Monterey (Ajinkya), Guliver (Sam James), 54 600/41 Latter finished a length ahead"
          },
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
          }
        ]
      },
      {
        "cloth": 10,
        "draw": 10,
        "name": "DAVID",
        "age": "3y b c",
        "pedigree": "Knotty Ash - Glorious Hymn",
        "trainer": "Adhiraj S Jodha",
        "jockey": "Ramswarup",
        "wt": "52.5",
        "al": "1.5",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "29 / 27",
        "last5": "4-8-4-5-10-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 06 Dec 26 MUM 1400M 5/10 beaten 7.25 at 9 off 29, 53.5kg. 21 days out. 1.5kg claim. HCP 12. Latest work 22 Dec MUM: David (Md Akram), Minimus (Ramswarup), 53 600/39 Pair moved together",
        "similar": "Nearest trip: 06 Dec 26 MUM 1400M Class 4, 5/10 beaten 7.25 vs CHERUBINE.",
        "form": [
          {
            "date": "06 Dec 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "5",
            "field": "10",
            "beaten": "7.25L",
            "wt": "53.5",
            "odds": "9",
            "winner": "CHERUBINE"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "4",
            "field": "14",
            "beaten": "0L",
            "wt": "56",
            "odds": "12",
            "winner": "MYRINA"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "8",
            "field": "8",
            "beaten": "9.75L",
            "wt": "56",
            "odds": "10",
            "winner": "MIAMI VICE"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "4",
            "field": "8",
            "beaten": "1.5L",
            "wt": "56",
            "odds": "10",
            "winner": "NORAIAH"
          }
        ],
        "work": [
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "David (Md Akram), Minimus (Ramswarup), 53 600/39 Pair moved together"
          },
          {
            "date": "22 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "David (Md Akram), Minimus (Ramswarup), 53 600/39 Pair moved together"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Lotus (Sandesh), David (Ramswarup), 1-10 600/41 Pair moved together"
          },
          {
            "date": "24 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "David (Mustakim), Shimmer (Ramswarup), 55 600/41 Pair easy"
          }
        ]
      },
      {
        "cloth": 11,
        "draw": 4,
        "name": "LION HEART",
        "age": "3y dkb c",
        "pedigree": "Excellent Art(GB) - Termsandconditions",
        "trainer": "Dallas Todywalla",
        "jockey": "A Sandesh",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "31 / 27",
        "last5": "7-5-7-4-2-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 10 Dec 26 MUM 1600M 4/11 beaten 6.25 at 7/2 off 29, 52.5kg. 17 days out. HCP 6. Latest work 21 Dec MUM: Lion Heart (Mosin), It's My Time (N.Bhosale), 1-03 800/50, 600/39 Former worked well & finished 2ls ahead",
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
            "date": "21 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-12)",
            "note": "Lion Heart (Mosin), It's My Time (N.Bhosale), 1-03 800/50, 600/39 Former worked well & finished 2ls ahead"
          },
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
          }
        ]
      },
      {
        "cloth": 12,
        "draw": 13,
        "name": "WISE APPROACH",
        "age": "3y ch g",
        "pedigree": "Moonlight Magic(GB) - Marvel",
        "trainer": "Imtiaz A Sait",
        "jockey": "P P Dhebe",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "29 / 27",
        "last5": "11-3-5-5-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 06 Sep 26 PUN 1600M 5/5 beaten 5.5 at 20 off 29, 54kg. 112 days out. HCP 12. Latest work 23 Dec MUM: Wise Approach (App), Sabi Sands (Ajinkya), 1-09 800/53, 600/38 Pair moved together",
        "similar": "Nearest trip: 06 Sep 26 PUN 1600M Class 4, 5/5 beaten 5.5 vs MAHOGANY.",
        "form": [
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "5",
            "field": "5",
            "beaten": "5.5L",
            "wt": "54",
            "odds": "20",
            "winner": "MAHOGANY"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "3",
            "field": "8",
            "beaten": "6.25L",
            "wt": "56",
            "odds": "20",
            "winner": "REMARKABLE"
          },
          {
            "date": "29 Mar 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "11",
            "field": "12",
            "beaten": "16.75L",
            "wt": "56",
            "odds": "20",
            "winner": "PINNACLE"
          }
        ],
        "work": [
          {
            "date": "23 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-6)",
            "note": "Wise Approach (App), Sabi Sands (Ajinkya), 1-09 800/53, 600/38 Pair moved together"
          },
          {
            "date": "20 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Snow Sky (Ajinkya), Wise Approach (P.Dhebe), 53 600/40 Latter superior"
          },
          {
            "date": "14 Dec",
            "venue": "MUM",
            "clock": "600m inner sand (-4)",
            "note": "Wise Approach (Hamir), Snow Sky (App), 41 Pair level"
          },
          {
            "date": "07 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Acrobatic (V. Bunde), Wise Approach (C.S. Jodha), 53 600 39, Pair level."
          }
        ]
      },
      {
        "cloth": 13,
        "draw": 6,
        "name": "ABSOLUTE SERENITY",
        "age": "3y b f",
        "pedigree": "Saamidd(GB) - Indispensable",
        "trainer": "P S Chouhan",
        "jockey": "P S Kaviraj",
        "wt": "49",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "22 / 20",
        "last5": "8-9-7-6-7-.",
        "tissue": "24/1",
        "rank": 13,
        "verdict": "Last: 31 Oct 26 PUN 2400M 6/7 beaten 13.5 at 20 off 20, 49kg. 57 days out. HCP -58. Latest work 24 Dec MUM: Absolute Serenity (App) 56 600/41 Unextended",
        "similar": "Nearest trip: 11 Oct 26 PUN 1400M Class 4, 7/10 beaten 12 vs MARIUS.",
        "form": [
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "2400m",
            "cls": "Class 4",
            "pos": "6",
            "field": "7",
            "beaten": "13.5L",
            "wt": "49",
            "odds": "20",
            "winner": "EXOTIC STAR"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "7",
            "field": "10",
            "beaten": "12L",
            "wt": "50",
            "odds": "20",
            "winner": "MARIUS"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1800m",
            "cls": "Class 4",
            "pos": "9",
            "field": "9",
            "beaten": "16.75L",
            "wt": "50",
            "odds": "15",
            "winner": "FUNNY BUNNY"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "8",
            "field": "8",
            "beaten": "16.25L",
            "wt": "54.5",
            "odds": "20",
            "winner": "REAL GOLD"
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Absolute Serenity (App) 56 600/41 Unextended"
          },
          {
            "date": "26 Oct",
            "venue": "PUN",
            "clock": "1000m gate practice (-9)",
            "note": "Absolute Serenity (Kavraj) 1-06 800 52, 600 40, Good jump"
          },
          {
            "date": "25 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-3)",
            "note": "Absolute Serenity (Kaviraj) 57 600 43, Easy"
          },
          {
            "date": "08 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Absolute Serenity (Kaviraj) 1-07 800 52, 600 38, Pleased."
          }
        ]
      }
    ]
  }
];

export const SHEET: SheetMeeting = {
  "banner": "RWITC MUMBAI",
  "title": "HANDICAP ANALYSIS & FORM RATING (LTO)",
  "when": "27-12-2026 - MUM - SUNDAY - 7 CARD",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 27 Dec 26.",
  "note": "BNC RTG is the last published official mark. LTO and HCP use the Indian kg scale: 2 rating points = 1 kg, 1 length ≈ 0.17s, and 1 length = 1 kg at 1200m (scale factor = dist/1200). A beaten horse is mark-ran-off minus that kg-behind times 2. Last-run kg vs the class average (55 kg, or 53 kg in Class 5) is also scaled by dist/1200; maidens skip that so 56 vs 54.5 set-weights are not mixed in. HCP is that last-start figure plus 2 points per kg apprentice claim. Official allotted kg is Base + (Rating − topweight Rating)/2, capped 47–62 kg. Green HCP is well-in versus that allotted weight, red is well-out. First starters and runs beaten 20L+ show ###. Speed RTG is last winning time plus beaten lengths, per 200m (lower is faster). Tissue is a 120% book, not official odds.",
  "races": [
    {
      "no": 1,
      "official": 43,
      "name": "The \"art Of The Brew\" Trophy",
      "class": "Class 5 / Horses Rated 1 to 26",
      "dist": "1200m",
      "distM": 1200,
      "time": "02:00 PM",
      "timeCode": "2.00",
      "code": "12mC5",
      "field": 9,
      "runners": [
        {
          "cloth": 1,
          "draw": 7,
          "name": "POWEROFATTITUDE",
          "filly": true,
          "trainer": "Adhiraj S Jodha",
          "jockey": "A Sandesh",
          "age": "3y b f",
          "wt": 59.5,
          "al": "",
          "bnc": 23,
          "rtgCh": 1,
          "l2": {
            "days": 42,
            "card": "162",
            "pos": 3,
            "odds": "20",
            "btl": 2.75,
            "lto": 7,
            "distM": 1200,
            "rtg": 22,
            "cls": "Class 4",
            "wt": 50
          },
          "l1": {
            "days": 0,
            "card": "43",
            "pos": 5,
            "odds": "75/100",
            "btl": 5.75,
            "lto": 25,
            "distM": 1200,
            "rtg": 23,
            "cls": "Class 5",
            "wt": 59.5
          },
          "nty": 1.1,
          "open": 0.85,
          "tissue": "34/5",
          "rank": 3,
          "speed": 11.99,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 25,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 9,
          "name": "SATYAVAN",
          "filly": false,
          "trainer": "Dallas Todywalla",
          "jockey": "P Trevor",
          "age": "3y b g",
          "wt": 59.5,
          "al": "",
          "bnc": 23,
          "rtgCh": -2,
          "l2": {
            "days": 14,
            "card": "27",
            "pos": 3,
            "odds": "7",
            "btl": 7.5,
            "lto": 20,
            "distM": 1400,
            "rtg": 25,
            "cls": "Class 5",
            "wt": 58.5
          },
          "l1": {
            "days": 0,
            "card": "43",
            "pos": 1,
            "odds": "13",
            "btl": 0,
            "lto": 23,
            "distM": 1200,
            "rtg": 23,
            "cls": "Class 5",
            "wt": 59.5
          },
          "nty": null,
          "open": null,
          "tissue": "17/2",
          "rank": 4,
          "speed": 11.76,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 23,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 6,
          "name": "LUCKY DIAMOND",
          "filly": false,
          "trainer": "Narendra Lagad",
          "jockey": "Bharat Singh",
          "age": "3y b g",
          "wt": 59,
          "al": "5",
          "bnc": 22,
          "rtgCh": -3,
          "l2": {
            "days": 28,
            "card": "7",
            "pos": 4,
            "odds": "5",
            "btl": 7.25,
            "lto": 23,
            "distM": 1400,
            "rtg": 25,
            "cls": "Class 5",
            "wt": 59.5
          },
          "l1": {
            "days": 0,
            "card": "43",
            "pos": 3,
            "odds": "10",
            "btl": 1.75,
            "lto": 31,
            "distM": 1200,
            "rtg": 22,
            "cls": "Class 5",
            "wt": 59
          },
          "nty": null,
          "open": 8,
          "tissue": "3/5",
          "rank": 1,
          "speed": 11.83,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 41,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 4,
          "draw": 5,
          "name": "HORIZON",
          "filly": true,
          "trainer": "M Narredu",
          "jockey": "Saurav Rawat",
          "age": "3y b f",
          "wt": 58.5,
          "al": "5",
          "bnc": 21,
          "rtgCh": -3,
          "l2": {
            "days": 14,
            "card": "27",
            "pos": 6,
            "odds": "12",
            "btl": 12,
            "lto": 8,
            "distM": 1400,
            "rtg": 24,
            "cls": "Class 5",
            "wt": 58
          },
          "l1": {
            "days": 0,
            "card": "43",
            "pos": 7,
            "odds": "20",
            "btl": 16.25,
            "lto": 0,
            "distM": 1200,
            "rtg": 21,
            "cls": "Class 5",
            "wt": 58.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.64,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 10,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -5
        },
        {
          "cloth": 5,
          "draw": 4,
          "name": "BAILLEE",
          "filly": true,
          "trainer": "Sanjay Kolse",
          "jockey": "Antony Raj S",
          "age": "3y b f",
          "wt": 58,
          "al": "",
          "bnc": 20,
          "rtgCh": -2,
          "l2": {
            "days": 42,
            "card": "164",
            "pos": 6,
            "odds": "12",
            "btl": 6.5,
            "lto": 9,
            "distM": 1200,
            "rtg": 22,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "43",
            "pos": 2,
            "odds": "10",
            "btl": 0.75,
            "lto": 29,
            "distM": 1200,
            "rtg": 20,
            "cls": "Class 5",
            "wt": 58
          },
          "nty": 3,
          "open": 4.5,
          "tissue": "17/4",
          "rank": 2,
          "speed": 11.78,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 29,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 8,
          "name": "HAGIBIS",
          "filly": false,
          "trainer": "Nirad Karanjawala",
          "jockey": "K Nazil",
          "age": "7y b g",
          "wt": 57.5,
          "al": "",
          "bnc": 19,
          "rtgCh": -1,
          "l2": {
            "days": 57,
            "card": "150",
            "pos": 3,
            "odds": "13/10",
            "btl": 2,
            "lto": 25,
            "distM": 1400,
            "rtg": 19,
            "cls": "Class 5",
            "wt": 57.5
          },
          "l1": {
            "days": 0,
            "card": "43",
            "pos": 4,
            "odds": "7/2",
            "btl": 3,
            "lto": 22,
            "distM": 1200,
            "rtg": 19,
            "cls": "Class 5",
            "wt": 57.5
          },
          "nty": 3.5,
          "open": 4.5,
          "tissue": "19/2",
          "rank": 5,
          "speed": 11.89,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 22,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 1,
          "name": "ECHO",
          "filly": true,
          "trainer": "Faisal A Abbas",
          "jockey": "Amyn Merchant",
          "age": "3y b f",
          "wt": 57,
          "al": "",
          "bnc": 18,
          "rtgCh": -2,
          "l2": {
            "days": 42,
            "card": "164",
            "pos": 9,
            "odds": "20",
            "btl": 8,
            "lto": 4,
            "distM": 1200,
            "rtg": 20,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "43",
            "pos": 8,
            "odds": "30",
            "btl": 17.5,
            "lto": -9,
            "distM": 1200,
            "rtg": 18,
            "cls": "Class 5",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.71,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": -9,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 3,
          "name": "LUMINOSITY",
          "filly": false,
          "trainer": "Nirad Karanjawala",
          "jockey": "Ramswarup",
          "age": "10y b g",
          "wt": 55.5,
          "al": "1.5",
          "bnc": 15,
          "rtgCh": -2,
          "l2": {
            "days": 21,
            "card": "8",
            "pos": 3,
            "odds": "10",
            "btl": 6,
            "lto": 6,
            "distM": 1600,
            "rtg": 17,
            "cls": "Class 5",
            "wt": 55
          },
          "l1": {
            "days": 0,
            "card": "43",
            "pos": 6,
            "odds": "12",
            "btl": 10.75,
            "lto": -1,
            "distM": 1200,
            "rtg": 15,
            "cls": "Class 5",
            "wt": 55.5
          },
          "nty": null,
          "open": 6,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.21,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 2,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -1.5
        },
        {
          "cloth": 9,
          "draw": 2,
          "name": "HIGHGROUND",
          "filly": true,
          "trainer": "Vijay Kasbekar",
          "jockey": "S Siddharth",
          "age": "5y b m",
          "wt": 50,
          "al": "2.5",
          "bnc": 4,
          "rtgCh": 0,
          "l2": {
            "days": 52,
            "card": "151",
            "pos": 3,
            "odds": "12",
            "btl": 8,
            "lto": -23,
            "distM": 1600,
            "rtg": 4,
            "cls": "Class 5",
            "wt": 51
          },
          "l1": {
            "days": 0,
            "card": "43",
            "pos": 9,
            "odds": "30",
            "btl": 22.5,
            "lto": "###",
            "distM": 1200,
            "rtg": 4,
            "cls": "Class 5",
            "wt": 50
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 12.99,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": -18,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -2.5
        }
      ],
      "picks": {
        "win": 3,
        "plc": 5,
        "upset": 1,
        "lto": [
          3,
          5,
          1,
          2
        ],
        "hcpRtg": [
          3,
          5,
          1,
          2
        ],
        "speed": [
          2,
          5,
          3,
          6
        ]
      }
    },
    {
      "no": 2,
      "official": 44,
      "name": "The Korea Racing Authority Trophy",
      "class": "Class 3 / Horses Rated 40 to 66, (20 to 39 eligible)",
      "dist": "2000m",
      "distM": 2000,
      "time": "02:30 PM",
      "timeCode": "2.30",
      "code": "20mC3",
      "field": 6,
      "runners": [
        {
          "cloth": 1,
          "draw": 3,
          "name": "ALEXIOS",
          "filly": false,
          "trainer": "Sanjay Kolse",
          "jockey": "Antony Raj S",
          "age": "3y b g",
          "wt": 59,
          "al": "",
          "bnc": 56,
          "rtgCh": 0,
          "l2": {
            "days": 84,
            "card": "128",
            "pos": 8,
            "odds": "8",
            "btl": 4.25,
            "lto": 45,
            "distM": 2000,
            "rtg": 56,
            "cls": "Term Race",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "44",
            "pos": 1,
            "odds": "4",
            "btl": 0,
            "lto": 56,
            "distM": 2000,
            "rtg": 56,
            "cls": "Class 3",
            "wt": 59
          },
          "nty": 3,
          "open": 4,
          "tissue": "2/1",
          "rank": 2,
          "speed": 12.36,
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
          "cloth": 2,
          "draw": 2,
          "name": "AGE OF REASON",
          "filly": true,
          "trainer": "Imtiaz A Sait",
          "jockey": "Neeraj Rawal",
          "age": "3y b f",
          "wt": 58.5,
          "al": "",
          "bnc": 55,
          "rtgCh": 17,
          "l2": {
            "days": 17,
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
          "l1": {
            "days": 0,
            "card": "44",
            "pos": 5,
            "odds": "7/2",
            "btl": 7.25,
            "lto": 43,
            "distM": 2000,
            "rtg": 55,
            "cls": "Class 3",
            "wt": 58.5
          },
          "nty": 3,
          "open": 4.5,
          "tissue": "10/1",
          "rank": 4,
          "speed": 12.6,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 43,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 4,
          "name": "ENRICH",
          "filly": false,
          "trainer": "M Narredu",
          "jockey": "Yash Narredu",
          "age": "3y ch c",
          "wt": 58.5,
          "al": "",
          "bnc": 55,
          "rtgCh": 10,
          "l2": {
            "days": 17,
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
          "l1": {
            "days": 0,
            "card": "44",
            "pos": 2,
            "odds": "3",
            "btl": 1.75,
            "lto": 61,
            "distM": 2000,
            "rtg": 55,
            "cls": "Class 3",
            "wt": 58.5
          },
          "nty": 1.8,
          "open": 1.8,
          "tissue": "4/5",
          "rank": 1,
          "speed": 12.42,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 61,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 5,
          "name": "SHAANDAAR",
          "filly": false,
          "trainer": "P Shroff",
          "jockey": "Vivek G",
          "age": "3y b c",
          "wt": 56.5,
          "al": "",
          "bnc": 51,
          "rtgCh": 10,
          "l2": {
            "days": 17,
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
          "l1": {
            "days": 0,
            "card": "44",
            "pos": 4,
            "odds": "6",
            "btl": 1.75,
            "lto": 50,
            "distM": 2000,
            "rtg": 51,
            "cls": "Class 3",
            "wt": 56.5
          },
          "nty": 5,
          "open": 7,
          "tissue": "9/2",
          "rank": 3,
          "speed": 12.42,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 50,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 6,
          "name": "LAND OF PLENTY",
          "filly": false,
          "trainer": "Subhag Singh",
          "jockey": "Ramswarup",
          "age": "5y ch h",
          "wt": 54.5,
          "al": "1.5",
          "bnc": 47,
          "rtgCh": -1,
          "l2": {
            "days": 42,
            "card": "161",
            "pos": 5,
            "odds": "11/2",
            "btl": 5.25,
            "lto": 24,
            "distM": 2000,
            "rtg": 48,
            "cls": "Class 3",
            "wt": 53
          },
          "l1": {
            "days": 0,
            "card": "44",
            "pos": 6,
            "odds": "25",
            "btl": 8.5,
            "lto": 17,
            "distM": 2000,
            "rtg": 47,
            "cls": "Class 3",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.64,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 20,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -1.5
        },
        {
          "cloth": 6,
          "draw": 1,
          "name": "ASTERION",
          "filly": false,
          "trainer": "Karthik Ganapathy",
          "jockey": "P Trevor",
          "age": "3y dkb g",
          "wt": 53.5,
          "al": "",
          "bnc": 45,
          "rtgCh": 2,
          "l2": {
            "days": 21,
            "card": "13",
            "pos": 2,
            "odds": "4",
            "btl": 1.25,
            "lto": 53,
            "distM": 1400,
            "rtg": 43,
            "cls": "Class 4",
            "wt": 60.5
          },
          "l1": {
            "days": 0,
            "card": "44",
            "pos": 3,
            "odds": "15/4",
            "btl": 1.75,
            "lto": 34,
            "distM": 2000,
            "rtg": 45,
            "cls": "Class 3",
            "wt": 53.5
          },
          "nty": 2.75,
          "open": 2.5,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.42,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 34,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 3,
        "plc": 1,
        "upset": 4,
        "lto": [
          3,
          1,
          4,
          2
        ],
        "hcpRtg": [
          3,
          1,
          4,
          2
        ],
        "speed": [
          1,
          3,
          4,
          6
        ]
      }
    },
    {
      "no": 3,
      "official": 45,
      "name": "The K. M. Munshi Trophy",
      "class": "Class 2 / Horses Rated 60 to 86, (40 to 59 eligible)",
      "dist": "1000m",
      "distM": 1000,
      "time": "03:00 PM",
      "timeCode": "3.00",
      "code": "10mC2",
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
          "bnc": 83,
          "rtgCh": 12,
          "l2": {
            "days": 17,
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
          "l1": {
            "days": 0,
            "card": "45",
            "pos": 3,
            "odds": "7/2",
            "btl": 1.25,
            "lto": 88,
            "distM": 1000,
            "rtg": 83,
            "cls": "Class 2",
            "wt": 59
          },
          "nty": null,
          "open": 4.5,
          "tissue": "2/5",
          "rank": 1,
          "speed": 11.57,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 88,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 2,
          "name": "DARCY",
          "filly": true,
          "trainer": "Faisal A Abbas",
          "jockey": "C Umesh",
          "age": "4y b f",
          "wt": 54,
          "al": "",
          "bnc": 73,
          "rtgCh": 13,
          "l2": {
            "days": 57,
            "card": "143",
            "pos": 1,
            "odds": "17/10",
            "btl": 0,
            "lto": 62,
            "distM": 1200,
            "rtg": 62,
            "cls": "Class 2",
            "wt": 50
          },
          "l1": {
            "days": 0,
            "card": "45",
            "pos": 2,
            "odds": "7",
            "btl": 1.25,
            "lto": 69,
            "distM": 1000,
            "rtg": 73,
            "cls": "Class 2",
            "wt": 54
          },
          "nty": null,
          "open": 6,
          "tissue": "83/10",
          "rank": 4,
          "speed": 11.56,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 69,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 1,
          "name": "MERLET",
          "filly": true,
          "trainer": "S Waheed",
          "jockey": "Ankush",
          "age": "4y b f",
          "wt": 53.5,
          "al": "5",
          "bnc": 72,
          "rtgCh": -11,
          "l2": {
            "days": 17,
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
          "l1": {
            "days": 0,
            "card": "45",
            "pos": 5,
            "odds": "20",
            "btl": 6,
            "lto": 60,
            "distM": 1000,
            "rtg": 72,
            "cls": "Class 2",
            "wt": 53.5
          },
          "nty": null,
          "open": null,
          "tissue": "37/5",
          "rank": 3,
          "speed": 11.88,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 70,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 4,
          "draw": 4,
          "name": "ADMIRABLE",
          "filly": true,
          "trainer": "P S Chouhan",
          "jockey": "S Siddharth",
          "age": "3y b f",
          "wt": 52,
          "al": "2.5",
          "bnc": 69,
          "rtgCh": 10,
          "l2": {
            "days": 14,
            "card": "24",
            "pos": 1,
            "odds": "8/10",
            "btl": 0,
            "lto": 59,
            "distM": 1000,
            "rtg": 59,
            "cls": "Class 3",
            "wt": 58.5
          },
          "l1": {
            "days": 0,
            "card": "45",
            "pos": 1,
            "odds": "9/4",
            "btl": 0,
            "lto": 69,
            "distM": 1000,
            "rtg": 69,
            "cls": "Class 2",
            "wt": 52
          },
          "nty": 1.1,
          "open": 1.3,
          "tissue": "37/8",
          "rank": 2,
          "speed": 11.48,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 74,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -2.5
        },
        {
          "cloth": 5,
          "draw": 5,
          "name": "AZURE",
          "filly": true,
          "trainer": "Imtiaz A Sait",
          "jockey": "Neeraj Rawal",
          "age": "4y dkb f",
          "wt": 50.5,
          "al": "",
          "bnc": 66,
          "rtgCh": 0,
          "l2": {
            "days": 78,
            "card": "119",
            "pos": 4,
            "odds": "9",
            "btl": 4.25,
            "lto": 54,
            "distM": 1000,
            "rtg": 66,
            "cls": "Class 2",
            "wt": 52
          },
          "l1": {
            "days": 0,
            "card": "45",
            "pos": 6,
            "odds": "20",
            "btl": 14.25,
            "lto": 35,
            "distM": 1000,
            "rtg": 66,
            "cls": "Class 2",
            "wt": 50.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.42,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 35,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 3,
          "name": "GUNFIRE",
          "filly": true,
          "trainer": "M Narredu",
          "jockey": "Omkar Akhade",
          "age": "3y ch f",
          "wt": 50.5,
          "al": "5",
          "bnc": 66,
          "rtgCh": 9,
          "l2": {
            "days": 17,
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
          "l1": {
            "days": 0,
            "card": "45",
            "pos": 4,
            "odds": "2",
            "btl": 2.25,
            "lto": 55,
            "distM": 1000,
            "rtg": 66,
            "cls": "Class 2",
            "wt": 50.5
          },
          "nty": 2.75,
          "open": 1.8,
          "tissue": "103/8",
          "rank": 5,
          "speed": 11.63,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 65,
          "dp": 0,
          "days": 0,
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
          2,
          4,
          3
        ],
        "hcpRtg": [
          1,
          4,
          3,
          2
        ],
        "speed": [
          4,
          2,
          1,
          6
        ]
      }
    },
    {
      "no": 4,
      "official": 46,
      "name": "The Faiz Jasdanwalla Trophy",
      "class": "Maiden / For Horses 2 years old only (No allowance can be claimed)",
      "dist": "1200m",
      "distM": 1200,
      "time": "03:30 PM",
      "timeCode": "3.30",
      "code": "12mMDN",
      "field": 9,
      "runners": [
        {
          "cloth": 1,
          "draw": 1,
          "name": "BLUEY",
          "filly": false,
          "trainer": "Sanjay Kolse",
          "jockey": "S J Sunil",
          "age": "2y dkb g",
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
            "card": "46",
            "pos": 5,
            "odds": "40",
            "btl": 9.5,
            "lto": 11,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "44/5",
          "rank": 5,
          "speed": 12.18,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 11,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 4,
          "name": "BRIGHTER THAN EVER",
          "filly": false,
          "trainer": "Deepesh Narredu",
          "jockey": "Kirtish Bhagat",
          "age": "2y gr c",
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
            "card": "46",
            "pos": 6,
            "odds": "30",
            "btl": 22,
            "lto": "###",
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.87,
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
          "cloth": 3,
          "draw": 7,
          "name": "MACH ONE",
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
            "card": "46",
            "pos": 1,
            "odds": "75/100",
            "btl": 0,
            "lto": 30,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": 1.6,
          "open": 0.9,
          "tissue": "1/2",
          "rank": 1,
          "speed": 11.65,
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
          "cloth": 4,
          "draw": 8,
          "name": "SIRIUS",
          "filly": false,
          "trainer": "Sanjay Kolse",
          "jockey": "Haridas Gore",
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
            "card": "46",
            "pos": 4,
            "odds": "20",
            "btl": 8,
            "lto": 14,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "25/4",
          "rank": 2,
          "speed": 12.09,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 14,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 3,
          "name": "ANZARIA",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "P P Dhebe",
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
            "card": "46",
            "pos": 9,
            "odds": "20",
            "btl": 28.25,
            "lto": "###",
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 13.22,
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
          "draw": 5,
          "name": "CIAO BELLA",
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
            "card": "46",
            "pos": 8,
            "odds": "20",
            "btl": 27.75,
            "lto": "###",
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 13.19,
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
          "cloth": 7,
          "draw": 6,
          "name": "GOLDEN SERENADE",
          "filly": true,
          "trainer": "Aman Hussain",
          "jockey": "Suraj Narredu",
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
            "card": "46",
            "pos": 2,
            "odds": "3",
            "btl": 8,
            "lto": 14,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": 1.2,
          "open": 1.8,
          "tissue": "25/4",
          "rank": 3,
          "speed": 12.09,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 14,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 2,
          "name": "MORGANA",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "R Ajinkya",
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
            "card": "46",
            "pos": 7,
            "odds": "20",
            "btl": 25.25,
            "lto": "###",
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 13.05,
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
          "cloth": 9,
          "draw": 9,
          "name": "SUNSNOW",
          "filly": true,
          "trainer": "Dallas Todywalla",
          "jockey": "Antony Raj S",
          "age": "2y gr f",
          "wt": 54.5,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": 17,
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
          "l1": {
            "days": 0,
            "card": "46",
            "pos": 3,
            "odds": "6",
            "btl": 8,
            "lto": 14,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": 5,
          "tissue": "25/4",
          "rank": 4,
          "speed": 12.09,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 14,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 3,
        "plc": 4,
        "upset": 7,
        "lto": [
          3,
          4,
          7,
          9
        ],
        "hcpRtg": [
          3,
          4,
          7,
          9
        ],
        "speed": [
          3,
          4,
          7,
          9
        ]
      }
    },
    {
      "no": 5,
      "official": 47,
      "name": "The Indian 2000 Guineas (Gr.1)",
      "class": "Term Race / For Horses 3 years old only (No allowance can be claimed)",
      "dist": "1600m",
      "distM": 1600,
      "time": "04:00 PM",
      "timeCode": "4.00",
      "code": "16mTRM",
      "field": 9,
      "runners": [
        {
          "cloth": 1,
          "draw": 4,
          "name": "AVENER",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "Antony Raj S",
          "age": "3y b c",
          "wt": 57,
          "al": "",
          "bnc": 75,
          "rtgCh": 17,
          "l2": {
            "days": 77,
            "card": "126",
            "pos": 2,
            "odds": "12",
            "btl": 0.75,
            "lto": 59,
            "distM": 2000,
            "rtg": 58,
            "cls": "Term Race",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "47",
            "pos": 5,
            "odds": "10",
            "btl": 4.75,
            "lto": 68,
            "distM": 1600,
            "rtg": 75,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": null,
          "open": 7,
          "tissue": "157/8",
          "rank": 4,
          "speed": 11.98,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 68,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 9.5
        },
        {
          "cloth": 2,
          "draw": 8,
          "name": "BEAST MODE",
          "filly": false,
          "trainer": "M K Jadhav",
          "jockey": "N S Parmar",
          "age": "3y ch g",
          "wt": 57,
          "al": "",
          "bnc": 71,
          "rtgCh": 0,
          "l2": {
            "days": 77,
            "card": "126",
            "pos": 3,
            "odds": "13/4",
            "btl": 4.25,
            "lto": 60,
            "distM": 2000,
            "rtg": 71,
            "cls": "Term Race",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "47",
            "pos": 6,
            "odds": "15",
            "btl": 7.25,
            "lto": 57,
            "distM": 1600,
            "rtg": 71,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.09,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 57,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 3,
          "draw": 7,
          "name": "BUCKINGHAM",
          "filly": false,
          "trainer": "P Shroff",
          "jockey": "P Trevor",
          "age": "3y b g",
          "wt": 57,
          "al": "",
          "bnc": 64,
          "rtgCh": 11,
          "l2": {
            "days": 21,
            "card": "9",
            "pos": 1,
            "odds": "45/100",
            "btl": 0,
            "lto": 53,
            "distM": 1600,
            "rtg": 53,
            "cls": "Class 3",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "47",
            "pos": 1,
            "odds": "7",
            "btl": 0,
            "lto": 64,
            "distM": 1600,
            "rtg": 64,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": 6,
          "open": 6,
          "tissue": "24/1",
          "rank": 5,
          "speed": 11.79,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 64,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 4,
          "draw": 6,
          "name": "COFFEE AT ELEVEN",
          "filly": false,
          "trainer": "Aman Hussain",
          "jockey": "A Sandesh",
          "age": "3y ch c",
          "wt": 57,
          "al": "",
          "bnc": 76,
          "rtgCh": 9,
          "l2": {
            "days": 28,
            "card": "2",
            "pos": 1,
            "odds": "9/2",
            "btl": 0,
            "lto": 67,
            "distM": 1600,
            "rtg": 67,
            "cls": "Class 2",
            "wt": 53.5
          },
          "l1": {
            "days": 0,
            "card": "47",
            "pos": 4,
            "odds": "8",
            "btl": 4.75,
            "lto": 69,
            "distM": 1600,
            "rtg": 76,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": 5,
          "open": 5,
          "tissue": "141/8",
          "rank": 3,
          "speed": 11.98,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 69,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 9
        },
        {
          "cloth": 5,
          "draw": 2,
          "name": "D'ARTAGNAN",
          "filly": false,
          "trainer": "P Shroff",
          "jockey": "Yash Narredu",
          "age": "3y dkb c",
          "wt": 57,
          "al": "",
          "bnc": 94,
          "rtgCh": 9,
          "l2": {
            "days": 28,
            "card": "3",
            "pos": 2,
            "odds": null,
            "btl": 0,
            "lto": 73,
            "distM": 1400,
            "rtg": 85,
            "cls": "Class 1",
            "wt": 50
          },
          "l1": {
            "days": 0,
            "card": "47",
            "pos": 2,
            "odds": "17/4",
            "btl": 2,
            "lto": 94,
            "distM": 1600,
            "rtg": 94,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": 2.75,
          "open": 3.25,
          "tissue": "1/2",
          "rank": 1,
          "speed": 11.87,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 94,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 5,
          "name": "JAANDAAR",
          "filly": false,
          "trainer": "P Shroff",
          "jockey": "Vivek G",
          "age": "3y b c",
          "wt": 57,
          "al": "",
          "bnc": 91,
          "rtgCh": 8,
          "l2": {
            "days": 21,
            "card": "10",
            "pos": 1,
            "odds": null,
            "btl": 0,
            "lto": 83,
            "distM": 1400,
            "rtg": 83,
            "cls": "Class 2",
            "wt": 60.5
          },
          "l1": {
            "days": 0,
            "card": "47",
            "pos": 3,
            "odds": "13/10",
            "btl": 2.75,
            "lto": 89,
            "distM": 1600,
            "rtg": 91,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": 1.3,
          "open": 1.3,
          "tissue": "3/2",
          "rank": 2,
          "speed": 11.9,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 89,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 1.5
        },
        {
          "cloth": 7,
          "draw": 1,
          "name": "MONEY SPINNER",
          "filly": false,
          "trainer": "P Shroff",
          "jockey": "Kirtish Bhagat",
          "age": "3y dkb g",
          "wt": 57,
          "al": "",
          "bnc": 30,
          "rtgCh": 0,
          "l2": {
            "days": 42,
            "card": "165",
            "pos": 5,
            "odds": "15",
            "btl": 5,
            "lto": 11,
            "distM": 1600,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 53
          },
          "l1": {
            "days": 0,
            "card": "47",
            "pos": 9,
            "odds": "25",
            "btl": 33.75,
            "lto": "###",
            "distM": 1600,
            "rtg": 30,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 13.18,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 11,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 8,
          "draw": 9,
          "name": "NEW STAR",
          "filly": false,
          "trainer": "M Narredu",
          "jockey": "Suraj Narredu",
          "age": "3y ch g",
          "wt": 57,
          "al": "",
          "bnc": 51,
          "rtgCh": 8,
          "l2": {
            "days": 28,
            "card": "4",
            "pos": 1,
            "odds": "16/10",
            "btl": 0,
            "lto": 43,
            "distM": 1600,
            "rtg": 43,
            "cls": "Class 4",
            "wt": 59
          },
          "l1": {
            "days": 0,
            "card": "47",
            "pos": 8,
            "odds": "20",
            "btl": 18.75,
            "lto": 6,
            "distM": 1600,
            "rtg": 51,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 12.56,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 6,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 9,
          "draw": 3,
          "name": "RAMPAGE",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "Dario Vargiu",
          "age": "3y dkb c",
          "wt": 57,
          "al": "",
          "bnc": 55,
          "rtgCh": 2,
          "l2": {
            "days": 7,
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
          "l1": {
            "days": 0,
            "card": "47",
            "pos": 7,
            "odds": "20",
            "btl": 18,
            "lto": 12,
            "distM": 1600,
            "rtg": 55,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.53,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 12,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 10
        }
      ],
      "picks": {
        "win": 5,
        "plc": 6,
        "upset": 4,
        "lto": [
          5,
          6,
          4,
          1
        ],
        "hcpRtg": [
          5,
          6,
          4,
          1
        ],
        "speed": [
          3,
          5,
          6,
          1
        ]
      }
    },
    {
      "no": 6,
      "official": 48,
      "name": "The P. D. Avasia Trophy",
      "class": "Class 4 / Horses Rated 20 to 46, Maiden 3 years old only, (0 to 19 eligible)",
      "dist": "1400m",
      "distM": 1400,
      "time": "04:30 PM",
      "timeCode": "4.30",
      "code": "14mMDN",
      "field": 14,
      "runners": [
        {
          "cloth": 1,
          "draw": 13,
          "name": "CASHEL KING",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "R Ajinkya",
          "age": "3y b g",
          "wt": 59,
          "al": "",
          "bnc": 31,
          "rtgCh": 1,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 21,
            "card": "14",
            "pos": 3,
            "odds": "15",
            "btl": 6.75,
            "lto": 17,
            "distM": 1200,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 58.5
          },
          "nty": 2.5,
          "open": 6,
          "tissue": "24/1",
          "rank": 9,
          "speed": 12.18,
          "track": 85,
          "distDelta": -200,
          "wtDelta": 0.5,
          "cls": "Maiden",
          "hcp": 17,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 2,
          "name": "RADIANT REIGN",
          "filly": true,
          "trainer": "Dallas Todywalla",
          "jockey": "Mustakim Alam",
          "age": "3y ch f",
          "wt": 59,
          "al": "",
          "bnc": 31,
          "rtgCh": null,
          "l2": {
            "days": 329,
            "card": "91",
            "pos": 2,
            "odds": "25",
            "btl": 3.25,
            "lto": 80,
            "distM": 1600,
            "rtg": null,
            "cls": "Term Race",
            "wt": 54.5
          },
          "l1": {
            "days": 315,
            "card": "114",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1600,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "1/4",
          "rank": 1,
          "speed": null,
          "track": 85,
          "distDelta": 200,
          "wtDelta": 4.5,
          "cls": "Maiden",
          "hcp": 80,
          "dp": 45,
          "days": 315,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 5,
          "name": "SEQUENTIAL",
          "filly": false,
          "trainer": "Narendra Lagad",
          "jockey": "J Chinoy",
          "age": "3y b c",
          "wt": 59,
          "al": "",
          "bnc": 31,
          "rtgCh": -2,
          "l2": {
            "days": 105,
            "card": "89",
            "pos": 4,
            "odds": "10",
            "btl": 2.5,
            "lto": 27,
            "distM": 1400,
            "rtg": 33,
            "cls": "Class 4",
            "wt": 55
          },
          "l1": {
            "days": 91,
            "card": "103",
            "pos": 4,
            "odds": "17/4",
            "btl": 3.75,
            "lto": 26,
            "distM": 1200,
            "rtg": 33,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 11.74,
          "track": 70,
          "distDelta": -200,
          "wtDelta": 3,
          "cls": "Maiden",
          "hcp": 26,
          "dp": 13,
          "days": 91,
          "tone": "risk",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 6,
          "name": "CORNUCOPIA",
          "filly": false,
          "trainer": "M Narredu",
          "jockey": "Dario Vargiu",
          "age": "3y b c",
          "wt": 58.5,
          "al": "",
          "bnc": 30,
          "rtgCh": 0,
          "l2": {
            "days": 21,
            "card": "13",
            "pos": 3,
            "odds": "4",
            "btl": 3.75,
            "lto": 19,
            "distM": 1400,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 54
          },
          "l1": {
            "days": 0,
            "card": "48",
            "pos": 1,
            "odds": "7/4",
            "btl": 0,
            "lto": 30,
            "distM": 1400,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": 1.8,
          "open": 1.8,
          "tissue": "24/1",
          "rank": 4,
          "speed": 11.87,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 30,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 7,
          "name": "FIELD OF GOLD",
          "filly": false,
          "trainer": "Aman Hussain",
          "jockey": "N S Parmar",
          "age": "3y b c",
          "wt": 58.5,
          "al": "",
          "bnc": 30,
          "rtgCh": null,
          "l2": {
            "days": 77,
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
            "days": 57,
            "card": "146",
            "pos": 10,
            "odds": "15",
            "btl": 8,
            "lto": 11,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 11,
          "speed": 12.75,
          "track": 50,
          "distDelta": 0,
          "wtDelta": 2.5,
          "cls": "Maiden",
          "hcp": 11,
          "dp": 8,
          "days": 57,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 11,
          "name": "GRAY",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "G S Shekhawat",
          "age": "2y gr g",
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 5,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Maiden",
          "hcp": 30,
          "dp": null,
          "days": null,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 4,
          "name": "FIRE AWAY",
          "filly": false,
          "trainer": "P S Chouhan",
          "jockey": "A Sandesh",
          "age": "3y dkb g",
          "wt": 58,
          "al": "",
          "bnc": 29,
          "rtgCh": -2,
          "l2": {
            "days": 17,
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
          "l1": {
            "days": 0,
            "card": "48",
            "pos": 3,
            "odds": "9/2",
            "btl": 1.25,
            "lto": 33,
            "distM": 1400,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 58
          },
          "nty": null,
          "open": 6,
          "tissue": "24/1",
          "rank": 3,
          "speed": null,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 33,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 14,
          "name": "ROMANOS",
          "filly": false,
          "trainer": "Dallas Todywalla",
          "jockey": "Antony Raj S",
          "age": "3y b c",
          "wt": 57.5,
          "al": "",
          "bnc": 28,
          "rtgCh": null,
          "l2": {
            "days": 17,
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
          "l1": {
            "days": 0,
            "card": "48",
            "pos": 2,
            "odds": "7",
            "btl": 0,
            "lto": 34,
            "distM": 1400,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 57.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 2,
          "speed": null,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 34,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 9,
          "draw": 10,
          "name": "CASTLE PRINCESS",
          "filly": true,
          "trainer": "M Narredu",
          "jockey": "Yash Narredu",
          "age": "3y b f",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": 6,
          "tissue": "24/1",
          "rank": 6,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Maiden",
          "hcp": 27,
          "dp": null,
          "days": null,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 10,
          "draw": 12,
          "name": "GOLD CLASSIC",
          "filly": true,
          "trainer": "Aman Hussain",
          "jockey": "Akshay Gaikwad",
          "age": "3y b f",
          "wt": 57,
          "al": "",
          "bnc": 27,
          "rtgCh": 0,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 21,
            "card": "14",
            "pos": 5,
            "odds": "15",
            "btl": 8.5,
            "lto": 10,
            "distM": 1200,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 12,
          "speed": 12.28,
          "track": 85,
          "distDelta": -200,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 10,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 11,
          "draw": 8,
          "name": "VALLE'E DELA LOIRE",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Neeraj Rawal",
          "age": "3y b f",
          "wt": 57,
          "al": "",
          "bnc": 27,
          "rtgCh": 0,
          "l2": {
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
            "days": 21,
            "card": "14",
            "pos": 9,
            "odds": "10",
            "btl": 10.5,
            "lto": 6,
            "distM": 1200,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 57
          },
          "nty": null,
          "open": 6,
          "tissue": "24/1",
          "rank": 13,
          "speed": 12.4,
          "track": 85,
          "distDelta": -200,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 6,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 12,
          "draw": 3,
          "name": "WHISPERING ANGEL",
          "filly": true,
          "trainer": "Shazaan Shah",
          "jockey": "S Siddharth",
          "age": "3y b f",
          "wt": 56.5,
          "al": "2.5",
          "bnc": 26,
          "rtgCh": -1,
          "l2": {
            "days": 21,
            "card": "14",
            "pos": 11,
            "odds": "10",
            "btl": 14.5,
            "lto": -2,
            "distM": 1200,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "48",
            "pos": 5,
            "odds": "20",
            "btl": 6.75,
            "lto": 14,
            "distM": 1400,
            "rtg": 26,
            "cls": "Class 4",
            "wt": 56.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": null,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 19,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -2.5
        },
        {
          "cloth": 13,
          "draw": 9,
          "name": "SILVER DYNAMITE",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "K Nazil",
          "age": "3y gr c",
          "wt": 56,
          "al": "",
          "bnc": 25,
          "rtgCh": -2,
          "l2": {
            "days": 57,
            "card": "146",
            "pos": 9,
            "odds": "20",
            "btl": 5.5,
            "lto": 16,
            "distM": 1400,
            "rtg": 29,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 28,
            "card": "4",
            "pos": 6,
            "odds": "20",
            "btl": 8.75,
            "lto": -7,
            "distM": 1600,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 51
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 14,
          "speed": 12.86,
          "track": 85,
          "distDelta": 200,
          "wtDelta": 5,
          "cls": "Class 4",
          "hcp": -7,
          "dp": 4,
          "days": 28,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 14,
          "draw": 1,
          "name": "SABI SANDS",
          "filly": true,
          "trainer": "Imtiaz A Sait",
          "jockey": "P Trevor",
          "age": "3y b f",
          "wt": 55.5,
          "al": "",
          "bnc": 24,
          "rtgCh": -3,
          "l2": {
            "days": 17,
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
          "l1": {
            "days": 0,
            "card": "48",
            "pos": 4,
            "odds": "8",
            "btl": 3.75,
            "lto": 16,
            "distM": 1400,
            "rtg": 24,
            "cls": "Class 4",
            "wt": 55.5
          },
          "nty": 2.5,
          "open": 5,
          "tissue": "24/1",
          "rank": 10,
          "speed": null,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 16,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 2,
        "plc": 8,
        "upset": 7,
        "lto": [
          8,
          7,
          4,
          3
        ],
        "hcpRtg": [
          2,
          8,
          7,
          4
        ],
        "speed": [
          3,
          4,
          1,
          10
        ]
      }
    },
    {
      "no": 7,
      "official": 49,
      "name": "The Maharaja Sir Pratapsingh Gaekwad Trophy",
      "class": "Class 4 / Horses Rated 20 to 46, (0 to 19 eligible)",
      "dist": "1600m",
      "distM": 1600,
      "time": "05:00 PM",
      "timeCode": "5.00",
      "code": "16mC4",
      "field": 13,
      "runners": [
        {
          "cloth": 1,
          "draw": 12,
          "name": "RAMBLER",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "H Zeeshan",
          "age": "9y b g",
          "wt": 60,
          "al": "",
          "bnc": 42,
          "rtgCh": -7,
          "l2": {
            "days": 42,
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
            "days": 17,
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
          "tissue": "33/4",
          "rank": 5,
          "speed": 12.65,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -0.5,
          "cls": "Class 4",
          "hcp": 27,
          "dp": 2,
          "days": 17,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 7,
          "name": "LOOKING LIKE A WOW",
          "filly": false,
          "trainer": "Subhag Singh",
          "jockey": "P Trevor",
          "age": "5y b h",
          "wt": 59,
          "al": "",
          "bnc": 40,
          "rtgCh": 1,
          "l2": {
            "days": 42,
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
            "days": 17,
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
          "tissue": "18/5",
          "rank": 3,
          "speed": 12.4,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0.5,
          "cls": "Class 4",
          "hcp": 34,
          "dp": 2,
          "days": 17,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 3,
          "name": "RAINBOW CONNECTION",
          "filly": false,
          "trainer": "P S Chouhan",
          "jockey": "Antony Raj S",
          "age": "3y b g",
          "wt": 57,
          "al": "",
          "bnc": 36,
          "rtgCh": 12,
          "l2": {
            "days": 70,
            "card": "136",
            "pos": 5,
            "odds": "20",
            "btl": 5.75,
            "lto": 8,
            "distM": 1600,
            "rtg": 26,
            "cls": "Class 4",
            "wt": 54
          },
          "l1": {
            "days": 42,
            "card": "165",
            "pos": 1,
            "odds": "10",
            "btl": 0,
            "lto": 36,
            "distM": 1600,
            "rtg": 24,
            "cls": "Class 4",
            "wt": 50
          },
          "nty": 4,
          "open": 6,
          "tissue": "11/4",
          "rank": 1,
          "speed": 12.39,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 7,
          "cls": "Class 4",
          "hcp": 36,
          "dp": 6,
          "days": 42,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 1,
          "name": "NEUTRON",
          "filly": false,
          "trainer": "M K Jadhav",
          "jockey": "N S Parmar",
          "age": "4y ch g",
          "wt": 56.5,
          "al": "",
          "bnc": 35,
          "rtgCh": 9,
          "l2": {
            "days": 78,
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
          "l1": {
            "days": 14,
            "card": "27",
            "pos": 1,
            "odds": "7/2",
            "btl": 0,
            "lto": 35,
            "distM": 1400,
            "rtg": 26,
            "cls": "Class 5",
            "wt": 59
          },
          "nty": null,
          "open": null,
          "tissue": "25/8",
          "rank": 2,
          "speed": 12.06,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -2.5,
          "cls": "Class 5",
          "hcp": 35,
          "dp": 2,
          "days": 14,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 9,
          "name": "GIANT GOLD",
          "filly": true,
          "trainer": "Shazaan Shah",
          "jockey": "Ankush",
          "age": "4y b f",
          "wt": 55.5,
          "al": "5",
          "bnc": 33,
          "rtgCh": -3,
          "l2": {
            "days": 42,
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
            "days": 17,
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
          "tissue": "47/8",
          "rank": 4,
          "speed": 12.4,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 30,
          "dp": 2,
          "days": 17,
          "tone": "plain",
          "hcpKg": -5
        },
        {
          "cloth": 6,
          "draw": 11,
          "name": "BOHEMIAN RHAPSODY",
          "filly": true,
          "trainer": "Hosidar Daji",
          "jockey": "K Nazil",
          "age": "5y b m",
          "wt": 55,
          "al": "",
          "bnc": 32,
          "rtgCh": -3,
          "l2": {
            "days": 57,
            "card": "148",
            "pos": 4,
            "odds": "12",
            "btl": 0.75,
            "lto": 37,
            "distM": 1200,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 56.5
          },
          "l1": {
            "days": 21,
            "card": "13",
            "pos": 7,
            "odds": "10",
            "btl": 11.5,
            "lto": 12,
            "distM": 1400,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 56.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.48,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -1.5,
          "cls": "Class 4",
          "hcp": 12,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 2,
          "name": "GONZALO",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "Mustakim Alam",
          "age": "3y dkb c",
          "wt": 53.5,
          "al": "",
          "bnc": 29,
          "rtgCh": -1,
          "l2": {
            "days": 147,
            "card": "24",
            "pos": 12,
            "odds": "20",
            "btl": 18.5,
            "lto": -7,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 134,
            "card": "37",
            "pos": 8,
            "odds": "20",
            "btl": 15.5,
            "lto": -6,
            "distM": 1400,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 12,
          "speed": 13.14,
          "track": 50,
          "distDelta": -200,
          "wtDelta": -2.5,
          "cls": "Maiden",
          "hcp": -6,
          "dp": 19,
          "days": 134,
          "tone": "risk",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 8,
          "name": "ZANELE",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Vivek G",
          "age": "3y dkb f",
          "wt": 53.5,
          "al": "",
          "bnc": 29,
          "rtgCh": null,
          "l2": {
            "days": 371,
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
            "days": 17,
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
          "nty": 0.65,
          "open": 0.45,
          "tissue": "103/10",
          "rank": 6,
          "speed": 12.02,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -3.5,
          "cls": "Class 4",
          "hcp": 25,
          "dp": 2,
          "days": 17,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 9,
          "draw": 5,
          "name": "MONTEREY",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "C S Jodha",
          "age": "3y b c",
          "wt": 53,
          "al": "",
          "bnc": 28,
          "rtgCh": -4,
          "l2": {
            "days": 66,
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
            "days": 17,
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
          "nty": null,
          "open": null,
          "tissue": "87/4",
          "rank": 7,
          "speed": 12.31,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -5.5,
          "cls": "Class 4",
          "hcp": 18,
          "dp": 2,
          "days": 17,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 10,
          "draw": 10,
          "name": "DAVID",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "Ramswarup",
          "age": "3y b c",
          "wt": 52.5,
          "al": "1.5",
          "bnc": 27,
          "rtgCh": -2,
          "l2": {
            "days": 57,
            "card": "146",
            "pos": 4,
            "odds": "12",
            "btl": 0,
            "lto": 27,
            "distM": 1400,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 21,
            "card": "13",
            "pos": 5,
            "odds": "9",
            "btl": 7.25,
            "lto": 9,
            "distM": 1400,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 53.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 12.28,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -1,
          "cls": "Class 4",
          "hcp": 12,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": -1.5
        },
        {
          "cloth": 11,
          "draw": 4,
          "name": "LION HEART",
          "filly": false,
          "trainer": "Dallas Todywalla",
          "jockey": "A Sandesh",
          "age": "3y dkb c",
          "wt": 52.5,
          "al": "",
          "bnc": 27,
          "rtgCh": -4,
          "l2": {
            "days": 112,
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
            "days": 17,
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
          "nty": null,
          "open": 6,
          "tissue": "24/1",
          "rank": 11,
          "speed": 12.4,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 6,
          "dp": 2,
          "days": 17,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 12,
          "draw": 13,
          "name": "WISE APPROACH",
          "filly": false,
          "trainer": "Imtiaz A Sait",
          "jockey": "P P Dhebe",
          "age": "3y ch g",
          "wt": 52.5,
          "al": "",
          "bnc": 27,
          "rtgCh": -2,
          "l2": {
            "days": 134,
            "card": "37",
            "pos": 3,
            "odds": "20",
            "btl": 6.25,
            "lto": 15,
            "distM": 1400,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 112,
            "card": "69",
            "pos": 5,
            "odds": "20",
            "btl": 5.5,
            "lto": 12,
            "distM": 1600,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 54
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 12.94,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -1.5,
          "cls": "Class 4",
          "hcp": 12,
          "dp": 16,
          "days": 112,
          "tone": "risk",
          "hcpKg": 0
        },
        {
          "cloth": 13,
          "draw": 6,
          "name": "ABSOLUTE SERENITY",
          "filly": true,
          "trainer": "P S Chouhan",
          "jockey": "P S Kaviraj",
          "age": "3y b f",
          "wt": 49,
          "al": "",
          "bnc": 20,
          "rtgCh": -2,
          "l2": {
            "days": 77,
            "card": "124",
            "pos": 7,
            "odds": "20",
            "btl": 12,
            "lto": -18,
            "distM": 1400,
            "rtg": 22,
            "cls": "Class 4",
            "wt": 50
          },
          "l1": {
            "days": 57,
            "card": "147",
            "pos": 6,
            "odds": "20",
            "btl": 13.5,
            "lto": -58,
            "distM": 2400,
            "rtg": 20,
            "cls": "Class 4",
            "wt": 49
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 13,
          "speed": 13.08,
          "track": 70,
          "distDelta": 800,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": -58,
          "dp": 8,
          "days": 57,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 3,
        "plc": 4,
        "upset": 2,
        "lto": [
          3,
          4,
          2,
          1
        ],
        "hcpRtg": [
          3,
          4,
          2,
          5
        ],
        "speed": [
          8,
          4,
          10,
          9
        ]
      }
    }
  ]
};

export const NIGHT = {
  "banner": "RWITC MUMBAI",
  "title": "NIGHT / MORNING / OPENING ODDS",
  "version": "AUTO",
  "when": "27-12-2026 - MUM - SUNDAY - 7 CARD",
  "source": "IndiaRace odds page: Night Odds, Morning Odds and Opening Odds, converted to the same to-1 scale.",
  "note": "Green is a positive night call (two shortest), red is a fade (two longest), yellow is a watch. Morning and opening fill when IndiaRace posts them. After the race, Morning falls back to official SP.",
  "odds": {
    "1": [
      {
        "cloth": 1,
        "night": 1.1,
        "morning": null,
        "opening": 0.85,
        "call": "pos"
      },
      {
        "cloth": 3,
        "night": null,
        "morning": null,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 5,
        "night": 3,
        "morning": null,
        "opening": 4.5,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": 3.5,
        "morning": null,
        "opening": 4.5,
        "call": "watch"
      },
      {
        "cloth": 8,
        "night": null,
        "morning": null,
        "opening": 6,
        "call": "neg"
      }
    ],
    "2": [
      {
        "cloth": 1,
        "night": 3,
        "morning": null,
        "opening": 4,
        "call": "watch"
      },
      {
        "cloth": 2,
        "night": 3,
        "morning": null,
        "opening": 4.5,
        "call": "neg"
      },
      {
        "cloth": 3,
        "night": 1.8,
        "morning": null,
        "opening": 1.8,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": 5,
        "morning": null,
        "opening": 7,
        "call": "neg"
      },
      {
        "cloth": 6,
        "night": 2.75,
        "morning": null,
        "opening": 2.5,
        "call": "pos"
      }
    ],
    "3": [
      {
        "cloth": 1,
        "night": null,
        "morning": null,
        "opening": 4.5,
        "call": "neg"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": null,
        "opening": 6,
        "call": "neg"
      },
      {
        "cloth": 4,
        "night": 1.1,
        "morning": null,
        "opening": 1.3,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": 2.75,
        "morning": null,
        "opening": 1.8,
        "call": "pos"
      }
    ],
    "4": [
      {
        "cloth": 3,
        "night": 1.6,
        "morning": null,
        "opening": 0.9,
        "call": "pos"
      },
      {
        "cloth": 7,
        "night": 1.2,
        "morning": null,
        "opening": 1.8,
        "call": "pos"
      },
      {
        "cloth": 9,
        "night": null,
        "morning": null,
        "opening": 5,
        "call": "neg"
      }
    ],
    "5": [
      {
        "cloth": 1,
        "night": null,
        "morning": null,
        "opening": 7,
        "call": "neg"
      },
      {
        "cloth": 3,
        "night": 6,
        "morning": null,
        "opening": 6,
        "call": "neg"
      },
      {
        "cloth": 4,
        "night": 5,
        "morning": null,
        "opening": 5,
        "call": "watch"
      },
      {
        "cloth": 5,
        "night": 2.75,
        "morning": null,
        "opening": 3.25,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": 1.3,
        "morning": null,
        "opening": 1.3,
        "call": "pos"
      }
    ],
    "6": [
      {
        "cloth": 1,
        "night": 2.5,
        "morning": null,
        "opening": 6,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": 1.8,
        "morning": null,
        "opening": 1.8,
        "call": "pos"
      },
      {
        "cloth": 7,
        "night": null,
        "morning": null,
        "opening": 6,
        "call": "watch"
      },
      {
        "cloth": 9,
        "night": null,
        "morning": null,
        "opening": 6,
        "call": "neg"
      },
      {
        "cloth": 11,
        "night": null,
        "morning": null,
        "opening": 6,
        "call": "neg"
      },
      {
        "cloth": 14,
        "night": 2.5,
        "morning": null,
        "opening": 5,
        "call": "watch"
      }
    ],
    "7": [
      {
        "cloth": 3,
        "night": 4,
        "morning": null,
        "opening": 6,
        "call": "pos"
      },
      {
        "cloth": 8,
        "night": 0.65,
        "morning": null,
        "opening": 0.45,
        "call": "pos"
      },
      {
        "cloth": 11,
        "night": null,
        "morning": null,
        "opening": 6,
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
    11,
    14
  ]
};
