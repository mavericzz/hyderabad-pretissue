import type { Race } from "../data.ts";
import type { SheetMeeting } from "../lto.ts";

export const MEETING = {
  "venue": "MUMBAI (MUM)",
  "date": "Sunday 6 December 2026",
  "first": "02:00 PM",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 06 Dec 26.",
  "going": "Mumbai turf. Auto-built from the IndiaRace card; going is not independently verified.",
  "dayBest": "WESTERN STAR",
  "dayBestRace": 5,
  "nextBest": "EARTH",
  "longshot": "ASHWA VEERAM",
  "irDayBest": "BUCKINGHAM 2 (5)",
  "feature": "The Splendid Role Plate"
};

export const races: Race[] = [
  {
    "no": 1,
    "official": 8,
    "name": "The Splendid Role Plate",
    "class": "Class 5 / Horses Rated 1 to 26",
    "dist": "1600m",
    "time": "02:00 PM",
    "purse": "₹500000",
    "record": "15 Mar 2026 ZUCCARO 53.5 Kgs 1:33.96 Secs",
    "shape": "6-runner. Class 5 / Horses Rated 1 to 26",
    "similarRace": "IndiaRace: 1. MARATHA ADMIRAL (1) 2. OKINAYUME (4) 3. DEAVLINE (2). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win LUMINOSITY (3).",
    "irPick": "1. MARATHA ADMIRAL (1) 2. OKINAYUME (4) 3. DEAVLINE (2)",
    "ourPick": "LUMINOSITY (3)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 3,
        "name": "MARATHA ADMIRAL",
        "age": "5y dkb g",
        "pedigree": "Gusto(GB) - Turaco",
        "trainer": "M K Jadhav",
        "jockey": "N S Parmar",
        "wt": "59.0",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "27 / 25",
        "last5": "10-6-6-6-5-.",
        "tissue": "12/5",
        "rank": 2,
        "verdict": "Last: 15 Nov 26 PUN 1200M 5/11 beaten 5 at 20 off 27, 52.5kg. 21 days out. HCP 12. Latest work 02 Dec MUM: Maratha Admiral (Parmar), Tonto (RB), 53 600/38 Former to note",
        "similar": "Nearest trip: 16 Aug 26 PUN 1400M Class 4, 6/8 beaten 10.75 vs INVINCIBLE FORCE.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "11",
            "beaten": "5L",
            "wt": "52.5",
            "odds": "20",
            "winner": "ZEPHYR"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "11",
            "beaten": "8L",
            "wt": "53",
            "odds": "20",
            "winner": "RIZZ"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "10",
            "beaten": "8L",
            "wt": "54.5",
            "odds": "20",
            "winner": "ENSKY"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "6",
            "field": "8",
            "beaten": "10.75L",
            "wt": "54.5",
            "odds": "20",
            "winner": "INVINCIBLE FORCE"
          }
        ],
        "work": [
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Maratha Admiral (Parmar), Tonto (RB), 53 600/38 Former to note"
          },
          {
            "date": "06 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Miami Vice (Parmar), Maratha Admiral (P.Dhebe), 51 600 37, Former moved well & finished 6Ls ahead."
          },
          {
            "date": "21 Jul",
            "venue": "PUN",
            "clock": "600m inner sand (-2)",
            "note": "Maratha Admiral (Parmar) 43 Easy."
          },
          {
            "date": "17 Jul",
            "venue": "PUN",
            "clock": "800m inner sand (-3)",
            "note": "Tropical Paradise (Parmar), Maratha Admiral (P.Dhebe), 57 600 42, Pair moved together."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 5,
        "name": "DEAVLINE",
        "age": "3y ch f",
        "pedigree": "Deauville(IRE) - Ice Beauty",
        "trainer": "Dallas Todywalla",
        "jockey": "Haridas Gore",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "24 / 22",
        "last5": "11-12-5-10-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 20 Sep 26 PUN 1400M 10/12 beaten 21 at 20 off 24, 54.5kg. 77 days out. Latest work 02 Dec MUM: Deavline (N. Bhosale), Commanchero (Gore), 52 600/39 Former finished 3ls ahead",
        "similar": "Nearest trip: 20 Sep 26 PUN 1400M Maiden, 10/12 beaten 21 vs PURE SOUL.",
        "form": [
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "10",
            "field": "12",
            "beaten": "21L",
            "wt": "54.5",
            "odds": "20",
            "winner": "PURE SOUL"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Maiden",
            "pos": "5",
            "field": "6",
            "beaten": "22.5L",
            "wt": "54.5",
            "odds": "20",
            "winner": "ANTINO"
          },
          {
            "date": "29 Mar 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "12",
            "field": "12",
            "beaten": "24.25L",
            "wt": "54.5",
            "odds": "25",
            "winner": "PINNACLE"
          },
          {
            "date": "08 Mar 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Maiden",
            "pos": "11",
            "field": "12",
            "beaten": "22L",
            "wt": "54.5",
            "odds": "20",
            "winner": "STARIA"
          }
        ],
        "work": [
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Deavline (N. Bhosale), Commanchero (Gore), 52 600/39 Former finished 3ls ahead"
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
            "date": "12 Oct",
            "venue": "PUN",
            "clock": "1400m inner sand (-10)",
            "note": "Golden Eye (Mosin), Deavline (Gore), 1-35 1200 1-21, 1000 1-07, 800 53, 600 41, Former started 2Ls behind & moved well to finished 4Ls ahead."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 4,
        "name": "LUMINOSITY",
        "age": "10y b g",
        "pedigree": "Sussex(GB) - Bling",
        "trainer": "Nirad Karanjawala",
        "jockey": "P Vinod",
        "wt": "55.0",
        "al": "",
        "shoes": "A",
        "eq": "BLK",
        "rtg": "17 / 17",
        "last5": "8-6-7-8-4-.",
        "tissue": "3/2",
        "rank": 1,
        "verdict": "Last: 22 Oct 26 PUN 1000M 4/8 beaten 3.5 at 20 off 17, 55.5kg. 45 days out. HCP 15. Latest work 17 Sep PUN: Luminosity (Pranil) 53 600 40, Moved freely.",
        "similar": "Nearest trip: 02 Oct 26 PUN 1400M Class 5, 8/12 beaten 7.25 vs JAGGER.",
        "form": [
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
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "7",
            "field": "12",
            "beaten": "7L",
            "wt": "50",
            "odds": "20",
            "winner": "VORTEX"
          },
          {
            "date": "24 Jul 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "6",
            "field": "13",
            "beaten": "11.75L",
            "wt": "50",
            "odds": "20",
            "winner": "CARADOC"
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
        "cloth": 4,
        "draw": 2,
        "name": "OKINAYUME",
        "age": "5y b g",
        "pedigree": "Dreamfield(GB) - Practicallyperfect",
        "trainer": "Subhag Singh",
        "jockey": "Neeraj Rawal",
        "wt": "55.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "16 / 17",
        "last5": "10-4-6-2-2-.",
        "tissue": "11/4",
        "rank": 3,
        "verdict": "Last: 05 Nov 26 PUN 1600M 2/7 beaten 5.75 at 5/2 off 16, 57kg. 31 days out. HCP 11. Latest work 15 Nov PUN: Okinayume (Ramswarup) 1-04 800/50, 600/38 Pleased",
        "similar": "Nearest trip: 05 Nov 26 PUN 1600M Class 5, 2/7 beaten 5.75 vs ROYAL CHAMP.",
        "form": [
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
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 5",
            "pos": "6",
            "field": "7",
            "beaten": "51.75L",
            "wt": "57",
            "odds": "20",
            "winner": "FLASH MOB"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 5",
            "pos": "4",
            "field": "5",
            "beaten": "7L",
            "wt": "58",
            "odds": "20",
            "winner": "EXOTIC STAR"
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
        "cloth": 5,
        "draw": 1,
        "name": "SOUTH BEACH",
        "age": "4y ch f",
        "pedigree": "Sanus Per Aquam(IRE) - Constantina",
        "trainer": "M K Jadhav",
        "jockey": "S J Sunil",
        "wt": "53.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "16 / 14",
        "last5": "6-8-6-4-7-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 20 Sep 26 PUN 1400M 7/8 beaten 16 at 18/10 off 16, 56.5kg. 77 days out. HCP -13. Latest work 27 Oct PUN: South Beach (app), Luna (Dhebe), 53 600 39, Former finished 2Ls ahead",
        "similar": "Nearest trip: 20 Sep 26 PUN 1400M Class 5, 7/8 beaten 16 vs GOLDEN HEART.",
        "form": [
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
          },
          {
            "date": "21 Jan 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "6",
            "field": "10",
            "beaten": "9L",
            "wt": "57.5",
            "odds": "8",
            "winner": "LORD MURPHY"
          },
          {
            "date": "04 Jan 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "8",
            "field": "11",
            "beaten": "10.5L",
            "wt": "50",
            "odds": "25",
            "winner": "EKATARINA"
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
        "cloth": 6,
        "draw": 6,
        "name": "SUSSING",
        "age": "9y b m",
        "pedigree": "Sussex(GB) - Safe Keeping(GB)",
        "trainer": "Nirad Karanjawala",
        "jockey": "K Nazil",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "BLK-PACI",
        "rtg": "11 / 12",
        "last5": "9-13-9-6-2-.",
        "tissue": "18/5",
        "rank": 4,
        "verdict": "Last: 22 Oct 26 PUN 1200M 2/10 beaten 0 at 11/2 off 11, 52kg. 45 days out. HCP 9. Latest work 27 Nov MUM: Sussing (RB) 54 600/40 Easy",
        "similar": "Nearest trip: 16 Aug 26 PUN 1600M Class 5, 9/9 beaten 23.5 vs ABHYANKAR.",
        "form": [
          {
            "date": "22 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "2",
            "field": "10",
            "beaten": "0L",
            "wt": "52",
            "odds": "11/2",
            "winner": "FLASHMAN"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 5",
            "pos": "6",
            "field": "10",
            "beaten": "3.25L",
            "wt": "54.5",
            "odds": "15",
            "winner": "SHE'S A TEASER"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "9",
            "field": "9",
            "beaten": "23.5L",
            "wt": "56",
            "odds": "20",
            "winner": "ABHYANKAR"
          },
          {
            "date": "30 Mar 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "13",
            "field": "13",
            "beaten": "24.75L",
            "wt": "57.5",
            "odds": "10",
            "winner": "MARATHA ADMIRAL"
          }
        ],
        "work": [
          {
            "date": "27 Nov",
            "venue": "MUM",
            "clock": "800m inner sand (-6)",
            "note": "Sussing (RB) 54 600/40 Easy"
          },
          {
            "date": "11 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Sussing (RB) 52 600 39, Easy."
          },
          {
            "date": "22 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Sussing (RB) 1-08 800 53, 600 40, Moved freely."
          },
          {
            "date": "27 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Sussing (RB) 55 600 41, Easy."
          }
        ]
      }
    ]
  },
  {
    "no": 2,
    "official": 9,
    "name": "The M. D. Mehta Cup",
    "class": "Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
    "dist": "1600m",
    "time": "02:30 PM",
    "purse": "₹650000",
    "record": "15 Mar 2026 ZUCCARO 53.5 Kgs 1:33.96 Secs",
    "shape": "6-runner. Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
    "similarRace": "IndiaRace: 1. BUCKINGHAM (5) 2. DIEGO GARCIA (4) 3. DEDICATION (6). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win DIEGO GARCIA (4).",
    "irPick": "1. BUCKINGHAM (5) 2. DIEGO GARCIA (4) 3. DEDICATION (6)",
    "ourPick": "DIEGO GARCIA (4)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 3,
        "name": "BUBBLY BOY",
        "age": "6y dkb g",
        "pedigree": "Fiero(JPN) - Bubbly Bellini",
        "trainer": "Vijay Kasbekar",
        "jockey": "S J Sunil",
        "wt": "59.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "65 / 63",
        "last5": "4-6-3-6-4-.",
        "tissue": "24/5",
        "rank": 2,
        "verdict": "Last: 05 Nov 26 PUN 1400M 4/6 beaten 6.25 at 20 off 65, 52.5kg. 31 days out. HCP 45. Latest work 03 Sep PUN: Bubbly Boy (Zeeshan) 1-12 800 57, 600 42, Unextended.",
        "similar": "Nearest trip: 05 Nov 26 PUN 1400M Class 2, 4/6 beaten 6.25 vs GIACOMO.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "4",
            "field": "6",
            "beaten": "6.25L",
            "wt": "52.5",
            "odds": "20",
            "winner": "GIACOMO"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "6",
            "field": "10",
            "beaten": "13L",
            "wt": "53.5",
            "odds": "20",
            "winner": "BISHOP"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 2",
            "pos": "3",
            "field": "5",
            "beaten": "7.25L",
            "wt": "54",
            "odds": "20",
            "winner": "ENDURANCE"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "6",
            "field": "9",
            "beaten": "8.75L",
            "wt": "55",
            "odds": "20",
            "winner": "ZAFFERANO"
          }
        ],
        "work": [
          {
            "date": "03 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-3)",
            "note": "Bubbly Boy (Zeeshan) 1-12 800 57, 600 42, Unextended."
          },
          {
            "date": "12 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Alpha Strike (Mosin), Bubbly Boy (Zeeshan), 52 600 38, Pair pleased."
          },
          {
            "date": "10 Aug",
            "venue": "PUN",
            "clock": "1000m gate practice (-6)",
            "note": "Bubbly Boy (Zeeshan), Bluebird (Mosin), 1-09 800 54, 600 41, Level jump, former easily finished 6Ls ahead."
          },
          {
            "date": "04 Aug",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Bubbly Boy (Zeeshan), Remy Red (Aditya), 1-08 800 53, 600 39, Former superior."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 2,
        "name": "EMPEROR RODERIC",
        "age": "7y b g",
        "pedigree": "Roderic O'connor(IRE) - Mine Forever",
        "trainer": "Shazaan Shah",
        "jockey": "Aditya Waydande",
        "wt": "57.5",
        "al": "1.5",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "59 / 59",
        "last5": "9-8-2-3-6-.",
        "tissue": "61/8",
        "rank": 4,
        "verdict": "Last: 10 Oct 26 PUN 1600M 6/7 beaten 23.25 at 20 off 59, 58.5kg. 57 days out. 1.5kg claim. HCP 41. Latest work 02 Dec MUM: Emperor Roderic (Mosin), Eagle Day (Aditya), 1-12 800/56, 600/41 Pair jumped out well & finished level.",
        "similar": "Nearest trip: 10 Oct 26 PUN 1600M Class 3, 6/7 beaten 23.25 vs COFFEE AT ELEVEN.",
        "form": [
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
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "2",
            "field": "7",
            "beaten": "2.25L",
            "wt": "58",
            "odds": "20",
            "winner": "TYRANNUS"
          },
          {
            "date": "24 Jul 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "8",
            "field": "8",
            "beaten": "23.25L",
            "wt": "58",
            "odds": "15",
            "winner": "TYRANNUS"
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
        "cloth": 3,
        "draw": 6,
        "name": "MANWAR",
        "age": "4y b g",
        "pedigree": "Whatsthescript(IRE) - Yas Marina",
        "trainer": "P S Chouhan",
        "jockey": "Bhawani Singh",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "57 / 59",
        "last5": "1-1-1-3-2-.",
        "tissue": "95/8",
        "rank": 5,
        "verdict": "Last: 12 Sep 26 PUN 1800M 2/4 beaten 7.25 at 11/2 off 57, 55.5kg. 85 days out. HCP 37. Latest work 04 Dec MUM: Manwar (Bhawani) 56 600/41 Easy",
        "similar": "Nearest trip: 12 Sep 26 PUN 1800M Class 3, 2/4 beaten 7.25 vs BEAST MODE.",
        "form": [
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1800m",
            "cls": "Class 3",
            "pos": "2",
            "field": "4",
            "beaten": "7.25L",
            "wt": "55.5",
            "odds": "11/2",
            "winner": "BEAST MODE"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "3",
            "field": "5",
            "beaten": "3L",
            "wt": "57.5",
            "odds": "8/10",
            "winner": "LITTLE JOHN"
          },
          {
            "date": "04 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "55.5",
            "odds": "80/100",
            "winner": "MANWAR"
          },
          {
            "date": "21 Mar 26",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "58.5",
            "odds": "4",
            "winner": "MANWAR"
          }
        ],
        "work": [
          {
            "date": "04 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Manwar (Bhawani) 56 600/41 Easy"
          },
          {
            "date": "28 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-10)",
            "note": "Manwar (Bhawani) 1-05 800/52, 600/40 Easy"
          },
          {
            "date": "04 Nov",
            "venue": "PUN",
            "clock": "1400m inner sand (-6)",
            "note": "Manwar (Kaviraj) 1-39 600 In 42 Easy."
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Manwar (Shrikant) 1-08 800 53, 600 40, Easy."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 4,
        "name": "DIEGO GARCIA",
        "age": "4y b g",
        "pedigree": "Deauville(IRE) - Friendship",
        "trainer": "Adhiraj S Jodha",
        "jockey": "A Sandesh",
        "wt": "57.0",
        "al": "",
        "shoes": "A",
        "eq": "TS-HOOD",
        "rtg": "45 / 58",
        "last5": "4-4-3-2-1-.",
        "tissue": "3/5",
        "rank": 1,
        "verdict": "Last: 31 Oct 26 PUN 1600M 1/7 beaten won at 9/2 off 49, 53.5kg. 36 days out. HCP 58. Latest work 01 Dec MUM: Diego Garcia (Ajinkya) 1-08 800/54, 600/40 Easy",
        "similar": "Nearest trip: 31 Oct 26 PUN 1600M Class 3, 1/7 beaten 0 vs DIEGO GARCIA.",
        "form": [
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
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "3",
            "field": "13",
            "beaten": "0L",
            "wt": "59.5",
            "odds": "7",
            "winner": "GIANT GOLD"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "4",
            "field": "5",
            "beaten": "4.75L",
            "wt": "52.5",
            "odds": "19/4",
            "winner": "LITTLE JOHN"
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
        "cloth": 5,
        "draw": 1,
        "name": "BUCKINGHAM",
        "age": "3y b c",
        "pedigree": "Holy Roman Emperor(IRE) - Thanielle(FR)",
        "trainer": "P Shroff",
        "jockey": "P Trevor",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "53 / 53",
        "last5": "8-1-3-3-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 31 May 26 BAN 1400M 3/6 beaten 10.5 at 18/10 off 53, 54kg. 189 days out. HCP 26. Latest work 03 Dec MUM: Buckingham (Trevor) 1-37 1200/1-22, 1000/1-08, 800/55, 600/41 In good shape",
        "similar": "Nearest trip: 31 May 26 BAN 1400M Term Race, 3/6 beaten 10.5 vs D'ARTAGNAN.",
        "form": [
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
          },
          {
            "date": "01 Feb 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "1",
            "field": "5",
            "beaten": "won",
            "wt": "56.5",
            "odds": "1",
            "winner": "BUCKINGHAM"
          },
          {
            "date": "28 Dec 25",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "8",
            "field": "8",
            "beaten": "24.25L",
            "wt": "56",
            "odds": "",
            "winner": "D'ARTAGNAN"
          }
        ],
        "work": [
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-8)",
            "note": "Buckingham (Trevor) 1-37 1200/1-22, 1000/1-08, 800/55, 600/41 In good shape"
          },
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "1200m inner sand (-8)",
            "note": "Buckingham (Ajinkya) 1-22 1000/1-07, 800/53, 600/39 Impressed"
          },
          {
            "date": "14 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-3)",
            "note": "Buckingham (Vivek G) 1-12 800/58, 600/44 Easy"
          },
          {
            "date": "08 Nov",
            "venue": "PUN",
            "clock": "1600m inner sand (-10)",
            "note": "Buckingham (Ajinkya) 1-50 1400 In 1-35 1200 In 1-21 1000 In 1-8 800 In 54 600 In 40 Moved fluently."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 5,
        "name": "DEDICATION",
        "age": "4y b g",
        "pedigree": "Deauville(IRE) - Devotee(USA)",
        "trainer": "Shazaan Shah",
        "jockey": "Vivek G",
        "wt": "54.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "50 / 52",
        "last5": "3-7-2-1-2-.",
        "tissue": "24/5",
        "rank": 3,
        "verdict": "Last: 10 Oct 26 PUN 1600M 0/7 beaten 0 at ? off 52, 55kg. 57 days out. HCP 45. Latest work 03 Dec MUM: Dedication (Mosin) 1-08 800/53, 600/40 Pleased",
        "similar": "Nearest trip: 10 Oct 26 PUN 1600M Class 3, 0/7 beaten 0 vs COFFEE AT ELEVEN.",
        "form": [
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "0",
            "field": "7",
            "beaten": "0L",
            "wt": "55",
            "odds": "",
            "winner": "COFFEE AT ELEVEN"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "2",
            "field": "7",
            "beaten": "0L",
            "wt": "53",
            "odds": "3",
            "winner": "BISHOP"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "0",
            "field": "7",
            "beaten": "0L",
            "wt": "54",
            "odds": "",
            "winner": "TYRANNUS"
          },
          {
            "date": "24 Jul 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "52.5",
            "odds": "7",
            "winner": "DEDICATION"
          }
        ],
        "work": [
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-7)",
            "note": "Dedication (Mosin) 1-08 800/53, 600/40 Pleased"
          },
          {
            "date": "28 Nov",
            "venue": "MUM",
            "clock": "800m inner sand (-10)",
            "note": "Dedication (Mosin), Vortex (Zeeshan), 50 600/37 Pair moved fluently"
          },
          {
            "date": "20 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Dedication (Mosin) 1-06 800/52, 600/39 Urged"
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-7)",
            "note": "Dedication (Mosin), Tempest (Aditya), 1-23 1000 1-07, 800 52, 600 39, Former finished a length ahead."
          }
        ]
      }
    ]
  },
  {
    "no": 3,
    "official": 10,
    "name": "The Kheem Singh Salver",
    "class": "Class 2 / Horses Rated 60 to 86 (40 to 59 eligible)",
    "dist": "1400m",
    "time": "03:00 PM",
    "purse": "₹750000",
    "record": "14 Mar 2021 MIRACLE 54.5 Kgs 1:23.15 Secs",
    "shape": "6-runner. Class 2 / Horses Rated 60 to 86 (40 to 59 eligible)",
    "similarRace": "IndiaRace: 1. JAANDAAR (1) 2. MINARI (5) 3. BISHOP (2). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win EARTH (4).",
    "irPick": "1. JAANDAAR (1) 2. MINARI (5) 3. BISHOP (2)",
    "ourPick": "EARTH (4)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 6,
        "name": "JAANDAAR",
        "age": "3y b c",
        "pedigree": "Earthlight(IRE) - Dance Awhile(IRE)",
        "trainer": "P Shroff",
        "jockey": "Vivek G",
        "wt": "60.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "78 / 83",
        "last5": "1-1-1-1-1-.",
        "tissue": "9/4",
        "rank": 3,
        "verdict": "Last: 11 Oct 26 PUN 2000M 1/6 beaten won at 13/10 off 78, 56kg. 56 days out. HCP 83. Latest work 03 Dec MUM: Jaandaar (Vivek G), Bishop (Siddharth), 1-38 1200/1-23, 1000/1-08, 800/53, 600/39 Pair moved freely",
        "similar": "Nearest trip: 13 Sep 26 PUN 1600M Term Race, 1/7 beaten 0 vs JAANDAAR.",
        "form": [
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
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "55.5",
            "odds": "16/10",
            "winner": "JAANDAAR"
          },
          {
            "date": "29 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "For Horses",
            "pos": "1",
            "field": "15",
            "beaten": "won",
            "wt": "57",
            "odds": "80/100",
            "winner": "JAANDAAR"
          }
        ],
        "work": [
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-7)",
            "note": "Jaandaar (Vivek G), Bishop (Siddharth), 1-38 1200/1-23, 1000/1-08, 800/53, 600/39 Pair moved freely"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-5)",
            "note": "Jaandaar (Vivek G), Bishop (Siddharth), 1-40 1200/1-25, 1000/1-10, 800/56, 600/42 Former started 3ls behind & finished level"
          },
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-5)",
            "note": "Jaandaar (Vivek G), Bishop (Kirtish), 1-40 1200/1-25, 1000/1-10, 800/56, 600/42 Pair easy"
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
        "draw": 5,
        "name": "BISHOP",
        "age": "4y b f",
        "pedigree": "Deauville(IRE) - Winds Of Fortune",
        "trainer": "P Shroff",
        "jockey": "S Siddharth",
        "wt": "58.0",
        "al": "3.5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "78 / 78",
        "last5": "4-4-1-1-3-.",
        "tissue": "13/8",
        "rank": 2,
        "verdict": "Last: 05 Nov 26 PUN 1400M 3/6 beaten 4 at 13/4 off 78, 59kg. 31 days out. 3.5kg claim. HCP 85. Latest work 03 Dec MUM: Jaandaar (Vivek G), Bishop (Siddharth), 1-38 1200/1-23, 1000/1-08, 800/53, 600/39 Pair moved freely",
        "similar": "Nearest trip: 05 Nov 26 PUN 1400M Class 2, 3/6 beaten 4 vs GIACOMO.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "3",
            "field": "6",
            "beaten": "4L",
            "wt": "59",
            "odds": "13/4",
            "winner": "GIACOMO"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "1",
            "field": "10",
            "beaten": "won",
            "wt": "55",
            "odds": "8",
            "winner": "BISHOP"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "59",
            "odds": "11/4",
            "winner": "BISHOP"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "4",
            "field": "8",
            "beaten": "2.25L",
            "wt": "49",
            "odds": "5",
            "winner": "BEE MAGICAL"
          }
        ],
        "work": [
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-7)",
            "note": "Jaandaar (Vivek G), Bishop (Siddharth), 1-38 1200/1-23, 1000/1-08, 800/53, 600/39 Pair moved freely"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-5)",
            "note": "Jaandaar (Vivek G), Bishop (Siddharth), 1-40 1200/1-25, 1000/1-10, 800/56, 600/42 Former started 3ls behind & finished level"
          },
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-5)",
            "note": "Jaandaar (Vivek G), Bishop (Kirtish), 1-40 1200/1-25, 1000/1-10, 800/56, 600/42 Pair easy"
          },
          {
            "date": "22 Nov",
            "venue": "PUN",
            "clock": "1600m inner sand (-7)",
            "note": "Bishop (Kirtish), Jaandaar (Vivek G), 1-53 1400/1-37, 1200/1-22, 1000/1-07, 800/53, 600/40 Latter started 2ls behind & finished together"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 1,
        "name": "THUNDERING PHOENIX",
        "age": "5y b h",
        "pedigree": "Phoenix Tower(USA) - Lochness",
        "trainer": "Adhiraj S Jodha",
        "jockey": "P Trevor",
        "wt": "58.0",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "78 / 78",
        "last5": "1-4-4-5-7-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 11 Oct 26 PUN 1400M 7/10 beaten 16.5 at 11/2 off 78, 59kg. 56 days out. HCP 49. Latest work 01 Dec MUM: Thundering Phoenix (Santosh) 1-09 800/54, 600/39 Pleased",
        "similar": "Nearest trip: 11 Oct 26 PUN 1400M Class 2, 7/10 beaten 16.5 vs BISHOP.",
        "form": [
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "7",
            "field": "10",
            "beaten": "16.5L",
            "wt": "59",
            "odds": "11/2",
            "winner": "BISHOP"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "5",
            "field": "6",
            "beaten": "5.25L",
            "wt": "59",
            "odds": "13/2",
            "winner": "DREAMER"
          },
          {
            "date": "02 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "4",
            "field": "7",
            "beaten": "2.25L",
            "wt": "59.5",
            "odds": "15/10",
            "winner": "CHAGALL"
          },
          {
            "date": "15 Mar 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "4",
            "field": "7",
            "beaten": "3.25L",
            "wt": "60",
            "odds": "17/4",
            "winner": "BREAK POINT"
          }
        ],
        "work": [
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-6)",
            "note": "Thundering Phoenix (Santosh) 1-09 800/54, 600/39 Pleased"
          },
          {
            "date": "18 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Thundering Phoenix (Santosh G) 52 600/39 Moved freely"
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-7)",
            "note": "Thundering Phoenix (Santosh G) 53 600 39, Easy."
          },
          {
            "date": "20 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-5)",
            "note": "Thundering Phoenix (Santosh G) 1-10 800 54, 600 40, Handy."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 3,
        "name": "EARTH",
        "age": "5y b m",
        "pedigree": "Win Legend(JPN) - Wind Of Soul",
        "trainer": "Sanjay Kolse",
        "jockey": "Avinash Paswan",
        "wt": "57.5",
        "al": "5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "75 / 77",
        "last5": "6-7-2-3-2-.",
        "tissue": "7/5",
        "rank": 1,
        "verdict": "Last: 05 Nov 26 PUN 1400M 2/6 beaten 2.25 at 8 off 75, 57.5kg. 31 days out. 5kg claim. HCP 86. Latest work 02 Dec MUM: Earth (Gore) 53 600/39 Easy",
        "similar": "Nearest trip: 05 Nov 26 PUN 1400M Class 2, 2/6 beaten 2.25 vs GIACOMO.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "2",
            "field": "6",
            "beaten": "2.25L",
            "wt": "57.5",
            "odds": "8",
            "winner": "GIACOMO"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "3",
            "field": "10",
            "beaten": "2.75L",
            "wt": "57.5",
            "odds": "7",
            "winner": "BISHOP"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "2",
            "field": "8",
            "beaten": "1.25L",
            "wt": "55.5",
            "odds": "10",
            "winner": "BEE MAGICAL"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "7",
            "field": "9",
            "beaten": "9.75L",
            "wt": "56.5",
            "odds": "9",
            "winner": "ZAFFERANO"
          }
        ],
        "work": [
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Earth (Gore) 53 600/39 Easy"
          },
          {
            "date": "30 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Earth (Gore) 1-5 800 In 51 600 In 38 Good."
          },
          {
            "date": "08 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-12)",
            "note": "Earth (Gore) 1-03 800 48, 600 37, Impressed."
          },
          {
            "date": "07 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-6)",
            "note": "Earth (Gore) 39 Easy."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 4,
        "name": "MINARI",
        "age": "3y b f",
        "pedigree": "Roderic O'connor(IRE) - Free Gold",
        "trainer": "Imtiaz A Sait",
        "jockey": "Neeraj Rawal",
        "wt": "51.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "55 / 65",
        "last5": "2-1-4-6-1-.",
        "tissue": "37/2",
        "rank": 4,
        "verdict": "Last: 18 Oct 26 PUN 1400M 1/7 beaten won at ? off 53, 56kg. 49 days out. HCP 65. Latest work 01 Dec MUM: Minari (Neeraj), Rivayat (C.S. Jodha), 1-38 1200/1-23, 1000/1-08, 800/55, 600/41 Former started 2ls behind & finished level",
        "similar": "Nearest trip: 18 Oct 26 PUN 1400M Class 3, 1/7 beaten 0 vs MINARI.",
        "form": [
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
          },
          {
            "date": "24 Jul 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "1",
            "field": "12",
            "beaten": "won",
            "wt": "58",
            "odds": "14/10",
            "winner": "MINARI"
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
        "cloth": 6,
        "draw": 2,
        "name": "EAGLE DAY",
        "age": "5y ch h",
        "pedigree": "Speaking Of Which(IRE) - Margarita Rita(USA)",
        "trainer": "Shazaan Shah",
        "jockey": "H Zeeshan",
        "wt": "50.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 62",
        "last5": "2-2-6-3-7-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 29 Mar 26 MUM 1600M 7/11 beaten 6.75 at 8 off 63, 60.5kg. 252 days out. HCP 60. Latest work 02 Dec MUM: Emperor Roderic (Mosin), Eagle Day (Aditya), 1-12 800/56, 600/41 Pair jumped out well & finished level.",
        "similar": "Nearest trip: 29 Mar 26 MUM 1600M Class 3, 7/11 beaten 6.75 vs ROSARIO.",
        "form": [
          {
            "date": "29 Mar 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "7",
            "field": "11",
            "beaten": "6.75L",
            "wt": "60.5",
            "odds": "8",
            "winner": "ROSARIO"
          },
          {
            "date": "21 Jan 26",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "3",
            "field": "8",
            "beaten": "1.25L",
            "wt": "50",
            "odds": "12/10",
            "winner": "OPUS DEI"
          },
          {
            "date": "21 Dec 25",
            "venue": "MUM",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "6",
            "field": "10",
            "beaten": "6.75L",
            "wt": "60.5",
            "odds": "15",
            "winner": "TIEPOLO"
          },
          {
            "date": "14 Dec 25",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "2",
            "field": "4",
            "beaten": "0L",
            "wt": "59.5",
            "odds": "5/2",
            "winner": "BREAK POINT"
          }
        ],
        "work": [
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1000m gate practice (-3)",
            "note": "Emperor Roderic (Mosin), Eagle Day (Aditya), 1-12 800/56, 600/41 Pair jumped out well & finished level."
          }
        ]
      }
    ]
  },
  {
    "no": 4,
    "official": 11,
    "name": "The Director General Of Police Cup",
    "class": "Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
    "dist": "1200m",
    "time": "03:30 PM",
    "purse": "₹650000",
    "record": "17 Dec 2023 MARKET KING 58.5 Kgs 1:08.65 Secs",
    "shape": "6-runner. Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
    "similarRace": "IndiaRace: 1. INVICTOR (3) 2. WIND DANCER (1) 3. AZAADI (5). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win AMERICAN EAGLE (2).",
    "irPick": "1. INVICTOR (3) 2. WIND DANCER (1) 3. AZAADI (5)",
    "ourPick": "AMERICAN EAGLE (2)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 6,
        "name": "WIND DANCER",
        "age": "5y ch m",
        "pedigree": "Western Aristocrat(USA) - Watchmyscript",
        "trainer": "Dallas Todywalla",
        "jockey": "A Sandesh",
        "wt": "59.0",
        "al": "",
        "shoes": "A",
        "eq": "TS-HOOD",
        "rtg": "61 / 59",
        "last5": "2-5-1-3-4-.",
        "tissue": "51/5",
        "rank": 4,
        "verdict": "Last: 31 Oct 26 PUN 1200M 4/6 beaten 5.5 at 9 off 61, 49.5kg. 36 days out. HCP 39. Latest work 23 Nov PUN: Little John (J.Chinoy), Wind Dancer (N.Bhosale), 1-06 800/52, 600/39 Pair moved together",
        "similar": "Nearest trip: 31 Oct 26 PUN 1200M Class 2, 4/6 beaten 5.5 vs DARCY.",
        "form": [
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "4",
            "field": "6",
            "beaten": "5.5L",
            "wt": "49.5",
            "odds": "9",
            "winner": "DARCY"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 2",
            "pos": "3",
            "field": "7",
            "beaten": "3L",
            "wt": "49.5",
            "odds": "8",
            "winner": "GUNFIRE"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "56",
            "odds": "7",
            "winner": "WIND DANCER"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "5",
            "field": "13",
            "beaten": "2.5L",
            "wt": "55.5",
            "odds": "9/2",
            "winner": "SKANDHA"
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
            "date": "25 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Wind Dancer (N.Bhosale) 1-07 800 53, 600 40, Moved freely."
          },
          {
            "date": "02 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Wind Dancer (N.Bhosale) 1-06 800 53, 600 41, Easy."
          },
          {
            "date": "15 Jul",
            "venue": "PUN",
            "clock": "1000m inner sand (-4)",
            "note": "Wind Dancer (Gore) 1-11 800 55, 600 41, Urged."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 2,
        "name": "AMERICAN EAGLE",
        "age": "4y b f",
        "pedigree": "Leitir Mor(IRE) - Windsor Manor",
        "trainer": "Shazaan Shah",
        "jockey": "Aditya Waydande",
        "wt": "56.0",
        "al": "1.5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "55 / 53",
        "last5": "2-1-13-6-6-.",
        "tissue": "1/1",
        "rank": 1,
        "verdict": "Last: 05 Nov 26 PUN 1000M 6/8 beaten 3.5 at 13/4 off 55, 57.5kg. 31 days out. 1.5kg claim. HCP 56. Latest work 30 Oct PUN: American Eagle (Mosin), Remy Red (Aditya), 52 600 In 39 Former finished 2ls ahead.",
        "similar": "Nearest trip: 05 Nov 26 PUN 1000M Class 3, 6/8 beaten 3.5 vs STARIA.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 3",
            "pos": "6",
            "field": "8",
            "beaten": "3.5L",
            "wt": "57.5",
            "odds": "13/4",
            "winner": "STARIA"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "6",
            "field": "7",
            "beaten": "8L",
            "wt": "57.5",
            "odds": "20",
            "winner": "MINARI"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "13",
            "field": "13",
            "beaten": "25.25L",
            "wt": "57",
            "odds": "20",
            "winner": "SKANDHA"
          },
          {
            "date": "30 Mar 26",
            "venue": "MUM",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "59.5",
            "odds": "87/100",
            "winner": "AMERICAN EAGLE"
          }
        ],
        "work": [
          {
            "date": "30 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "American Eagle (Mosin), Remy Red (Aditya), 52 600 In 39 Former finished 2ls ahead."
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Inevitable (Aditya), American Eagle (Mosin), 56 600 41, Pair level."
          },
          {
            "date": "25 Jul",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Dash (Zeeshan), American Eagle (Aditya), 52 600 39, Pair moved together."
          },
          {
            "date": "18 Jul",
            "venue": "PUN",
            "clock": "1000m inner sand (-4)",
            "note": "American Eagle (Aditya), Bubbly Boy (Zeeshan), 1-11 800 55, 600 41, Former finished a length ahead."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 5,
        "name": "INVICTOR",
        "age": "3y b c",
        "pedigree": "Blue Point(IRE) - Aqlaam Vision(GB)",
        "trainer": "Altamash A Ahmed",
        "jockey": "K Nazil",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "50 / 50",
        "last5": "1-4-3-5-2-.",
        "tissue": "25/8",
        "rank": 3,
        "verdict": "Last: 13 Sep 26 PUN 1200M 2/11 beaten 1.75 at 17/10 off 50, 56kg. 84 days out. HCP 49. Latest work 12 Nov PUN: Invictor (Nazil) 50 600 In 38 Moved well.",
        "similar": "Nearest trip: 13 Sep 26 PUN 1200M For Horses, 2/11 beaten 1.75 vs ZAYYAN.",
        "form": [
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "2",
            "field": "11",
            "beaten": "1.75L",
            "wt": "56",
            "odds": "17/10",
            "winner": "ZAYYAN"
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "5",
            "field": "7",
            "beaten": "6.75L",
            "wt": "53.5",
            "odds": "8",
            "winner": "JAANDAAR"
          },
          {
            "date": "15 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "3",
            "field": "11",
            "beaten": "4L",
            "wt": "58",
            "odds": "63/100",
            "winner": "RAMBO"
          },
          {
            "date": "22 Feb 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "4",
            "field": "9",
            "beaten": "2.75L",
            "wt": "56",
            "odds": "5",
            "winner": "MARGARETTA"
          }
        ],
        "work": [
          {
            "date": "12 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-10)",
            "note": "Invictor (Nazil) 50 600 In 38 Moved well."
          },
          {
            "date": "31 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Invictor (Nazil) 54 600 In 40 Moved freely."
          },
          {
            "date": "16 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-2)",
            "note": "Invictor (Bhawani) 58 600 43, Unextended."
          },
          {
            "date": "11 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Invictor (Bhawani) 1-07 800 52, 600 38, A good display."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 3,
        "name": "EASTERN MONARCH",
        "age": "4y b c",
        "pedigree": "Dali(USA) - Honour",
        "trainer": "Sanjay Kolse",
        "jockey": "Haridas Gore",
        "wt": "53.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "50 / 48",
        "last5": "2-2-8-6-7-.",
        "tissue": "157/10",
        "rank": 5,
        "verdict": "Last: 29 Aug 26 PUN 1000M 7/8 beaten 9.75 at 20 off 50, 55.5kg. 99 days out. HCP 35. Latest work 21 Nov PUN: Eastern Monarch (V.Walkar) 54 600/40 Easy",
        "similar": "Nearest trip: 29 Aug 26 PUN 1000M Class 3, 7/8 beaten 9.75 vs DARCY.",
        "form": [
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 3",
            "pos": "7",
            "field": "8",
            "beaten": "9.75L",
            "wt": "55.5",
            "odds": "20",
            "winner": "DARCY"
          },
          {
            "date": "02 Aug 26",
            "venue": "PUN",
            "dist": "1000m",
            "cls": "Class 3",
            "pos": "6",
            "field": "10",
            "beaten": "6.25L",
            "wt": "55.5",
            "odds": "12",
            "winner": "GUNFIRE"
          },
          {
            "date": "30 Mar 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "8",
            "field": "10",
            "beaten": "13L",
            "wt": "55.5",
            "odds": "11",
            "winner": "NEUTRALIST"
          },
          {
            "date": "12 Feb 26",
            "venue": "MUM",
            "dist": "1000m",
            "cls": "Class 3",
            "pos": "2",
            "field": "8",
            "beaten": "1.25L",
            "wt": "51.5",
            "odds": "9/2",
            "winner": "AZURE"
          }
        ],
        "work": [
          {
            "date": "21 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Eastern Monarch (V.Walkar) 54 600/40 Easy"
          },
          {
            "date": "26 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-4)",
            "note": "Eastern Monarch (Ajinkya) 56 600 42, Easy."
          },
          {
            "date": "22 Aug",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Eastern Monarch (Gore) 1-08 800 52, 600 39, Moved nicely."
          },
          {
            "date": "08 Aug",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Baiilee (Gore), Eastern Monarch (V.Walker), 1-07 800 53, 600 40, Former finished 5Ls ahead."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 4,
        "name": "AZAADI",
        "age": "3y b f",
        "pedigree": "Western Aristocrat(USA) - Panamera",
        "trainer": "P S Chouhan",
        "jockey": "P S Kaviraj",
        "wt": "51.0",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "42 / 43",
        "last5": "7-1-4-4-2-.",
        "tissue": "27/10",
        "rank": 2,
        "verdict": "Last: 31 Oct 26 PUN 1200M 2/10 beaten 0 at 17/10 off 41, 59.5kg. 36 days out. HCP 50. Latest work 04 Dec MUM: Azaadi (Kaviraj) 56 600/40 Handy",
        "similar": "Nearest trip: 31 Oct 26 PUN 1200M Class 4, 2/10 beaten 0 vs APPALACHIAN.",
        "form": [
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "2",
            "field": "10",
            "beaten": "0L",
            "wt": "59.5",
            "odds": "17/10",
            "winner": "APPALACHIAN"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "7",
            "beaten": "7.5L",
            "wt": "59.5",
            "odds": "17/10",
            "winner": "CAVIAR QUEEN"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "10",
            "beaten": "4.5L",
            "wt": "60",
            "odds": "90/100",
            "winner": "ENSKY"
          },
          {
            "date": "05 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "54.5",
            "odds": "95/100",
            "winner": "AZAADI"
          }
        ],
        "work": [
          {
            "date": "04 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Azaadi (Kaviraj) 56 600/40 Handy"
          },
          {
            "date": "25 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Azaadi (Kamble), Fire Away (Kaviraj), 55 600 40, Pair moved together"
          },
          {
            "date": "19 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-11)",
            "note": "Priority Road (N.B.Kuldeep), Azaadi (Shrikant), 49 600 36, Latter started 2Ls behind & finished level, pair to note."
          },
          {
            "date": "13 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-10)",
            "note": "Tranquila (App), Azaadi (Shrikant), 50 600 37, Pair moved well."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 1,
        "name": "COSMOLOGY",
        "age": "3y gr f",
        "pedigree": "Ardad(IRE) - Moon Song(GB)",
        "trainer": "P Shroff",
        "jockey": "Withdrawn",
        "wt": "49.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 40",
        "last5": "1-2-.",
        "tissue": "155/8",
        "rank": 6,
        "verdict": "Last: 01 Jan 26 KOL 1200M 2/5 beaten 0.5 at 13/20 off ?, 57kg. 339 days out. HCP 33. Latest work 03 Dec MUM: Cosmology (Siddharth), Valle'e Dela Loire (Neeraj), 1-07 800/52, 600/39 Former moved well",
        "similar": "Nearest trip: 01 Jan 26 KOL 1200M For Horses, 2/5 beaten 0.5 vs LUTHER.",
        "form": [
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
          },
          {
            "date": "16 Nov",
            "venue": "PUN",
            "clock": "1400m gate practice (-16)",
            "note": "D'Artagnan (Kirtish), Cosmology (app), Zacharias (P.Dhebe), Delilah (Ajinkya), Golden Heart (Gore), Western Star (Avinash), Nicolo (Md Akram), Gray (Vishal), Thunder (Siddharth), Word Of Honour (S.J.Sunil), 1-29:65 600/35 3, 4, 5, 2 & 5, Thunder & Word Of Honour were slowly off from gate. Note D'Artagnan & Cosmology."
          }
        ]
      }
    ]
  },
  {
    "no": 5,
    "official": 12,
    "name": "The Madras Race Club Trophy",
    "class": "Class 1 / Horses Rated 80 and upward (60 to 79 eligible)",
    "dist": "1200m",
    "time": "04:00 PM",
    "purse": "₹1000000",
    "record": "17 Dec 2023 MARKET KING 58.5 Kgs 1:08.65 Secs",
    "shape": "8-runner. Class 1 / Horses Rated 80 and upward (60 to 79 eligible)",
    "similarRace": "IndiaRace: 1. FOURTH WING (5) 2. ASHWA VEERAM (4) 3. MARKET KING (1). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win WESTERN STAR (3).",
    "irPick": "1. FOURTH WING (5) 2. ASHWA VEERAM (4) 3. MARKET KING (1)",
    "ourPick": "WESTERN STAR (3)",
    "nap": true,
    "runners": [
      {
        "cloth": 1,
        "draw": 8,
        "name": "MARKET KING",
        "age": "9y b g",
        "pedigree": "Leitir Mor(IRE) - Only For Gold",
        "trainer": "Imtiaz A Sait",
        "jockey": "C S Jodha",
        "wt": "59.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "107 / 106",
        "last5": "3-2-3-3-7-.",
        "tissue": "77/10",
        "rank": 2,
        "verdict": "Last: 05 Nov 26 PUN 1200M 7/8 beaten 7.25 at 9 off 107, 59kg. 31 days out. HCP 101. Latest work 01 Dec MUM: Bee Magical (Neeraj), Market King (C.S. Jodha), 1-23 1000/1-08, 800/54, 600/41 Former finished 2ls ahead",
        "similar": "Nearest trip: 05 Nov 26 PUN 1200M Class 1, 7/8 beaten 7.25 vs CREDENCE.",
        "form": [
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
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "2",
            "field": "4",
            "beaten": "5.75L",
            "wt": "61.5",
            "odds": "11/4",
            "winner": "FOURTH WING"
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
        "cloth": 2,
        "draw": 4,
        "name": "SOCIAL BUTTERFLY",
        "age": "4y b f",
        "pedigree": "Excellent Art(GB) - Lady Danehill",
        "trainer": "Dallas Todywalla",
        "jockey": "A Sandesh",
        "wt": "59.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "108 / 106",
        "last5": "4-1-4-4-4-.",
        "tissue": "147/8",
        "rank": 4,
        "verdict": "Last: 27 Sep 26 PUN 1200M 4/5 beaten 4 at 15 off 108, 51.5kg. 70 days out. HCP 93. Latest work 01 Dec MUM: Social Butterfly (Sandesh) 1-04 800/50, 600/38 Impressed",
        "similar": "Nearest trip: 27 Sep 26 PUN 1200M For Horses, 4/5 beaten 4 vs MISS AMERICAN PIE.",
        "form": [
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
          },
          {
            "date": "29 Mar 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "58",
            "odds": "9/4",
            "winner": "SOCIAL BUTTERFLY"
          }
        ],
        "work": [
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
          },
          {
            "date": "06 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-12)",
            "note": "Menorca (N.Bhosale), Social Butterfly (Mosin), 1-3 800 In 49 600 In 38 Former moved nicely & finished level."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 1,
        "name": "WESTERN STAR",
        "age": "4y b c",
        "pedigree": "Dali(USA) - Lucky",
        "trainer": "Narendra Lagad",
        "jockey": "Avinash Paswan",
        "wt": "58.5",
        "al": "5",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "105 / 105",
        "last5": "1-4-5-2-3-.",
        "tissue": "1/4",
        "rank": 1,
        "verdict": "Last: 17 Jul 26 PUN 1400M 3/5 beaten 2.5 at 20 off 105, 60.5kg. 142 days out. 5kg claim. HCP 122. Latest work 30 Nov MUM: Western Star (RB) 1-14 1000/1-02, 800/49, 600/35 Worked well",
        "similar": "Nearest trip: 17 Jul 26 PUN 1400M Class 1, 3/5 beaten 2.5 vs SOVEREIGN KING.",
        "form": [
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
          },
          {
            "date": "21 Dec 25",
            "venue": "MUM",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "4",
            "field": "10",
            "beaten": "2.5L",
            "wt": "57",
            "odds": "12",
            "winner": "BAYCHIMO"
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
        "cloth": 4,
        "draw": 7,
        "name": "ASHWA VEERAM",
        "age": "4y b c",
        "pedigree": "Desert God - Bling",
        "trainer": "P S Chouhan",
        "jockey": "Vivek G",
        "wt": "57.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "100 / 102",
        "last5": "1-1-1-1-2-.",
        "tissue": "107/8",
        "rank": 3,
        "verdict": "Last: 05 Nov 26 PUN 1200M 2/8 beaten 2.5 at 12 off 100, 55.5kg. 31 days out. HCP 96. Latest work 30 Nov MUM: Ashwa Veeram (App), Azadi (Kaviraj), 51 600/36 Pair worked well",
        "similar": "Nearest trip: 05 Nov 26 PUN 1200M Class 1, 2/8 beaten 2.5 vs CREDENCE.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "2",
            "field": "8",
            "beaten": "2.5L",
            "wt": "55.5",
            "odds": "12",
            "winner": "CREDENCE"
          },
          {
            "date": "01 Mar 26",
            "venue": "DEL",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "57",
            "odds": "",
            "winner": "ASHWA VEERAM"
          },
          {
            "date": "23 Dec 25",
            "venue": "DEL",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "57",
            "odds": "",
            "winner": "ASHWA VEERAM"
          },
          {
            "date": "05 Nov 25",
            "venue": "DEL",
            "dist": "1400m",
            "cls": "For Horses",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "57",
            "odds": "",
            "winner": "ASHWA VEERAM"
          }
        ],
        "work": [
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "800m inner sand (-9)",
            "note": "Ashwa Veeram (App), Azadi (Kaviraj), 51 600/36 Pair worked well"
          },
          {
            "date": "23 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-7)",
            "note": "Ashwa Veeram (Kaviraj), Sukoon (J.Chinoy), 38 Pair moved together"
          },
          {
            "date": "24 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Ashwa Veeram (Kaviraj), Ashwa Kanchenjunga (Kamble), 1-06 800 52, 600 40, Pair easy"
          },
          {
            "date": "07 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Ashwa Veeram (Kaviraj) 52 600 40, Easy."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 6,
        "name": "FOURTH WING",
        "age": "4y dkb f",
        "pedigree": "Sanus Per Aquam(IRE) - Centrestage",
        "trainer": "Aman Hussain",
        "jockey": "P Trevor",
        "wt": "53.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "94 / 94",
        "last5": "2-1-1-4-3-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 05 Nov 26 PUN 1200M 3/8 beaten 4.5 at 5/2 off 94, 52.5kg. 31 days out. HCP 80. Latest work 29 Nov MUM: Fourth Wing (A. Gaikwad) 1-06 800/51, 600/37 Pleased",
        "similar": "Nearest trip: 05 Nov 26 PUN 1200M Class 1, 3/8 beaten 4.5 vs CREDENCE.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "3",
            "field": "8",
            "beaten": "4.5L",
            "wt": "52.5",
            "odds": "5/2",
            "winner": "CREDENCE"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "4",
            "field": "7",
            "beaten": "3.75L",
            "wt": "56",
            "odds": "70/100",
            "winner": "CREDENCE"
          },
          {
            "date": "12 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "1",
            "field": "4",
            "beaten": "won",
            "wt": "49.5",
            "odds": "13/10",
            "winner": "FOURTH WING"
          },
          {
            "date": "08 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "56",
            "odds": "15/10",
            "winner": "FOURTH WING"
          }
        ],
        "work": [
          {
            "date": "29 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-9)",
            "note": "Fourth Wing (A. Gaikwad) 1-06 800/51, 600/37 Pleased"
          },
          {
            "date": "22 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Fourth Wing (A. Gaikwad) 52 600/37 Moved freely"
          },
          {
            "date": "29 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Fourth Wing (Akshay G) 51 600 In 37 Moved fluently."
          },
          {
            "date": "08 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-7)",
            "note": "Fourth Wing (Akshay G) 38 Unextended."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 3,
        "name": "IT'S MY TIME",
        "age": "7y b g",
        "pedigree": "Roderic O'connor(IRE) - Unforgettable You",
        "trainer": "Dallas Todywalla",
        "jockey": "N Bhosale",
        "wt": "52.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "96 / 92",
        "last5": "4-3-7-5-8-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 05 Nov 26 PUN 1200M 8/8 beaten 12.75 at 20 off 96, 53.5kg. 31 days out. HCP 68. Latest work 30 Nov MUM: It's My Time (Mosin) 1-03 800/51, 600/39 Easy",
        "similar": "Nearest trip: 05 Nov 26 PUN 1200M Class 1, 8/8 beaten 12.75 vs CREDENCE.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "8",
            "field": "8",
            "beaten": "12.75L",
            "wt": "53.5",
            "odds": "20",
            "winner": "CREDENCE"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "5",
            "field": "7",
            "beaten": "9L",
            "wt": "58.5",
            "odds": "20",
            "winner": "CREDENCE"
          },
          {
            "date": "14 Dec 25",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Term Race",
            "pos": "7",
            "field": "7",
            "beaten": "5L",
            "wt": "58.5",
            "odds": "20",
            "winner": "JADE"
          },
          {
            "date": "27 Nov 25",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "3",
            "field": "6",
            "beaten": "2.5L",
            "wt": "56.5",
            "odds": "10",
            "winner": "CREDENCE"
          }
        ],
        "work": [
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-12)",
            "note": "It's My Time (Mosin) 1-03 800/51, 600/39 Easy"
          },
          {
            "date": "23 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Noraiah (N.Bhosale), It's My Time (J.Chinoy), 1-05 800/51, 600/38 Former moved fluently & finished level"
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Golden Dancer (Mosin), It's My Time (N.Bhosale), 1-05 800 51, 600 39, Former finished 2Ls ahead."
          },
          {
            "date": "25 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "It's My Time (N.Bhosale), Giacomo (Mosin), 1-05 800 50, 600 38, Pair worked well."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 5,
        "name": "SCARAMOUCHE",
        "age": "5y b g",
        "pedigree": "Roderic O'connor(IRE) - Isn't She Special",
        "trainer": "Behram Cama",
        "jockey": "T S Jodha",
        "wt": "50.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "90 / 89",
        "last5": "6-3-5-1-6-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 05 Nov 26 PUN 1200M 6/8 beaten 7.25 at 9/2 off 90, 50.5kg. 31 days out. HCP 67. Latest work 03 Dec MUM: Scaramouche (T.S. Jodha) 41 Unextended",
        "similar": "Nearest trip: 05 Nov 26 PUN 1200M Class 1, 6/8 beaten 7.25 vs CREDENCE.",
        "form": [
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
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "3",
            "field": "9",
            "beaten": "4.5L",
            "wt": "59.5",
            "odds": "12",
            "winner": "ZAFFERANO"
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
        "cloth": 8,
        "draw": 2,
        "name": "MOJITO",
        "age": "7y ch g",
        "pedigree": "Speaking Of Which(IRE) - Margarita Rita(USA)",
        "trainer": "M K Jadhav",
        "jockey": "N S Parmar",
        "wt": "50.0",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "90 / 88",
        "last5": "4-5-5-4-5-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 05 Nov 26 PUN 1200M 5/8 beaten 6.75 at 15 off 90, 50.5kg. 31 days out. HCP 68. Latest work 03 Dec MUM: Mojito (Parmar) 52 600/39 Unextended",
        "similar": "Nearest trip: 05 Nov 26 PUN 1200M Class 1, 5/8 beaten 6.75 vs CREDENCE.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "5",
            "field": "8",
            "beaten": "6.75L",
            "wt": "50.5",
            "odds": "15",
            "winner": "CREDENCE"
          },
          {
            "date": "27 Sep 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 1",
            "pos": "4",
            "field": "6",
            "beaten": "7.5L",
            "wt": "53.5",
            "odds": "20",
            "winner": "CHAGALL"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 1",
            "pos": "5",
            "field": "5",
            "beaten": "11.25L",
            "wt": "58.5",
            "odds": "20",
            "winner": "SOVEREIGN KING"
          },
          {
            "date": "08 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "5",
            "field": "6",
            "beaten": "5.5L",
            "wt": "58",
            "odds": "20",
            "winner": "SHAMBALA"
          }
        ],
        "work": [
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Mojito (Parmar) 52 600/39 Unextended"
          },
          {
            "date": "03 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-6)",
            "note": "Mojito (Rb) 39 Easy."
          },
          {
            "date": "28 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Mojito (Parmar) 52 600 38, Easy"
          },
          {
            "date": "07 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Miami Vice (Parmar), Mojito (D.A. Naik), 51 600 37, Former moved well & finished 2Ls ahead."
          }
        ]
      }
    ]
  },
  {
    "no": 6,
    "official": 13,
    "name": "The Assert The Right Plate",
    "class": "Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
    "dist": "1400m",
    "time": "04:30 PM",
    "purse": "₹550000",
    "record": "14 Mar 2021 MIRACLE 54.5 Kgs 1:23.15 Secs",
    "shape": "10-runner. Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
    "similarRace": "IndiaRace: 1. ASTERION (1) 2. DAVID (9) 3. CHERUBINE (5). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win BOHEMIAN RHAPSODY (2).",
    "irPick": "1. ASTERION (1) 2. DAVID (9) 3. CHERUBINE (5)",
    "ourPick": "BOHEMIAN RHAPSODY (2)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 7,
        "name": "ASTERION",
        "age": "3y dkb g",
        "pedigree": "Leitir Mor(IRE) - Starry Eyes",
        "trainer": "Karthik Ganapathy",
        "jockey": "P Trevor",
        "wt": "60.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "43 / 43",
        "last5": "4-4-2-1-4-.",
        "tissue": "107/8",
        "rank": 7,
        "verdict": "Last: 05 Sep 26 HYD 1600M 4/8 beaten 9 at 10 off 43, 56kg. 92 days out. HCP 22. Latest work 03 Dec MUM: Asterion (Bhawani) 52 600/39 Moved freely",
        "similar": "Nearest trip: 05 Sep 26 HYD 1600M Term Race, 4/8 beaten 9 vs IRON MIRAGE.",
        "form": [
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
          },
          {
            "date": "20 Jun 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "2",
            "field": "6",
            "beaten": "0L",
            "wt": "56",
            "odds": "11/2",
            "winner": "BLACK IRISH"
          },
          {
            "date": "31 May 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "4",
            "field": "6",
            "beaten": "2.25L",
            "wt": "56",
            "odds": "7/2",
            "winner": "VICTORIA DHORA"
          }
        ],
        "work": [
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-8)",
            "note": "Asterion (Bhawani) 52 600/39 Moved freely"
          },
          {
            "date": "28 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Asterion (Bhawani) 1-07 800/53, 600/40 Urged"
          },
          {
            "date": "16 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-5)",
            "note": "Asterion (C.S.Jodha) 1-10 800/55, 600/41 Urged"
          },
          {
            "date": "29 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Asterion (C.S.Jodha) 52 600 In 39 Urged."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 3,
        "name": "BOHEMIAN RHAPSODY",
        "age": "5y b m",
        "pedigree": "Tenth Star(IRE) - Outrageous",
        "trainer": "Hosidar Daji",
        "jockey": "Aditya Waydande",
        "wt": "56.5",
        "al": "1.5",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "37 / 35",
        "last5": "1-2-9-4-4-.",
        "tissue": "11/8",
        "rank": 1,
        "verdict": "Last: 31 Oct 26 PUN 1200M 4/10 beaten 0.75 at 12 off 35, 56.5kg. 36 days out. 1.5kg claim. HCP 40. Latest work 28 Oct PUN: Bohemian Rhapsody (Nazil) 41 Easy",
        "similar": "Nearest trip: 31 Oct 26 PUN 1200M Class 4, 4/10 beaten 0.75 vs APPALACHIAN.",
        "form": [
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
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "2",
            "field": "14",
            "beaten": "3.75L",
            "wt": "55.5",
            "odds": "6",
            "winner": "SPOTLIGHT"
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
        "cloth": 3,
        "draw": 2,
        "name": "MENORCA",
        "age": "3y ch f",
        "pedigree": "Leitir Mor(IRE) - Merletta(GB)",
        "trainer": "Dallas Todywalla",
        "jockey": "Sam James",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "35 / 35",
        "last5": "4-5-5-4-4-.",
        "tissue": "39/8",
        "rank": 2,
        "verdict": "Last: 15 Nov 26 PUN 1200M 4/11 beaten 3.5 at 5/4 off 35, 56.5kg. 21 days out. HCP 31. Latest work 28 Nov MUM: Menorca (Mosin), Mystica (N.Bhosale), 1-05 800/51, 600/38 Pair moved nicely",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Class 4, 4/11 beaten 3.5 vs RULES.",
        "form": [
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
          },
          {
            "date": "16 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "5",
            "field": "8",
            "beaten": "7.5L",
            "wt": "57.5",
            "odds": "9",
            "winner": "INVINCIBLE FORCE"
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
        "cloth": 4,
        "draw": 5,
        "name": "LICKETY SPLIT",
        "age": "5y b g",
        "pedigree": "Dali(USA) - Be Sure",
        "trainer": "Narendra Lagad",
        "jockey": "J Chinoy",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "24 / 31",
        "last5": "4-7-8-5-1-.",
        "tissue": "39/8",
        "rank": 3,
        "verdict": "Last: 31 Oct 26 PUN 1400M 1/8 beaten won at 7 off 23, 59.5kg. 36 days out. HCP 31.",
        "similar": "Nearest trip: 31 Oct 26 PUN 1400M Class 5, 1/8 beaten 0 vs LICKETY SPLIT.",
        "form": [
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "59.5",
            "odds": "7",
            "winner": "LICKETY SPLIT"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "5",
            "field": "12",
            "beaten": "3L",
            "wt": "60.5",
            "odds": "15",
            "winner": "JAGGER"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "8",
            "field": "9",
            "beaten": "19.25L",
            "wt": "60.5",
            "odds": "20",
            "winner": "CRIMSON PIRATE"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "7",
            "field": "14",
            "beaten": "11.25L",
            "wt": "51.5",
            "odds": "12",
            "winner": "ESTEBAN"
          }
        ],
        "work": []
      },
      {
        "cloth": 5,
        "draw": 1,
        "name": "CHERUBINE",
        "age": "3y ch f",
        "pedigree": "Ghaiyyath(IRE) - Angel's Glory(GB)",
        "trainer": "P Shroff",
        "jockey": "Neeraj Rawal",
        "wt": "54.0",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 30",
        "last5": "4-2-.",
        "tissue": "77/10",
        "rank": 4,
        "verdict": "Last: 12 Feb 26 MUM 1400M 2/7 beaten 1.25 at 15/4 off ?, 54.5kg. 297 days out. HCP 27. Latest work 03 Dec MUM: Cherubine (Neeraj), Rosario (Yash), 1-36 1200/1-21, 1000/1-06, 800/53, 600/39 Former started 4ls behind & moved well to finished 3ls ahead",
        "similar": "Nearest trip: 12 Feb 26 MUM 1400M Maiden, 2/7 beaten 1.25 vs ENRICH.",
        "form": [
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
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1400m inner sand (-9)",
            "note": "Cherubine (Neeraj), Rosario (Yash), 1-36 1200/1-21, 1000/1-06, 800/53, 600/39 Former started 4ls behind & moved well to finished 3ls ahead"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-5)",
            "note": "Cherubine (Neeraj), Rosario (Kirtish), 1-10 600/40 Former finished 2ls ahead"
          },
          {
            "date": "01 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-4)",
            "note": "Cherubine (Neeraj), Rosario (Kirtish), 1-26 1000/1-11, 800/57, 600/43 Pair moved together"
          },
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "1200m outer sand (-15)",
            "note": "Cherubine (Neeraj), Britannia (Vivek G), 1-15 1000/1-01, 800/48, 600/34 Former strode out well & finished 3ls ahead"
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 8,
        "name": "CORNUCOPIA",
        "age": "3y b c",
        "pedigree": "Moonlight Magic(GB) - Zazou",
        "trainer": "M Narredu",
        "jockey": "T S Jodha",
        "wt": "54.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 30",
        "last5": "2-.",
        "tissue": "69/8",
        "rank": 6,
        "verdict": "Last: 15 Nov 26 PUN 1200M 2/14 beaten 2.25 at 11/4 off ?, 56kg. 21 days out. HCP 26. Latest work 01 Dec MUM: Cornucopia (Vivek G) 1-21 1000/1-06, 800/52, 600/39 Worked well",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Maiden, 2/14 beaten 2.25 vs QUEEN'S COVENANT.",
        "form": [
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
          },
          {
            "date": "28 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-3)",
            "note": "Golden Gun (S.J.Sunil), Cornucopia (Yash), 57 600 42, Pair level"
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 9,
        "name": "FLOYD",
        "age": "6y b g",
        "pedigree": "Quasar - Artus",
        "trainer": "Vijay Kasbekar",
        "jockey": "S J Sunil",
        "wt": "54.0",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "32 / 30",
        "last5": "6-5-11-7-8-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 15 Nov 26 PUN 1200M 8/11 beaten 11.5 at 20 off 32, 55kg. 21 days out. HCP 9. Latest work 02 Dec MUM: Floyd (S.J. Sunil) 53 Easy",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Class 4, 8/11 beaten 11.5 vs RULES.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "11",
            "beaten": "11.5L",
            "wt": "55",
            "odds": "20",
            "winner": "RULES"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "7",
            "field": "10",
            "beaten": "7.5L",
            "wt": "56",
            "odds": "20",
            "winner": "APPALACHIAN"
          },
          {
            "date": "10 Oct 26",
            "venue": "PUN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "11",
            "field": "12",
            "beaten": "7.75L",
            "wt": "56.5",
            "odds": "20",
            "winner": "YINSIRUK"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "11",
            "beaten": "6.5L",
            "wt": "56.5",
            "odds": "15",
            "winner": "RIZZ"
          }
        ],
        "work": [
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-7)",
            "note": "Floyd (S.J. Sunil) 53 Easy"
          },
          {
            "date": "03 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Floyd (S.J.Sunil), Adonis (Gore), 52 600 39, Former finished 4Ls ahead."
          },
          {
            "date": "16 Aug",
            "venue": "PUN",
            "clock": "1400m inner sand (-9)",
            "note": "Mansa Musa (T.S.Jodha), Floyd (Vinod), 1-36 1200 1-21, 1000 1-06, 800 52, 600 39, Former moved nicely & finished 3Ls ahead."
          },
          {
            "date": "08 Aug",
            "venue": "PUN",
            "clock": "1000m inner sand (-9)",
            "note": "Nebula (T.S.Jodha), Floyd (Vinod), 1-06 800 51, 600 38, Pair shaped well."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 4,
        "name": "LATIOS",
        "age": "3y b f",
        "pedigree": "Top Class(USA) - Agrami",
        "trainer": "Aman Hussain",
        "jockey": "S G Prasad",
        "wt": "54.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "32 / 30",
        "last5": "13-8-9-5-15-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 15 Nov 26 PUN 1600M 15/15 beaten 14.25 at 20 off 32, 54kg. 21 days out. HCP -9. Latest work 28 Sep PUN: Latios (Prasad) 54 600 39, Handy.",
        "similar": "Nearest trip: 15 Nov 26 PUN 1600M Class 4, 15/15 beaten 14.25 vs RAINBOW CONNECTION.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "15",
            "field": "15",
            "beaten": "14.25L",
            "wt": "54",
            "odds": "20",
            "winner": "RAINBOW CONNECTION"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "7",
            "beaten": "11L",
            "wt": "56",
            "odds": "20",
            "winner": "CAVIAR QUEEN"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "9",
            "field": "10",
            "beaten": "14.25L",
            "wt": "56",
            "odds": "15",
            "winner": "ENSKY"
          },
          {
            "date": "24 Jul 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "12",
            "beaten": "12.5L",
            "wt": "56",
            "odds": "8",
            "winner": "MINARI"
          }
        ],
        "work": [
          {
            "date": "28 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Latios (Prasad) 54 600 39, Handy."
          },
          {
            "date": "10 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Latios (Prasad), Chakar View (App), 51 600 37, Former started 3Ls behind & moved well to finished level."
          },
          {
            "date": "21 Jul",
            "venue": "PUN",
            "clock": "600m inner sand (-7)",
            "note": "Latios (Prasad) 38 Easy."
          },
          {
            "date": "17 Jul",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Latios (Prasad) 52 600 39, Urged."
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 10,
        "name": "DAVID",
        "age": "3y b c",
        "pedigree": "Knotty Ash - Glorious Hymn",
        "trainer": "Adhiraj S Jodha",
        "jockey": "A Sandesh",
        "wt": "53.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "29 / 29",
        "last5": "8-3-4-8-4-.",
        "tissue": "77/10",
        "rank": 5,
        "verdict": "Last: 31 Oct 26 PUN 1400M 4/14 beaten 0 at 12 off 27, 56kg. 36 days out. HCP 27. Latest work 29 Nov MUM: Lotus (Sandesh), David (Ramswarup), 1-10 600/41 Pair moved together",
        "similar": "Nearest trip: 31 Oct 26 PUN 1400M Maiden, 4/14 beaten 0 vs MYRINA.",
        "form": [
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
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "3",
            "field": "8",
            "beaten": "1.75L",
            "wt": "56",
            "odds": "15",
            "winner": "REAL GOLD"
          }
        ],
        "work": [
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
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-7)",
            "note": "Sir Churchill (Ajinkya), David (Dashrath), 1-08 800 53, 600 40, Former finished a length ahead."
          },
          {
            "date": "03 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-3)",
            "note": "David (Md Akram) 57 600 42, Easy."
          }
        ]
      },
      {
        "cloth": 10,
        "draw": 6,
        "name": "MINISTRY OF TIME",
        "age": "4y b f",
        "pedigree": "Moonlight Magic(GB) - Askeria(IRE)",
        "trainer": "Aman Hussain",
        "jockey": "D R Shubham",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "29 / 27",
        "last5": "5-6-8-8-8-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 31 Oct 26 PUN 1200M 8/10 beaten 9.25 at 20 off 27, 52.5kg. 36 days out. HCP 4. Latest work 30 Nov MUM: Ministry Of Time (Shubham), Queen Of Dreams (Prasad), 1-07 800/53, 600/40 Level jump, former finished 2ls ahead",
        "similar": "Nearest trip: 31 Oct 26 PUN 1200M Class 4, 8/10 beaten 9.25 vs APPALACHIAN.",
        "form": [
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "10",
            "beaten": "9.25L",
            "wt": "52.5",
            "odds": "20",
            "winner": "APPALACHIAN"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "8",
            "field": "10",
            "beaten": "14L",
            "wt": "53.5",
            "odds": "20",
            "winner": "MARIUS"
          },
          {
            "date": "20 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "11",
            "beaten": "11.25L",
            "wt": "54",
            "odds": "20",
            "winner": "RIZZ"
          },
          {
            "date": "29 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "6",
            "field": "14",
            "beaten": "6.5L",
            "wt": "55",
            "odds": "15",
            "winner": "ESTEBAN"
          }
        ],
        "work": [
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
            "date": "07 Oct",
            "venue": "PUN",
            "clock": "600m inner sand (-4)",
            "note": "Ministry Of Time (Shubham) 41 Unextended."
          },
          {
            "date": "15 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-24)",
            "note": "Queen Caroline (Shubham), Ministry Of Time (app), 51 600 38, Former finished 2Ls ahead."
          }
        ]
      }
    ]
  },
  {
    "no": 7,
    "official": 14,
    "name": "The A. Hoyt Plate",
    "class": "Maiden / For Horses 3 years old only (No allowance can be claimed)",
    "dist": "1200m",
    "time": "05:00 PM",
    "purse": "₹1200000",
    "record": "17 Dec 2023 MARKET KING 58.5 Kgs 1:08.65 Secs",
    "shape": "11-runner. Maiden / For Horses 3 years old only (No allowance can be claimed)",
    "similarRace": "IndiaRace: 1. MYSTICA (3) 2. CHILTON LODGE (1) 3. PRIORITY ROAD (8). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win MYSTICA (3).",
    "irPick": "1. MYSTICA (3) 2. CHILTON LODGE (1) 3. PRIORITY ROAD (8)",
    "ourPick": "MYSTICA (3)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 5,
        "name": "CHILTON LODGE",
        "age": "3y ch f",
        "pedigree": "Lope Y Fernandez(IRE) - Chilton Foliat(IRE)",
        "trainer": "Dallas Todywalla",
        "jockey": "P Trevor",
        "wt": "59.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "27 / 31",
        "last5": "2-4-6-2-.",
        "tissue": "29/5",
        "rank": 5,
        "verdict": "Last: 15 Nov 26 PUN 1200M 2/14 beaten 1.25 at 11/2 off 27, 54.5kg. 21 days out. HCP 25. Latest work 28 Nov MUM: Caradoc (N.Bhosale), Chilton Lodge (Mosin), 1-04 800/52, 600/40 Pair moved well",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Maiden, 2/14 beaten 1.25 vs STYX.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "2",
            "field": "14",
            "beaten": "1.25L",
            "wt": "54.5",
            "odds": "11/2",
            "winner": "STYX"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "6",
            "field": "8",
            "beaten": "8.5L",
            "wt": "54.5",
            "odds": "13/4",
            "winner": "MIAMI VICE"
          },
          {
            "date": "06 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "4",
            "field": "5",
            "beaten": "5.5L",
            "wt": "54.5",
            "odds": "11/4",
            "winner": "MAHOGANY"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "2",
            "field": "8",
            "beaten": "0L",
            "wt": "54.5",
            "odds": "10",
            "winner": "REMARKABLE"
          }
        ],
        "work": [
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
            "note": "Chilton Lodge (Mosin) 1-5 800 In 51 600 In 39 Pleased."
          },
          {
            "date": "24 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Chilton Lodge (N. Bhosale), Lion Heart (Shelar), 51 600 38, Former moved well & finished 5Ls ahead"
          },
          {
            "date": "28 Sep",
            "venue": "PUN",
            "clock": "1400m inner sand (-7)",
            "note": "Chilton Lodge (Neeraj) 1-38 1200 1-23, 1000 1-08, 800 54, 600 41, Pleased."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 7,
        "name": "CASHEL KING",
        "age": "3y b g",
        "pedigree": "Fiero(JPN) - Little Treasure(FR)",
        "trainer": "Adhiraj S Jodha",
        "jockey": "R Ajinkya",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 30",
        "last5": "-",
        "tissue": "25/8",
        "rank": 2,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 30.",
        "similar": "No race form.",
        "form": [],
        "work": [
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
          },
          {
            "date": "22 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-6)",
            "note": "Nicolo (Ramswarup), Cashel King (Neeraj), 1-09 800/53, 600/40, pair moved together."
          },
          {
            "date": "11 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-3)",
            "note": "Shimmer (Md.Akram), Cashel King (Ramswarup), 57 600 43, Pair level."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 3,
        "name": "MYSTICA",
        "age": "3y dkb f",
        "pedigree": "Leitir Mor(IRE) - Mystic Romance",
        "trainer": "Dallas Todywalla",
        "jockey": "Sam James",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "29 / 30",
        "last5": "2-9-5-3-2-.",
        "tissue": "11/4",
        "rank": 1,
        "verdict": "Last: 31 Oct 26 PUN 1400M 2/14 beaten 0 at 9/2 off 31, 54.5kg. 36 days out. HCP 31. Latest work 28 Nov MUM: Menorca (Mosin), Mystica (N.Bhosale), 1-05 800/51, 600/38 Pair moved nicely",
        "similar": "Nearest trip: 31 Oct 26 PUN 1400M Maiden, 2/14 beaten 0 vs MYRINA.",
        "form": [
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "2",
            "field": "14",
            "beaten": "0L",
            "wt": "54.5",
            "odds": "9/2",
            "winner": "MYRINA"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "3",
            "field": "7",
            "beaten": "4.75L",
            "wt": "53.5",
            "odds": "11/4",
            "winner": "CAVIAR QUEEN"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "5",
            "field": "11",
            "beaten": "7L",
            "wt": "51.5",
            "odds": "20",
            "winner": "ZAYYAN"
          },
          {
            "date": "15 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "9",
            "field": "11",
            "beaten": "8.25L",
            "wt": "55.5",
            "odds": "11/2",
            "winner": "RAMBO"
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
            "date": "24 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Mystica (Mosin) 1-05 800 52, 600 40, Urged"
          },
          {
            "date": "17 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-9)",
            "note": "Mystica (Gore) 1-21 1000 1-07, 800 53, 600 41, Urged."
          },
          {
            "date": "24 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Mystica (Mosin) 1-05 800 51, 600 39, Moved nicely."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 11,
        "name": "WYOMING",
        "age": "3y ch c",
        "pedigree": "Planetaire(GB) - Allsettogo",
        "trainer": "Nazak Chenoy",
        "jockey": "T S Jodha",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 30",
        "last5": "5-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 21 Mar 26 MUM 1200M 5/10 beaten 16.5 at 20 off ?, 56kg. 260 days out. HCP -3. Latest work 30 Nov MUM: Wyoming (C.S. Jodha), Nashville (T.S. Jodha), 1-20 1000/1-05, 800/50, 600/35 Pair moved freely",
        "similar": "Nearest trip: 21 Mar 26 MUM 1200M Maiden, 5/10 beaten 16.5 vs ORGANISED CHAOS.",
        "form": [
          {
            "date": "21 Mar 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "5",
            "field": "10",
            "beaten": "16.5L",
            "wt": "56",
            "odds": "20",
            "winner": "ORGANISED CHAOS"
          }
        ],
        "work": [
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "1200m outer sand (-10)",
            "note": "Wyoming (C.S. Jodha), Nashville (T.S. Jodha), 1-20 1000/1-05, 800/50, 600/35 Pair moved freely"
          },
          {
            "date": "15 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-3)",
            "note": "Wyoming (T.S.Jodha), Liam (Omkar), 57 600/42 Former started 2ls behind & finished a length ahead"
          },
          {
            "date": "13 Nov",
            "venue": "PUN",
            "clock": "800m inner sand (-8)",
            "note": "Bayridge (Omkar), Wyoming (T.S.Jodha), 52 600 In 38 Latter pushed & finished level."
          },
          {
            "date": "11 Nov",
            "venue": "PUN",
            "clock": "600m inner sand (-3)",
            "note": "Bayridge (T.S.Jodha), Wyoming (Omkar), 42 Pair easy."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 4,
        "name": "FLIP THAT SWITCH",
        "age": "3y b f",
        "pedigree": "Desert God - Ikigai",
        "trainer": "Nirad Karanjawala",
        "jockey": "K Nazil",
        "wt": "57.0",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 27",
        "last5": "12-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 15 Nov 26 PUN 1200M 12/14 beaten 16.25 at 20 off ?, 54.5kg. 21 days out. HCP -2. Latest work 02 Dec MUM: Flip That Switch (RB) 49 600/36 Speedy display",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Maiden, 12/14 beaten 16.25 vs STYX.",
        "form": [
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
        "cloth": 6,
        "draw": 6,
        "name": "GOLD CLASSIC",
        "age": "3y b f",
        "pedigree": "Sanus Per Aquam(IRE) - Angel Child",
        "trainer": "Aman Hussain",
        "jockey": "Akshay Gaikwad",
        "wt": "57.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 27",
        "last5": "-",
        "tissue": "23/5",
        "rank": 3,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 27.",
        "similar": "No race form.",
        "form": [],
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
        "cloth": 7,
        "draw": 8,
        "name": "JUMANAH",
        "age": "3y b f",
        "pedigree": "Tasleet(GB) - Cosmogyral(IRE)",
        "trainer": "Adhiraj S Jodha",
        "jockey": "P P Dhebe",
        "wt": "57.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "27 / 27",
        "last5": "9-6-3-3-.",
        "tissue": "239/10",
        "rank": 7,
        "verdict": "Last: 05 Nov 26 PUN 1400M 3/14 beaten 3.75 at 8 off 27, 52.5kg. 31 days out. HCP 12. Latest work 03 Dec MUM: Jumanah (Mustakim), Lucinda (Sam James), 1-11 800/56, 600/41 Pair moved together",
        "similar": "Nearest trip: 05 Nov 26 PUN 1400M Class 4, 3/14 beaten 3.75 vs TOUCH OF MYSTIC.",
        "form": [
          {
            "date": "05 Nov 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "3",
            "field": "14",
            "beaten": "3.75L",
            "wt": "52.5",
            "odds": "8",
            "winner": "TOUCH OF MYSTIC"
          },
          {
            "date": "18 Oct 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "3",
            "field": "7",
            "beaten": "3L",
            "wt": "54.5",
            "odds": "10",
            "winner": "MUQADDAR"
          },
          {
            "date": "21 Mar 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "6",
            "field": "8",
            "beaten": "14.25L",
            "wt": "54.5",
            "odds": "20",
            "winner": "BEAST MODE"
          },
          {
            "date": "22 Feb 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "9",
            "field": "10",
            "beaten": "20.25L",
            "wt": "54.5",
            "odds": "18",
            "winner": "MINARI"
          }
        ],
        "work": [
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-4)",
            "note": "Jumanah (Mustakim), Lucinda (Sam James), 1-11 800/56, 600/41 Pair moved together"
          },
          {
            "date": "18 Nov",
            "venue": "PUN",
            "clock": "1200m inner sand (-9)",
            "note": "Jumanah (Shekhawat), Avener (Ramswarup), 1-21 1000/1-06, 800/51, 600/38 Pair moved nicely"
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Jumanah (Dashrath), Santana Row (Santosh G), 55 600 41, Former finished a length ahead."
          },
          {
            "date": "22 Sep",
            "venue": "PUN",
            "clock": "800m inner sand (-9)",
            "note": "Jumanah (Dashrath), Vermeer (Shekhawat), 51 600 38, Former moved well & finished 2Ls ahead."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 10,
        "name": "PRIORITY ROAD",
        "age": "3y dkb f",
        "pedigree": "Excellent Art(GB) - First And Only One",
        "trainer": "P S Chouhan",
        "jockey": "A Sandesh",
        "wt": "57.0",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "0 / 27",
        "last5": "8-.",
        "tissue": "127/10",
        "rank": 6,
        "verdict": "Last: 31 Oct 26 PUN 1400M 8/14 beaten 5 at 16/10 off ?, 54.5kg. 36 days out. HCP 18. Latest work 04 Dec MUM: Priority Road (Kaviraj) 56 600/41 Easy",
        "similar": "Nearest trip: 31 Oct 26 PUN 1400M Maiden, 8/14 beaten 5 vs MYRINA.",
        "form": [
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "8",
            "field": "14",
            "beaten": "5L",
            "wt": "54.5",
            "odds": "16/10",
            "winner": "MYRINA"
          }
        ],
        "work": [
          {
            "date": "04 Dec",
            "venue": "MUM",
            "clock": "800m inner sand (-4)",
            "note": "Priority Road (Kaviraj) 56 600/41 Easy"
          },
          {
            "date": "30 Nov",
            "venue": "MUM",
            "clock": "1000m inner sand (-12)",
            "note": "Admirable (Bhawani), Priority Road (Kaviraj), 1-03 800/48, 600/36 Pair moved impressively"
          },
          {
            "date": "25 Oct",
            "venue": "PUN",
            "clock": "1000m inner sand (-10)",
            "note": "Priority Road (Kaviraj), Funny Bunny (Kamble), 1-05 800 50, 600 37, Pair moved fluently & finished level"
          },
          {
            "date": "19 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-11)",
            "note": "Priority Road (N.B.Kuldeep), Azaadi (Shrikant), 49 600 36, Latter started 2Ls behind & finished level, pair to note."
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 9,
        "name": "VALLE'E DELA LOIRE",
        "age": "3y b f",
        "pedigree": "Moonlight Magic(GB) - Hidden Valley(GB)",
        "trainer": "P Shroff",
        "jockey": "Neeraj Rawal",
        "wt": "57.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 27",
        "last5": "-",
        "tissue": "23/5",
        "rank": 4,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 27.",
        "similar": "No race form.",
        "form": [],
        "work": [
          {
            "date": "03 Dec",
            "venue": "MUM",
            "clock": "1000m inner sand (-8)",
            "note": "Cosmology (Siddharth), Valle'e Dela Loire (Neeraj), 1-07 800/52, 600/39 Former moved well"
          },
          {
            "date": "02 Dec",
            "venue": "MUM",
            "clock": "1200m inner sand (-5)",
            "note": "Valle'e Dela Loire (Neeraj), Zanele (Yash), 1-25 1000/1-10, 800/55, 600/41 Pair level"
          },
          {
            "date": "06 Nov",
            "venue": "PUN",
            "clock": "1000m gate practice (-4)",
            "note": "Money Spinner (Kirtish), Valle'e Dela Loire (Neeraj), 1-11 800 In 56 600 In 42 Level jump, former finished 3ls ahead."
          }
        ]
      },
      {
        "cloth": 10,
        "draw": 1,
        "name": "WHISPERING ANGEL",
        "age": "3y b f",
        "pedigree": "Kingda Ka(AUS) - Clymene",
        "trainer": "Shazaan Shah",
        "jockey": "Vivek G",
        "wt": "57.0",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 27",
        "last5": "6-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 15 Nov 26 PUN 1200M 6/14 beaten 10.25 at 12 off ?, 54.5kg. 21 days out. HCP 10. Latest work 03 Dec MUM: Whispering Angel (Vivek G) 39 Moved freely",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Maiden, 6/14 beaten 10.25 vs QUEEN'S COVENANT.",
        "form": [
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
          },
          {
            "date": "07 Nov",
            "venue": "PUN",
            "clock": "1000m inner sand (-11)",
            "note": "Golden Hues (Aditya), Whispering Angel (Zeeshan), 1-4 800 In 50 600 In 37 Pair moved fluently."
          }
        ]
      },
      {
        "cloth": 11,
        "draw": 2,
        "name": "TEMPEST",
        "age": "3y b f",
        "pedigree": "Dali(USA) - Lucy In The Sky",
        "trainer": "Shazaan Shah",
        "jockey": "H Zeeshan",
        "wt": "53.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "22 / 20",
        "last5": "5-5-7-5-5-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 15 Nov 26 PUN 1200M 5/14 beaten 9 at 12 off 22, 54.5kg. 21 days out. HCP 4. Latest work 07 Oct PUN: Tempest (Aditya) 55 600 40, Easy.",
        "similar": "Nearest trip: 15 Nov 26 PUN 1200M Maiden, 5/14 beaten 9 vs QUEEN'S COVENANT.",
        "form": [
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "5",
            "field": "14",
            "beaten": "9L",
            "wt": "54.5",
            "odds": "12",
            "winner": "QUEEN'S COVENANT"
          },
          {
            "date": "11 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "5",
            "field": "8",
            "beaten": "5.75L",
            "wt": "54.5",
            "odds": "20",
            "winner": "MIAMI VICE"
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "7",
            "field": "11",
            "beaten": "10.75L",
            "wt": "51.5",
            "odds": "20",
            "winner": "ZAYYAN"
          },
          {
            "date": "15 Aug 26",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "10",
            "beaten": "6L",
            "wt": "51",
            "odds": "12",
            "winner": "STORM MAJESTY"
          }
        ],
        "work": [
          {
            "date": "07 Oct",
            "venue": "PUN",
            "clock": "800m inner sand (-5)",
            "note": "Tempest (Aditya) 55 600 40, Easy."
          },
          {
            "date": "03 Oct",
            "venue": "PUN",
            "clock": "1200m inner sand (-7)",
            "note": "Dedication (Mosin), Tempest (Aditya), 1-23 1000 1-07, 800 52, 600 39, Former finished a length ahead."
          },
          {
            "date": "05 Sep",
            "venue": "PUN",
            "clock": "1000m inner sand (-8)",
            "note": "Tempest (Aditya), Rogue (Zeeshan), 1-07 800 52, 600 38, Pair moved well."
          },
          {
            "date": "11 Aug",
            "venue": "PUN",
            "clock": "800m inner sand (-6)",
            "note": "Tempest (Aditya) 54 600 41, Easy."
          }
        ]
      }
    ]
  }
];

export const SHEET: SheetMeeting = {
  "banner": "RWITC MUMBAI",
  "title": "HANDICAP ANALYSIS & FORM RATING (LTO)",
  "when": "06-12-2026 - MUM - SUNDAY - 7 CARD",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 06 Dec 26.",
  "note": "BNC RTG is the last published official mark. LTO and HCP use the Indian kg scale: 2 rating points = 1 kg, 1 length ≈ 0.17s, and 1 length = 1 kg at 1200m (scale factor = dist/1200). A beaten horse is mark-ran-off minus that kg-behind times 2. Last-run kg vs the class average (55 kg, or 53 kg in Class 5) is also scaled by dist/1200; maidens skip that so 56 vs 54.5 set-weights are not mixed in. HCP is that last-start figure plus 2 points per kg apprentice claim. Official allotted kg is Base + (Rating − topweight Rating)/2, capped 47–62 kg. Green HCP is well-in versus that allotted weight, red is well-out. First starters and runs beaten 20L+ show ###. Speed RTG is last winning time plus beaten lengths, per 200m (lower is faster). Tissue is a 120% book, not official odds.",
  "races": [
    {
      "no": 1,
      "official": 8,
      "name": "The Splendid Role Plate",
      "class": "Class 5 / Horses Rated 1 to 26",
      "dist": "1600m",
      "distM": 1600,
      "time": "02:00 PM",
      "timeCode": "2.00",
      "code": "16mC5",
      "field": 6,
      "runners": [
        {
          "cloth": 1,
          "draw": 3,
          "name": "MARATHA ADMIRAL",
          "filly": false,
          "trainer": "M K Jadhav",
          "jockey": "N S Parmar",
          "age": "5y dkb g",
          "wt": 59,
          "al": "",
          "bnc": 25,
          "rtgCh": -2,
          "l2": {
            "days": 77,
            "card": "97",
            "pos": 6,
            "odds": "20",
            "btl": 8,
            "lto": 9,
            "distM": 1200,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 53
          },
          "l1": {
            "days": 21,
            "card": "159",
            "pos": 5,
            "odds": "20",
            "btl": 5,
            "lto": 12,
            "distM": 1200,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 52.5
          },
          "nty": 1.6,
          "open": null,
          "tissue": "12/5",
          "rank": 2,
          "speed": 11.83,
          "track": 70,
          "distDelta": -400,
          "wtDelta": 6.5,
          "cls": "Class 4",
          "hcp": 12,
          "dp": 3,
          "days": 21,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 5,
          "name": "DEAVLINE",
          "filly": true,
          "trainer": "Dallas Todywalla",
          "jockey": "Haridas Gore",
          "age": "3y ch f",
          "wt": 57.5,
          "al": "",
          "bnc": 22,
          "rtgCh": -2,
          "l2": {
            "days": 113,
            "card": "36",
            "pos": 5,
            "odds": "20",
            "btl": 22.5,
            "lto": "###",
            "distM": 2000,
            "rtg": 26,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 77,
            "card": "95",
            "pos": 10,
            "odds": "20",
            "btl": 21,
            "lto": "###",
            "distM": 1400,
            "rtg": 24,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": 8,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 13.33,
          "track": 70,
          "distDelta": -200,
          "wtDelta": 3,
          "cls": "Maiden",
          "hcp": null,
          "dp": 11,
          "days": 77,
          "tone": "plain",
          "hcpKg": null
        },
        {
          "cloth": 3,
          "draw": 4,
          "name": "LUMINOSITY",
          "filly": false,
          "trainer": "Nirad Karanjawala",
          "jockey": "P Vinod",
          "age": "10y b g",
          "wt": 55,
          "al": "",
          "bnc": 17,
          "rtgCh": 0,
          "l2": {
            "days": 65,
            "card": "107",
            "pos": 8,
            "odds": "5/2",
            "btl": 7.25,
            "lto": 16,
            "distM": 1400,
            "rtg": 20,
            "cls": "Class 5",
            "wt": 58.5
          },
          "l1": {
            "days": 45,
            "card": "138",
            "pos": 4,
            "odds": "20",
            "btl": 3.5,
            "lto": 15,
            "distM": 1000,
            "rtg": 17,
            "cls": "Class 5",
            "wt": 55.5
          },
          "nty": 6,
          "open": null,
          "tissue": "3/2",
          "rank": 1,
          "speed": 12.08,
          "track": 70,
          "distDelta": -600,
          "wtDelta": -0.5,
          "cls": "Class 5",
          "hcp": 15,
          "dp": 6,
          "days": 45,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 2,
          "name": "OKINAYUME",
          "filly": false,
          "trainer": "Subhag Singh",
          "jockey": "Neeraj Rawal",
          "age": "5y b g",
          "wt": 55,
          "al": "",
          "bnc": 17,
          "rtgCh": 1,
          "l2": {
            "days": 49,
            "card": "129",
            "pos": 2,
            "odds": "20",
            "btl": 2.75,
            "lto": 13,
            "distM": 1600,
            "rtg": 15,
            "cls": "Class 5",
            "wt": 55
          },
          "l1": {
            "days": 31,
            "card": "151",
            "pos": 2,
            "odds": "5/2",
            "btl": 5.75,
            "lto": 11,
            "distM": 1600,
            "rtg": 16,
            "cls": "Class 5",
            "wt": 57
          },
          "nty": 1.2,
          "open": null,
          "tissue": "11/4",
          "rank": 3,
          "speed": 12.75,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -2,
          "cls": "Class 5",
          "hcp": 11,
          "dp": 4,
          "days": 31,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 1,
          "name": "SOUTH BEACH",
          "filly": true,
          "trainer": "M K Jadhav",
          "jockey": "S J Sunil",
          "age": "4y ch f",
          "wt": 53.5,
          "al": "",
          "bnc": 14,
          "rtgCh": -2,
          "l2": {
            "days": 113,
            "card": "34",
            "pos": 4,
            "odds": "20",
            "btl": 0.75,
            "lto": 22,
            "distM": 1200,
            "rtg": 17,
            "cls": "Class 5",
            "wt": 56
          },
          "l1": {
            "days": 77,
            "card": "98",
            "pos": 7,
            "odds": "18/10",
            "btl": 16,
            "lto": -13,
            "distM": 1400,
            "rtg": 16,
            "cls": "Class 5",
            "wt": 56.5
          },
          "nty": 4.5,
          "open": null,
          "tissue": "24/1",
          "rank": 5,
          "speed": 13.28,
          "track": 70,
          "distDelta": -200,
          "wtDelta": -3,
          "cls": "Class 5",
          "hcp": -13,
          "dp": 11,
          "days": 77,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 6,
          "name": "SUSSING",
          "filly": true,
          "trainer": "Nirad Karanjawala",
          "jockey": "K Nazil",
          "age": "9y b m",
          "wt": 52.5,
          "al": "",
          "bnc": 12,
          "rtgCh": 1,
          "l2": {
            "days": 91,
            "card": "66",
            "pos": 6,
            "odds": "15",
            "btl": 3.25,
            "lto": 10,
            "distM": 1000,
            "rtg": 13,
            "cls": "Class 5",
            "wt": 54.5
          },
          "l1": {
            "days": 45,
            "card": "142",
            "pos": 2,
            "odds": "11/2",
            "btl": 0,
            "lto": 9,
            "distM": 1200,
            "rtg": 11,
            "cls": "Class 5",
            "wt": 52
          },
          "nty": 6,
          "open": null,
          "tissue": "18/5",
          "rank": 4,
          "speed": 11.8,
          "track": 70,
          "distDelta": -400,
          "wtDelta": 0.5,
          "cls": "Class 5",
          "hcp": 9,
          "dp": 6,
          "days": 45,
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
          6
        ],
        "hcpRtg": [
          3,
          1,
          4,
          6
        ],
        "speed": [
          6,
          1,
          3,
          4
        ]
      }
    },
    {
      "no": 2,
      "official": 9,
      "name": "The M. D. Mehta Cup",
      "class": "Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
      "dist": "1600m",
      "distM": 1600,
      "time": "02:30 PM",
      "timeCode": "2.30",
      "code": "16mC3",
      "field": 6,
      "runners": [
        {
          "cloth": 1,
          "draw": 3,
          "name": "BUBBLY BOY",
          "filly": false,
          "trainer": "Vijay Kasbekar",
          "jockey": "S J Sunil",
          "age": "6y dkb g",
          "wt": 59.5,
          "al": "",
          "bnc": 63,
          "rtgCh": -2,
          "l2": {
            "days": 56,
            "card": "127",
            "pos": 6,
            "odds": "20",
            "btl": 13,
            "lto": 33,
            "distM": 1400,
            "rtg": 67,
            "cls": "Class 2",
            "wt": 53.5
          },
          "l1": {
            "days": 31,
            "card": "152",
            "pos": 4,
            "odds": "20",
            "btl": 6.25,
            "lto": 45,
            "distM": 1400,
            "rtg": 65,
            "cls": "Class 2",
            "wt": 52.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/5",
          "rank": 2,
          "speed": 12.41,
          "track": 70,
          "distDelta": -200,
          "wtDelta": 7,
          "cls": "Class 2",
          "hcp": 45,
          "dp": 4,
          "days": 31,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 2,
          "name": "EMPEROR RODERIC",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "Aditya Waydande",
          "age": "7y b g",
          "wt": 57.5,
          "al": "1.5",
          "bnc": 59,
          "rtgCh": 0,
          "l2": {
            "days": 70,
            "card": "99",
            "pos": 3,
            "odds": "9/4",
            "btl": 5.5,
            "lto": 38,
            "distM": 1200,
            "rtg": 60,
            "cls": "Class 2",
            "wt": 49.5
          },
          "l1": {
            "days": 57,
            "card": "116",
            "pos": 6,
            "odds": "20",
            "btl": 23.25,
            "lto": "###",
            "distM": 1600,
            "rtg": 59,
            "cls": "Class 3",
            "wt": 58.5
          },
          "nty": null,
          "open": null,
          "tissue": "61/8",
          "rank": 4,
          "speed": 13.08,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -1,
          "cls": "Class 3",
          "hcp": 41,
          "dp": 8,
          "days": 57,
          "tone": "plain",
          "hcpKg": -1.5
        },
        {
          "cloth": 3,
          "draw": 6,
          "name": "MANWAR",
          "filly": false,
          "trainer": "P S Chouhan",
          "jockey": "Bhawani Singh",
          "age": "4y b g",
          "wt": 57.5,
          "al": "",
          "bnc": 59,
          "rtgCh": 2,
          "l2": {
            "days": 106,
            "card": "51",
            "pos": 3,
            "odds": "8/10",
            "btl": 3,
            "lto": 55,
            "distM": 2000,
            "rtg": 57,
            "cls": "Class 3",
            "wt": 57.5
          },
          "l1": {
            "days": 85,
            "card": "74",
            "pos": 2,
            "odds": "11/2",
            "btl": 7.25,
            "lto": 37,
            "distM": 1800,
            "rtg": 57,
            "cls": "Class 3",
            "wt": 55.5
          },
          "nty": 7,
          "open": null,
          "tissue": "95/8",
          "rank": 5,
          "speed": 12.6,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 2,
          "cls": "Class 3",
          "hcp": 37,
          "dp": 12,
          "days": 85,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 4,
          "name": "DIEGO GARCIA",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "A Sandesh",
          "age": "4y b g",
          "wt": 57,
          "al": "",
          "bnc": 58,
          "rtgCh": 13,
          "l2": {
            "days": 49,
            "card": "135",
            "pos": 2,
            "odds": "6",
            "btl": 3.75,
            "lto": 31,
            "distM": 1400,
            "rtg": 46,
            "cls": "Class 3",
            "wt": 52.5
          },
          "l1": {
            "days": 36,
            "card": "149",
            "pos": 1,
            "odds": "9/2",
            "btl": 0,
            "lto": 58,
            "distM": 1600,
            "rtg": 49,
            "cls": "Class 3",
            "wt": 53.5
          },
          "nty": 3,
          "open": null,
          "tissue": "3/5",
          "rank": 1,
          "speed": 12.55,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 3.5,
          "cls": "Class 3",
          "hcp": 58,
          "dp": 5,
          "days": 36,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 1,
          "name": "BUCKINGHAM",
          "filly": false,
          "trainer": "P Shroff",
          "jockey": "P Trevor",
          "age": "3y b c",
          "wt": 54.5,
          "al": "",
          "bnc": 53,
          "rtgCh": 0,
          "l2": {
            "days": 287,
            "card": "126",
            "pos": 3,
            "odds": "92/100",
            "btl": 2.25,
            "lto": 87,
            "distM": 1400,
            "rtg": null,
            "cls": "Term Race",
            "wt": 56
          },
          "l1": {
            "days": 189,
            "card": "65",
            "pos": 3,
            "odds": "18/10",
            "btl": 10.5,
            "lto": 26,
            "distM": 1400,
            "rtg": 53,
            "cls": "Term Race",
            "wt": 54
          },
          "nty": 0.7,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 13.05,
          "track": 70,
          "distDelta": -200,
          "wtDelta": 0.5,
          "cls": "Term Race",
          "hcp": 26,
          "dp": 27,
          "days": 189,
          "tone": "risk",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 5,
          "name": "DEDICATION",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "Vivek G",
          "age": "4y b g",
          "wt": 54,
          "al": "",
          "bnc": 52,
          "rtgCh": 2,
          "l2": {
            "days": 77,
            "card": "93",
            "pos": 2,
            "odds": "3",
            "btl": 0,
            "lto": 45,
            "distM": 1400,
            "rtg": 50,
            "cls": "Class 3",
            "wt": 53
          },
          "l1": {
            "days": 57,
            "card": "116",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1600,
            "rtg": 52,
            "cls": "Class 3",
            "wt": 55
          },
          "nty": 3.5,
          "open": null,
          "tissue": "24/5",
          "rank": 3,
          "speed": null,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -1,
          "cls": "Class 3",
          "hcp": 45,
          "dp": 8,
          "days": 57,
          "tone": "pick",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 4,
        "plc": 1,
        "upset": 6,
        "lto": [
          4,
          1,
          3,
          5
        ],
        "hcpRtg": [
          4,
          1,
          6,
          2
        ],
        "speed": [
          1,
          4,
          3,
          5
        ]
      }
    },
    {
      "no": 3,
      "official": 10,
      "name": "The Kheem Singh Salver",
      "class": "Class 2 / Horses Rated 60 to 86 (40 to 59 eligible)",
      "dist": "1400m",
      "distM": 1400,
      "time": "03:00 PM",
      "timeCode": "3.00",
      "code": "14mC2",
      "field": 6,
      "runners": [
        {
          "cloth": 1,
          "draw": 6,
          "name": "JAANDAAR",
          "filly": false,
          "trainer": "P Shroff",
          "jockey": "Vivek G",
          "age": "3y b c",
          "wt": 60.5,
          "al": "",
          "bnc": 83,
          "rtgCh": 5,
          "l2": {
            "days": 84,
            "card": "87",
            "pos": 1,
            "odds": "90/10",
            "btl": 0,
            "lto": 69,
            "distM": 1600,
            "rtg": 69,
            "cls": "Term Race",
            "wt": 58
          },
          "l1": {
            "days": 56,
            "card": "126",
            "pos": 1,
            "odds": "13/10",
            "btl": 0,
            "lto": 83,
            "distM": 2000,
            "rtg": 78,
            "cls": "Term Race",
            "wt": 56
          },
          "nty": 0.2,
          "open": null,
          "tissue": "9/4",
          "rank": 3,
          "speed": 12.25,
          "track": 70,
          "distDelta": 600,
          "wtDelta": 4.5,
          "cls": "Term Race",
          "hcp": 83,
          "dp": 8,
          "days": 56,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 5,
          "name": "BISHOP",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "S Siddharth",
          "age": "4y b f",
          "wt": 58,
          "al": "3.5",
          "bnc": 78,
          "rtgCh": 0,
          "l2": {
            "days": 56,
            "card": "127",
            "pos": 1,
            "odds": "8",
            "btl": 0,
            "lto": 70,
            "distM": 1400,
            "rtg": 70,
            "cls": "Class 2",
            "wt": 55
          },
          "l1": {
            "days": 31,
            "card": "152",
            "pos": 3,
            "odds": "13/4",
            "btl": 4,
            "lto": 78,
            "distM": 1400,
            "rtg": 78,
            "cls": "Class 2",
            "wt": 59
          },
          "nty": 8,
          "open": null,
          "tissue": "13/8",
          "rank": 2,
          "speed": 12.3,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -1,
          "cls": "Class 2",
          "hcp": 85,
          "dp": 4,
          "days": 31,
          "tone": "pick",
          "hcpKg": -3.5
        },
        {
          "cloth": 3,
          "draw": 1,
          "name": "THUNDERING PHOENIX",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "P Trevor",
          "age": "5y b h",
          "wt": 58,
          "al": "",
          "bnc": 78,
          "rtgCh": 0,
          "l2": {
            "days": 106,
            "card": "53",
            "pos": 5,
            "odds": "13/2",
            "btl": 5.25,
            "lto": 77,
            "distM": 1600,
            "rtg": 80,
            "cls": "Class 2",
            "wt": 59
          },
          "l1": {
            "days": 56,
            "card": "127",
            "pos": 7,
            "odds": "11/2",
            "btl": 16.5,
            "lto": 49,
            "distM": 1400,
            "rtg": 78,
            "cls": "Class 2",
            "wt": 59
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.71,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -1,
          "cls": "Class 2",
          "hcp": 49,
          "dp": 8,
          "days": 56,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 3,
          "name": "EARTH",
          "filly": true,
          "trainer": "Sanjay Kolse",
          "jockey": "Avinash Paswan",
          "age": "5y b m",
          "wt": 57.5,
          "al": "5",
          "bnc": 77,
          "rtgCh": 2,
          "l2": {
            "days": 56,
            "card": "127",
            "pos": 3,
            "odds": "7",
            "btl": 2.75,
            "lto": 74,
            "distM": 1400,
            "rtg": 75,
            "cls": "Class 2",
            "wt": 57.5
          },
          "l1": {
            "days": 31,
            "card": "152",
            "pos": 2,
            "odds": "8",
            "btl": 2.25,
            "lto": 76,
            "distM": 1400,
            "rtg": 75,
            "cls": "Class 2",
            "wt": 57.5
          },
          "nty": 8,
          "open": null,
          "tissue": "7/5",
          "rank": 1,
          "speed": 12.22,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 86,
          "dp": 4,
          "days": 31,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 5,
          "draw": 4,
          "name": "MINARI",
          "filly": true,
          "trainer": "Imtiaz A Sait",
          "jockey": "Neeraj Rawal",
          "age": "3y b f",
          "wt": 51.5,
          "al": "",
          "bnc": 65,
          "rtgCh": 10,
          "l2": {
            "days": 84,
            "card": "87",
            "pos": 6,
            "odds": "20",
            "btl": 16.25,
            "lto": 10,
            "distM": 1600,
            "rtg": 55,
            "cls": "Term Race",
            "wt": 54.5
          },
          "l1": {
            "days": 49,
            "card": "135",
            "pos": 1,
            "odds": null,
            "btl": 0,
            "lto": 65,
            "distM": 1400,
            "rtg": 53,
            "cls": "Class 3",
            "wt": 56
          },
          "nty": 4.5,
          "open": null,
          "tissue": "37/2",
          "rank": 4,
          "speed": 12.21,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -4.5,
          "cls": "Class 3",
          "hcp": 65,
          "dp": 7,
          "days": 49,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 2,
          "name": "EAGLE DAY",
          "filly": false,
          "trainer": "Shazaan Shah",
          "jockey": "H Zeeshan",
          "age": "5y ch h",
          "wt": 50,
          "al": "",
          "bnc": 62,
          "rtgCh": null,
          "l2": {
            "days": 319,
            "card": "80",
            "pos": 3,
            "odds": "12/10",
            "btl": 1.25,
            "lto": 45,
            "distM": 1600,
            "rtg": 62,
            "cls": "Class 2",
            "wt": 50
          },
          "l1": {
            "days": 252,
            "card": "174",
            "pos": 7,
            "odds": "8",
            "btl": 6.75,
            "lto": 60,
            "distM": 1600,
            "rtg": 63,
            "cls": "Class 3",
            "wt": 60.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.27,
          "track": 85,
          "distDelta": 200,
          "wtDelta": -10.5,
          "cls": "Class 3",
          "hcp": 60,
          "dp": 36,
          "days": 252,
          "tone": "risk",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 4,
        "plc": 2,
        "upset": 1,
        "lto": [
          1,
          2,
          4,
          5
        ],
        "hcpRtg": [
          4,
          2,
          1,
          5
        ],
        "speed": [
          5,
          4,
          1,
          6
        ]
      }
    },
    {
      "no": 4,
      "official": 11,
      "name": "The Director General Of Police Cup",
      "class": "Class 3 / Horses Rated 40 to 66 (20 to 39 eligible)",
      "dist": "1200m",
      "distM": 1200,
      "time": "03:30 PM",
      "timeCode": "3.30",
      "code": "12mC3",
      "field": 6,
      "runners": [
        {
          "cloth": 1,
          "draw": 6,
          "name": "WIND DANCER",
          "filly": true,
          "trainer": "Dallas Todywalla",
          "jockey": "A Sandesh",
          "age": "5y ch m",
          "wt": 59,
          "al": "",
          "bnc": 59,
          "rtgCh": -2,
          "l2": {
            "days": 57,
            "card": "119",
            "pos": 3,
            "odds": "8",
            "btl": 3,
            "lto": 47,
            "distM": 1000,
            "rtg": 61,
            "cls": "Class 2",
            "wt": 49.5
          },
          "l1": {
            "days": 36,
            "card": "143",
            "pos": 4,
            "odds": "9",
            "btl": 5.5,
            "lto": 39,
            "distM": 1200,
            "rtg": 61,
            "cls": "Class 2",
            "wt": 49.5
          },
          "nty": 3.5,
          "open": null,
          "tissue": "51/5",
          "rank": 4,
          "speed": 11.72,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 9.5,
          "cls": "Class 2",
          "hcp": 39,
          "dp": 5,
          "days": 36,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 2,
          "name": "AMERICAN EAGLE",
          "filly": true,
          "trainer": "Shazaan Shah",
          "jockey": "Aditya Waydande",
          "age": "4y b f",
          "wt": 56,
          "al": "1.5",
          "bnc": 53,
          "rtgCh": -2,
          "l2": {
            "days": 49,
            "card": "135",
            "pos": 6,
            "odds": "20",
            "btl": 8,
            "lto": 43,
            "distM": 1400,
            "rtg": 56,
            "cls": "Class 3",
            "wt": 57.5
          },
          "l1": {
            "days": 31,
            "card": "154",
            "pos": 6,
            "odds": "13/4",
            "btl": 3.5,
            "lto": 53,
            "distM": 1000,
            "rtg": 55,
            "cls": "Class 3",
            "wt": 57.5
          },
          "nty": null,
          "open": null,
          "tissue": "1/1",
          "rank": 1,
          "speed": 11.82,
          "track": 70,
          "distDelta": -200,
          "wtDelta": -1.5,
          "cls": "Class 3",
          "hcp": 56,
          "dp": 4,
          "days": 31,
          "tone": "pick",
          "hcpKg": -1.5
        },
        {
          "cloth": 3,
          "draw": 5,
          "name": "INVICTOR",
          "filly": false,
          "trainer": "Altamash A Ahmed",
          "jockey": "K Nazil",
          "age": "3y b c",
          "wt": 54.5,
          "al": "",
          "bnc": 50,
          "rtgCh": 0,
          "l2": {
            "days": 112,
            "card": "47",
            "pos": 5,
            "odds": "8",
            "btl": 6.75,
            "lto": 31,
            "distM": 1400,
            "rtg": 50,
            "cls": "Term Race",
            "wt": 53.5
          },
          "l1": {
            "days": 84,
            "card": "86",
            "pos": 2,
            "odds": "17/10",
            "btl": 1.75,
            "lto": 49,
            "distM": 1200,
            "rtg": 50,
            "cls": "For Horses",
            "wt": 56
          },
          "nty": 1.2,
          "open": null,
          "tissue": "25/8",
          "rank": 3,
          "speed": 11.51,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -1.5,
          "cls": "For Horses",
          "hcp": 49,
          "dp": 12,
          "days": 84,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 3,
          "name": "EASTERN MONARCH",
          "filly": false,
          "trainer": "Sanjay Kolse",
          "jockey": "Haridas Gore",
          "age": "4y b c",
          "wt": 53.5,
          "al": "",
          "bnc": 48,
          "rtgCh": -2,
          "l2": {
            "days": 126,
            "card": "21",
            "pos": 6,
            "odds": "12",
            "btl": 6.25,
            "lto": 42,
            "distM": 1000,
            "rtg": 52,
            "cls": "Class 3",
            "wt": 55.5
          },
          "l1": {
            "days": 99,
            "card": "61",
            "pos": 7,
            "odds": "20",
            "btl": 9.75,
            "lto": 35,
            "distM": 1000,
            "rtg": 50,
            "cls": "Class 3",
            "wt": 55.5
          },
          "nty": null,
          "open": null,
          "tissue": "157/10",
          "rank": 5,
          "speed": 12.15,
          "track": 70,
          "distDelta": -200,
          "wtDelta": -2,
          "cls": "Class 3",
          "hcp": 35,
          "dp": 14,
          "days": 99,
          "tone": "risk",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 4,
          "name": "AZAADI",
          "filly": true,
          "trainer": "P S Chouhan",
          "jockey": "P S Kaviraj",
          "age": "3y b f",
          "wt": 51,
          "al": "",
          "bnc": 43,
          "rtgCh": 1,
          "l2": {
            "days": 65,
            "card": "109",
            "pos": 4,
            "odds": "17/10",
            "btl": 7.5,
            "lto": 35,
            "distM": 1200,
            "rtg": 41,
            "cls": "Class 4",
            "wt": 59.5
          },
          "l1": {
            "days": 36,
            "card": "148",
            "pos": 2,
            "odds": "17/10",
            "btl": 0,
            "lto": 50,
            "distM": 1200,
            "rtg": 41,
            "cls": "Class 4",
            "wt": 59.5
          },
          "nty": 2.75,
          "open": null,
          "tissue": "27/10",
          "rank": 2,
          "speed": 11.56,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -8.5,
          "cls": "Class 4",
          "hcp": 50,
          "dp": 5,
          "days": 36,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 1,
          "name": "COSMOLOGY",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Withdrawn",
          "age": "3y gr f",
          "wt": 49.5,
          "al": "",
          "bnc": 40,
          "rtgCh": null,
          "l2": {
            "days": 358,
            "card": "49",
            "pos": 1,
            "odds": "3/2",
            "btl": 0,
            "lto": 30,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 55.5
          },
          "l1": {
            "days": 339,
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
          "nty": null,
          "open": null,
          "tissue": "155/8",
          "rank": 6,
          "speed": 12.04,
          "track": 50,
          "distDelta": 0,
          "wtDelta": -7.5,
          "cls": "For Horses",
          "hcp": 33,
          "dp": 48,
          "days": 339,
          "tone": "risk",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 2,
        "plc": 5,
        "upset": 3,
        "lto": [
          2,
          5,
          3,
          1
        ],
        "hcpRtg": [
          2,
          5,
          3,
          1
        ],
        "speed": [
          3,
          5,
          1,
          2
        ]
      }
    },
    {
      "no": 5,
      "official": 12,
      "name": "The Madras Race Club Trophy",
      "class": "Class 1 / Horses Rated 80 and upward (60 to 79 eligible)",
      "dist": "1200m",
      "distM": 1200,
      "time": "04:00 PM",
      "timeCode": "4.00",
      "code": "12mC1",
      "field": 8,
      "runners": [
        {
          "cloth": 1,
          "draw": 8,
          "name": "MARKET KING",
          "filly": false,
          "trainer": "Imtiaz A Sait",
          "jockey": "C S Jodha",
          "age": "9y b g",
          "wt": 59,
          "al": "",
          "bnc": 106,
          "rtgCh": -1,
          "l2": {
            "days": 56,
            "card": "121",
            "pos": 3,
            "odds": "12",
            "btl": 2.5,
            "lto": 115,
            "distM": 1200,
            "rtg": 106,
            "cls": "Class 1",
            "wt": 62
          },
          "l1": {
            "days": 31,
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
          "nty": null,
          "open": null,
          "tissue": "77/10",
          "rank": 2,
          "speed": 11.69,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 1",
          "hcp": 101,
          "dp": 4,
          "days": 31,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 4,
          "name": "SOCIAL BUTTERFLY",
          "filly": true,
          "trainer": "Dallas Todywalla",
          "jockey": "A Sandesh",
          "age": "4y b f",
          "wt": 59,
          "al": "",
          "bnc": 106,
          "rtgCh": -2,
          "l2": {
            "days": 99,
            "card": "62",
            "pos": 4,
            "odds": "5",
            "btl": 6,
            "lto": 103,
            "distM": 1200,
            "rtg": 110,
            "cls": "Term Race",
            "wt": 57.5
          },
          "l1": {
            "days": 70,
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
          "nty": 1.6,
          "open": null,
          "tissue": "147/8",
          "rank": 4,
          "speed": 11.59,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 7.5,
          "cls": "For Horses",
          "hcp": 93,
          "dp": 10,
          "days": 70,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 1,
          "name": "WESTERN STAR",
          "filly": false,
          "trainer": "Narendra Lagad",
          "jockey": "Avinash Paswan",
          "age": "4y b c",
          "wt": 58.5,
          "al": "5",
          "bnc": 105,
          "rtgCh": 0,
          "l2": {
            "days": 266,
            "card": "158",
            "pos": 2,
            "odds": "12",
            "btl": 1.75,
            "lto": 75,
            "distM": 1200,
            "rtg": 73,
            "cls": "For Horses",
            "wt": 57.5
          },
          "l1": {
            "days": 142,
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
          "nty": 3,
          "open": null,
          "tissue": "1/4",
          "rank": 1,
          "speed": 12.28,
          "track": 70,
          "distDelta": 200,
          "wtDelta": -2,
          "cls": "Class 1",
          "hcp": 122,
          "dp": 20,
          "days": 142,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 4,
          "draw": 7,
          "name": "ASHWA VEERAM",
          "filly": false,
          "trainer": "P S Chouhan",
          "jockey": "Vivek G",
          "age": "4y b c",
          "wt": 57,
          "al": "",
          "bnc": 102,
          "rtgCh": 2,
          "l2": {
            "days": 280,
            "card": "140",
            "pos": 1,
            "odds": null,
            "btl": 0,
            "lto": 100,
            "distM": 1600,
            "rtg": 100,
            "cls": "Term Race",
            "wt": 57
          },
          "l1": {
            "days": 31,
            "card": "153",
            "pos": 2,
            "odds": "12",
            "btl": 2.5,
            "lto": 96,
            "distM": 1200,
            "rtg": 100,
            "cls": "Class 1",
            "wt": 55.5
          },
          "nty": 4,
          "open": null,
          "tissue": "107/8",
          "rank": 3,
          "speed": 11.42,
          "track": 50,
          "distDelta": 0,
          "wtDelta": 1.5,
          "cls": "Class 1",
          "hcp": 96,
          "dp": 4,
          "days": 31,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 6,
          "name": "FOURTH WING",
          "filly": true,
          "trainer": "Aman Hussain",
          "jockey": "P Trevor",
          "age": "4y dkb f",
          "wt": 53,
          "al": "",
          "bnc": 94,
          "rtgCh": 0,
          "l2": {
            "days": 56,
            "card": "121",
            "pos": 4,
            "odds": "70/100",
            "btl": 3.75,
            "lto": 89,
            "distM": 1200,
            "rtg": 94,
            "cls": "Class 1",
            "wt": 56
          },
          "l1": {
            "days": 31,
            "card": "153",
            "pos": 3,
            "odds": "5/2",
            "btl": 4.5,
            "lto": 80,
            "distM": 1200,
            "rtg": 94,
            "cls": "Class 1",
            "wt": 52.5
          },
          "nty": 5,
          "open": null,
          "tissue": "24/1",
          "rank": 5,
          "speed": 11.53,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 0.5,
          "cls": "Class 1",
          "hcp": 80,
          "dp": 4,
          "days": 31,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 3,
          "name": "IT'S MY TIME",
          "filly": false,
          "trainer": "Dallas Todywalla",
          "jockey": "N Bhosale",
          "age": "7y b g",
          "wt": 52,
          "al": "",
          "bnc": 92,
          "rtgCh": -4,
          "l2": {
            "days": 56,
            "card": "121",
            "pos": 5,
            "odds": "20",
            "btl": 9,
            "lto": 88,
            "distM": 1200,
            "rtg": 99,
            "cls": "Class 1",
            "wt": 58.5
          },
          "l1": {
            "days": 31,
            "card": "153",
            "pos": 8,
            "odds": "20",
            "btl": 12.75,
            "lto": 68,
            "distM": 1200,
            "rtg": 96,
            "cls": "Class 1",
            "wt": 53.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 11.99,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -1.5,
          "cls": "Class 1",
          "hcp": 68,
          "dp": 4,
          "days": 31,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 5,
          "name": "SCARAMOUCHE",
          "filly": false,
          "trainer": "Behram Cama",
          "jockey": "T S Jodha",
          "age": "5y b g",
          "wt": 50.5,
          "al": "",
          "bnc": 89,
          "rtgCh": -1,
          "l2": {
            "days": 70,
            "card": "99",
            "pos": 1,
            "odds": "2.50",
            "btl": 0,
            "lto": 78,
            "distM": 1200,
            "rtg": 78,
            "cls": "Class 2",
            "wt": 58.5
          },
          "l1": {
            "days": 31,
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
          "nty": 6,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 11.68,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 1",
          "hcp": 67,
          "dp": 4,
          "days": 31,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 2,
          "name": "MOJITO",
          "filly": false,
          "trainer": "M K Jadhav",
          "jockey": "N S Parmar",
          "age": "7y ch g",
          "wt": 50,
          "al": "",
          "bnc": 88,
          "rtgCh": -2,
          "l2": {
            "days": 70,
            "card": "102",
            "pos": 4,
            "odds": "20",
            "btl": 7.5,
            "lto": 72,
            "distM": 1400,
            "rtg": 93,
            "cls": "Class 1",
            "wt": 53.5
          },
          "l1": {
            "days": 31,
            "card": "153",
            "pos": 5,
            "odds": "15",
            "btl": 6.75,
            "lto": 68,
            "distM": 1200,
            "rtg": 90,
            "cls": "Class 1",
            "wt": 50.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 11.65,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -0.5,
          "cls": "Class 1",
          "hcp": 68,
          "dp": 4,
          "days": 31,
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
          4,
          5,
          2,
          8
        ]
      }
    },
    {
      "no": 6,
      "official": 13,
      "name": "The Assert The Right Plate",
      "class": "Class 4 / Horses Rated 20 to 46 (0 to 19 eligible)",
      "dist": "1400m",
      "distM": 1400,
      "time": "04:30 PM",
      "timeCode": "4.30",
      "code": "14mC4",
      "field": 10,
      "runners": [
        {
          "cloth": 1,
          "draw": 7,
          "name": "ASTERION",
          "filly": false,
          "trainer": "Karthik Ganapathy",
          "jockey": "P Trevor",
          "age": "3y dkb g",
          "wt": 60.5,
          "al": "",
          "bnc": 43,
          "rtgCh": 0,
          "l2": {
            "days": 147,
            "card": "148",
            "pos": 1,
            "odds": "9/4",
            "btl": 0,
            "lto": 34,
            "distM": 1600,
            "rtg": 34,
            "cls": "Term Race",
            "wt": 56
          },
          "l1": {
            "days": 92,
            "card": "80",
            "pos": 4,
            "odds": "10",
            "btl": 9,
            "lto": 22,
            "distM": 1600,
            "rtg": 43,
            "cls": "Term Race",
            "wt": 56
          },
          "nty": 3.5,
          "open": null,
          "tissue": "107/8",
          "rank": 7,
          "speed": 12.58,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 4.5,
          "cls": "Term Race",
          "hcp": 22,
          "dp": 13,
          "days": 92,
          "tone": "risk",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 3,
          "name": "BOHEMIAN RHAPSODY",
          "filly": true,
          "trainer": "Hosidar Daji",
          "jockey": "Aditya Waydande",
          "age": "5y b m",
          "wt": 56.5,
          "al": "1.5",
          "bnc": 35,
          "rtgCh": -2,
          "l2": {
            "days": 56,
            "card": "124",
            "pos": 4,
            "odds": "12",
            "btl": 4,
            "lto": 34,
            "distM": 1400,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 57.5
          },
          "l1": {
            "days": 36,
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
          "nty": null,
          "open": null,
          "tissue": "11/8",
          "rank": 1,
          "speed": 11.61,
          "track": 70,
          "distDelta": -200,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 40,
          "dp": 5,
          "days": 36,
          "tone": "pick",
          "hcpKg": -1.5
        },
        {
          "cloth": 3,
          "draw": 2,
          "name": "MENORCA",
          "filly": true,
          "trainer": "Dallas Todywalla",
          "jockey": "Sam James",
          "age": "3y ch f",
          "wt": 56.5,
          "al": "",
          "bnc": 35,
          "rtgCh": 0,
          "l2": {
            "days": 57,
            "card": "118",
            "pos": 4,
            "odds": "12",
            "btl": 0.75,
            "lto": 36,
            "distM": 1100,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 56.5
          },
          "l1": {
            "days": 21,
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
          "nty": 6,
          "open": null,
          "tissue": "39/8",
          "rank": 2,
          "speed": 11.63,
          "track": 70,
          "distDelta": -200,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 31,
          "dp": 3,
          "days": 21,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 5,
          "name": "LICKETY SPLIT",
          "filly": false,
          "trainer": "Narendra Lagad",
          "jockey": "J Chinoy",
          "age": "5y b g",
          "wt": 54.5,
          "al": "",
          "bnc": 31,
          "rtgCh": 7,
          "l2": {
            "days": 65,
            "card": "107",
            "pos": 5,
            "odds": "15",
            "btl": 3,
            "lto": 35,
            "distM": 1400,
            "rtg": 24,
            "cls": "Class 5",
            "wt": 60.5
          },
          "l1": {
            "days": 36,
            "card": "150",
            "pos": 1,
            "odds": "7",
            "btl": 0,
            "lto": 31,
            "distM": 1400,
            "rtg": 23,
            "cls": "Class 5",
            "wt": 59.5
          },
          "nty": null,
          "open": null,
          "tissue": "39/8",
          "rank": 3,
          "speed": 12.43,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -5,
          "cls": "Class 5",
          "hcp": 31,
          "dp": 5,
          "days": 36,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 1,
          "name": "CHERUBINE",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Neeraj Rawal",
          "age": "3y ch f",
          "wt": 54,
          "al": "",
          "bnc": 30,
          "rtgCh": null,
          "l2": {
            "days": 343,
            "card": "46",
            "pos": 4,
            "odds": "10",
            "btl": 6.25,
            "lto": 15,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 297,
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
          "nty": 1.6,
          "open": null,
          "tissue": "77/10",
          "rank": 4,
          "speed": 12.04,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -0.5,
          "cls": "Maiden",
          "hcp": 27,
          "dp": 42,
          "days": 297,
          "tone": "risk",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 8,
          "name": "CORNUCOPIA",
          "filly": false,
          "trainer": "M Narredu",
          "jockey": "T S Jodha",
          "age": "3y b c",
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
            "days": 21,
            "card": "160",
            "pos": 2,
            "odds": "11/4",
            "btl": 2.25,
            "lto": 26,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": 1.6,
          "open": null,
          "tissue": "69/8",
          "rank": 6,
          "speed": 11.62,
          "track": 50,
          "distDelta": -200,
          "wtDelta": -2,
          "cls": "Maiden",
          "hcp": 26,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 9,
          "name": "FLOYD",
          "filly": false,
          "trainer": "Vijay Kasbekar",
          "jockey": "S J Sunil",
          "age": "6y b g",
          "wt": 54,
          "al": "",
          "bnc": 30,
          "rtgCh": -2,
          "l2": {
            "days": 36,
            "card": "148",
            "pos": 7,
            "odds": "20",
            "btl": 7.5,
            "lto": 21,
            "distM": 1200,
            "rtg": 34,
            "cls": "Class 4",
            "wt": 56
          },
          "l1": {
            "days": 21,
            "card": "162",
            "pos": 8,
            "odds": "20",
            "btl": 11.5,
            "lto": 9,
            "distM": 1200,
            "rtg": 32,
            "cls": "Class 4",
            "wt": 55
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.07,
          "track": 70,
          "distDelta": -200,
          "wtDelta": -1,
          "cls": "Class 4",
          "hcp": 9,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 4,
          "name": "LATIOS",
          "filly": true,
          "trainer": "Aman Hussain",
          "jockey": "S G Prasad",
          "age": "3y b f",
          "wt": 54,
          "al": "",
          "bnc": 30,
          "rtgCh": -2,
          "l2": {
            "days": 65,
            "card": "109",
            "pos": 5,
            "odds": "20",
            "btl": 11,
            "lto": 14,
            "distM": 1200,
            "rtg": 34,
            "cls": "Class 4",
            "wt": 56
          },
          "l1": {
            "days": 21,
            "card": "165",
            "pos": 15,
            "odds": "20",
            "btl": 14.25,
            "lto": -9,
            "distM": 1600,
            "rtg": 32,
            "cls": "Class 4",
            "wt": 54
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 13.01,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": -9,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 9,
          "draw": 10,
          "name": "DAVID",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "A Sandesh",
          "age": "3y b c",
          "wt": 53.5,
          "al": "",
          "bnc": 29,
          "rtgCh": 0,
          "l2": {
            "days": 56,
            "card": "122",
            "pos": 8,
            "odds": "10",
            "btl": 9.75,
            "lto": 6,
            "distM": 1400,
            "rtg": 29,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 36,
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
          "nty": 5,
          "open": null,
          "tissue": "77/10",
          "rank": 5,
          "speed": 12.37,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -2.5,
          "cls": "Maiden",
          "hcp": 27,
          "dp": 5,
          "days": 36,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 10,
          "draw": 6,
          "name": "MINISTRY OF TIME",
          "filly": true,
          "trainer": "Aman Hussain",
          "jockey": "D R Shubham",
          "age": "4y b f",
          "wt": 52.5,
          "al": "",
          "bnc": 27,
          "rtgCh": -2,
          "l2": {
            "days": 56,
            "card": "124",
            "pos": 8,
            "odds": "20",
            "btl": 14,
            "lto": -7,
            "distM": 1400,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 53.5
          },
          "l1": {
            "days": 36,
            "card": "148",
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
          "speed": 12.08,
          "track": 70,
          "distDelta": -200,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 4,
          "dp": 5,
          "days": 36,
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
          3,
          4,
          5
        ],
        "hcpRtg": [
          2,
          3,
          4,
          5
        ],
        "speed": [
          2,
          6,
          3,
          5
        ]
      }
    },
    {
      "no": 7,
      "official": 14,
      "name": "The A. Hoyt Plate",
      "class": "Maiden / For Horses 3 years old only (No allowance can be claimed)",
      "dist": "1200m",
      "distM": 1200,
      "time": "05:00 PM",
      "timeCode": "5.00",
      "code": "12mMDN",
      "field": 11,
      "runners": [
        {
          "cloth": 1,
          "draw": 5,
          "name": "CHILTON LODGE",
          "filly": true,
          "trainer": "Dallas Todywalla",
          "jockey": "P Trevor",
          "age": "3y ch f",
          "wt": 59,
          "al": "",
          "bnc": 31,
          "rtgCh": 4,
          "l2": {
            "days": 56,
            "card": "122",
            "pos": 6,
            "odds": "13/4",
            "btl": 8.5,
            "lto": 9,
            "distM": 1400,
            "rtg": 29,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 21,
            "card": "164",
            "pos": 2,
            "odds": "11/2",
            "btl": 1.25,
            "lto": 25,
            "distM": 1200,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": 4,
          "open": null,
          "tissue": "29/5",
          "rank": 5,
          "speed": 11.69,
          "track": 50,
          "distDelta": 0,
          "wtDelta": 4.5,
          "cls": "Maiden",
          "hcp": 25,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 7,
          "name": "CASHEL KING",
          "filly": false,
          "trainer": "Adhiraj S Jodha",
          "jockey": "R Ajinkya",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "25/8",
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
          "cloth": 3,
          "draw": 3,
          "name": "MYSTICA",
          "filly": true,
          "trainer": "Dallas Todywalla",
          "jockey": "Sam James",
          "age": "3y dkb f",
          "wt": 58.5,
          "al": "",
          "bnc": 30,
          "rtgCh": 1,
          "l2": {
            "days": 65,
            "card": "109",
            "pos": 3,
            "odds": "11/4",
            "btl": 4.75,
            "lto": 17,
            "distM": 1200,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 53.5
          },
          "l1": {
            "days": 36,
            "card": "146",
            "pos": 2,
            "odds": "9/2",
            "btl": 0,
            "lto": 31,
            "distM": 1400,
            "rtg": 31,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": 2.75,
          "open": null,
          "tissue": "11/4",
          "rank": 1,
          "speed": 12.35,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 4,
          "cls": "Maiden",
          "hcp": 31,
          "dp": 5,
          "days": 36,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 11,
          "name": "WYOMING",
          "filly": false,
          "trainer": "Nazak Chenoy",
          "jockey": "T S Jodha",
          "age": "3y ch c",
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
            "days": 260,
            "card": "162",
            "pos": 5,
            "odds": "20",
            "btl": 16.5,
            "lto": -3,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 11,
          "speed": 12.7,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 2.5,
          "cls": "Maiden",
          "hcp": -3,
          "dp": 37,
          "days": 260,
          "tone": "risk",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 4,
          "name": "FLIP THAT SWITCH",
          "filly": true,
          "trainer": "Nirad Karanjawala",
          "jockey": "K Nazil",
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
            "days": 21,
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
          "nty": 7,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 12.52,
          "track": 50,
          "distDelta": 0,
          "wtDelta": 2.5,
          "cls": "Maiden",
          "hcp": -2,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 6,
          "name": "GOLD CLASSIC",
          "filly": true,
          "trainer": "Aman Hussain",
          "jockey": "Akshay Gaikwad",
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
          "nty": 7,
          "open": null,
          "tissue": "23/5",
          "rank": 3,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Maiden",
          "hcp": 27,
          "dp": null,
          "days": null,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 8,
          "name": "JUMANAH",
          "filly": true,
          "trainer": "Adhiraj S Jodha",
          "jockey": "P P Dhebe",
          "age": "3y b f",
          "wt": 57,
          "al": "",
          "bnc": 27,
          "rtgCh": 0,
          "l2": {
            "days": 49,
            "card": "131",
            "pos": 3,
            "odds": "10",
            "btl": 3,
            "lto": 20,
            "distM": 1200,
            "rtg": 26,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 31,
            "card": "157",
            "pos": 3,
            "odds": "8",
            "btl": 3.75,
            "lto": 12,
            "distM": 1400,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 52.5
          },
          "nty": 7,
          "open": null,
          "tissue": "239/10",
          "rank": 7,
          "speed": 12.39,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 4.5,
          "cls": "Class 4",
          "hcp": 12,
          "dp": 4,
          "days": 31,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 10,
          "name": "PRIORITY ROAD",
          "filly": true,
          "trainer": "P S Chouhan",
          "jockey": "A Sandesh",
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
            "days": 36,
            "card": "146",
            "pos": 8,
            "odds": "16/10",
            "btl": 5,
            "lto": 18,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": 1.8,
          "open": null,
          "tissue": "127/10",
          "rank": 6,
          "speed": 12.61,
          "track": 50,
          "distDelta": 200,
          "wtDelta": 2.5,
          "cls": "Maiden",
          "hcp": 18,
          "dp": 5,
          "days": 36,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 9,
          "draw": 9,
          "name": "VALLE'E DELA LOIRE",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Neeraj Rawal",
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
          "nty": 3.25,
          "open": null,
          "tissue": "23/5",
          "rank": 4,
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
          "draw": 1,
          "name": "WHISPERING ANGEL",
          "filly": true,
          "trainer": "Shazaan Shah",
          "jockey": "Vivek G",
          "age": "3y b f",
          "wt": 57,
          "al": "",
          "bnc": 27,
          "rtgCh": null,
          "l2": {
            "days": 57,
            "card": "117",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1000,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 21,
            "card": "160",
            "pos": 6,
            "odds": "12",
            "btl": 10.25,
            "lto": 10,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.05,
          "track": 50,
          "distDelta": 0,
          "wtDelta": 2.5,
          "cls": "Maiden",
          "hcp": 10,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 11,
          "draw": 2,
          "name": "TEMPEST",
          "filly": true,
          "trainer": "Shazaan Shah",
          "jockey": "H Zeeshan",
          "age": "3y b f",
          "wt": 53.5,
          "al": "",
          "bnc": 20,
          "rtgCh": -2,
          "l2": {
            "days": 56,
            "card": "122",
            "pos": 5,
            "odds": "20",
            "btl": 5.75,
            "lto": 11,
            "distM": 1400,
            "rtg": 24,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 21,
            "card": "160",
            "pos": 5,
            "odds": "12",
            "btl": 9,
            "lto": 4,
            "distM": 1200,
            "rtg": 22,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 11.98,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -1,
          "cls": "Maiden",
          "hcp": 4,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 3,
        "plc": 2,
        "upset": 6,
        "lto": [
          3,
          1,
          8,
          7
        ],
        "hcpRtg": [
          3,
          2,
          6,
          9
        ],
        "speed": [
          1,
          11,
          10,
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
  "when": "06-12-2026 - MUM - SUNDAY - 7 CARD",
  "source": "IndiaRace odds page: Night Odds, Morning Odds and Opening Odds, converted to the same to-1 scale.",
  "note": "Green is a positive night call (two shortest), red is a fade (two longest), yellow is a watch. Morning and opening fill when IndiaRace posts them. After the race, Morning falls back to official SP.",
  "odds": {
    "1": [
      {
        "cloth": 1,
        "night": 1.6,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": 8,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 3,
        "night": 6,
        "morning": null,
        "opening": null,
        "call": "watch"
      },
      {
        "cloth": 4,
        "night": 1.2,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 4.5,
        "morning": null,
        "opening": null,
        "call": "watch"
      },
      {
        "cloth": 6,
        "night": 6,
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
        "night": 3,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 0.7,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": 3.5,
        "morning": null,
        "opening": null,
        "call": "neg"
      }
    ],
    "3": [
      {
        "cloth": 1,
        "night": 0.2,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": 8,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 4,
        "night": 8,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 5,
        "night": 4.5,
        "morning": null,
        "opening": null,
        "call": "pos"
      }
    ],
    "4": [
      {
        "cloth": 1,
        "night": 3.5,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 3,
        "night": 1.2,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 2.75,
        "morning": null,
        "opening": null,
        "call": "pos"
      }
    ],
    "5": [
      {
        "cloth": 2,
        "night": 1.6,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 3,
        "night": 3,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": 4,
        "morning": null,
        "opening": null,
        "call": "watch"
      },
      {
        "cloth": 5,
        "night": 5,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 7,
        "night": 6,
        "morning": null,
        "opening": null,
        "call": "neg"
      }
    ],
    "6": [
      {
        "cloth": 1,
        "night": 3.5,
        "morning": null,
        "opening": null,
        "call": "watch"
      },
      {
        "cloth": 3,
        "night": 6,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 5,
        "night": 1.6,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": 1.6,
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
    "7": [
      {
        "cloth": 1,
        "night": 4,
        "morning": null,
        "opening": null,
        "call": "watch"
      },
      {
        "cloth": 3,
        "night": 2.75,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 7,
        "morning": null,
        "opening": null,
        "call": "watch"
      },
      {
        "cloth": 6,
        "night": 7,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 7,
        "night": 7,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 8,
        "night": 1.8,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 9,
        "night": 3.25,
        "morning": null,
        "opening": null,
        "call": "watch"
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
    9
  ]
};
