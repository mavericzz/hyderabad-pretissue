import type { Race } from "../data.ts";
import type { SheetMeeting } from "../lto.ts";

export const MEETING = {
  "venue": "BANGALORE (BAN)",
  "date": "Friday 18 December 2026",
  "first": "01:30 PM",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 18 Dec 26.",
  "going": "Bangalore turf. Auto-built from the IndiaRace card; going is not independently verified.",
  "dayBest": "RICARDO",
  "dayBestRace": 5,
  "nextBest": "SHINING WAYS",
  "longshot": "REGAL REALITY",
  "irDayBest": "REGAL REALITY 5 (3)",
  "feature": "The Virajpet Plate"
};

export const races: Race[] = [
  {
    "no": 1,
    "official": 64,
    "name": "The Seattle Slew Plate",
    "class": "Maiden / Maiden Horses 2 Years Old Only (No allowance can be claimed)",
    "dist": "1300m",
    "time": "01:30 PM",
    "purse": "₹750005",
    "record": "-",
    "shape": "5-runner. Maiden / Maiden Horses 2 Years Old Only (No allowance can be claimed)",
    "similarRace": "IndiaRace: 1. SURGE PHOENIX (5) 2. N R I SUPREMEPOWER (2) 3. DEMOCRAT (1). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win SURGE PHOENIX (5).",
    "irPick": "1. SURGE PHOENIX (5) 2. N R I SUPREMEPOWER (2) 3. DEMOCRAT (1)",
    "ourPick": "SURGE PHOENIX (5)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 5,
        "name": "DEMOCRAT",
        "age": "2y gr c",
        "pedigree": "Arizona(IRE) - Star Sapphire(IRE)",
        "trainer": "S S Attaollahi",
        "jockey": "P Trevor",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "2-.",
        "tissue": "2/1",
        "rank": 2,
        "verdict": "Last: 18 Dec 26 BAN 1300M 2/5 beaten 3.75 at 5/2 off ?, 56kg. 0 days out. HCP 22. Latest work 15 Dec BAN: The Archer (Saqlain S), Democrat (Trevor Patel), 1-11.5 600 In 43 They Moved Well.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1300M Maiden, 2/5 beaten 3.75 vs SURGE PHOENIX.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Maiden",
            "pos": "2",
            "field": "5",
            "beaten": "3.75L",
            "wt": "56",
            "odds": "5/2",
            "winner": "SURGE PHOENIX"
          }
        ],
        "work": [
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-3)",
            "note": "The Archer (Saqlain S), Democrat (Trevor Patel), 1-11.5 600 In 43 They Moved Well."
          },
          {
            "date": "07 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (-3)",
            "note": "Star Roller (Shreyas Singh), Democrat (Aliyar), 1-42 1200 In 1-26 1000 In 1-11.5 600 In 43.5 Former 4 Lengths Ahead."
          },
          {
            "date": "01 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-5)",
            "note": "Democrat (Trevor Patel), El Michigander (Akshay Kumar), 1-24.5 1200 To 600 In 45 Level Jump And Former 4 Lengths Ahead."
          },
          {
            "date": "26 Nov",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (+3)",
            "note": "Western Aristocrat/Siobhan (Salman Khan), Democrat (Shreyas Singh), 1-48 1400 To 600 In 1-4 Level Jump And Former 4 Lengths Ahead."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 3,
        "name": "N R I SUPREMEPOWER",
        "age": "2y b c",
        "pedigree": "Sporting Chance(GB) - Fashion High",
        "trainer": "Md Sajid Qureshi",
        "jockey": "Antony Raj S",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "4-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 18 Dec 26 BAN 1300M 4/5 beaten 17 at 20 off ?, 56kg. 0 days out. HCP -7. Latest work 14 Dec BAN: Carter (Md Tahlib), N R I Supremepower (Sameer Qureshi), 1-12.5 600/44 They moved well",
        "similar": "Nearest trip: 18 Dec 26 BAN 1300M Maiden, 4/5 beaten 17 vs SURGE PHOENIX.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Maiden",
            "pos": "4",
            "field": "5",
            "beaten": "17L",
            "wt": "56",
            "odds": "20",
            "winner": "SURGE PHOENIX"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Carter (Md Tahlib), N R I Supremepower (Sameer Qureshi), 1-12.5 600/44 They moved well"
          },
          {
            "date": "10 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (Even)",
            "note": "N R I Supremepower (Sameer Qureshi) 1-15 600 In 46 Extended."
          },
          {
            "date": "20 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (Even)",
            "note": "N R I Blazingpower (Rb), N R I Supremepower (Rb), 45 Former 2 Lengths Ahead."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 4,
        "name": "POSEIDON",
        "age": "2y b c",
        "pedigree": "Cable Bay(IRE) - Sasakwa",
        "trainer": "Satish Narredu",
        "jockey": "Withdrawn",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "-",
        "tissue": "24/1",
        "rank": 4,
        "verdict": "Last: 18 Dec 26 BAN 1300M 0/5 beaten 0 at ? off ?, 56kg. 0 days out. HCP 0. Latest work 15 Dec BAN: Poseidon (Md Tahlib), Golden Days (G.Praveen), 1-31.5 1200 To 600 In 44 Level Jump And Former Finished 8 Lengths Ahead.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1300M Maiden, 0/5 beaten 0 vs SURGE PHOENIX.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Maiden",
            "pos": "0",
            "field": "5",
            "beaten": "0L",
            "wt": "56",
            "odds": "",
            "winner": "SURGE PHOENIX"
          }
        ],
        "work": [
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (+1)",
            "note": "Poseidon (Md Tahlib), Golden Days (G.Praveen), 1-31.5 1200 To 600 In 44 Level Jump And Former Finished 8 Lengths Ahead."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 2,
        "name": "RAW JUSTICE",
        "age": "2y b c",
        "pedigree": "Western Aristocrat(USA) - Esteva",
        "trainer": "S S Attaollahi",
        "jockey": "Shreyas Singh",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "3-.",
        "tissue": "69/5",
        "rank": 3,
        "verdict": "Last: 18 Dec 26 BAN 1300M 3/5 beaten 11.25 at 20 off ?, 56kg. 0 days out. HCP 6. Latest work 15 Dec BAN: Ruler Of Hearts (Akshay Kumar), Zariya (Shreyas Singh), Raw Justice (Saqlain S), 1-20.5 1200 To 600 In 41 Trio Good Jump 3 & 6 Length Seperated Them.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1300M Maiden, 3/5 beaten 11.25 vs SURGE PHOENIX.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Maiden",
            "pos": "3",
            "field": "5",
            "beaten": "11.25L",
            "wt": "56",
            "odds": "20",
            "winner": "SURGE PHOENIX"
          }
        ],
        "work": [
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (-9)",
            "note": "Ruler Of Hearts (Akshay Kumar), Zariya (Shreyas Singh), Raw Justice (Saqlain S), 1-20.5 1200 To 600 In 41 Trio Good Jump 3 & 6 Length Seperated Them."
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (-5)",
            "note": "Ruler Of Hearts (Akshay Kumar), Raw Justice (Trevor Patel), Zariya (Shreyas Singh), 1-24.5 600/44 All level jump 3 & 6 lengths seperated them"
          },
          {
            "date": "27 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (+0)",
            "note": "Raw Justice (Shreyas Singh), Noble Knight (G.Vivek), 1-15.5 600 In 45 They Level."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 1,
        "name": "SURGE PHOENIX",
        "age": "2y b f",
        "pedigree": "Speaking Of Which(IRE) - Star Nijinsky",
        "trainer": "Rajesh Narredu",
        "jockey": "Suraj Narredu",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "1-.",
        "tissue": "3/8",
        "rank": 1,
        "verdict": "Last: 18 Dec 26 BAN 1300M 1/5 beaten won at 70/100 off ?, 54.5kg. 0 days out. HCP 30. Latest work 15 Dec BAN: Surge Phoenix (Suraj Narredu), Kiss Of Grey (Darshan R N), 1-27.5 1000 In 1-11.5 600 In 43 Former Started 2 Lengths Behind And Finished Level.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1300M Maiden, 1/5 beaten 0 vs SURGE PHOENIX.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Maiden",
            "pos": "1",
            "field": "5",
            "beaten": "won",
            "wt": "54.5",
            "odds": "70/100",
            "winner": "SURGE PHOENIX"
          }
        ],
        "work": [
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Surge Phoenix (Suraj Narredu), Kiss Of Grey (Darshan R N), 1-27.5 1000 In 1-11.5 600 In 43 Former Started 2 Lengths Behind And Finished Level."
          },
          {
            "date": "06 Dec",
            "venue": "BAN",
            "clock": "1200m mock race (-16)",
            "note": "Ranquelino (Dashrath Singh), Surge Starlight (Darshan R N), Transformative (J H Arul), Surge Phoenix (Kiran Rai P), Constellation (D Patel), Double Vision (V R Jagadeesh), Steely Challenge (A R Pradeep), Magnetar (Rayan Ahmed), 1-13.13 Won By:15 1/4,1,Ns,Hd,4 1/2 & 4 1st Named Impressed And Magnetar Drop The Rider 1000m."
          },
          {
            "date": "01 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Surge Phoenix (Suraj Narredu), Surge Quantum (G.Praveen), 1-13 600 In 43 They Moved Well."
          },
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-4)",
            "note": "Surge Quantum (Md Tahlib), Surge Phoenix (Darshan R N), 1-25.5 600/43.5 They jumped out well"
          }
        ]
      }
    ]
  },
  {
    "no": 2,
    "official": 65,
    "name": "The Virajpet Plate",
    "class": "Maiden / For Horses 3 Years Old Only (No allowance can be claimed)",
    "dist": "1600m",
    "time": "02:00 PM",
    "purse": "₹750005",
    "record": "01 Jan 1989 DIVINE LIGHT 59 Kgs 1:34.09 Secs",
    "shape": "8-runner. Maiden / For Horses 3 Years Old Only (No allowance can be claimed)",
    "similarRace": "IndiaRace: 1. HABOOB (1) 2. KISS N TELL (6) 3. SHINING DAWN (4). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win HABOOB (1).",
    "irPick": "1. HABOOB (1) 2. KISS N TELL (6) 3. SHINING DAWN (4)",
    "ourPick": "HABOOB (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 7,
        "name": "HABOOB",
        "age": "3y b c",
        "pedigree": "Arod(IRE) - Golden Weaver",
        "trainer": "Satish Narredu",
        "jockey": "Suraj Narredu",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "30 / 35",
        "last5": "4-6-8-2-1-.",
        "tissue": "1/2",
        "rank": 1,
        "verdict": "Last: 18 Dec 26 BAN 1600M 1/8 beaten won at 5/2 off 35, 57kg. 0 days out. HCP 35. Latest work 15 Dec BAN: Haboob (Suraj Narredu), Qualify (Md Tahlib), 1-28.5 1000 In 1-13 600 In 43.5 Former Started 2 Lengths Behind And Finished Level.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1600M Maiden, 1/8 beaten 0 vs HABOOB.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "57",
            "odds": "5/2",
            "winner": "HABOOB"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "2",
            "field": "10",
            "beaten": "4.5L",
            "wt": "57",
            "odds": "25",
            "winner": "IRON FLAME"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "8",
            "field": "16",
            "beaten": "8.25L",
            "wt": "56",
            "odds": "20",
            "winner": "GARZIAN"
          },
          {
            "date": "18 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "6",
            "field": "6",
            "beaten": "18.75L",
            "wt": "56",
            "odds": "40",
            "winner": "SHRISHTI"
          }
        ],
        "work": [
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Haboob (Suraj Narredu), Qualify (Md Tahlib), 1-28.5 1000 In 1-13 600 In 43.5 Former Started 2 Lengths Behind And Finished Level."
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Haboob (Suraj Narredu), Qualify (G.praveen), 1-13.5 600/44 They moved together"
          },
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (Even)",
            "note": "Haboob (Saddam H), Surge Destiny (Suraj Narredu), 45 They level"
          },
          {
            "date": "17 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (+0)",
            "note": "Haboob (Suraj Narredu) 1-14.5 600/45 Stretched"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 5,
        "name": "KNIGHTSBRIDGE",
        "age": "3y b g",
        "pedigree": "Dali(USA) - Arlette",
        "trainer": "S S Attaollahi",
        "jockey": "Akshay Kumar",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "CNB",
        "rtg": "33 / 33",
        "last5": "7-7-2-2-5-.",
        "tissue": "15/1",
        "rank": 4,
        "verdict": "Last: 18 Dec 26 BAN 1600M 5/8 beaten 8.25 at 6 off 33, 57kg. 0 days out. HCP 11. Latest work 07 Nov BAN: Knightsbridge (Trevor Patel) 1-44 1200 In 1-27.5 1000 In 1-13 600 In 45 Extended.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1600M Maiden, 5/8 beaten 8.25 vs HABOOB.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "5",
            "field": "8",
            "beaten": "8.25L",
            "wt": "57",
            "odds": "6",
            "winner": "HABOOB"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "2",
            "field": "6",
            "beaten": "5.5L",
            "wt": "57",
            "odds": "8",
            "winner": "ROYAL VANGUARD"
          },
          {
            "date": "18 Sep 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "12",
            "beaten": "2L",
            "wt": "55",
            "odds": "10",
            "winner": "BRAVE HEART"
          },
          {
            "date": "19 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "7",
            "field": "12",
            "beaten": "6.25L",
            "wt": "56",
            "odds": "20",
            "winner": "EMINENT GOLD"
          }
        ],
        "work": [
          {
            "date": "07 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (-1)",
            "note": "Knightsbridge (Trevor Patel) 1-44 1200 In 1-27.5 1000 In 1-13 600 In 45 Extended."
          },
          {
            "date": "22 Oct",
            "venue": "BAN",
            "clock": "1200m outer sand (-3)",
            "note": "Knightsbridge (Aliyar) 1-27 1000 In 1-14 600 In 46 Pushed."
          },
          {
            "date": "12 Sep",
            "venue": "BAN",
            "clock": "1400m outer sand (-2)",
            "note": "Knightsbridge (Shreyas Singh) 1-43 1200 In 1-27 1000 In 1-13 600 In 44 Extended."
          },
          {
            "date": "05 Sep",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Knightsbridge (Shreyas Singh) 1-28.5 1000 In 1-12.5 600 In 43 Extended."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 4,
        "name": "KNOTTY TALE",
        "age": "3y b g",
        "pedigree": "Cougar Mountain(IRE) - Lake Sunrise",
        "trainer": "Prasanna Kumar",
        "jockey": "Arul J H",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-HD",
        "rtg": "30 / 30",
        "last5": "6-7-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 18 Dec 26 BAN 1600M 7/8 beaten 10.25 at 12 off 30, 57kg. 0 days out. HCP 3. Latest work 15 Dec BAN: Knotty Tale (B Harish), Royal Vanguard (J H Arul), 1-13.5 600 In 42 Former Started 4 Lengths Behind And Finished Level.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1600M Maiden, 7/8 beaten 10.25 vs HABOOB.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "7",
            "field": "8",
            "beaten": "10.25L",
            "wt": "57",
            "odds": "12",
            "winner": "HABOOB"
          },
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "6",
            "field": "8",
            "beaten": "15.5L",
            "wt": "57",
            "odds": "20",
            "winner": "DARRINGER"
          }
        ],
        "work": [
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Knotty Tale (B Harish), Royal Vanguard (J H Arul), 1-13.5 600 In 42 Former Started 4 Lengths Behind And Finished Level."
          },
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Knotty Tale (B Harish), Fiery Lexi (RB), 1-28 1000/1-13.5, 600/42.5 Former 5 lengths ahead"
          },
          {
            "date": "21 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (Even)",
            "note": "Fiery Lexi (RB), Knotty Tale (Dashrath Singh), 1-15 600/44 They level"
          },
          {
            "date": "17 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (-7)",
            "note": "Knotty Tale (Shamaz Shareef), Fiery Lexi (RB), King's Verdict (J H Arul), 1-23 600/40 Tio good jump and finished close order"
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 3,
        "name": "SHINING DAWN",
        "age": "3y b g",
        "pedigree": "Plumatic(GB) - Mea Culpa",
        "trainer": "Darius Byramji",
        "jockey": "Dashrath Singh",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "30 / 32",
        "last5": "4-4-5-2-4-.",
        "tissue": "167/10",
        "rank": 5,
        "verdict": "Last: 18 Dec 26 BAN 1600M 4/8 beaten 8.25 at 4 off 32, 57kg. 0 days out. HCP 10. Latest work 12 Dec BAN: Shining Dawn (Dashrath Singh) 1-30 1000/1-15, 600/45 Freely",
        "similar": "Nearest trip: 18 Dec 26 BAN 1600M Maiden, 4/8 beaten 8.25 vs HABOOB.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "4",
            "field": "8",
            "beaten": "8.25L",
            "wt": "57",
            "odds": "4",
            "winner": "HABOOB"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "2",
            "field": "8",
            "beaten": "2.5L",
            "wt": "59",
            "odds": "10",
            "winner": "WANGANUI"
          },
          {
            "date": "24 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "5",
            "field": "12",
            "beaten": "8.5L",
            "wt": "57.5",
            "odds": "",
            "winner": "TIPPED OFF"
          },
          {
            "date": "30 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "4",
            "field": "9",
            "beaten": "8L",
            "wt": "56",
            "odds": "6",
            "winner": "ASTRID"
          }
        ],
        "work": [
          {
            "date": "12 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (Even)",
            "note": "Shining Dawn (Dashrath Singh) 1-30 1000/1-15, 600/45 Freely"
          },
          {
            "date": "19 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Shining Dawn (Dashrath Singh) 1-29 1000 In 1-14 600 In 45 Handy."
          },
          {
            "date": "12 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-5)",
            "note": "Shining Dawn (Laxman) 1-25 1000 In 1-12 600 In 44.5 Extended."
          },
          {
            "date": "04 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-4)",
            "note": "Shining Dawn (Laxman) 1-26 1000 In 1-12 600 In 43 Extended."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 6,
        "name": "THE ARCHER",
        "age": "3y b c",
        "pedigree": "Sanus Per Aquam(IRE) - Dancer's Fan(CAN)",
        "trainer": "S S Attaollahi",
        "jockey": "S Saqlain",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "31 / 31",
        "last5": "6-7-8-5-2-.",
        "tissue": "27/8",
        "rank": 2,
        "verdict": "Last: 18 Dec 26 BAN 1600M 2/8 beaten 2.5 at 10 off 31, 57kg. 0 days out. HCP 24. Latest work 15 Dec BAN: The Archer (Saqlain S), Democrat (Trevor Patel), 1-11.5 600 In 43 They Moved Well.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1600M Maiden, 2/8 beaten 2.5 vs HABOOB.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "2",
            "field": "8",
            "beaten": "2.5L",
            "wt": "57",
            "odds": "10",
            "winner": "HABOOB"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "5",
            "field": "8",
            "beaten": "13.75L",
            "wt": "59.5",
            "odds": "7",
            "winner": "WANGANUI"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "8",
            "field": "11",
            "beaten": "16.25L",
            "wt": "56",
            "odds": "50",
            "winner": "ROYAL LEGACY"
          },
          {
            "date": "01 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "7",
            "field": "11",
            "beaten": "22.5L",
            "wt": "56",
            "odds": "10",
            "winner": "MOON ORACLE"
          }
        ],
        "work": [
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-3)",
            "note": "The Archer (Saqlain S), Democrat (Trevor Patel), 1-11.5 600 In 43 They Moved Well."
          },
          {
            "date": "10 Dec",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-8)",
            "note": "The Archer (Saqlain S) 1-36.5 1400 To 600 In 54 Good Jump."
          },
          {
            "date": "14 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (-3)",
            "note": "The Archer (Shreyas Singh), Zobel (Aliyar), 1-41.5 1200 in 1-25, 1000 in 1-11, 600 in 44.5 Former 2 lengths ahead"
          },
          {
            "date": "19 Oct",
            "venue": "BAN",
            "clock": "1400m outer sand (-6)",
            "note": "The Archer (Shreyas Singh) 1-38.5 1200 In 1-26 1000 In 1-13.5 600 In 46 Extended."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 8,
        "name": "KISS N TELL",
        "age": "3y b f",
        "pedigree": "Arod(IRE) - So Good",
        "trainer": "Irfan Ghatala",
        "jockey": "L Alex Rozario",
        "wt": "55.5",
        "al": "",
        "shoes": "A",
        "eq": "HD",
        "rtg": "0 / 27",
        "last5": "8-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 18 Dec 26 BAN 1600M 8/8 beaten 13 at 8 off 27, 55.5kg. 0 days out. HCP -8. Latest work 12 Dec BAN: Kiss N Tell (Rozario), Victor Hugo (Arvind Kumar N), 1-37.5 1200/1-24, 1000/1-11, 600/44 They impressed",
        "similar": "Nearest trip: 18 Dec 26 BAN 1600M Maiden, 8/8 beaten 13 vs HABOOB.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "8",
            "field": "8",
            "beaten": "13L",
            "wt": "55.5",
            "odds": "8",
            "winner": "HABOOB"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "0",
            "field": "12",
            "beaten": "0L",
            "wt": "56",
            "odds": "",
            "winner": "ZOBEL"
          }
        ],
        "work": [
          {
            "date": "12 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (-7)",
            "note": "Kiss N Tell (Rozario), Victor Hugo (Arvind Kumar N), 1-37.5 1200/1-24, 1000/1-11, 600/44 They impressed"
          },
          {
            "date": "30 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-4)",
            "note": "Kiss N Tell (Rozario) 1-25.5 1000/1-10.5, 600/43 Stretched out well"
          },
          {
            "date": "27 Nov",
            "venue": "BAN",
            "clock": "1400m mock race (-16)",
            "note": "Mayne Magic (P P Dhebe), Stud Poker (Antony Raj), Annabelle (Aleemuddin), Sunshine (Ashhad Asbar), Glaze (Lave Kumar), Lockheed (M Rajesh Kumar), Joyful Spirit (Tauseef Ahmed), Nimbus Speed (Tousif Khan), Kiss N Tell (Rozario), 1-28.84 Won By:Shd,14 1/2,1/2,5 3/4,3/4,4,4 & 13 3/4 1st And 2nd Named Impressed, Last Slow Jump."
          },
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (+4)",
            "note": "Kiss N Tell (Rozario) 1-34 600/45 Good jump"
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 2,
        "name": "QUALIFY",
        "age": "3y b f",
        "pedigree": "Leitir Mor(IRE) - Qawaafy(USA)",
        "trainer": "Rajesh Narredu",
        "jockey": "M Prabhakaran",
        "wt": "55.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "27 / 27",
        "last5": "8-6-6-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 18 Dec 26 BAN 1600M 6/8 beaten 8.25 at 20 off 27, 55.5kg. 0 days out. HCP 5. Latest work 15 Dec BAN: Haboob (Suraj Narredu), Qualify (Md Tahlib), 1-28.5 1000 In 1-13 600 In 43.5 Former Started 2 Lengths Behind And Finished Level.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1600M Maiden, 6/8 beaten 8.25 vs HABOOB.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "6",
            "field": "8",
            "beaten": "8.25L",
            "wt": "55.5",
            "odds": "20",
            "winner": "HABOOB"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "6",
            "field": "10",
            "beaten": "10L",
            "wt": "55.5",
            "odds": "25",
            "winner": "IRON FLAME"
          },
          {
            "date": "26 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "8",
            "field": "8",
            "beaten": "39.75L",
            "wt": "54.5",
            "odds": "20",
            "winner": "ACT OF KINDNESS"
          }
        ],
        "work": [
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Haboob (Suraj Narredu), Qualify (Md Tahlib), 1-28.5 1000 In 1-13 600 In 43.5 Former Started 2 Lengths Behind And Finished Level."
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Haboob (Suraj Narredu), Qualify (G.praveen), 1-13.5 600/44 They moved together"
          },
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Approval (G.praveen), Qualify (Ganesh N), 1-13.5 600/43 Former 5 lengths ahead"
          },
          {
            "date": "18 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (+0)",
            "note": "Qualify (Vishwa.v) 44.5 Stretched"
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 1,
        "name": "SIGRID",
        "age": "3y b f",
        "pedigree": "Deauville(IRE) - Analeah",
        "trainer": "Arjun Mangalorkar",
        "jockey": "Antony Raj S",
        "wt": "55.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "29 / 30",
        "last5": "8-2-4-3-3-.",
        "tissue": "39/4",
        "rank": 3,
        "verdict": "Last: 18 Dec 26 BAN 1600M 3/8 beaten 5.5 at 11/2 off 30, 55.5kg. 0 days out. HCP 15. Latest work 31 Oct BAN: Sigrid (Aleemuddin) 1-24.5 1000 In 1-10 600 In 42 Impressed.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1600M Maiden, 3/8 beaten 5.5 vs HABOOB.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "3",
            "field": "8",
            "beaten": "5.5L",
            "wt": "55.5",
            "odds": "11/2",
            "winner": "HABOOB"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "3",
            "field": "9",
            "beaten": "1.5L",
            "wt": "54.5",
            "odds": "10",
            "winner": "ROYAL VANGUARD"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "4",
            "field": "12",
            "beaten": "13.5L",
            "wt": "55.5",
            "odds": "12",
            "winner": "FINE SILVER"
          },
          {
            "date": "01 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "2",
            "field": "10",
            "beaten": "7.25L",
            "wt": "54.5",
            "odds": "17/4",
            "winner": "YOUR SRI SHAKTHI"
          }
        ],
        "work": [
          {
            "date": "31 Oct",
            "venue": "BAN",
            "clock": "1200m outer sand (-5)",
            "note": "Sigrid (Aleemuddin) 1-24.5 1000 In 1-10 600 In 42 Impressed."
          },
          {
            "date": "18 Oct",
            "venue": "BAN",
            "clock": "1000m outer sand (-4)",
            "note": "Sigrid (Aleemuddin) 1-11 600 In 42.5 Extended."
          },
          {
            "date": "25 Sep",
            "venue": "BAN",
            "clock": "1200m outer sand (-3)",
            "note": "Sigrid (Antony Raj) 1-27 1000 In 1-10.5 600 In 41.5 Impressed."
          },
          {
            "date": "11 Sep",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Sigrid (Antony Raj) 1-14 600 In 42.5 Moved Well."
          }
        ]
      }
    ]
  },
  {
    "no": 3,
    "official": 66,
    "name": "The Sutlej Plate",
    "class": "Class 5 / Horses Rated 00 To 25",
    "dist": "1400m",
    "time": "02:30 PM",
    "purse": "₹450000",
    "record": "12 Jul 2026 MONEY BAGS 52 Kgs 1:22.36 Secs",
    "shape": "8-runner. Class 5 / Horses Rated 00 To 25",
    "similarRace": "IndiaRace: 1. VAFADAR (4) 2. ADELANTO (1) 3. HOLD YOUR BREATH (2). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win TURKOMAN (5).",
    "irPick": "1. VAFADAR (4) 2. ADELANTO (1) 3. HOLD YOUR BREATH (2)",
    "ourPick": "TURKOMAN (5)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 7,
        "name": "ADELANTO",
        "age": "5y b g",
        "pedigree": "Air Support(USA) - Midnight Dancer",
        "trainer": "Sharat Kumar",
        "jockey": "Ankit Pal",
        "wt": "62.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "29 / 25",
        "last5": "9-11-7-10-6-.",
        "tissue": "119/10",
        "rank": 5,
        "verdict": "Last: 18 Dec 26 BAN 1400M 6/8 beaten 12.5 at 12 off 25, 62.5kg. 0 days out. HCP 18. Latest work 03 May BAN: Promiseofthefuture (Pavan), Adelanto (Kiran Rai P), Eternal Glory (Darshan R N), 1-26.86 Won By:4 1/4 & 9 1/4 1st Named Impressed.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1400M Class 5, 6/8 beaten 12.5 vs VAFADAR.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "6",
            "field": "8",
            "beaten": "12.5L",
            "wt": "62.5",
            "odds": "12",
            "winner": "VAFADAR"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "10",
            "field": "10",
            "beaten": "34.25L",
            "wt": "54.5",
            "odds": "40",
            "winner": "ROUTING RUN"
          },
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "7",
            "field": "8",
            "beaten": "4.25L",
            "wt": "56",
            "odds": "15",
            "winner": "ZAYANA"
          },
          {
            "date": "04 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "11",
            "field": "12",
            "beaten": "14L",
            "wt": "55.5",
            "odds": "20",
            "winner": "VIBRANT QUEEN"
          }
        ],
        "work": [
          {
            "date": "03 May",
            "venue": "BAN",
            "clock": "1400m mock race (-18)",
            "note": "Promiseofthefuture (Pavan), Adelanto (Kiran Rai P), Eternal Glory (Darshan R N), 1-26.86 Won By:4 1/4 & 9 1/4 1st Named Impressed."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 6,
        "name": "HOLD YOUR BREATH",
        "age": "4y b f",
        "pedigree": "Dreamfield(GB) - Excelsior",
        "trainer": "M Rajendra Singh",
        "jockey": "Surya P",
        "wt": "61.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "22 / 23",
        "last5": "4-2-3-3-3-.",
        "tissue": "29/10",
        "rank": 2,
        "verdict": "Last: 18 Dec 26 BAN 1400M 3/8 beaten 5.5 at 10 off 23, 61.5kg. 0 days out. HCP 30. Latest work 03 Dec BAN: Hold Your Breath (M Naveen) 1-38 1400 To 600 In 55.5 Good Jump.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1400M Class 5, 3/8 beaten 5.5 vs VAFADAR.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "3",
            "field": "8",
            "beaten": "5.5L",
            "wt": "61.5",
            "odds": "10",
            "winner": "VAFADAR"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "3",
            "field": "8",
            "beaten": "4.75L",
            "wt": "61",
            "odds": "2",
            "winner": "ANZAC PARADE"
          },
          {
            "date": "30 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "3",
            "field": "9",
            "beaten": "0.75L",
            "wt": "60.5",
            "odds": "70/100",
            "winner": "CHISOX"
          },
          {
            "date": "18 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "2",
            "field": "8",
            "beaten": "1.5L",
            "wt": "59",
            "odds": "7/2",
            "winner": "MYSTICAL QUEEN"
          }
        ],
        "work": [
          {
            "date": "03 Dec",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-7)",
            "note": "Hold Your Breath (M Naveen) 1-38 1400 To 600 In 55.5 Good Jump."
          },
          {
            "date": "29 Oct",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-7)",
            "note": "Femme Fatale (Ashhad Asbar), Hold Your Breath (M Naveen), 1-38 1400 To 600 In 54.5 They Jumped Out Well."
          },
          {
            "date": "07 Oct",
            "venue": "BAN",
            "clock": "1400m gate practice (-9)",
            "note": "Hold Your Breath (P Mani) 1-36 1400 To 600 In 54.5 Jumped Out Well."
          },
          {
            "date": "26 Sep",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Hold Your Breath (P Mani), Femme Fatale (Rb), 43 Former 2 Lengths Ahead."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 3,
        "name": "SANTORIUS",
        "age": "5y dkb h",
        "pedigree": "Speaking Of Which(IRE) - Sana",
        "trainer": "James Mckeown",
        "jockey": "S Saqlain",
        "wt": "61.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "25 / 23",
        "last5": "5-9-9-6-4-.",
        "tissue": "61/8",
        "rank": 4,
        "verdict": "Last: 18 Dec 26 BAN 1400M 4/8 beaten 8.75 at 12 off 23, 61.5kg. 0 days out. HCP 22. Latest work 07 Dec BAN: Santorius (D Patel) 43.5 Pushed.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1400M Class 5, 4/8 beaten 8.75 vs VAFADAR.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "4",
            "field": "8",
            "beaten": "8.75L",
            "wt": "61.5",
            "odds": "12",
            "winner": "VAFADAR"
          },
          {
            "date": "14 Jun 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "6",
            "field": "10",
            "beaten": "12L",
            "wt": "62.5",
            "odds": "8",
            "winner": "TYAARAA"
          },
          {
            "date": "24 May 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "9",
            "field": "9",
            "beaten": "26.75L",
            "wt": "52.5",
            "odds": "20",
            "winner": "STAR OF INDIA"
          },
          {
            "date": "29 Jun 25",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "9",
            "field": "11",
            "beaten": "14.25L",
            "wt": "55",
            "odds": "20",
            "winner": "ASHWA KALI BHANI"
          }
        ],
        "work": [
          {
            "date": "07 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Santorius (D Patel) 43.5 Pushed."
          },
          {
            "date": "03 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Santorius (D Patel) 43 Pushed."
          },
          {
            "date": "28 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Santorius (D Patel) 44 Pushed."
          },
          {
            "date": "21 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (+0)",
            "note": "Santorius (Ritesh.g) 1-14.5 600/45.5 Pushed"
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 2,
        "name": "VAFADAR",
        "age": "5y ch g",
        "pedigree": "Western Aristocrat(USA) - Halaqa(IRE)",
        "trainer": "Md Sajid Qureshi",
        "jockey": "Antony Raj S",
        "wt": "61.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-VISOR",
        "rtg": "20 / 23",
        "last5": "8-3-5-2-1-.",
        "tissue": "34/5",
        "rank": 3,
        "verdict": "Last: 18 Dec 26 BAN 1400M 1/8 beaten won at 85/100 off 23, 61.5kg. 0 days out. HCP 23. Latest work 14 Dec BAN: Vafadar (Antony Raj) 1-11.5 600/43 Stretched",
        "similar": "Nearest trip: 18 Dec 26 BAN 1400M Class 5, 1/8 beaten 0 vs VAFADAR.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "61.5",
            "odds": "85/100",
            "winner": "VAFADAR"
          },
          {
            "date": "16 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "2",
            "field": "11",
            "beaten": "3.5L",
            "wt": "60",
            "odds": "10",
            "winner": "LG'S STAR"
          },
          {
            "date": "06 Jun 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "5",
            "field": "12",
            "beaten": "8.25L",
            "wt": "61",
            "odds": "7/2",
            "winner": "VERSACE"
          },
          {
            "date": "16 May 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "3",
            "field": "11",
            "beaten": "3L",
            "wt": "60.5",
            "odds": "7",
            "winner": "SUPREME SUCCESS"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-3)",
            "note": "Vafadar (Antony Raj) 1-11.5 600/43 Stretched"
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (+0)",
            "note": "Vafadar (Sameer Qureshi) 45.5 Easy"
          },
          {
            "date": "03 Dec",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-4)",
            "note": "Vafadar (Rayan Ahmed) 1-40.5 1400 To 600 In 57 Jumped Out Well."
          },
          {
            "date": "10 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (Even)",
            "note": "Vafadar (Md Tahlib), Sporting Chance/Fashing High (Sameer Qureshi), 1-30 1200 To 600 In 44.5 They Jumped Out Well."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 1,
        "name": "TURKOMAN",
        "age": "8y b g",
        "pedigree": "Win Legend(JPN) - Annakita",
        "trainer": "Praveen Jesu",
        "jockey": "Vishal Shivhare",
        "wt": "61",
        "al": "3.5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "22 / 22",
        "last5": "7-5-2-7-2-.",
        "tissue": "3/4",
        "rank": 1,
        "verdict": "Last: 18 Dec 26 BAN 1400M 2/8 beaten 4.25 at 9 off 22, 61kg. 0 days out. 3.5kg claim. HCP 38. Latest work 28 Nov BAN: Turkoman (Rb), Queen Maxima (B Nayak), 44.5 They Level.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1400M Class 5, 2/8 beaten 4.25 vs VAFADAR.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "2",
            "field": "8",
            "beaten": "4.25L",
            "wt": "61",
            "odds": "9",
            "winner": "VAFADAR"
          },
          {
            "date": "16 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "7",
            "field": "11",
            "beaten": "26.75L",
            "wt": "61",
            "odds": "7",
            "winner": "SHAMSHEER"
          },
          {
            "date": "08 Oct 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "0",
            "field": "12",
            "beaten": "0L",
            "wt": "61",
            "odds": "",
            "winner": "JOYFUL SPIRIT"
          },
          {
            "date": "10 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "2",
            "field": "11",
            "beaten": "5.5L",
            "wt": "60",
            "odds": "10",
            "winner": "HANIEL"
          }
        ],
        "work": [
          {
            "date": "28 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (+0)",
            "note": "Turkoman (Rb), Queen Maxima (B Nayak), 44.5 They Level."
          },
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Turkoman (B Nayak), Queen Maxima (Faizan Khan), 1-14 600/45.5 Former 3 lengths ahead"
          },
          {
            "date": "08 Nov",
            "venue": "BAN",
            "clock": "1400m mock race (-14)",
            "note": "Royal Vanguard (P Surya), Hidden Dreams (Rushal G A), Ashwa New York (Md Tahlib), Jailer (J H Arul), Virtuous (Darshan R N), Turkoman (B Nayak), Kazing (Y S Srinath), Mystical Grace (Md Ashraf Reza), 1-30.04 Won By:1 3/4,8 3/4,4 3/4,Nk,3/4,9 1/4 & 8 1/4 1st Two Named Impressed."
          },
          {
            "date": "26 Oct",
            "venue": "BAN",
            "clock": "600m outer sand (+0)",
            "note": "Turkoman (Faizan Khan) 45.5 Handy."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 8,
        "name": "BLAZING FIRE",
        "age": "4y b g",
        "pedigree": "Sanus Per Aquam(IRE) - Miss Celie(IRE)",
        "trainer": "Azhar Ali",
        "jockey": "M Prabhakaran",
        "wt": "60.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BB",
        "rtg": "23 / 21",
        "last5": "6-3-8-7-5-.",
        "tissue": "45/2",
        "rank": 6,
        "verdict": "Last: 18 Dec 26 BAN 1400M 5/8 beaten 11.25 at 15 off 21, 60.5kg. 0 days out. HCP 12. Latest work 24 Nov BAN: Blazing Fire (B L Paswan), Flamingo Dream (Vivek), 1-8 600/39 They moved well",
        "similar": "Nearest trip: 18 Dec 26 BAN 1400M Class 5, 5/8 beaten 11.25 vs VAFADAR.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "5",
            "field": "8",
            "beaten": "11.25L",
            "wt": "60.5",
            "odds": "15",
            "winner": "VAFADAR"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "7",
            "field": "8",
            "beaten": "17.5L",
            "wt": "55.5",
            "odds": "20",
            "winner": "WANGANUI"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "11",
            "beaten": "14.5L",
            "wt": "51.5",
            "odds": "30",
            "winner": "BORN TO RISE"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "3",
            "field": "8",
            "beaten": "2L",
            "wt": "61.5",
            "odds": "8",
            "winner": "ESTELLE"
          }
        ],
        "work": [
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "1000m inner sand (-7)",
            "note": "Blazing Fire (B L Paswan), Flamingo Dream (Vivek), 1-8 600/39 They moved well"
          },
          {
            "date": "26 Jul",
            "venue": "BAN",
            "clock": "1400m inner sand (-5)",
            "note": "Aquamatic (Shreyas Singh), Blazing Fire (B L Paswan), 1-39.5 1200 In 1-24.5 1000 In 1-9.5 600 In 40 Former Better."
          },
          {
            "date": "07 Jul",
            "venue": "BAN",
            "clock": "1000m inner sand (-7)",
            "note": "Jalwa (Sai Kiran), Blazing Fire (Vinod Shinde), 1-8 600 In 40 They Moved Well."
          },
          {
            "date": "28 Apr",
            "venue": "BAN",
            "clock": "1200m gate practice (-6)",
            "note": "Blazing Fire (Asirvatham), Jalwa (B.Paswan), 1-24 From 1200 to 600 in 41 Level jump and Former finished 2 lengths ahead."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 4,
        "name": "ART OF ROMANCE",
        "age": "5y b m",
        "pedigree": "Excellent Art(GB) - Tootsie Wootsie(IRE)",
        "trainer": "V Narayana Gowda",
        "jockey": "P Kiran Rai",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "20 / 18",
        "last5": "7-4-7-11-7-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 18 Dec 26 BAN 1400M 7/8 beaten 18.25 at 6 off 18, 59kg. 0 days out. HCP -11. Latest work 16 Jun BAN: Art Of Romance (Kiran Rai P), Big B (M Rajesh Kumar), 1-12 600 In 43 Former 3 Lengths Ahead.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1400M Class 5, 7/8 beaten 18.25 vs VAFADAR.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "7",
            "field": "8",
            "beaten": "18.25L",
            "wt": "59",
            "odds": "6",
            "winner": "VAFADAR"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "11",
            "field": "11",
            "beaten": "15L",
            "wt": "50",
            "odds": "20",
            "winner": "EBOTSE"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "7",
            "field": "11",
            "beaten": "13.5L",
            "wt": "51",
            "odds": "60",
            "winner": "BORN TO RISE"
          },
          {
            "date": "09 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "4",
            "field": "12",
            "beaten": "7.5L",
            "wt": "61",
            "odds": "7/2",
            "winner": "STAR HONOUR"
          }
        ],
        "work": [
          {
            "date": "16 Jun",
            "venue": "BAN",
            "clock": "1000m outer sand (-3)",
            "note": "Art Of Romance (Kiran Rai P), Big B (M Rajesh Kumar), 1-12 600 In 43 Former 3 Lengths Ahead."
          },
          {
            "date": "05 May",
            "venue": "BAN",
            "clock": "1200m gate practice (-7)",
            "note": "Forever Royal (Kiran Rai P), Art Of Romance (M Rajesh Kumar), 1-23 1200 To 600 In 39.5 They Jumped Out Well."
          },
          {
            "date": "17 Apr",
            "venue": "BAN",
            "clock": "1300m mock race (-17)",
            "note": "Mayne Magic (Antony Raj), Blue Storm (L A Rozario), Siege Courageous (R Girish), Lots Of Luck (Chetankalay), Art Of Romance (Rajeshkumar), My Visionary (Jagadeesh), Hyperdrive (Pavan), 1-19.65 Won By: 7l, 4 3/4, 2 3/4, 8, 11 1/4, 3 1/4."
          },
          {
            "date": "15 Apr",
            "venue": "BAN",
            "clock": "600m outer sand (Even)",
            "note": "Art Of Romance (RajeshKumar) 45 Easy."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 5,
        "name": "LORVEN'S GLORY",
        "age": "5y dkb m",
        "pedigree": "Gusto(GB) - Romany Spirit(IRE)",
        "trainer": "G Y Rajesh Babu",
        "jockey": "M Rajesh Kumar",
        "wt": "51",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "2 / 2",
        "last5": "7-5-4-4-8-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 18 Dec 26 BAN 1400M 8/8 beaten 31.75 at 10 off 2, 51kg. 0 days out. HCP -14. Latest work 10 Nov BAN: Lorven'S Glory (Tauseef Ahmed), Alpha Legend (Kiran Rai P), 1-28 1200 To 600 In 42.5 Level Jump And Former 4 Lengths Ahead.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1400M Class 5, 8/8 beaten 31.75 vs VAFADAR.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "8",
            "field": "8",
            "beaten": "31.75L",
            "wt": "51",
            "odds": "10",
            "winner": "VAFADAR"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "4",
            "field": "9",
            "beaten": "7L",
            "wt": "52",
            "odds": "5",
            "winner": "FLAMINGO DREAM"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "4",
            "field": "12",
            "beaten": "3.25L",
            "wt": "51",
            "odds": "8",
            "winner": "MEGHANN"
          },
          {
            "date": "16 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "5",
            "field": "12",
            "beaten": "5.5L",
            "wt": "51.5",
            "odds": "10",
            "winner": "LEGENDARY IMPACT"
          }
        ],
        "work": [
          {
            "date": "10 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (-2)",
            "note": "Lorven'S Glory (Tauseef Ahmed), Alpha Legend (Kiran Rai P), 1-28 1200 To 600 In 42.5 Level Jump And Former 4 Lengths Ahead."
          },
          {
            "date": "13 Sep",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Lorven'S Glory (M Rajesh Kumar) 39.5 Stretched."
          },
          {
            "date": "25 Aug",
            "venue": "BAN",
            "clock": "1200m gate practice (-5)",
            "note": "Lorven'S Glory (M Rajesh Kumar), Alpha Legend (Kiran Rai P), 1-24.5 1200 To 600 In 40 Level Jump And Former 4 Lengths Ahead."
          },
          {
            "date": "14 Apr",
            "venue": "BAN",
            "clock": "1200m gate practice (-4)",
            "note": "Mericle Beauty (Kiran Rai), Lorven's Glory (Rajesh Kumar), 1-25.5 From 1200 To 600 In 41 Former Finished 3 Lengths Ahead."
          }
        ]
      }
    ]
  },
  {
    "no": 4,
    "official": 67,
    "name": "The Krishna Plate Div-2",
    "class": "Class 4 / Horses Rated 20 To 45 5 Years Old And Over",
    "dist": "1200m",
    "time": "03:00 PM",
    "purse": "₹510000",
    "record": "30 Nov 2018 MAURITANIA 59.5 Kgs 1:09.94 Secs",
    "shape": "8-runner. Class 4 / Horses Rated 20 To 45 5 Years Old And Over",
    "similarRace": "IndiaRace: 1. FOREVER ROYAL (2) 2. CARTER (7) 3. DIVO (8). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win ANZAC PARADE (5).",
    "irPick": "1. FOREVER ROYAL (2) 2. CARTER (7) 3. DIVO (8)",
    "ourPick": "ANZAC PARADE (5)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 7,
        "name": "MICHIKO",
        "age": "5y b g",
        "pedigree": "Moonlight Magic(GB) - Merveilleuse",
        "trainer": "G Y Rajesh Babu",
        "jockey": "Rushal G A",
        "wt": "60",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "32 / 30",
        "last5": "1-6-10-6-7-.",
        "tissue": "21/1",
        "rank": 7,
        "verdict": "Last: 18 Dec 26 BAN 1200M 7/8 beaten 11 at 20 off 30, 60kg. 0 days out. HCP 18. Latest work 01 Sep BAN: Michiko (Kiran Rai P) 1-24.5 1200 To 600 In 44 Good Jump.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1200M Class 4, 7/8 beaten 11 vs AUGUSTO.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "7",
            "field": "8",
            "beaten": "11L",
            "wt": "60",
            "odds": "20",
            "winner": "AUGUSTO"
          },
          {
            "date": "24 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "6",
            "field": "12",
            "beaten": "9.25L",
            "wt": "58.5",
            "odds": "",
            "winner": "TIPPED OFF"
          },
          {
            "date": "25 Jul 26",
            "venue": "BAN",
            "dist": "1500m",
            "cls": "Class 4",
            "pos": "10",
            "field": "12",
            "beaten": "22.5L",
            "wt": "56",
            "odds": "20",
            "winner": "FREDERIKA"
          },
          {
            "date": "11 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "6",
            "field": "11",
            "beaten": "4.75L",
            "wt": "56",
            "odds": "10",
            "winner": "LOTS OF LUCK"
          }
        ],
        "work": [
          {
            "date": "01 Sep",
            "venue": "BAN",
            "clock": "1200m gate practice (-5)",
            "note": "Michiko (Kiran Rai P) 1-24.5 1200 To 600 In 44 Good Jump."
          },
          {
            "date": "16 Jun",
            "venue": "BAN",
            "clock": "1200m gate practice (-7)",
            "note": "Dr Ash (M Rajesh Kumar), Michiko (Kiran Rai P Evermore), 1-22.5 1200 To 600 In 43 Trio Good Jump And 5 & Dist Seperated Them."
          },
          {
            "date": "02 Jun",
            "venue": "BAN",
            "clock": "1200m gate practice (-9)",
            "note": "Il Volo (M Rajesh Kumar), Michiko (Kiran Rai P), 1-21 1200 to 600 in 40 They Jumped Out Well."
          },
          {
            "date": "26 May",
            "venue": "BAN",
            "clock": "1000m inner sand (-7)",
            "note": "Golden Mist (M Rajesh Kumar), Michiko (Kiran Rai P), 1-8 600 In 39 Former 5 Lengths Ahead."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 6,
        "name": "FOREVER ROYAL",
        "age": "5y b h",
        "pedigree": "Smuggler's Cove(IRE) - Starry Moment",
        "trainer": "V Narayana Gowda",
        "jockey": "M Rajesh Kumar",
        "wt": "59.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "27 / 29",
        "last5": "10-6-1-2-3-.",
        "tissue": "17/5",
        "rank": 2,
        "verdict": "Last: 18 Dec 26 BAN 1200M 3/8 beaten 2 at 90/100 off 29, 59.5kg. 0 days out. HCP 34. Latest work 10 Dec BAN: Forever Royal (M Rajesh Kumar), Tiger Bay (Kiran Rai P), 1-35 1400 To 600 In 53 Level Jump And Former 5 Lengths Ahead.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1200M Class 4, 3/8 beaten 2 vs AUGUSTO.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "3",
            "field": "8",
            "beaten": "2L",
            "wt": "59.5",
            "odds": "90/100",
            "winner": "AUGUSTO"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "2",
            "field": "12",
            "beaten": "3L",
            "wt": "56",
            "odds": "7",
            "winner": "ZOBEL"
          },
          {
            "date": "30 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "1",
            "field": "10",
            "beaten": "won",
            "wt": "58.5",
            "odds": "90/100",
            "winner": "FOREVER ROYAL"
          },
          {
            "date": "13 Jun 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "6",
            "field": "8",
            "beaten": "69.75L",
            "wt": "58.5",
            "odds": "4",
            "winner": "COSMIC QUEEN"
          }
        ],
        "work": [
          {
            "date": "10 Dec",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-10)",
            "note": "Forever Royal (M Rajesh Kumar), Tiger Bay (Kiran Rai P), 1-35 1400 To 600 In 53 Level Jump And Former 5 Lengths Ahead."
          },
          {
            "date": "26 Nov",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-6)",
            "note": "Forever Royal (Lave Kumar), Tiger Bay (M Rajesh Kumar), 1-39 1400 To 600 In 53 Level Jump And Former 8 Lengths Ahead."
          },
          {
            "date": "02 Nov",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Forever Royal (M Rajesh Kumar) 40 Easedup."
          },
          {
            "date": "30 Oct",
            "venue": "BAN",
            "clock": "600m inner sand (-6)",
            "note": "Forever Royal (M Rajesh Kumar) 39 Moved Well."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 5,
        "name": "AUGUSTO",
        "age": "8y dkb g",
        "pedigree": "Tenth Star(IRE) - Admiration",
        "trainer": "K Pradeep Annaiah",
        "jockey": "R N Darshan",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "27 / 28",
        "last5": "11-7-2-4-1-.",
        "tissue": "71/10",
        "rank": 3,
        "verdict": "Last: 18 Dec 26 BAN 1200M 1/8 beaten won at 9/4 off 28, 59kg. 0 days out. HCP 28. Latest work 27 Oct BAN: Augusto (A R Pradeep), Victoria Moon (Anish Anamo Hangal), 1-30 1200 to 600 in 47.5 Level jump and former 2 lengths ahead.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1200M Class 4, 1/8 beaten 0 vs AUGUSTO.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "59",
            "odds": "9/4",
            "winner": "AUGUSTO"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "10",
            "beaten": "3.75L",
            "wt": "53.5",
            "odds": "10",
            "winner": "SCARLETTE LADY"
          },
          {
            "date": "08 Oct 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "2",
            "field": "12",
            "beaten": "0.5L",
            "wt": "61.5",
            "odds": "9/2",
            "winner": "JOYFUL SPIRIT"
          },
          {
            "date": "24 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "7",
            "field": "12",
            "beaten": "10.5L",
            "wt": "55",
            "odds": "",
            "winner": "TIPPED OFF"
          }
        ],
        "work": [
          {
            "date": "27 Oct",
            "venue": "BAN",
            "clock": "1200m gate practice (Even)",
            "note": "Augusto (A R Pradeep), Victoria Moon (Anish Anamo Hangal), 1-30 1200 to 600 in 47.5 Level jump and former 2 lengths ahead."
          },
          {
            "date": "15 Sep",
            "venue": "BAN",
            "clock": "1200m gate practice (-8)",
            "note": "Mister Brown (Antony Raj), Augusto (A R Pradeep), 1-22 1200 To 600 In 41.5 They Jumped Out Well."
          },
          {
            "date": "29 Aug",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Augusto (A R Pradeep) 40 Handy."
          },
          {
            "date": "05 May",
            "venue": "BAN",
            "clock": "1200m gate practice (-4)",
            "note": "Augusto (Arvind Kumar N) 1-26 1200 To 600 In 40 Good Jump."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 1,
        "name": "LEGENDARY IMPACT",
        "age": "5y b m",
        "pedigree": "Declaration Of War(IRE) - Ultimate Legend",
        "trainer": "V Lokanath",
        "jockey": "V R Jagadeesh",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "28 / 28",
        "last5": "2-4-1-6-5-.",
        "tissue": "71/10",
        "rank": 4,
        "verdict": "Last: 18 Dec 26 BAN 1200M 5/8 beaten 4 at 10 off 28, 59kg. 0 days out. HCP 28. Latest work 08 Dec BAN: Breeze Bluster (Suhas.k), Legendary Impact (V R Jagadeesh), 1-12 800/42.5 Former pushed and finished 2 length ahead",
        "similar": "Nearest trip: 18 Dec 26 BAN 1200M Class 4, 5/8 beaten 4 vs AUGUSTO.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "8",
            "beaten": "4L",
            "wt": "59",
            "odds": "10",
            "winner": "AUGUSTO"
          },
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "6",
            "field": "8",
            "beaten": "6.75L",
            "wt": "54",
            "odds": "12",
            "winner": "AGRADOR"
          },
          {
            "date": "16 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "1",
            "field": "12",
            "beaten": "won",
            "wt": "59.5",
            "odds": "16/10",
            "winner": "LEGENDARY IMPACT"
          },
          {
            "date": "19 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "4",
            "field": "8",
            "beaten": "15.5L",
            "wt": "59.5",
            "odds": "6",
            "winner": "HONEYPOT"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-3)",
            "note": "Breeze Bluster (Suhas.k), Legendary Impact (V R Jagadeesh), 1-12 800/42.5 Former pushed and finished 2 length ahead"
          },
          {
            "date": "05 Jul",
            "venue": "BAN",
            "clock": "1400m mock race (-17)",
            "note": "Shamrock (Abhishek), Dyf (Aleemuddin), Legendary Impact (Vishal), Friya (Lave Kumar), Victoria Moon (Anish Anamo Hangal), 1-27.80 Won By:1 3/4,4 1/4,8 1/4 & 6 1st Named Impressed."
          },
          {
            "date": "03 Jun",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Legendary Impact (Suhas K) 44 Handy."
          },
          {
            "date": "29 May",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Legendary Impact (G.Vivek) 1-28 1200 To, 600 In 41 Extended."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 3,
        "name": "ANZAC PARADE",
        "age": "5y b m",
        "pedigree": "Dali(USA) - Semper Fidelis",
        "trainer": "S Dominic",
        "jockey": "Mohd Talib",
        "wt": "58.5",
        "al": "3.5",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "26 / 27",
        "last5": "6-1-5-2-2-.",
        "tissue": "6/5",
        "rank": 1,
        "verdict": "Last: 18 Dec 26 BAN 1200M 2/8 beaten 0 at 6 off 27, 58.5kg. 0 days out. 3.5kg claim. HCP 41. Latest work 31 Oct BAN: Anzac Parade (D Patel), Whitney (Tousif Khan), 40 They Level.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1200M Class 4, 2/8 beaten 0 vs AUGUSTO.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "2",
            "field": "8",
            "beaten": "0L",
            "wt": "58.5",
            "odds": "6",
            "winner": "AUGUSTO"
          },
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "2",
            "field": "8",
            "beaten": "0L",
            "wt": "54.5",
            "odds": "9",
            "winner": "ZAYANA"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "11",
            "beaten": "4.5L",
            "wt": "53",
            "odds": "12",
            "winner": "EBOTSE"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "58",
            "odds": "10",
            "winner": "ANZAC PARADE"
          }
        ],
        "work": [
          {
            "date": "31 Oct",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Anzac Parade (D Patel), Whitney (Tousif Khan), 40 They Level."
          },
          {
            "date": "28 Aug",
            "venue": "BAN",
            "clock": "1000m outer sand (+1)",
            "note": "Anzac Parade (Tousif Khan) 1-16 600 In 46 Easy."
          },
          {
            "date": "22 Aug",
            "venue": "BAN",
            "clock": "1200m outer sand (+0)",
            "note": "Anzac Parade (Tousif Khan) 1-30.5 1000 In 1-14.5, 600 In 46 Easy."
          },
          {
            "date": "23 Apr",
            "venue": "BAN",
            "clock": "1200m outer sand (+1)",
            "note": "Noble Cause (L A Rozario), Anzac Parade (Rayanahmed), 1-31 1000/1-14 600/45 Former Finished 5 Length Ahead."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 8,
        "name": "DR ASH",
        "age": "5y b g",
        "pedigree": "Tenth Star(IRE) - Riverbank(GB)",
        "trainer": "Sharat Kumar",
        "jockey": "N Ganesh",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "25 / 25",
        "last5": "8-5-7-5-6-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 18 Dec 26 BAN 1200M 6/8 beaten 8.25 at 10 off 25, 57.5kg. 0 days out. HCP 14. Latest work 01 Sep BAN: Dr Ash (M Naveen) 1-34 1200 To 600 In 47 Good Jump.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1200M Class 4, 6/8 beaten 8.25 vs AUGUSTO.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "8",
            "beaten": "8.25L",
            "wt": "57.5",
            "odds": "10",
            "winner": "AUGUSTO"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "5",
            "field": "9",
            "beaten": "14.75L",
            "wt": "54",
            "odds": "15",
            "winner": "ZAKHAROVA"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "7",
            "field": "12",
            "beaten": "5L",
            "wt": "62.5",
            "odds": "6",
            "winner": "MEGHANN"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "11",
            "beaten": "10.25L",
            "wt": "58.5",
            "odds": "12",
            "winner": "FLAVIANUS"
          }
        ],
        "work": [
          {
            "date": "01 Sep",
            "venue": "BAN",
            "clock": "1200m gate practice (+4)",
            "note": "Dr Ash (M Naveen) 1-34 1200 To 600 In 47 Good Jump."
          },
          {
            "date": "25 Aug",
            "venue": "BAN",
            "clock": "1200m gate practice (-7)",
            "note": "White Secret (Rb), Dr Ash (M Naveen), 1-22.5 1200 To 600 In 40.5 Level Jump And Former Distance Ahead."
          },
          {
            "date": "16 Jun",
            "venue": "BAN",
            "clock": "1200m gate practice (-7)",
            "note": "Dr Ash (M Rajesh Kumar), Michiko (Kiran Rai P Evermore), 1-22.5 1200 To 600 In 43 Trio Good Jump And 5 & Dist Seperated Them."
          },
          {
            "date": "31 May",
            "venue": "BAN",
            "clock": "1200m mock race (-12)",
            "note": "Sicyon (Yash Narredu), Ad Meliora (A A Vikrant), Lex Luthor (Vishal Bunde), Sundance Kid (A R Pradeep), Joyful Spirit (Kiran Rai P), Dr Ash (M Rajesh Kumar), 1-17.37 Won By:14,1/2,Nk,1/2 & 1 Sicyon Won Start To Finished Impressed And Keep Watch Joyful Spirt."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 4,
        "name": "CARTER",
        "age": "5y b g",
        "pedigree": "Multitude - Usha",
        "trainer": "Md Sajid Qureshi",
        "jockey": "Withdrawn",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-HD",
        "rtg": "24 / 24",
        "last5": "8-5-3-2-3-.",
        "tissue": "71/10",
        "rank": 5,
        "verdict": "Last: 18 Dec 26 BAN 1200M 0/8 beaten 0 at ? off 24, 57kg. 0 days out. HCP 28. Latest work 14 Dec BAN: Carter (Md Tahlib), N R I Supremepower (Sameer Qureshi), 1-12.5 600/44 They moved well",
        "similar": "Nearest trip: 18 Dec 26 BAN 1200M Class 4, 0/8 beaten 0 vs AUGUSTO.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "0",
            "field": "8",
            "beaten": "0L",
            "wt": "57",
            "odds": "",
            "winner": "AUGUSTO"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "3",
            "field": "10",
            "beaten": "7.25L",
            "wt": "62",
            "odds": "6",
            "winner": "THE GOLDEN DREAM"
          },
          {
            "date": "16 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "2",
            "field": "11",
            "beaten": "7.25L",
            "wt": "61",
            "odds": "13/4",
            "winner": "SHAMSHEER"
          },
          {
            "date": "18 Sep 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "3",
            "field": "11",
            "beaten": "2.25L",
            "wt": "60",
            "odds": "7/4",
            "winner": "DESERT SHIELD"
          }
        ],
        "work": [
          {
            "date": "14 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Carter (Md Tahlib), N R I Supremepower (Sameer Qureshi), 1-12.5 600/44 They moved well"
          },
          {
            "date": "09 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Carter (Sameer Qureshi) 1-28 1000 In 1-13.5 600 In 46 Pushed."
          },
          {
            "date": "09 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Carter (Sameer Qureshi) 1-13.5 600 In 43.5 Pushed."
          },
          {
            "date": "29 Oct",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Carter (Sameer Qureshi), Count Basie (Mohd Talib), 1-12.5 600 In 44 Former 4 Lengths Ahead."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 2,
        "name": "DIVO",
        "age": "6y dkb g",
        "pedigree": "Fiero(JPN) - Fjord",
        "trainer": "S Shoban Babu",
        "jockey": "A R Pradeep",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-BB-HB",
        "rtg": "26 / 24",
        "last5": "2-10-4-5-4-.",
        "tissue": "99/8",
        "rank": 6,
        "verdict": "Last: 18 Dec 26 BAN 1200M 4/8 beaten 2.75 at 5 off 24, 57kg. 0 days out. HCP 23. Latest work 10 Dec BAN: Divo (Chethan Kalay) 1-43 1400 To 600 In 59 Jumped Out Well.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1200M Class 4, 4/8 beaten 2.75 vs AUGUSTO.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "8",
            "beaten": "2.75L",
            "wt": "57",
            "odds": "5",
            "winner": "AUGUSTO"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "11",
            "beaten": "11.75L",
            "wt": "53",
            "odds": "30",
            "winner": "BORN TO RISE"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "11",
            "beaten": "2.75L",
            "wt": "54.5",
            "odds": "15",
            "winner": "CARAT LOVE"
          },
          {
            "date": "19 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "10",
            "field": "10",
            "beaten": "27.5L",
            "wt": "55.5",
            "odds": "10",
            "winner": "DONCASTER BELLE"
          }
        ],
        "work": [
          {
            "date": "10 Dec",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-2)",
            "note": "Divo (Chethan Kalay) 1-43 1400 To 600 In 59 Jumped Out Well."
          },
          {
            "date": "25 Aug",
            "venue": "BAN",
            "clock": "1200m gate practice (Even)",
            "note": "Divo (Chethan Kalay) 1-30 1200 To 600 In 47 Good Jump."
          },
          {
            "date": "04 Jun",
            "venue": "BAN",
            "clock": "1400m gate practice (-1)",
            "note": "Double Vision (V R Jagadeesh), Divo (Chethan Kalay), 1-43.5 1400 To 600 In 56.5 They Jumped Out Well."
          },
          {
            "date": "21 Apr",
            "venue": "BAN",
            "clock": "1200m gate practice (-4)",
            "note": "My Solitaire (Jagadeesh), Divo (Chetan Kalay), 1-26 From 1200 to 600 in 41 Former finished 4 length ahead."
          }
        ]
      }
    ]
  },
  {
    "no": 5,
    "official": 68,
    "name": "Dr. M.A.M. Ramaswamy Memorial Trophy",
    "class": "Class 1 / Horses Rated 80 And Above 60-85 Eligible",
    "dist": "1200m",
    "time": "03:30 PM",
    "purse": "₹1100000",
    "record": "30 Nov 2018 MAURITANIA 59.5 Kgs 1:09.94 Secs",
    "shape": "3-runner. Class 1 / Horses Rated 80 And Above 60-85 Eligible",
    "similarRace": "IndiaRace: 1. REGAL REALITY (3) 2. RICARDO (1) 3. PROMISEOFTHEFUTURE (2). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win RICARDO (1).",
    "irPick": "1. REGAL REALITY (3) 2. RICARDO (1) 3. PROMISEOFTHEFUTURE (2)",
    "ourPick": "RICARDO (1)",
    "nap": true,
    "runners": [
      {
        "cloth": 1,
        "draw": 3,
        "name": "RICARDO",
        "age": "6y b h",
        "pedigree": "Dali(USA) - Earl Grey",
        "trainer": "Arjun Mangalorkar",
        "jockey": "Aleemuddin",
        "wt": "61.5",
        "al": "1.5",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "103 / 103",
        "last5": "8-2-4-3-2-.",
        "tissue": "1/4",
        "rank": 1,
        "verdict": "Last: 18 Dec 26 BAN 1200M 2/3 beaten 0.5 at 68/100 off 103, 61.5kg. 0 days out. 1.5kg claim. HCP 118. Latest work 12 Dec BAN: Ricardo (Antony Raj) 1-28 1000/1-11.5, 600/42 Good",
        "similar": "Nearest trip: 18 Dec 26 BAN 1200M Class 1, 2/3 beaten 0.5 vs PROMISEOFTHEFUTURE.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "2",
            "field": "3",
            "beaten": "0.5L",
            "wt": "61.5",
            "odds": "68/100",
            "winner": "PROMISEOFTHEFUTURE"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "3",
            "field": "8",
            "beaten": "2.75L",
            "wt": "54",
            "odds": "20",
            "winner": "MONEY BAGS"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "For Horses",
            "pos": "4",
            "field": "7",
            "beaten": "2.75L",
            "wt": "58.5",
            "odds": "12",
            "winner": "EFFICACY"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 1",
            "pos": "2",
            "field": "6",
            "beaten": "1.25L",
            "wt": "61.5",
            "odds": "9",
            "winner": "REGAL REALITY"
          }
        ],
        "work": [
          {
            "date": "12 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Ricardo (Antony Raj) 1-28 1000/1-11.5, 600/42 Good"
          },
          {
            "date": "05 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Ricardo (Aleemuddin) 1-29 1000 In 1-11 600 In 42.5 Stretched."
          },
          {
            "date": "31 Oct",
            "venue": "BAN",
            "clock": "1200m outer sand (-4)",
            "note": "Ricardo (Aleemuddin) 1-25.5 1000 In 1-9 600 In 42.5 Stretched Out Well."
          },
          {
            "date": "25 Jul",
            "venue": "BAN",
            "clock": "1200m outer sand (-3)",
            "note": "Ricardo (Aleemuddin) 1-27 1000 In 1-12 600 In 42 Note."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 1,
        "name": "PROMISEOFTHEFUTURE",
        "age": "5y ch g",
        "pedigree": "Speaking Of Which(IRE) - Arlene",
        "trainer": "Irfan Ghatala",
        "jockey": "L Alex Rozario",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "0 / 92",
        "last5": "3-2-1-5-1-.",
        "tissue": "23/2",
        "rank": 2,
        "verdict": "Last: 18 Dec 26 BAN 1200M 1/3 beaten won at 12 off 92, 56kg. 0 days out. HCP 92. Latest work 08 Dec BAN: Promiseofthefuture (Rozario) 1-25.5 600/44 Good jump",
        "similar": "Nearest trip: 18 Dec 26 BAN 1200M Class 1, 1/3 beaten 0 vs PROMISEOFTHEFUTURE.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "1",
            "field": "3",
            "beaten": "won",
            "wt": "56",
            "odds": "12",
            "winner": "PROMISEOFTHEFUTURE"
          },
          {
            "date": "25 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "0",
            "field": "9",
            "beaten": "0L",
            "wt": "54",
            "odds": "",
            "winner": "SHAMROCK"
          },
          {
            "date": "26 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "For Horses",
            "pos": "5",
            "field": "8",
            "beaten": "6.5L",
            "wt": "54",
            "odds": "15",
            "winner": "ALFONSINE"
          },
          {
            "date": "27 Jun 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 1",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "50",
            "odds": "11/10",
            "winner": "PROMISEOFTHEFUTURE"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (-4)",
            "note": "Promiseofthefuture (Rozario) 1-25.5 600/44 Good jump"
          },
          {
            "date": "19 Jul",
            "venue": "BAN",
            "clock": "1400m mock race (-17)",
            "note": "Black Irish (Pavan), Promiseofthefuture (Anish Hangal), Pyrite (Mohd Talib), Frederika (S.Sachin), 1-27.64 Shd,3 1/4 & 6 1st Named Impressed."
          },
          {
            "date": "03 May",
            "venue": "BAN",
            "clock": "1400m mock race (-18)",
            "note": "Promiseofthefuture (Pavan), Adelanto (Kiran Rai P), Eternal Glory (Darshan R N), 1-26.86 Won By:4 1/4 & 9 1/4 1st Named Impressed."
          },
          {
            "date": "28 Apr",
            "venue": "BAN",
            "clock": "1200m gate practice (-4)",
            "note": "Promiseofthefuture (Pavan) 1-25.5 From 1200 to 600 in 44.5 Good jump."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 2,
        "name": "REGAL REALITY",
        "age": "5y b m",
        "pedigree": "Excellent Art(GB) - Silver Beauty",
        "trainer": "S S Attaollahi",
        "jockey": "Akshay Kumar",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "97 / 92",
        "last5": "1-5-1-6-3-.",
        "tissue": "109/5",
        "rank": 3,
        "verdict": "Last: 18 Dec 26 BAN 1200M 3/3 beaten 4 at 5/2 off 92, 56kg. 0 days out. HCP 86. Latest work 06 Dec BAN: Regal Reality (Shreyas Singh) 1-43 1200 In 1-27 1000 In 1-12 600 In 43 Moved Well.",
        "similar": "Nearest trip: 18 Dec 26 BAN 1200M Class 1, 3/3 beaten 4 vs PROMISEOFTHEFUTURE.",
        "form": [
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "3",
            "field": "3",
            "beaten": "4L",
            "wt": "56",
            "odds": "5/2",
            "winner": "PROMISEOFTHEFUTURE"
          },
          {
            "date": "30 Aug 26",
            "venue": "HYD",
            "dist": "1400m",
            "cls": "Class 1",
            "pos": "6",
            "field": "9",
            "beaten": "4.75L",
            "wt": "50",
            "odds": "20",
            "winner": "ECHOES OF TIME"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 1",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "50",
            "odds": "13/10",
            "winner": "REGAL REALITY"
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "5",
            "field": "12",
            "beaten": "4.25L",
            "wt": "50",
            "odds": "18/10",
            "winner": "MASATO"
          }
        ],
        "work": [
          {
            "date": "06 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (-2)",
            "note": "Regal Reality (Shreyas Singh) 1-43 1200 In 1-27 1000 In 1-12 600 In 43 Moved Well."
          },
          {
            "date": "06 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Regal Reality (Trevor Patel) 1-28 1000 In 1-14 600 In 45 Pushed."
          },
          {
            "date": "30 Oct",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Regal Reality (Shreyas Singh) 1-29 1000 In 1-14 600 In 43 Stretched Out Well."
          },
          {
            "date": "20 Aug",
            "venue": "BAN",
            "clock": "1000m inner sand (-7)",
            "note": "Regal Reality (Shreyas Singh) 1-7.5 600 In 39 Moved Well."
          }
        ]
      }
    ]
  },
  {
    "no": 6,
    "official": 69,
    "name": "The Karnataka Police Trophy",
    "class": "Class 3 / Horses Rated 40 To 65",
    "dist": "1400m",
    "time": "04:00 PM",
    "purse": "₹630000",
    "record": "12 Jul 2026 MONEY BAGS 52 Kgs 1:22.36 Secs",
    "shape": "12-runner. Class 3 / Horses Rated 40 To 65",
    "similarRace": "IndiaRace: 1. SHINING WAYS (1) 2. ROYAL VANGUARD (6) 3. GARZIAN (12). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win SHINING WAYS (1).",
    "irPick": "1. SHINING WAYS (1) 2. ROYAL VANGUARD (6) 3. GARZIAN (12)",
    "ourPick": "SHINING WAYS (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 10,
        "name": "SHINING WAYS",
        "age": "3y ch c",
        "pedigree": "Sanus Per Aquam(IRE) - Schiavone",
        "trainer": "Satish Narredu",
        "jockey": "Suraj Narredu",
        "wt": "61.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-HB",
        "rtg": "59 / 63",
        "last5": "4-1-2-2-4-.",
        "tissue": "5/2",
        "rank": 1,
        "verdict": "Last: 24 Oct 26 MYS 1400M 2/16 beaten 5 at 18/10 off 59, 59.5kg. 55 days out. HCP 58. Latest work 08 Dec BAN: Shining Ways (Suraj Narredu) 1-8.5 600/40 Moved freely",
        "similar": "Nearest trip: 24 Oct 26 MYS 1400M Class 3, 2/16 beaten 5 vs REFINED AGGRESSION.",
        "form": [
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "2",
            "field": "16",
            "beaten": "5L",
            "wt": "59.5",
            "odds": "18/10",
            "winner": "REFINED AGGRESSION"
          },
          {
            "date": "11 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "2",
            "field": "6",
            "beaten": "4.25L",
            "wt": "56",
            "odds": "20",
            "winner": "IRON MIRAGE"
          },
          {
            "date": "27 Jun 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "59",
            "odds": "75/100",
            "winner": "SHINING WAYS"
          },
          {
            "date": "31 May 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "4",
            "field": "6",
            "beaten": "14.25L",
            "wt": "52.5",
            "odds": "15",
            "winner": "D'ARTAGNAN"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1000m inner sand (-6)",
            "note": "Shining Ways (Suraj Narredu) 1-8.5 600/40 Moved freely"
          },
          {
            "date": "01 Dec",
            "venue": "BAN",
            "clock": "1000m inner sand (-9)",
            "note": "Shining Ways (Suraj Narredu) 1-6 600 In 38 Worked Well."
          },
          {
            "date": "20 Oct",
            "venue": "BAN",
            "clock": "1000m inner sand (-7)",
            "note": "Shining Ways (Suraj Narredu) 1-8 600 In 39.5 Impressed."
          },
          {
            "date": "13 Oct",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-11)",
            "note": "Shining Ways (Suraj Narredu), Gordon (Darshan R N), 1-19 1200 To 600 In 40.5 Level Jump Former Distance Infront."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 1,
        "name": "LA MCQUEEN",
        "age": "5y b h",
        "pedigree": "Be Safe - Panthera",
        "trainer": "Arjun Mangalorkar",
        "jockey": "Aleemuddin",
        "wt": "59",
        "al": "1.5",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "60 / 58",
        "last5": "4-1-3-7-5-.",
        "tissue": "23/8",
        "rank": 2,
        "verdict": "Last: 08 Nov 26 BAN 1200M 7/11 beaten 8 at 20 off 60, 60kg. 40 days out. 1.5kg claim. HCP 57.",
        "similar": "Nearest trip: 08 Nov 26 BAN 1200M Class 3, 7/11 beaten 8 vs HAZEL.",
        "form": [
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "7",
            "field": "11",
            "beaten": "8L",
            "wt": "60",
            "odds": "20",
            "winner": "HAZEL"
          },
          {
            "date": "11 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "0",
            "field": "11",
            "beaten": "0L",
            "wt": "60",
            "odds": "",
            "winner": "JERSEY KING"
          },
          {
            "date": "27 Jun 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "3",
            "field": "9",
            "beaten": "4L",
            "wt": "60",
            "odds": "9",
            "winner": "DEFENCE COUNSEL"
          },
          {
            "date": "24 May 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "54",
            "odds": "13/4",
            "winner": "LA MCQUEEN"
          }
        ],
        "work": []
      },
      {
        "cloth": 3,
        "draw": 5,
        "name": "THE LEADER",
        "age": "5y b g",
        "pedigree": "Ampere(FR) - Je Suis",
        "trainer": "Azhar Ali",
        "jockey": "N Darshan",
        "wt": "58.5",
        "al": "2.5",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "59 / 57",
        "last5": "5-5-3-8-9-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 12 Dec 26 BAN 1400M 0/9 beaten 0 at ? off 57, 58.5kg. 6 days out. 2.5kg claim. HCP 36. Latest work 26 Sep BAN: The Leader (B L Paswan) 1-25 1000 In 1-9.5 600 In 41 Improved.",
        "similar": "Nearest trip: 12 Dec 26 BAN 1400M Class 3, 0/9 beaten 0 vs ABSOLUTE FORCE.",
        "form": [
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "0",
            "field": "9",
            "beaten": "0L",
            "wt": "58.5",
            "odds": "",
            "winner": "ABSOLUTE FORCE"
          },
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "8",
            "field": "11",
            "beaten": "16.5L",
            "wt": "59.5",
            "odds": "15",
            "winner": "BLACK IRISH"
          },
          {
            "date": "30 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "3",
            "field": "12",
            "beaten": "4.75L",
            "wt": "58.5",
            "odds": "13/4",
            "winner": "MISTER BROWN"
          },
          {
            "date": "30 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "0",
            "field": "12",
            "beaten": "0L",
            "wt": "58.5",
            "odds": "",
            "winner": "STORM SHADOW"
          }
        ],
        "work": [
          {
            "date": "26 Sep",
            "venue": "BAN",
            "clock": "1200m outer sand (-5)",
            "note": "The Leader (B L Paswan) 1-25 1000 In 1-9.5 600 In 41 Improved."
          },
          {
            "date": "22 Sep",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-7)",
            "note": "The Leader (B L Paswan D Fronx) 1-23 1200 To 600 In 43 Level Jump And Former 5 Lengths Ahead."
          },
          {
            "date": "19 Sep",
            "venue": "BAN",
            "clock": "1200m outer sand (Even)",
            "note": "The Leader (B L Paswan) 1-30 1000 In 1-15 600 In 45.5 Handy."
          },
          {
            "date": "05 Sep",
            "venue": "BAN",
            "clock": "1200m outer sand (-4)",
            "note": "The Leader (B L Paswan) 1-26 1000 In 1-10.5 600 In 42.5 Moved Well."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 3,
        "name": "KISS OF GREY",
        "age": "4y gr f",
        "pedigree": "Akeed Champion(GB) - Silver Cruise",
        "trainer": "Satish Narredu",
        "jockey": "Vishwa V",
        "wt": "57",
        "al": "5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "54 / 54",
        "last5": "7-5-1-6-6-.",
        "tissue": "91/5",
        "rank": 8,
        "verdict": "Last: 27 Nov 26 BAN 1400M 6/11 beaten 11.75 at 8 off 54, 57kg. 21 days out. 5kg claim. HCP 41. Latest work 15 Dec BAN: Surge Phoenix (Suraj Narredu), Kiss Of Grey (Darshan R N), 1-27.5 1000 In 1-11.5 600 In 43 Former Started 2 Lengths Behind And Finished Level.",
        "similar": "Nearest trip: 27 Nov 26 BAN 1400M Class 3, 6/11 beaten 11.75 vs BLACK IRISH.",
        "form": [
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "6",
            "field": "11",
            "beaten": "11.75L",
            "wt": "57",
            "odds": "8",
            "winner": "BLACK IRISH"
          },
          {
            "date": "25 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "1",
            "field": "16",
            "beaten": "won",
            "wt": "62",
            "odds": "12",
            "winner": "KISS OF GREY"
          },
          {
            "date": "26 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "5",
            "field": "10",
            "beaten": "6.5L",
            "wt": "55.5",
            "odds": "20",
            "winner": "VALIANT STREAM"
          },
          {
            "date": "13 Jun 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "7",
            "field": "8",
            "beaten": "30.75L",
            "wt": "54.5",
            "odds": "20",
            "winner": "OLIVER"
          }
        ],
        "work": [
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Surge Phoenix (Suraj Narredu), Kiss Of Grey (Darshan R N), 1-27.5 1000 In 1-11.5 600 In 43 Former Started 2 Lengths Behind And Finished Level."
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Kiss Of Grey (Md Tahlib) 1-12.5 600/42 Good"
          },
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Kiss Of Grey (Md Tahlib), Virtuous (Suraj Narredu), 1-28.5 1000/1-12, 600/42.5 Former better"
          },
          {
            "date": "20 Oct",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Routing Run (Suraj Narredu), Kiss Of Grey (Darshan R N), 1-29 1000 In 1-11 600 In 41.5 Forme Easily 3 Lengths Ahead."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 2,
        "name": "MONTERIO",
        "age": "5y b g",
        "pedigree": "Cougar Mountain(IRE) - Hugoshair(IRE)",
        "trainer": "K Pradeep Annaiah",
        "jockey": "Surya P",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "54 / 54",
        "last5": "7-5-8-3-11-.",
        "tissue": "95/8",
        "rank": 6,
        "verdict": "Last: 12 Dec 26 BAN 1400M 3/9 beaten 5.75 at 20 off 54, 57kg. 6 days out. HCP 45. Latest work 06 Nov BAN: Monterio (Anish Anamo Hangal) 39 Good.",
        "similar": "Nearest trip: 12 Dec 26 BAN 1400M Class 3, 3/9 beaten 5.75 vs FINAL CALL.",
        "form": [
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "3",
            "field": "9",
            "beaten": "5.75L",
            "wt": "57",
            "odds": "20",
            "winner": "FINAL CALL"
          },
          {
            "date": "15 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "8",
            "field": "12",
            "beaten": "7.25L",
            "wt": "58",
            "odds": "11/2",
            "winner": "GLORIOUSNESS"
          },
          {
            "date": "30 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "5",
            "field": "12",
            "beaten": "9.25L",
            "wt": "59",
            "odds": "12",
            "winner": "MISTER BROWN"
          },
          {
            "date": "30 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "7",
            "field": "12",
            "beaten": "10.75L",
            "wt": "60",
            "odds": "10",
            "winner": "STORM SHADOW"
          }
        ],
        "work": [
          {
            "date": "06 Nov",
            "venue": "BAN",
            "clock": "600m inner sand (-6)",
            "note": "Monterio (Anish Anamo Hangal) 39 Good."
          },
          {
            "date": "09 Oct",
            "venue": "BAN",
            "clock": "1000m inner sand (-9)",
            "note": "Monterio (Anish Anamo Hangal) 1-6 600 In 39 Moved Well."
          },
          {
            "date": "26 Sep",
            "venue": "BAN",
            "clock": "1000m inner sand (-6)",
            "note": "Monterio (Chethan Kalay) 1-9 600 In 40 Moved Well."
          },
          {
            "date": "28 Jul",
            "venue": "BAN",
            "clock": "1000m outer sand (-4)",
            "note": "Monterio (Rozario) 1-11 600 In 43 Moved Well."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 11,
        "name": "ROYAL VANGUARD",
        "age": "3y dkb g",
        "pedigree": "Top Class(USA) - Go My Girl",
        "trainer": "Prasanna Kumar",
        "jockey": "P Trevor",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "43 / 53",
        "last5": "2-11-1-1-1-.",
        "tissue": "24/5",
        "rank": 3,
        "verdict": "Last: 28 Nov 26 BAN 1600M 1/9 beaten won at 70/100 off 43, 61.5kg. 20 days out. HCP 53. Latest work 15 Dec BAN: Knotty Tale (B Harish), Royal Vanguard (J H Arul), 1-13.5 600 In 42 Former Started 4 Lengths Behind And Finished Level.",
        "similar": "Nearest trip: 28 Nov 26 BAN 1600M Class 4, 1/9 beaten 0 vs ROYAL VANGUARD.",
        "form": [
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "61.5",
            "odds": "70/100",
            "winner": "ROYAL VANGUARD"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "57",
            "odds": "14/10",
            "winner": "ROYAL VANGUARD"
          },
          {
            "date": "25 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "11",
            "field": "16",
            "beaten": "110.5L",
            "wt": "56.5",
            "odds": "15/4",
            "winner": "KISS OF GREY"
          },
          {
            "date": "30 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "2",
            "field": "8",
            "beaten": "3.25L",
            "wt": "56",
            "odds": "5",
            "winner": "BLAZING PEARL"
          }
        ],
        "work": [
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Knotty Tale (B Harish), Royal Vanguard (J H Arul), 1-13.5 600 In 42 Former Started 4 Lengths Behind And Finished Level."
          },
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "600m inner sand (-6)",
            "note": "Royal Vanguard (J H Arul), Queen's Reign (RB), 39 They level"
          },
          {
            "date": "08 Nov",
            "venue": "BAN",
            "clock": "1400m mock race (-14)",
            "note": "Royal Vanguard (P Surya), Hidden Dreams (Rushal G A), Ashwa New York (Md Tahlib), Jailer (J H Arul), Virtuous (Darshan R N), Turkoman (B Nayak), Kazing (Y S Srinath), Mystical Grace (Md Ashraf Reza), 1-30.04 Won By:1 3/4,8 3/4,4 3/4,Nk,3/4,9 1/4 & 8 1/4 1st Two Named Impressed."
          },
          {
            "date": "13 Oct",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-6)",
            "note": "Royal Vanguard (Chethan Kalay), Maxima (P Surya), 1-23.5 1200 To 600 In 42 They Jumped Out Well."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 12,
        "name": "CARAT LOVE",
        "age": "5y b m",
        "pedigree": "Smuggler's Cove(IRE) - Zellers(GB)",
        "trainer": "M P Vishesh",
        "jockey": "R N Manjhi",
        "wt": "55.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "51 / 51",
        "last5": "2-1-2-11-10-.",
        "tissue": "17/2",
        "rank": 4,
        "verdict": "Last: 27 Nov 26 BAN 1100M 11/12 beaten 21.25 at 12 off 51, 55.5kg. 21 days out. HCP 48. Latest work 24 Nov BAN: Carat Love (Ram Nandan Manjhi) 1-15 600/44 Extended",
        "similar": "Nearest trip: 13 Nov 26 BAN 1200M Class 3, 2/8 beaten 0 vs SPLENDID DREAM.",
        "form": [
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 3",
            "pos": "11",
            "field": "12",
            "beaten": "21.25L",
            "wt": "55.5",
            "odds": "12",
            "winner": "SIEGE STORM"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "2",
            "field": "8",
            "beaten": "0L",
            "wt": "54.5",
            "odds": "12",
            "winner": "SPLENDID DREAM"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "59.5",
            "odds": "6/4",
            "winner": "CARAT LOVE"
          },
          {
            "date": "19 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "2",
            "field": "9",
            "beaten": "3.25L",
            "wt": "58",
            "odds": "10",
            "winner": "VIBRANT QUEEN"
          }
        ],
        "work": [
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (Even)",
            "note": "Carat Love (Ram Nandan Manjhi) 1-15 600/44 Extended"
          },
          {
            "date": "20 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Carat Love (Vishwa V) 43.5 Stretched."
          },
          {
            "date": "10 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (-6)",
            "note": "Days Date (A R Pradeep), Carat Love (Anish Hangal), Windcleaver (Deepk Kumar), 1-24 1200 To 600 In 40 All Level Jump And 1 & 8 Lengths Seperated Them."
          },
          {
            "date": "23 Jun",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Carat Love (A R Pradeep) 43 Moved Well."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 4,
        "name": "DYNAMIC FORCE",
        "age": "6y dkb g",
        "pedigree": "Western Aristocrat(USA) - Summer Wine",
        "trainer": "G Y Rajesh Babu",
        "jockey": "Tauseef Ahmed",
        "wt": "55.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-VISOR",
        "rtg": "51 / 51",
        "last5": "5-1-5-8-8-.",
        "tissue": "19/2",
        "rank": 5,
        "verdict": "Last: 11 Dec 26 BAN 1300M 8/8 beaten 21.75 at 20 off 51, 57kg. 7 days out. HCP 47. Latest work 08 Dec BAN: Dynamic Force (Kiran Rai P) 44 Pushed",
        "similar": "Nearest trip: 11 Dec 26 BAN 1300M Class 3, 8/8 beaten 21.75 vs BORN TO RISE.",
        "form": [
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 3",
            "pos": "8",
            "field": "8",
            "beaten": "21.75L",
            "wt": "57",
            "odds": "20",
            "winner": "BORN TO RISE"
          },
          {
            "date": "09 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "5",
            "field": "12",
            "beaten": "2.5L",
            "wt": "55.5",
            "odds": "9/2",
            "winner": "MALET SPRING"
          },
          {
            "date": "25 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "61",
            "odds": "",
            "winner": "DYNAMIC FORCE"
          },
          {
            "date": "17 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "5",
            "field": "9",
            "beaten": "11L",
            "wt": "51.5",
            "odds": "16",
            "winner": "SASSY SARAH"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Dynamic Force (Kiran Rai P) 44 Pushed"
          },
          {
            "date": "03 Dec",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-6)",
            "note": "Dynamic Force (Kiran Rai P) 1-38.5 1400 To 600 In 55.5 Good Jump."
          },
          {
            "date": "19 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Dynamic Force (Kiran Rai P) 1-13.5 600 In 42 Stretched."
          },
          {
            "date": "11 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (-1)",
            "note": "Dynamic Force (Tauseef Ahmed), Tiger Bay (Kiran Rai P), 1-44 1200 In 1-28 1000 In 1-14 600 In 46 They level."
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 6,
        "name": "BATTLE LASS",
        "age": "6y dkb g",
        "pedigree": "Win Legend(JPN) - Mannat",
        "trainer": "K Pradeep Annaiah",
        "jockey": "B Nayak",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BB-BLK",
        "rtg": "49 / 49",
        "last5": "5-10-8-9-12-.",
        "tissue": "24/1",
        "rank": 12,
        "verdict": "Last: 11 Jul 26 BAN 1400M 9/9 beaten 18.75 at 25 off 49, 58.5kg. 160 days out. HCP 13. Latest work 23 Jun BAN: Battle Lass (S.sachin) 1-24 1200 To 600 In 44 Jumped Out Well.",
        "similar": "Nearest trip: 11 Jul 26 BAN 1400M Class 3, 9/9 beaten 18.75 vs CORINTHIAN.",
        "form": [
          {
            "date": "11 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "9",
            "field": "9",
            "beaten": "18.75L",
            "wt": "58.5",
            "odds": "25",
            "winner": "CORINTHIAN"
          },
          {
            "date": "27 Jun 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "8",
            "field": "9",
            "beaten": "15.75L",
            "wt": "56",
            "odds": "20",
            "winner": "DEFENCE COUNSEL"
          },
          {
            "date": "14 Jun 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "10",
            "field": "11",
            "beaten": "26.25L",
            "wt": "57.5",
            "odds": "20",
            "winner": "BELLAVITA"
          },
          {
            "date": "24 May 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "5",
            "field": "8",
            "beaten": "10.75L",
            "wt": "57.5",
            "odds": "25",
            "winner": "LA MCQUEEN"
          }
        ],
        "work": [
          {
            "date": "23 Jun",
            "venue": "BAN",
            "clock": "1200m gate practice (-6)",
            "note": "Battle Lass (S.sachin) 1-24 1200 To 600 In 44 Jumped Out Well."
          },
          {
            "date": "04 Jun",
            "venue": "BAN",
            "clock": "1400m gate practice (-5)",
            "note": "Bezawada Blaze (B Nayak), Battle Lass (Laxman), 1-40 1400 To 600 In 1-0 Level Jump And Former 5 Lengths Ahead."
          },
          {
            "date": "14 Apr",
            "venue": "BAN",
            "clock": "1200m gate practice (-4)",
            "note": "First Choice (S Sachin), Battle Lass (Salman Khan), 1-26 From 1200 To 600 In 43 They Jumped Out Well."
          }
        ]
      },
      {
        "cloth": 10,
        "draw": 9,
        "name": "N R I VICTORY",
        "age": "5y b m",
        "pedigree": "Smuggler's Cove(IRE) - Mount Rushmore",
        "trainer": "Md Sajid Qureshi",
        "jockey": "L Alex Rozario",
        "wt": "54",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "48 / 48",
        "last5": "7-8-4-11-3-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 24 Oct 26 MYS 1400M 11/16 beaten 21.25 at 16 off 48, 54kg. 55 days out. HCP 29. Latest work 10 Dec BAN: N R I Victory (Sameer Qureshi) 1-39 1400 To 600 In 52 Good Jump.",
        "similar": "Nearest trip: 24 Oct 26 MYS 1400M Class 3, 11/16 beaten 21.25 vs REFINED AGGRESSION.",
        "form": [
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "11",
            "field": "16",
            "beaten": "21.25L",
            "wt": "54",
            "odds": "16",
            "winner": "REFINED AGGRESSION"
          },
          {
            "date": "30 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "4",
            "field": "12",
            "beaten": "8.75L",
            "wt": "54",
            "odds": "10",
            "winner": "VIBRANT QUEEN"
          },
          {
            "date": "30 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "8",
            "field": "12",
            "beaten": "13.5L",
            "wt": "55",
            "odds": "20",
            "winner": "STORM SHADOW"
          },
          {
            "date": "27 Jun 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "7",
            "field": "9",
            "beaten": "11.75L",
            "wt": "55.5",
            "odds": "20",
            "winner": "DEFENCE COUNSEL"
          }
        ],
        "work": [
          {
            "date": "10 Dec",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-6)",
            "note": "N R I Victory (Sameer Qureshi) 1-39 1400 To 600 In 52 Good Jump."
          },
          {
            "date": "05 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "N R I Victory (Sameer Qureshi) 43 Stretched."
          },
          {
            "date": "20 Oct",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "N R I Victory (Sameer Qureshi) 1-28.5 1000 In 1-13.5 600 In 45 Moved Well."
          },
          {
            "date": "15 Oct",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "N R I Victory (Sameer Qureshi) 44 Handy."
          }
        ]
      },
      {
        "cloth": 11,
        "draw": 7,
        "name": "EVERYNNE",
        "age": "3y b f",
        "pedigree": "Dali(USA) - Golden Queen",
        "trainer": "S S Attaollahi",
        "jockey": "Lave Kumar",
        "wt": "50",
        "al": "3.5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "37 / 40",
        "last5": "1-6-4-2-.",
        "tissue": "131/8",
        "rank": 7,
        "verdict": "Last: 13 Nov 26 BAN 1200M 4/11 beaten 4.75 at 9 off 37, 58.5kg. 35 days out. 3.5kg claim. HCP 42. Latest work 22 Oct BAN: Perfect Dream (Trevor Patel), Everynne (Salman Khan), 1-7 600 In 39 Former 3 Lengths Ahead.",
        "similar": "Nearest trip: 13 Nov 26 BAN 1200M Class 4, 4/11 beaten 4.75 vs RAVISHING QUEEN.",
        "form": [
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "11",
            "beaten": "4.75L",
            "wt": "58.5",
            "odds": "9",
            "winner": "RAVISHING QUEEN"
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "11",
            "beaten": "5.5L",
            "wt": "59.5",
            "odds": "8",
            "winner": "LASYA"
          },
          {
            "date": "24 May 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Maiden",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "54.5",
            "odds": "12",
            "winner": "EVERYNNE"
          }
        ],
        "work": [
          {
            "date": "22 Oct",
            "venue": "BAN",
            "clock": "1000m inner sand (-8)",
            "note": "Perfect Dream (Trevor Patel), Everynne (Salman Khan), 1-7 600 In 39 Former 3 Lengths Ahead."
          },
          {
            "date": "01 Jul",
            "venue": "BAN",
            "clock": "1000m inner sand (-7)",
            "note": "Perfect Dream (A Sandesh), Everynne (Shreyas Singh), 1-8 600 In 39 Former Better."
          },
          {
            "date": "19 Jun",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Everynne (Hindu Singh) 40 Easy."
          },
          {
            "date": "02 May",
            "venue": "BAN",
            "clock": "1000m outer sand (+0)",
            "note": "Everynne (R Vaibhav) 1-15.5 600 In 44.5 Stretched."
          }
        ]
      },
      {
        "cloth": 12,
        "draw": 8,
        "name": "GARZIAN",
        "age": "3y dkb f",
        "pedigree": "Fiero(JPN) - Running Glory",
        "trainer": "V Lokanath",
        "jockey": "V R Jagadeesh",
        "wt": "50",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "32 / 40",
        "last5": "2-2-5-1-7-.",
        "tissue": "81/4",
        "rank": 9,
        "verdict": "Last: 24 Oct 26 MYS 1200M 1/16 beaten won at 10 off 32, 54.5kg. 55 days out. HCP 40. Latest work 10 Dec BAN: Garzian (V R Jagadeesh), Lots Of Luck (Ashhad Asbar), 1-28 1000 In 1-14 600 In 45 Former 3 Lengths Ahead.",
        "similar": "Nearest trip: 24 Oct 26 MYS 1200M Maiden, 1/16 beaten 0 vs GARZIAN.",
        "form": [
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "1",
            "field": "16",
            "beaten": "won",
            "wt": "54.5",
            "odds": "10",
            "winner": "GARZIAN"
          },
          {
            "date": "01 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "5",
            "field": "11",
            "beaten": "14.5L",
            "wt": "54.5",
            "odds": "15",
            "winner": "MOON ORACLE"
          },
          {
            "date": "17 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "2",
            "field": "8",
            "beaten": "0L",
            "wt": "54.5",
            "odds": "45/100",
            "winner": "COMO"
          },
          {
            "date": "25 Jul 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Maiden",
            "pos": "2",
            "field": "10",
            "beaten": "9L",
            "wt": "54.5",
            "odds": "9/2",
            "winner": "BORN TO RISE"
          }
        ],
        "work": [
          {
            "date": "10 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Garzian (V R Jagadeesh), Lots Of Luck (Ashhad Asbar), 1-28 1000 In 1-14 600 In 45 Former 3 Lengths Ahead."
          },
          {
            "date": "28 Sep",
            "venue": "BAN",
            "clock": "1000m outer sand (+0)",
            "note": "Garzian (V R Jagadeesh) 1-14.5 600/44 Moved Freely."
          },
          {
            "date": "10 Sep",
            "venue": "BAN",
            "clock": "1200m outer sand (-3)",
            "note": "Garzian (Vinod Shinde), Ziva (Shreyas Singh), 1-26.5 1000 In 1-12.5 600 In 45.5 Former 4 Lengths Ahead."
          },
          {
            "date": "25 Jun",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Jade Mountain (R Vaibhav), Garzian (V R Jagadeesh), 43 They Moved Well."
          }
        ]
      }
    ]
  },
  {
    "no": 7,
    "official": 70,
    "name": "The Linganamakki Plate",
    "class": "Class 4 / Horses Rated 20 To 45 4 Years Old Only",
    "dist": "1400m",
    "time": "04:30 PM",
    "purse": "₹510000",
    "record": "12 Jul 2026 MONEY BAGS 52 Kgs 1:22.36 Secs",
    "shape": "9-runner. Class 4 / Horses Rated 20 To 45 4 Years Old Only",
    "similarRace": "IndiaRace: 1. HYPERDRIVE (1) 2. TRICON FALCON (4) 3. HIDDEN DREAMS (2). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win HYPERDRIVE (1).",
    "irPick": "1. HYPERDRIVE (1) 2. TRICON FALCON (4) 3. HIDDEN DREAMS (2)",
    "ourPick": "HYPERDRIVE (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 7,
        "name": "HYPERDRIVE",
        "age": "4y ch g",
        "pedigree": "Lord Admiral(USA) - Power Drive",
        "trainer": "Irfan Ghatala",
        "jockey": "Mohd Talib",
        "wt": "61.5",
        "al": "3.5",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "45 / 43",
        "last5": "1-10-4-4-2-.",
        "tissue": "1/2",
        "rank": 1,
        "verdict": "Last: 28 Nov 26 BAN 1400M 4/9 beaten 6.75 at 10 off 45, 62.5kg. 20 days out. 3.5kg claim. HCP 54. Latest work 17 Nov BAN: Hyperdrive (RB) 1-31 600/48.5 Good jump",
        "similar": "Nearest trip: 28 Nov 26 BAN 1400M Class 4, 4/9 beaten 6.75 vs GIFTED FALCON.",
        "form": [
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "9",
            "beaten": "6.75L",
            "wt": "62.5",
            "odds": "10",
            "winner": "GIFTED FALCON"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "4",
            "field": "12",
            "beaten": "10L",
            "wt": "62.5",
            "odds": "20",
            "winner": "ASTRAEUS"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "10",
            "field": "11",
            "beaten": "24.75L",
            "wt": "62.5",
            "odds": "20",
            "winner": "WAITARA"
          },
          {
            "date": "29 Nov 25",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "59.5",
            "odds": "9/2",
            "winner": "HYPERDRIVE"
          }
        ],
        "work": [
          {
            "date": "17 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (+1)",
            "note": "Hyperdrive (RB) 1-31 600/48.5 Good jump"
          },
          {
            "date": "08 Nov",
            "venue": "BAN",
            "clock": "1200m mock race (-10)",
            "note": "Pandurr (Darshan N), Get Set Go (Y S Srinath), Hyperdrive (Vishal Shivhare), Burevestnik (Shreyas Singh), Kiss N Tell (Rozario), Regal Fortune (Saddam H), 1-19.13 Won By:1 3/4,5 3/4,7 1/2 & 27 1st Named Impressed And Burevestnik Slightly Slow Jump And Last Named After Jump Stop Gallop."
          },
          {
            "date": "03 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (-5)",
            "note": "Hyperdrive (Arvind Kumar N), Shaolin Star (R.Robert), Javelion (Rozario), 1-25 1200 To 600 In 42 Trio good jump and 1 & 6 lengths seperated them."
          },
          {
            "date": "30 Oct",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Hyperdrive (Arvind Kumar N Bay View) 1-12.5 600 In 42 Former 8 Lengths Ahead."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 8,
        "name": "HIDDEN DREAMS",
        "age": "4y b g",
        "pedigree": "Dreamfield(GB) - Scenic Park",
        "trainer": "V Narayana Gowda",
        "jockey": "M Rajesh Kumar",
        "wt": "60",
        "al": "",
        "shoes": "A",
        "eq": "TS- CNB",
        "rtg": "40 / 40",
        "last5": "4-10-3-3-1-.",
        "tissue": "63/8",
        "rank": 3,
        "verdict": "Last: 28 Nov 26 BAN 1400M 3/9 beaten 6.75 at 7 off 40, 60kg. 20 days out. HCP 36. Latest work 08 Dec BAN: Hidden Dreams (M Rajesh Kumar) 1-21.5 600/43 Good jump",
        "similar": "Nearest trip: 28 Nov 26 BAN 1400M Class 4, 3/9 beaten 6.75 vs GIFTED FALCON.",
        "form": [
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "3",
            "field": "9",
            "beaten": "6.75L",
            "wt": "60",
            "odds": "7",
            "winner": "GIFTED FALCON"
          },
          {
            "date": "08 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "3",
            "field": "12",
            "beaten": "6.25L",
            "wt": "59",
            "odds": "9/2",
            "winner": "DEEP RESPECT"
          },
          {
            "date": "17 May 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "10",
            "field": "10",
            "beaten": "31L",
            "wt": "59",
            "odds": "20",
            "winner": "KNOTTY CRUISE"
          },
          {
            "date": "13 Jul 25",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "4",
            "field": "8",
            "beaten": "12.25L",
            "wt": "51.5",
            "odds": "20",
            "winner": "PROMISEOFTHEFUTURE"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (-8)",
            "note": "Hidden Dreams (M Rajesh Kumar) 1-21.5 600/43 Good jump"
          },
          {
            "date": "08 Nov",
            "venue": "BAN",
            "clock": "1400m mock race (-14)",
            "note": "Royal Vanguard (P Surya), Hidden Dreams (Rushal G A), Ashwa New York (Md Tahlib), Jailer (J H Arul), Virtuous (Darshan R N), Turkoman (B Nayak), Kazing (Y S Srinath), Mystical Grace (Md Ashraf Reza), 1-30.04 Won By:1 3/4,8 3/4,4 3/4,Nk,3/4,9 1/4 & 8 1/4 1st Two Named Impressed."
          },
          {
            "date": "19 Aug",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Hidden Dreams (M Rajesh Kumar) 40 Moved Well."
          },
          {
            "date": "15 Aug",
            "venue": "BAN",
            "clock": "600m outer sand (Even)",
            "note": "Auspicious King (M Rajesh Kumar), Hidden Dreams (Kiran Rai P), 45 They Level."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 3,
        "name": "CHARACTER",
        "age": "4y b g",
        "pedigree": "Leitir Mor(IRE) - Angels Touch",
        "trainer": "Warren Singh",
        "jockey": "R Girish",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "25 / 35",
        "last5": "1-7-.",
        "tissue": "44/5",
        "rank": 4,
        "verdict": "Last: 25 Jul 26 BAN 1200M 1/10 beaten won at 11/2 off 25, 54.5kg. 146 days out. HCP 35. Latest work 10 Nov BAN: Character (M Naveen), Whatadynamicstride (Laxman), 1-24 1200 To 600 In 42.5 They Jumped Out Well.",
        "similar": "Nearest trip: 25 Jul 26 BAN 1200M Class 4, 1/10 beaten 0 vs CHARACTER.",
        "form": [
          {
            "date": "25 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "1",
            "field": "10",
            "beaten": "won",
            "wt": "54.5",
            "odds": "11/2",
            "winner": "CHARACTER"
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "0",
            "field": "10",
            "beaten": "0L",
            "wt": "58.5",
            "odds": "",
            "winner": "POWER OF THE SEA"
          }
        ],
        "work": [
          {
            "date": "10 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (-6)",
            "note": "Character (M Naveen), Whatadynamicstride (Laxman), 1-24 1200 To 600 In 42.5 They Jumped Out Well."
          },
          {
            "date": "09 Nov",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Character (Laxman) 40 Handy."
          },
          {
            "date": "27 Oct",
            "venue": "BAN",
            "clock": "1200m gate practice (-4)",
            "note": "Character (M Naveen), Whatadynamicstride (Laxman), 1-25.5 1200 to 600 in 42.5 They jumped out well."
          },
          {
            "date": "13 Oct",
            "venue": "BAN",
            "clock": "600m outer sand (+0)",
            "note": "Character (Rb), Whatadynamicstride (Laxman), 45.5 They Level."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 2,
        "name": "TRICON FALCON",
        "age": "4y b g",
        "pedigree": "Deauville(IRE) - Multistar",
        "trainer": "G Sandhu",
        "jockey": "A R Pradeep",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "33 / 35",
        "last5": "4-6-2-2-5-.",
        "tissue": "22/5",
        "rank": 2,
        "verdict": "Last: 28 Nov 26 BAN 1400M 2/8 beaten 0 at 85/100 off 33, 58.5kg. 20 days out. HCP 41. Latest work 12 Dec BAN: Tricon Falcon (A R Pradeep) 43 Stretched",
        "similar": "Nearest trip: 28 Nov 26 BAN 1400M Class 4, 2/8 beaten 0 vs THE GOLDEN DREAM.",
        "form": [
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "8",
            "beaten": "0L",
            "wt": "58.5",
            "odds": "85/100",
            "winner": "THE GOLDEN DREAM"
          },
          {
            "date": "30 Sep 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "12",
            "beaten": "0.75L",
            "wt": "55.5",
            "odds": "10",
            "winner": "SUPREME SUCCESS"
          },
          {
            "date": "19 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "6",
            "field": "9",
            "beaten": "12.75L",
            "wt": "56.5",
            "odds": "9",
            "winner": "ASHWA NEW YORK"
          },
          {
            "date": "09 Oct 25",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "4",
            "field": "12",
            "beaten": "8.75L",
            "wt": "59",
            "odds": "9/10",
            "winner": "YUKIKAZE"
          }
        ],
        "work": [
          {
            "date": "12 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Tricon Falcon (A R Pradeep) 43 Stretched"
          },
          {
            "date": "21 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Tricon Falcon (A R Pradeep) 43 Good"
          },
          {
            "date": "09 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Tricon Falcon (A R Pradeep) 43 Stretched."
          },
          {
            "date": "31 Oct",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Tricon Falcon (A R Pradeep) 1-13 600 In 43 Moved Well."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 6,
        "name": "FILS DE FRANCE",
        "age": "4y b c",
        "pedigree": "French Navy(GB) - Sinai(IRE)",
        "trainer": "Arjun Mangalorkar",
        "jockey": "Antony Raj S",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "34 / 34",
        "last5": "4-5-6-4-4-.",
        "tissue": "185/8",
        "rank": 6,
        "verdict": "Last: 12 Dec 26 BAN 1400M 4/11 beaten 8 at 10 off 34, 59.5kg. 6 days out. HCP 26. Latest work 21 Nov BAN: Fils De France (Aleemuddin) 1-25 1000/1-10, 600/42.5 Extended",
        "similar": "Nearest trip: 12 Dec 26 BAN 1400M Class 4, 4/11 beaten 8 vs AUCTAV.",
        "form": [
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "11",
            "beaten": "8L",
            "wt": "59.5",
            "odds": "10",
            "winner": "AUCTAV"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "6",
            "field": "9",
            "beaten": "9.25L",
            "wt": "58",
            "odds": "10",
            "winner": "GIFTED FALCON"
          },
          {
            "date": "11 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "5",
            "field": "11",
            "beaten": "14L",
            "wt": "59",
            "odds": "20",
            "winner": "AVENER"
          },
          {
            "date": "14 Jun 26",
            "venue": "BAN",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "4",
            "field": "5",
            "beaten": "10.5L",
            "wt": "59",
            "odds": "19/4",
            "winner": "STALINGRAD"
          }
        ],
        "work": [
          {
            "date": "21 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-5)",
            "note": "Fils De France (Aleemuddin) 1-25 1000/1-10, 600/42.5 Extended"
          },
          {
            "date": "14 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (Even)",
            "note": "Fils De France (Antony Raj) 1-30 1000 in 1-12.5, 600 in 43.5 Well in hand"
          },
          {
            "date": "30 Jun",
            "venue": "BAN",
            "clock": "1400m outer sand (-7)",
            "note": "Fils De France (Antony Raj) 1-38 1200 In 1-24 1000 In 1-10.5 600 In 42 Ignore Last Run."
          },
          {
            "date": "06 Jun",
            "venue": "BAN",
            "clock": "1400m outer sand (-5)",
            "note": "Fils De France (Antony Raj) 1-39.5 1200 In 1-25 1000 In 1-10.5 600 In 42 Ignore Last Run."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 9,
        "name": "APHELION",
        "age": "4y b r",
        "pedigree": "Leitir Mor(IRE) - Alexandra Mills",
        "trainer": "Darius Byramji",
        "jockey": "P Trevor",
        "wt": "53.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "29 / 27",
        "last5": "2-2-6-4-3-.",
        "tissue": "167/8",
        "rank": 5,
        "verdict": "Last: 28 Nov 26 BAN 1400M 4/8 beaten 2.25 at 3 off 29, 56.5kg. 20 days out. HCP 27. Latest work 10 Dec BAN: Aphelion (A R Pradeep) 1-44.5 1200 In 1-28 1000 In 1-13 600 In 44 Moved Well.",
        "similar": "Nearest trip: 28 Nov 26 BAN 1400M Class 4, 4/8 beaten 2.25 vs THE GOLDEN DREAM.",
        "form": [
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "8",
            "beaten": "2.25L",
            "wt": "56.5",
            "odds": "3",
            "winner": "THE GOLDEN DREAM"
          },
          {
            "date": "04 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "12",
            "beaten": "9.25L",
            "wt": "54.5",
            "odds": "6",
            "winner": "VIBRANT QUEEN"
          },
          {
            "date": "21 Jun 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "2",
            "field": "8",
            "beaten": "8.25L",
            "wt": "57.5",
            "odds": "11/10",
            "winner": "MAGESTIC PERSONA"
          },
          {
            "date": "22 Nov 25",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Maiden",
            "pos": "2",
            "field": "8",
            "beaten": "1L",
            "wt": "57",
            "odds": "15",
            "winner": "KNOTTY IMPERADOR"
          }
        ],
        "work": [
          {
            "date": "10 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (+0)",
            "note": "Aphelion (A R Pradeep) 1-44.5 1200 In 1-28 1000 In 1-13 600 In 44 Moved Well."
          },
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Aphelion (A R Pradeep) 42.5 Good"
          },
          {
            "date": "11 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (-1)",
            "note": "Aphelion (A R Pradeep) 1-43.5 1200 In 1-27.5 1000 In 1-13 600 In 44 Moved on the bit."
          },
          {
            "date": "04 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Aphelion (A R Pradeep) 1-28 1000 In 1-13 600 In 43 Moved Well."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 4,
        "name": "DETECTIVE CONAN",
        "age": "4y dkb g",
        "pedigree": "Fiero(JPN) - Thread Bare(USA)",
        "trainer": "G Sandhu",
        "jockey": "Shreyas Singh",
        "wt": "51.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "23 / 23",
        "last5": "7-8-8-8-6-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 20 Nov 26 BAN 1300M 8/12 beaten 8.5 at 20 off 23, 54kg. 28 days out. HCP 2. Latest work 08 Dec BAN: Detective Conan (A R Pradeep) 1-38.5 600/52 Good jump",
        "similar": "Nearest trip: 20 Nov 26 BAN 1300M Class 4, 8/12 beaten 8.5 vs ZOBEL.",
        "form": [
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "8",
            "field": "12",
            "beaten": "8.5L",
            "wt": "54",
            "odds": "20",
            "winner": "ZOBEL"
          },
          {
            "date": "28 Jun 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "8",
            "field": "9",
            "beaten": "19.75L",
            "wt": "61.5",
            "odds": "30",
            "winner": "MICHIKO"
          },
          {
            "date": "06 Jun 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "9",
            "beaten": "17.25L",
            "wt": "54.5",
            "odds": "20",
            "winner": "HUSHED"
          },
          {
            "date": "23 May 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "7",
            "field": "9",
            "beaten": "16.5L",
            "wt": "62.5",
            "odds": "15",
            "winner": "RAZZMATAZZ"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (+8)",
            "note": "Detective Conan (A R Pradeep) 1-38.5 600/52 Good jump"
          },
          {
            "date": "05 Nov",
            "venue": "BAN",
            "clock": "1400m gate practice (+4)",
            "note": "Detective Conan (Rb), Ladyness (A R Pradeep), 1-49 1400 To 600 In 1-1 Level Jump And Former 4 Lengths Ahead"
          },
          {
            "date": "16 Jul",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Eminent Gold (Antonyraj), Detective Conan (Rb), 1-13 600/41 Former Distance Ahead."
          },
          {
            "date": "21 Jun",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Shining Path (Antony Raj), Detective Conan (J H Arul), 1-12.5 600 In 43 Former Easily 8 Lengths Infront."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 1,
        "name": "SUSTAINING GRACE",
        "age": "4y b f",
        "pedigree": "Leitir Mor(IRE) - Stagehand(GB)",
        "trainer": "Faraz Arshad",
        "jockey": "R Rayan Ahmed",
        "wt": "51",
        "al": "",
        "shoes": "A",
        "eq": "TS-HOOD",
        "rtg": "22 / 22",
        "last5": "4-10-12-8-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 08 Nov 26 BAN 1200M 12/12 beaten 15.75 at 20 off 22, 51kg. 40 days out. HCP -17. Latest work 20 Nov BAN: Iconic (Suraj Narredu), Lauterbrunnen (Lave Kumar), Black Irish (Rozario), Smooth Ranger (Ashhad Asbar), Sweet Winner (Suhas.k), Sustaining Grace (Rayan Ahmed), Burevestnik (Shreyas Singh), Cr Seven (Salman Khan), Gallon Of My Love (Tauseef Ahmed), 1-13.58 1 3/4,2 1/4,6 1/2,nk,1/2,2 1/2,5 3/4 and snk 1st named impressed.",
        "similar": "Nearest trip: 08 Nov 26 BAN 1200M Class 4, 12/12 beaten 15.75 vs JADE MOUNTAIN.",
        "form": [
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "12",
            "field": "12",
            "beaten": "15.75L",
            "wt": "51",
            "odds": "20",
            "winner": "JADE MOUNTAIN"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "10",
            "field": "11",
            "beaten": "14.25L",
            "wt": "57",
            "odds": "10",
            "winner": "FLAVIANUS"
          },
          {
            "date": "22 Nov 25",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "4",
            "field": "11",
            "beaten": "10.75L",
            "wt": "54",
            "odds": "20",
            "winner": "EXCEED"
          }
        ],
        "work": [
          {
            "date": "20 Nov",
            "venue": "BAN",
            "clock": "1200m mock race (-16)",
            "note": "Iconic (Suraj Narredu), Lauterbrunnen (Lave Kumar), Black Irish (Rozario), Smooth Ranger (Ashhad Asbar), Sweet Winner (Suhas.k), Sustaining Grace (Rayan Ahmed), Burevestnik (Shreyas Singh), Cr Seven (Salman Khan), Gallon Of My Love (Tauseef Ahmed), 1-13.58 1 3/4,2 1/4,6 1/2,nk,1/2,2 1/2,5 3/4 and snk 1st named impressed."
          },
          {
            "date": "03 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (-8)",
            "note": "Sustaining Grace (Rayan Ahmed), Bruce Almigty (Sameer Qureshi), 1-22 1200 To 600 In 40.5 Level jump and former showed out."
          },
          {
            "date": "13 Oct",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-4)",
            "note": "Sustaining Grace (Rayan Ahmed), Southern Force (Vinod Shinde), 1-25.5 1200 To 600 In 40 Level Jump And Former 4 Finished 4 Lengths Ahead"
          },
          {
            "date": "15 Sep",
            "venue": "BAN",
            "clock": "1200m gate practice (-5)",
            "note": "Tyaaraa (Vinod Shinde), Sustaining Grace (Rayan Ahmed), 1-24.5 1200 To 600 In 40 They Jumped Out Well."
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 5,
        "name": "CR SEVEN",
        "age": "4y b g",
        "pedigree": "Planetaire(GB) - Win And Enjoy",
        "trainer": "V Narayana Gowda",
        "jockey": "Rushal G A",
        "wt": "50",
        "al": "",
        "shoes": "A",
        "eq": "CNB",
        "rtg": "18 / 20",
        "last5": "8-4-4-2-9-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 11 Dec 26 BAN 1500M 2/10 beaten 4.5 at 7/2 off 18, 59kg. 7 days out. HCP 22. Latest work 20 Nov BAN: Iconic (Suraj Narredu), Lauterbrunnen (Lave Kumar), Black Irish (Rozario), Smooth Ranger (Ashhad Asbar), Sweet Winner (Suhas.k), Sustaining Grace (Rayan Ahmed), Burevestnik (Shreyas Singh), Cr Seven (Salman Khan), Gallon Of My Love (Tauseef Ahmed), 1-13.58 1 3/4,2 1/4,6 1/2,nk,1/2,2 1/2,5 3/4 and snk 1st named impressed.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1500M Class 5, 2/10 beaten 4.5 vs FIERY LEXI.",
        "form": [
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1500m",
            "cls": "Class 5",
            "pos": "2",
            "field": "10",
            "beaten": "4.5L",
            "wt": "59",
            "odds": "7/2",
            "winner": "FIERY LEXI"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "4",
            "field": "10",
            "beaten": "7.25L",
            "wt": "59",
            "odds": "17/10",
            "winner": "THE GOLDEN DREAM"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "11",
            "beaten": "10.25L",
            "wt": "56",
            "odds": "10",
            "winner": "FLAVIANUS"
          },
          {
            "date": "04 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "8",
            "field": "9",
            "beaten": "12L",
            "wt": "61",
            "odds": "6",
            "winner": "VORFREUDE"
          }
        ],
        "work": [
          {
            "date": "20 Nov",
            "venue": "BAN",
            "clock": "1200m mock race (-16)",
            "note": "Iconic (Suraj Narredu), Lauterbrunnen (Lave Kumar), Black Irish (Rozario), Smooth Ranger (Ashhad Asbar), Sweet Winner (Suhas.k), Sustaining Grace (Rayan Ahmed), Burevestnik (Shreyas Singh), Cr Seven (Salman Khan), Gallon Of My Love (Tauseef Ahmed), 1-13.58 1 3/4,2 1/4,6 1/2,nk,1/2,2 1/2,5 3/4 and snk 1st named impressed."
          },
          {
            "date": "05 May",
            "venue": "BAN",
            "clock": "1200m gate practice (-7)",
            "note": "Makoto (M Rajesh Kumar), Cr Seven (Kiran Rai P), 1-23 1200 To 600 In 40 Level Jump And Former 8 Lengths Infront."
          },
          {
            "date": "17 Apr",
            "venue": "BAN",
            "clock": "1300m mock race (-17)",
            "note": "Prokofiev (P Trevor), Inspire (Antony Raj), Pearl Star (S.Shareef), Sapporo (L A Rozario), Siege Storm (Chetankalay), Cr Seven (Rajeshkumar), Lucero (Jagadeesh), Celestial Flame (B Paswan), 1-19.18 Won By: 4 3/4, 13 1/4, 1 1/4, 1 1/2, 12 1/4, 2 1/4"
          }
        ]
      }
    ]
  },
  {
    "no": 8,
    "official": 71,
    "name": "The Krishna Plate Div-1",
    "class": "Class 4 / Horses Rated 20 To 45 5 Years Old And Over",
    "dist": "1200m",
    "time": "05:00 PM",
    "purse": "₹510000",
    "record": "30 Nov 2018 MAURITANIA 59.5 Kgs 1:09.94 Secs",
    "shape": "8-runner. Class 4 / Horses Rated 20 To 45 5 Years Old And Over",
    "similarRace": "IndiaRace: 1. JAILER (5) 2. LAUTERBRUNNEN (6) 3. IL VOLO (7). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win JAILER (5).",
    "irPick": "1. JAILER (5) 2. LAUTERBRUNNEN (6) 3. IL VOLO (7)",
    "ourPick": "JAILER (5)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 6,
        "name": "AHERNE",
        "age": "8y b g",
        "pedigree": "Top Class(USA) - Riverdown Empress(IRE)",
        "trainer": "Imtiaz Khan",
        "jockey": "R N Darshan",
        "wt": "61.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-HD",
        "rtg": "45 / 43",
        "last5": "9-4-6-5-3-.",
        "tissue": "5/2",
        "rank": 2,
        "verdict": "Last: 28 Nov 26 BAN 1400M 5/9 beaten 8 at 20 off 45, 62.5kg. 20 days out. HCP 44. Latest work 03 Nov BAN: Aherne (Rb) 1-28 1200 To 600 In 46 Good jump.",
        "similar": "Nearest trip: 28 Nov 26 BAN 1400M Class 4, 5/9 beaten 8 vs GIFTED FALCON.",
        "form": [
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "5",
            "field": "9",
            "beaten": "8L",
            "wt": "62.5",
            "odds": "20",
            "winner": "GIFTED FALCON"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "6",
            "field": "8",
            "beaten": "8L",
            "wt": "53.5",
            "odds": "25",
            "winner": "SPLENDID DREAM"
          },
          {
            "date": "27 Jun 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "4",
            "field": "9",
            "beaten": "5.5L",
            "wt": "54.5",
            "odds": "15",
            "winner": "DEFENCE COUNSEL"
          },
          {
            "date": "23 May 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "9",
            "field": "11",
            "beaten": "21.75L",
            "wt": "55.5",
            "odds": "20",
            "winner": "ALFONSINE"
          }
        ],
        "work": [
          {
            "date": "03 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (-2)",
            "note": "Aherne (Rb) 1-28 1200 To 600 In 46 Good jump."
          },
          {
            "date": "10 Jul",
            "venue": "BAN",
            "clock": "1000m outer sand (-3)",
            "note": "Aherne (Ashhad Asbar) 1-12 600 In 44 Improved."
          },
          {
            "date": "21 Apr",
            "venue": "BAN",
            "clock": "1200m outer sand (+0)",
            "note": "Aherne (Md.Ashraf R), Rising Form (R.B.), 1-30.5 1000/1-15 600/45.5 Pair level and easy."
          },
          {
            "date": "14 Apr",
            "venue": "BAN",
            "clock": "1200m gate practice (-8)",
            "note": "Aherne (P Siddaraju) 1-21.5 From 1200 To 600 In 39.5 Took A Good Jump."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 2,
        "name": "STAR SYMPHONY",
        "age": "5y b m",
        "pedigree": "Phoenix Tower(USA) - Star Appearance",
        "trainer": "K Pradeep Annaiah",
        "jockey": "H Rahul",
        "wt": "61.5",
        "al": "",
        "shoes": "A",
        "eq": "BLK",
        "rtg": "30 / 43",
        "last5": "12-2-2-1-8-.",
        "tissue": "29/10",
        "rank": 3,
        "verdict": "Last: 24 Oct 26 MYS 1200M 1/16 beaten won at 7 off 30, 55kg. 55 days out. HCP 43. Latest work 20 Oct BAN: Star Symphony (Anish Anamo Hangal) 1-8 600 In 39 Moved Well.",
        "similar": "Nearest trip: 24 Oct 26 MYS 1200M Class 4, 1/16 beaten 0 vs STAR SYMPHONY.",
        "form": [
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "1",
            "field": "16",
            "beaten": "won",
            "wt": "55",
            "odds": "7",
            "winner": "STAR SYMPHONY"
          },
          {
            "date": "01 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "2",
            "field": "10",
            "beaten": "2L",
            "wt": "57.5",
            "odds": "3",
            "winner": "MY SOLITAIRE"
          },
          {
            "date": "17 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "2",
            "field": "11",
            "beaten": "2.25L",
            "wt": "61",
            "odds": "11/4",
            "winner": "DASADYU"
          },
          {
            "date": "25 Jul 26",
            "venue": "BAN",
            "dist": "1500m",
            "cls": "Class 4",
            "pos": "12",
            "field": "12",
            "beaten": "31.25L",
            "wt": "51",
            "odds": "20",
            "winner": "FREDERIKA"
          }
        ],
        "work": [
          {
            "date": "20 Oct",
            "venue": "BAN",
            "clock": "1000m inner sand (-7)",
            "note": "Star Symphony (Anish Anamo Hangal) 1-8 600 In 39 Moved Well."
          },
          {
            "date": "16 Jun",
            "venue": "BAN",
            "clock": "1400m mock race (-10)",
            "note": "Superstar (Saurav Rawat), Black Irish (Pavan), Mandate (Aleemuddin), Gold Empire (G.praveen), Lex Luthor (Mohd Talib), Star Symphony (Anish Hangal), 1-34.01 Won By:1,1 1/4,3,5 1/4, & 51 1/4 1st Named Slightly Slow Jump Gold Empire And Lex Luthor Sand Track After 400m."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 4,
        "name": "AGERA",
        "age": "7y b g",
        "pedigree": "Declaration Of War(IRE) - Fast Escape(IRE)",
        "trainer": "K Pradeep Annaiah",
        "jockey": "Surya P",
        "wt": "59.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "41 / 39",
        "last5": "9-4-8-5-2-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 12 Dec 26 BAN 1400M 5/11 beaten 13 at 20 off 41, 60.5kg. 6 days out. HCP 24. Latest work 06 Nov BAN: Agera (Anish Anamo Hangal) 39.5 Stretched.",
        "similar": "Nearest trip: 12 Dec 26 BAN 1400M Class 4, 5/11 beaten 13 vs STAR HONOUR.",
        "form": [
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "5",
            "field": "11",
            "beaten": "13L",
            "wt": "60.5",
            "odds": "20",
            "winner": "STAR HONOUR"
          },
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "8",
            "field": "8",
            "beaten": "11L",
            "wt": "61.5",
            "odds": "25",
            "winner": "AGRADOR"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "4",
            "field": "8",
            "beaten": "6.25L",
            "wt": "52.5",
            "odds": "20",
            "winner": "SPLENDID DREAM"
          },
          {
            "date": "25 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "9",
            "field": "16",
            "beaten": "19.25L",
            "wt": "52.5",
            "odds": "12",
            "winner": "SPOTLIGHT"
          }
        ],
        "work": [
          {
            "date": "06 Nov",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Agera (Anish Anamo Hangal) 39.5 Stretched."
          },
          {
            "date": "21 Oct",
            "venue": "BAN",
            "clock": "600m inner sand (-6)",
            "note": "Agera (Anish Anamo Hangal) 39 Moved Well."
          },
          {
            "date": "23 Sep",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-8)",
            "note": "Vibrant Queen (Chethan Kalay), Agera (Anish Anamo Hangal), 1-22 1200 To 600 In 43 Level Jump And Former 3 Lengths Ahead."
          },
          {
            "date": "13 Sep",
            "venue": "BAN",
            "clock": "1000m inner sand (-6)",
            "note": "Agera (Chethan Kalay) 1-9 600 In 41 Easy."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 7,
        "name": "EBOTSE",
        "age": "6y dkb g",
        "pedigree": "Win Legend(JPN) - Winged Foot",
        "trainer": "Arjun Mangalorkar",
        "jockey": "Aleemuddin",
        "wt": "58.5",
        "al": "1.5",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "37 / 37",
        "last5": "6-8-1-8-5-.",
        "tissue": "24/5",
        "rank": 4,
        "verdict": "Last: 27 Nov 26 BAN 1100M 8/8 beaten 5.75 at 11/4 off 37, 60kg. 21 days out. 1.5kg claim. HCP 39. Latest work 18 Apr BAN: Agrima (R.N.Darshan), Knightsbridge (Shreyas S), Pole Star (R.Girish), Glaze (RajeshKumar), Sai Princess (Jagadeesh), Estelle (Antony Raj), Ebotse (Aleemuddin), 1-15.24 won by :- 31/4, Nose, 43/4, 33/4, 11/2, 11/4. First named impressed.",
        "similar": "Nearest trip: 27 Nov 26 BAN 1100M Class 4, 8/8 beaten 5.75 vs ZAYANA.",
        "form": [
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "8",
            "field": "8",
            "beaten": "5.75L",
            "wt": "60",
            "odds": "11/4",
            "winner": "ZAYANA"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "55",
            "odds": "8",
            "winner": "EBOTSE"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "8",
            "field": "10",
            "beaten": "8L",
            "wt": "56",
            "odds": "12",
            "winner": "SCARLETTE LADY"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "6",
            "field": "12",
            "beaten": "9.5L",
            "wt": "57",
            "odds": "12",
            "winner": "SASSY"
          }
        ],
        "work": [
          {
            "date": "18 Apr",
            "venue": "BAN",
            "clock": "1200m mock race (-14)",
            "note": "Agrima (R.N.Darshan), Knightsbridge (Shreyas S), Pole Star (R.Girish), Glaze (RajeshKumar), Sai Princess (Jagadeesh), Estelle (Antony Raj), Ebotse (Aleemuddin), 1-15.24 won by :- 31/4, Nose, 43/4, 33/4, 11/2, 11/4. First named impressed."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 8,
        "name": "JAILER",
        "age": "5y b g",
        "pedigree": "Arod(IRE) - Shawarma",
        "trainer": "G Sandhu",
        "jockey": "Laxman Singh",
        "wt": "58.5",
        "al": "5",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "25 / 37",
        "last5": "2-2-10-1-1-.",
        "tissue": "13/8",
        "rank": 1,
        "verdict": "Last: 12 Dec 26 BAN 1200M 1/8 beaten won at EVEN off 25, 62.5kg. 6 days out. 5kg claim. HCP 47. Latest work 24 Nov BAN: Jailer (A R Pradeep) 1-22 600/38.5 Good jump",
        "similar": "Nearest trip: 12 Dec 26 BAN 1200M Class 5, 1/8 beaten 0 vs JAILER.",
        "form": [
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "62.5",
            "odds": "EVEN",
            "winner": "JAILER"
          },
          {
            "date": "01 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "10",
            "field": "10",
            "beaten": "15.5L",
            "wt": "57.5",
            "odds": "3",
            "winner": "MY SOLITAIRE"
          },
          {
            "date": "19 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "2",
            "field": "8",
            "beaten": "7L",
            "wt": "61.5",
            "odds": "6/4",
            "winner": "HONEYPOT"
          },
          {
            "date": "28 Nov 25",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "2",
            "field": "8",
            "beaten": "2.75L",
            "wt": "54",
            "odds": "6",
            "winner": "PANDURR"
          }
        ],
        "work": [
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-8)",
            "note": "Jailer (A R Pradeep) 1-22 600/38.5 Good jump"
          },
          {
            "date": "13 Nov",
            "venue": "BAN",
            "clock": "1400m mock race (-17)",
            "note": "Mayne Magic (P P Dhebe), Majestic Legacy (Aleemuddin), Pearl Star (J H Arul), Srivalli (B L Paswan), Jailer (Shreyas Singh), Ladyness (A R Pradeep), 1-27.70 Won by: 1 1/4, 7 3/4, 1 1/2 & lnk, 1st named caught the eye ladyness planted and after jump."
          },
          {
            "date": "08 Nov",
            "venue": "BAN",
            "clock": "1400m mock race (-14)",
            "note": "Royal Vanguard (P Surya), Hidden Dreams (Rushal G A), Ashwa New York (Md Tahlib), Jailer (J H Arul), Virtuous (Darshan R N), Turkoman (B Nayak), Kazing (Y S Srinath), Mystical Grace (Md Ashraf Reza), 1-30.04 Won By:1 3/4,8 3/4,4 3/4,Nk,3/4,9 1/4 & 8 1/4 1st Two Named Impressed."
          },
          {
            "date": "27 Sep",
            "venue": "BAN",
            "clock": "1000m inner sand (-7)",
            "note": "Jailer (A R Pradeep) 1-8 600 In 39.5 Note."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 1,
        "name": "LAUTERBRUNNEN",
        "age": "8y ch g",
        "pedigree": "Sedgefield(USA) - Fort Knox",
        "trainer": "V Narayana Gowda",
        "jockey": "M Rajesh Kumar",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "SCP",
        "rtg": "37 / 35",
        "last5": "4-10-4-6-4-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 11 Dec 26 BAN 1200M 6/8 beaten 18.25 at 8 off 37, 58.5kg. 7 days out. HCP 8. Latest work 20 Nov BAN: Iconic (Suraj Narredu), Lauterbrunnen (Lave Kumar), Black Irish (Rozario), Smooth Ranger (Ashhad Asbar), Sweet Winner (Suhas.k), Sustaining Grace (Rayan Ahmed), Burevestnik (Shreyas Singh), Cr Seven (Salman Khan), Gallon Of My Love (Tauseef Ahmed), 1-13.58 1 3/4,2 1/4,6 1/2,nk,1/2,2 1/2,5 3/4 and snk 1st named impressed.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1200M Class 4, 6/8 beaten 18.25 vs EXCELLENCE.",
        "form": [
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "8",
            "beaten": "18.25L",
            "wt": "58.5",
            "odds": "8",
            "winner": "EXCELLENCE"
          },
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "4",
            "field": "8",
            "beaten": "6.25L",
            "wt": "58.5",
            "odds": "5",
            "winner": "AGRADOR"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "10",
            "field": "10",
            "beaten": "23.25L",
            "wt": "58.5",
            "odds": "20",
            "winner": "SCARLETTE LADY"
          },
          {
            "date": "01 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "10",
            "beaten": "6.5L",
            "wt": "58.5",
            "odds": "9/4",
            "winner": "MARTINO"
          }
        ],
        "work": [
          {
            "date": "20 Nov",
            "venue": "BAN",
            "clock": "1200m mock race (-16)",
            "note": "Iconic (Suraj Narredu), Lauterbrunnen (Lave Kumar), Black Irish (Rozario), Smooth Ranger (Ashhad Asbar), Sweet Winner (Suhas.k), Sustaining Grace (Rayan Ahmed), Burevestnik (Shreyas Singh), Cr Seven (Salman Khan), Gallon Of My Love (Tauseef Ahmed), 1-13.58 1 3/4,2 1/4,6 1/2,nk,1/2,2 1/2,5 3/4 and snk 1st named impressed."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 5,
        "name": "IL VOLO",
        "age": "5y b g",
        "pedigree": "Cougar Mountain(IRE) - Leptis Magna",
        "trainer": "G Y Rajesh Babu",
        "jockey": "P Kiran Rai",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "34 / 32",
        "last5": "4-5-7-7-7-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 12 Dec 26 BAN 1800M 7/12 beaten 5.75 at 25 off 34, 57kg. 6 days out. HCP 23. Latest work 12 Nov BAN: Il Volo (Tauseef Ahmed), Tiger Bay (Kiran Rai P), 1-39 1400 To 600 In 52.5 Level jump and former 5 lengths ahead.",
        "similar": "Nearest trip: 25 Jul 26 BAN 1200M Class 4, 5/10 beaten 3.75 vs AGERA.",
        "form": [
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1800m",
            "cls": "Class 4",
            "pos": "7",
            "field": "12",
            "beaten": "5.75L",
            "wt": "57",
            "odds": "25",
            "winner": "ASTRAEUS"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "7",
            "field": "9",
            "beaten": "6.75L",
            "wt": "58",
            "odds": "30",
            "winner": "ROYAL VANGUARD"
          },
          {
            "date": "25 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "10",
            "beaten": "3.75L",
            "wt": "58",
            "odds": "6",
            "winner": "AGERA"
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "10",
            "beaten": "4.5L",
            "wt": "58",
            "odds": "20",
            "winner": "IDI MINNAL"
          }
        ],
        "work": [
          {
            "date": "12 Nov",
            "venue": "BAN",
            "clock": "1400m gate practice (-6)",
            "note": "Il Volo (Tauseef Ahmed), Tiger Bay (Kiran Rai P), 1-39 1400 To 600 In 52.5 Level jump and former 5 lengths ahead."
          },
          {
            "date": "04 Oct",
            "venue": "BAN",
            "clock": "1000m outer sand (+1)",
            "note": "Il Volo (Kiran Rai P) 1-16 600 In 44 Pushed."
          },
          {
            "date": "26 Sep",
            "venue": "BAN",
            "clock": "1000m outer sand (+0)",
            "note": "Il Volo (Kiran Rai P) 1-14.5 600 In 44.5 Stretched."
          },
          {
            "date": "25 Sep",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Il Volo (Kiran Rai P) 44 Handy."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 3,
        "name": "NOBLE CAUSE",
        "age": "5y b g",
        "pedigree": "Chinese Whisper(IRE) - Zacara",
        "trainer": "Sharat Kumar",
        "jockey": "N Ganesh",
        "wt": "53.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BB",
        "rtg": "27 / 27",
        "last5": "11-7-5-8-6-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 11 Dec 26 BAN 1200M 8/8 beaten 23.25 at 15 off 27, 53.5kg. 7 days out. HCP 21. Latest work 23 Apr BAN: Noble Cause (L A Rozario), Anzac Parade (Rayanahmed), 1-31 1000/1-14 600/45 Former Finished 5 Length Ahead.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1200M Class 4, 8/8 beaten 23.25 vs ANNABELLE.",
        "form": [
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "8",
            "beaten": "23.25L",
            "wt": "53.5",
            "odds": "15",
            "winner": "ANNABELLE"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "5",
            "field": "8",
            "beaten": "5L",
            "wt": "56.5",
            "odds": "15",
            "winner": "THE GOLDEN DREAM"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "7",
            "field": "11",
            "beaten": "13.75L",
            "wt": "55.5",
            "odds": "20",
            "winner": "RAVISHING QUEEN"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "11",
            "field": "12",
            "beaten": "15.75L",
            "wt": "56.5",
            "odds": "20",
            "winner": "JADE MOUNTAIN"
          }
        ],
        "work": [
          {
            "date": "23 Apr",
            "venue": "BAN",
            "clock": "1200m outer sand (+1)",
            "note": "Noble Cause (L A Rozario), Anzac Parade (Rayanahmed), 1-31 1000/1-14 600/45 Former Finished 5 Length Ahead."
          },
          {
            "date": "14 Apr",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-6)",
            "note": "Noble Cause (Ikram Ahmed), Nimbus Speed (L A Rozario), 1-24 From 1200 To 600 In 41.5 Former Finished 4 Lengths Ahead."
          }
        ]
      }
    ]
  }
];

export const SHEET: SheetMeeting = {
  "banner": "BTC BANGALORE",
  "title": "HANDICAP ANALYSIS & FORM RATING (LTO)",
  "when": "18-12-2026 - BAN - FRIDAY - 8 CARD",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 18 Dec 26.",
  "note": "BNC RTG is the last published official mark. LTO and HCP use the Indian kg scale: 2 rating points = 1 kg, 1 length ≈ 0.17s, and 1 length = 1 kg at 1200m (scale factor = dist/1200). A beaten horse is mark-ran-off minus that kg-behind times 2. Last-run kg vs the class average (55 kg, or 53 kg in Class 5) is also scaled by dist/1200; maidens skip that so 56 vs 54.5 set-weights are not mixed in. HCP is that last-start figure plus 2 points per kg apprentice claim. Official allotted kg is Base + (Rating − topweight Rating)/2, capped 47–62 kg. Green HCP is well-in versus that allotted weight, red is well-out. First starters and runs beaten 20L+ show ###. Speed RTG is last winning time plus beaten lengths, per 200m (lower is faster). Tissue is a 120% book, not official odds.",
  "races": [
    {
      "no": 1,
      "official": 64,
      "name": "The Seattle Slew Plate",
      "class": "Maiden / Maiden Horses 2 Years Old Only (No allowance can be claimed)",
      "dist": "1300m",
      "distM": 1300,
      "time": "01:30 PM",
      "timeCode": "1.30",
      "code": "13mMDN",
      "field": 5,
      "runners": [
        {
          "cloth": 1,
          "draw": 5,
          "name": "DEMOCRAT",
          "filly": false,
          "trainer": "S S Attaollahi",
          "jockey": "P Trevor",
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
            "card": "64",
            "pos": 2,
            "odds": "5/2",
            "btl": 3.75,
            "lto": 22,
            "distM": 1300,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": 2.5,
          "tissue": "2/1",
          "rank": 2,
          "speed": 12.31,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 22,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 3,
          "name": "N R I SUPREMEPOWER",
          "filly": false,
          "trainer": "Md Sajid Qureshi",
          "jockey": "Antony Raj S",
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
            "card": "64",
            "pos": 4,
            "odds": "20",
            "btl": 17,
            "lto": -7,
            "distM": 1300,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": 6,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.99,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": -7,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 4,
          "name": "POSEIDON",
          "filly": false,
          "trainer": "Satish Narredu",
          "jockey": "Withdrawn",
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
            "card": "64",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1300,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 4,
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
          "name": "RAW JUSTICE",
          "filly": false,
          "trainer": "S S Attaollahi",
          "jockey": "Shreyas Singh",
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
            "card": "64",
            "pos": 3,
            "odds": "20",
            "btl": 11.25,
            "lto": 6,
            "distM": 1300,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "nty": null,
          "open": 8,
          "tissue": "69/5",
          "rank": 3,
          "speed": 12.7,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 6,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 1,
          "name": "SURGE PHOENIX",
          "filly": true,
          "trainer": "Rajesh Narredu",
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
            "card": "64",
            "pos": 1,
            "odds": "70/100",
            "btl": 0,
            "lto": 30,
            "distM": 1300,
            "rtg": null,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": 0.6,
          "tissue": "3/8",
          "rank": 1,
          "speed": 12.12,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 30,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 5,
        "plc": 1,
        "upset": 4,
        "lto": [
          5,
          1,
          4,
          2
        ],
        "hcpRtg": [
          5,
          1,
          4,
          3
        ],
        "speed": [
          5,
          1,
          4,
          2
        ]
      }
    },
    {
      "no": 2,
      "official": 65,
      "name": "The Virajpet Plate",
      "class": "Maiden / For Horses 3 Years Old Only (No allowance can be claimed)",
      "dist": "1600m",
      "distM": 1600,
      "time": "02:00 PM",
      "timeCode": "2.00",
      "code": "16mMDN",
      "field": 8,
      "runners": [
        {
          "cloth": 1,
          "draw": 7,
          "name": "HABOOB",
          "filly": false,
          "trainer": "Satish Narredu",
          "jockey": "Suraj Narredu",
          "age": "3y b c",
          "wt": 57,
          "al": "",
          "bnc": 35,
          "rtgCh": 5,
          "l2": {
            "days": 20,
            "card": "35",
            "pos": 2,
            "odds": "25",
            "btl": 4.5,
            "lto": 21,
            "distM": 1200,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "65",
            "pos": 1,
            "odds": "5/2",
            "btl": 0,
            "lto": 35,
            "distM": 1600,
            "rtg": 35,
            "cls": "Maiden",
            "wt": 57
          },
          "nty": null,
          "open": 3.5,
          "tissue": "1/2",
          "rank": 1,
          "speed": 12.03,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 35,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 5,
          "name": "KNIGHTSBRIDGE",
          "filly": false,
          "trainer": "S S Attaollahi",
          "jockey": "Akshay Kumar",
          "age": "3y b g",
          "wt": 57,
          "al": "",
          "bnc": 33,
          "rtgCh": 0,
          "l2": {
            "days": 35,
            "card": "12",
            "pos": 2,
            "odds": "8",
            "btl": 5.5,
            "lto": 18,
            "distM": 1600,
            "rtg": 33,
            "cls": "Maiden",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "65",
            "pos": 5,
            "odds": "6",
            "btl": 8.25,
            "lto": 11,
            "distM": 1600,
            "rtg": 33,
            "cls": "Maiden",
            "wt": 57
          },
          "nty": null,
          "open": 5,
          "tissue": "15/1",
          "rank": 4,
          "speed": 12.38,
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
          "cloth": 3,
          "draw": 4,
          "name": "KNOTTY TALE",
          "filly": false,
          "trainer": "Prasanna Kumar",
          "jockey": "Arul J H",
          "age": "3y b g",
          "wt": 57,
          "al": "",
          "bnc": 30,
          "rtgCh": 0,
          "l2": {
            "days": 21,
            "card": "25",
            "pos": 6,
            "odds": "20",
            "btl": 15.5,
            "lto": -6,
            "distM": 1400,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "65",
            "pos": 7,
            "odds": "12",
            "btl": 10.25,
            "lto": 3,
            "distM": 1600,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 57
          },
          "nty": null,
          "open": 8,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.47,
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
          "cloth": 4,
          "draw": 3,
          "name": "SHINING DAWN",
          "filly": false,
          "trainer": "Darius Byramji",
          "jockey": "Dashrath Singh",
          "age": "3y b g",
          "wt": 57,
          "al": "",
          "bnc": 32,
          "rtgCh": 2,
          "l2": {
            "days": 20,
            "card": "34",
            "pos": 2,
            "odds": "10",
            "btl": 2.5,
            "lto": 34,
            "distM": 1600,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 59
          },
          "l1": {
            "days": 0,
            "card": "65",
            "pos": 4,
            "odds": "4",
            "btl": 8.25,
            "lto": 10,
            "distM": 1600,
            "rtg": 32,
            "cls": "Maiden",
            "wt": 57
          },
          "nty": null,
          "open": 2.75,
          "tissue": "167/10",
          "rank": 5,
          "speed": 12.38,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 10,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 6,
          "name": "THE ARCHER",
          "filly": false,
          "trainer": "S S Attaollahi",
          "jockey": "S Saqlain",
          "age": "3y b c",
          "wt": 57,
          "al": "",
          "bnc": 31,
          "rtgCh": 0,
          "l2": {
            "days": 20,
            "card": "34",
            "pos": 5,
            "odds": "7",
            "btl": 13.75,
            "lto": 6,
            "distM": 1600,
            "rtg": 31,
            "cls": "Class 4",
            "wt": 59.5
          },
          "l1": {
            "days": 0,
            "card": "65",
            "pos": 2,
            "odds": "10",
            "btl": 2.5,
            "lto": 24,
            "distM": 1600,
            "rtg": 31,
            "cls": "Maiden",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "27/8",
          "rank": 2,
          "speed": 12.14,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 24,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 8,
          "name": "KISS N TELL",
          "filly": true,
          "trainer": "Irfan Ghatala",
          "jockey": "L Alex Rozario",
          "age": "3y b f",
          "wt": 55.5,
          "al": "",
          "bnc": 27,
          "rtgCh": null,
          "l2": {
            "days": 28,
            "card": "19",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1300,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "65",
            "pos": 8,
            "odds": "8",
            "btl": 13,
            "lto": -8,
            "distM": 1600,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 55.5
          },
          "nty": null,
          "open": 7,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.59,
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
          "cloth": 7,
          "draw": 2,
          "name": "QUALIFY",
          "filly": true,
          "trainer": "Rajesh Narredu",
          "jockey": "M Prabhakaran",
          "age": "3y b f",
          "wt": 55.5,
          "al": "",
          "bnc": 27,
          "rtgCh": 0,
          "l2": {
            "days": 20,
            "card": "35",
            "pos": 6,
            "odds": "25",
            "btl": 10,
            "lto": 7,
            "distM": 1200,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 55.5
          },
          "l1": {
            "days": 0,
            "card": "65",
            "pos": 6,
            "odds": "20",
            "btl": 8.25,
            "lto": 5,
            "distM": 1600,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 55.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.39,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 5,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 1,
          "name": "SIGRID",
          "filly": true,
          "trainer": "Arjun Mangalorkar",
          "jockey": "Antony Raj S",
          "age": "3y b f",
          "wt": 55.5,
          "al": "",
          "bnc": 30,
          "rtgCh": 1,
          "l2": {
            "days": 20,
            "card": "37",
            "pos": 3,
            "odds": "10",
            "btl": 1.5,
            "lto": 24,
            "distM": 1600,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "65",
            "pos": 3,
            "odds": "11/2",
            "btl": 5.5,
            "lto": 15,
            "distM": 1600,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 55.5
          },
          "nty": null,
          "open": 5,
          "tissue": "39/4",
          "rank": 3,
          "speed": 12.26,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 15,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 1,
        "plc": 5,
        "upset": 8,
        "lto": [
          1,
          5,
          8,
          2
        ],
        "hcpRtg": [
          1,
          5,
          8,
          2
        ],
        "speed": [
          1,
          5,
          8,
          2
        ]
      }
    },
    {
      "no": 3,
      "official": 66,
      "name": "The Sutlej Plate",
      "class": "Class 5 / Horses Rated 00 To 25",
      "dist": "1400m",
      "distM": 1400,
      "time": "02:30 PM",
      "timeCode": "2.30",
      "code": "14mC5",
      "field": 8,
      "runners": [
        {
          "cloth": 1,
          "draw": 7,
          "name": "ADELANTO",
          "filly": false,
          "trainer": "Sharat Kumar",
          "jockey": "Ankit Pal",
          "age": "5y b g",
          "wt": 62.5,
          "al": "",
          "bnc": 25,
          "rtgCh": -4,
          "l2": {
            "days": 7,
            "card": "53",
            "pos": 10,
            "odds": "40",
            "btl": 34.25,
            "lto": "###",
            "distM": 1100,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "66",
            "pos": 6,
            "odds": "12",
            "btl": 12.5,
            "lto": 18,
            "distM": 1400,
            "rtg": 25,
            "cls": "Class 5",
            "wt": 62.5
          },
          "nty": null,
          "open": null,
          "tissue": "119/10",
          "rank": 5,
          "speed": 12.81,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 18,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0.5
        },
        {
          "cloth": 2,
          "draw": 6,
          "name": "HOLD YOUR BREATH",
          "filly": true,
          "trainer": "M Rajendra Singh",
          "jockey": "Surya P",
          "age": "4y b f",
          "wt": 61.5,
          "al": "",
          "bnc": 23,
          "rtgCh": 1,
          "l2": {
            "days": 40,
            "card": "1",
            "pos": 3,
            "odds": "2",
            "btl": 4.75,
            "lto": 29,
            "distM": 1200,
            "rtg": 22,
            "cls": "Class 5",
            "wt": 61
          },
          "l1": {
            "days": 0,
            "card": "66",
            "pos": 3,
            "odds": "10",
            "btl": 5.5,
            "lto": 30,
            "distM": 1400,
            "rtg": 23,
            "cls": "Class 5",
            "wt": 61.5
          },
          "nty": null,
          "open": 4,
          "tissue": "29/10",
          "rank": 2,
          "speed": 12.48,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 30,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 3,
          "name": "SANTORIUS",
          "filly": false,
          "trainer": "James Mckeown",
          "jockey": "S Saqlain",
          "age": "5y dkb h",
          "wt": 61.5,
          "al": "",
          "bnc": 23,
          "rtgCh": -2,
          "l2": {
            "days": 187,
            "card": "88",
            "pos": 6,
            "odds": "8",
            "btl": 12,
            "lto": 18,
            "distM": 1600,
            "rtg": 25,
            "cls": "Class 5",
            "wt": 62.5
          },
          "l1": {
            "days": 0,
            "card": "66",
            "pos": 4,
            "odds": "12",
            "btl": 8.75,
            "lto": 22,
            "distM": 1400,
            "rtg": 23,
            "cls": "Class 5",
            "wt": 61.5
          },
          "nty": null,
          "open": null,
          "tissue": "61/8",
          "rank": 4,
          "speed": 12.63,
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
          "cloth": 4,
          "draw": 2,
          "name": "VAFADAR",
          "filly": false,
          "trainer": "Md Sajid Qureshi",
          "jockey": "Antony Raj S",
          "age": "5y ch g",
          "wt": 61.5,
          "al": "",
          "bnc": 23,
          "rtgCh": 3,
          "l2": {
            "days": 63,
            "card": "97",
            "pos": 2,
            "odds": "10",
            "btl": 3.5,
            "lto": 28,
            "distM": 1400,
            "rtg": 20,
            "cls": "Class 5",
            "wt": 60
          },
          "l1": {
            "days": 0,
            "card": "66",
            "pos": 1,
            "odds": "85/100",
            "btl": 0,
            "lto": 23,
            "distM": 1400,
            "rtg": 23,
            "cls": "Class 5",
            "wt": 61.5
          },
          "nty": null,
          "open": 1.2,
          "tissue": "34/5",
          "rank": 3,
          "speed": 12.21,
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
          "cloth": 5,
          "draw": 1,
          "name": "TURKOMAN",
          "filly": false,
          "trainer": "Praveen Jesu",
          "jockey": "Vishal Shivhare",
          "age": "8y b g",
          "wt": 61,
          "al": "3.5",
          "bnc": 22,
          "rtgCh": 0,
          "l2": {
            "days": 63,
            "card": "94",
            "pos": 7,
            "odds": "7",
            "btl": 26.75,
            "lto": "###",
            "distM": 1400,
            "rtg": 22,
            "cls": "Class 5",
            "wt": 61
          },
          "l1": {
            "days": 0,
            "card": "66",
            "pos": 2,
            "odds": "9",
            "btl": 4.25,
            "lto": 31,
            "distM": 1400,
            "rtg": 22,
            "cls": "Class 5",
            "wt": 61
          },
          "nty": null,
          "open": 5,
          "tissue": "3/4",
          "rank": 1,
          "speed": 12.41,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": 38,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -3.5
        },
        {
          "cloth": 6,
          "draw": 8,
          "name": "BLAZING FIRE",
          "filly": false,
          "trainer": "Azhar Ali",
          "jockey": "M Prabhakaran",
          "age": "4y b g",
          "wt": 60.5,
          "al": "",
          "bnc": 21,
          "rtgCh": -2,
          "l2": {
            "days": 20,
            "card": "34",
            "pos": 7,
            "odds": "20",
            "btl": 17.5,
            "lto": -22,
            "distM": 1600,
            "rtg": 23,
            "cls": "Class 4",
            "wt": 55.5
          },
          "l1": {
            "days": 0,
            "card": "66",
            "pos": 5,
            "odds": "15",
            "btl": 11.25,
            "lto": 12,
            "distM": 1400,
            "rtg": 21,
            "cls": "Class 5",
            "wt": 60.5
          },
          "nty": null,
          "open": null,
          "tissue": "45/2",
          "rank": 6,
          "speed": 12.75,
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
          "draw": 4,
          "name": "ART OF ROMANCE",
          "filly": true,
          "trainer": "V Narayana Gowda",
          "jockey": "P Kiran Rai",
          "age": "5y b m",
          "wt": 59,
          "al": "",
          "bnc": 18,
          "rtgCh": -2,
          "l2": {
            "days": 28,
            "card": "17",
            "pos": 11,
            "odds": "20",
            "btl": 15,
            "lto": -20,
            "distM": 1200,
            "rtg": 20,
            "cls": "Class 4",
            "wt": 50
          },
          "l1": {
            "days": 0,
            "card": "66",
            "pos": 7,
            "odds": "6",
            "btl": 18.25,
            "lto": -11,
            "distM": 1400,
            "rtg": 18,
            "cls": "Class 5",
            "wt": 59
          },
          "nty": null,
          "open": 7,
          "tissue": "24/1",
          "rank": 7,
          "speed": 13.08,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": -11,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 5,
          "name": "LORVEN'S GLORY",
          "filly": true,
          "trainer": "G Y Rajesh Babu",
          "jockey": "M Rajesh Kumar",
          "age": "5y dkb m",
          "wt": 51,
          "al": "",
          "bnc": 2,
          "rtgCh": 0,
          "l2": {
            "days": 6,
            "card": "55",
            "pos": 4,
            "odds": "5",
            "btl": 7,
            "lto": -14,
            "distM": 1200,
            "rtg": 2,
            "cls": "Class 5",
            "wt": 52
          },
          "l1": {
            "days": 0,
            "card": "66",
            "pos": 8,
            "odds": "10",
            "btl": 31.75,
            "lto": "###",
            "distM": 1400,
            "rtg": 2,
            "cls": "Class 5",
            "wt": 51
          },
          "nty": null,
          "open": 7,
          "tissue": "24/1",
          "rank": 8,
          "speed": 13.72,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 5",
          "hcp": -14,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 5,
        "plc": 2,
        "upset": 4,
        "lto": [
          5,
          2,
          4,
          3
        ],
        "hcpRtg": [
          5,
          2,
          4,
          3
        ],
        "speed": [
          4,
          5,
          2,
          3
        ]
      }
    },
    {
      "no": 4,
      "official": 67,
      "name": "The Krishna Plate Div-2",
      "class": "Class 4 / Horses Rated 20 To 45 5 Years Old And Over",
      "dist": "1200m",
      "distM": 1200,
      "time": "03:00 PM",
      "timeCode": "3.00",
      "code": "12mC4",
      "field": 8,
      "runners": [
        {
          "cloth": 1,
          "draw": 7,
          "name": "MICHIKO",
          "filly": false,
          "trainer": "G Y Rajesh Babu",
          "jockey": "Rushal G A",
          "age": "5y b g",
          "wt": 60,
          "al": "",
          "bnc": 30,
          "rtgCh": -2,
          "l2": {
            "days": 85,
            "card": "48",
            "pos": 6,
            "odds": null,
            "btl": 9.25,
            "lto": 17,
            "distM": 1600,
            "rtg": 32,
            "cls": "Class 4",
            "wt": 58.5
          },
          "l1": {
            "days": 0,
            "card": "67",
            "pos": 7,
            "odds": "20",
            "btl": 11,
            "lto": 18,
            "distM": 1200,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 60
          },
          "nty": null,
          "open": null,
          "tissue": "21/1",
          "rank": 7,
          "speed": 12.83,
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
          "cloth": 2,
          "draw": 6,
          "name": "FOREVER ROYAL",
          "filly": false,
          "trainer": "V Narayana Gowda",
          "jockey": "M Rajesh Kumar",
          "age": "5y b h",
          "wt": 59.5,
          "al": "",
          "bnc": 29,
          "rtgCh": 2,
          "l2": {
            "days": 28,
            "card": "19",
            "pos": 2,
            "odds": "7",
            "btl": 3,
            "lto": 23,
            "distM": 1300,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "67",
            "pos": 3,
            "odds": "90/100",
            "btl": 2,
            "lto": 34,
            "distM": 1200,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 59.5
          },
          "nty": null,
          "open": 1.1,
          "tissue": "17/5",
          "rank": 2,
          "speed": 12.33,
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
          "cloth": 3,
          "draw": 5,
          "name": "AUGUSTO",
          "filly": false,
          "trainer": "K Pradeep Annaiah",
          "jockey": "R N Darshan",
          "age": "8y dkb g",
          "wt": 59,
          "al": "",
          "bnc": 28,
          "rtgCh": 1,
          "l2": {
            "days": 35,
            "card": "14",
            "pos": 4,
            "odds": "10",
            "btl": 3.75,
            "lto": 15,
            "distM": 1400,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 53.5
          },
          "l1": {
            "days": 0,
            "card": "67",
            "pos": 1,
            "odds": "9/4",
            "btl": 0,
            "lto": 28,
            "distM": 1200,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 59
          },
          "nty": null,
          "open": 4.5,
          "tissue": "71/10",
          "rank": 3,
          "speed": 12.21,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 28,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 1,
          "name": "LEGENDARY IMPACT",
          "filly": true,
          "trainer": "V Lokanath",
          "jockey": "V R Jagadeesh",
          "age": "5y b m",
          "wt": 59,
          "al": "",
          "bnc": 28,
          "rtgCh": 0,
          "l2": {
            "days": 21,
            "card": "29",
            "pos": 6,
            "odds": "12",
            "btl": 6.75,
            "lto": 14,
            "distM": 1100,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 54
          },
          "l1": {
            "days": 0,
            "card": "67",
            "pos": 5,
            "odds": "10",
            "btl": 4,
            "lto": 28,
            "distM": 1200,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 59
          },
          "nty": null,
          "open": null,
          "tissue": "71/10",
          "rank": 4,
          "speed": 12.44,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 28,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 3,
          "name": "ANZAC PARADE",
          "filly": true,
          "trainer": "S Dominic",
          "jockey": "Mohd Talib",
          "age": "5y b m",
          "wt": 58.5,
          "al": "3.5",
          "bnc": 27,
          "rtgCh": 1,
          "l2": {
            "days": 21,
            "card": "24",
            "pos": 2,
            "odds": "9",
            "btl": 0,
            "lto": 25,
            "distM": 1100,
            "rtg": 26,
            "cls": "Class 4",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "67",
            "pos": 2,
            "odds": "6",
            "btl": 0,
            "lto": 34,
            "distM": 1200,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": null,
          "open": 6,
          "tissue": "6/5",
          "rank": 1,
          "speed": 12.22,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 41,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -3.5
        },
        {
          "cloth": 6,
          "draw": 8,
          "name": "DR ASH",
          "filly": false,
          "trainer": "Sharat Kumar",
          "jockey": "N Ganesh",
          "age": "5y b g",
          "wt": 57.5,
          "al": "",
          "bnc": 25,
          "rtgCh": 0,
          "l2": {
            "days": 7,
            "card": "49",
            "pos": 5,
            "odds": "15",
            "btl": 14.75,
            "lto": -4,
            "distM": 1100,
            "rtg": 25,
            "cls": "Class 4",
            "wt": 54
          },
          "l1": {
            "days": 0,
            "card": "67",
            "pos": 6,
            "odds": "10",
            "btl": 8.25,
            "lto": 14,
            "distM": 1200,
            "rtg": 25,
            "cls": "Class 4",
            "wt": 57.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.67,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 14,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 4,
          "name": "CARTER",
          "filly": false,
          "trainer": "Md Sajid Qureshi",
          "jockey": "Withdrawn",
          "age": "5y b g",
          "wt": 57,
          "al": "",
          "bnc": 24,
          "rtgCh": 0,
          "l2": {
            "days": 35,
            "card": "9",
            "pos": 3,
            "odds": "6",
            "btl": 7.25,
            "lto": 28,
            "distM": 1400,
            "rtg": 24,
            "cls": "Class 5",
            "wt": 62
          },
          "l1": {
            "days": 0,
            "card": "67",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1200,
            "rtg": 24,
            "cls": "Class 4",
            "wt": 57
          },
          "nty": null,
          "open": 6,
          "tissue": "71/10",
          "rank": 5,
          "speed": null,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 28,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 2,
          "name": "DIVO",
          "filly": false,
          "trainer": "S Shoban Babu",
          "jockey": "A R Pradeep",
          "age": "6y dkb g",
          "wt": 57,
          "al": "",
          "bnc": 24,
          "rtgCh": -2,
          "l2": {
            "days": 35,
            "card": "11",
            "pos": 5,
            "odds": "30",
            "btl": 11.75,
            "lto": -1,
            "distM": 1200,
            "rtg": 26,
            "cls": "Class 4",
            "wt": 53
          },
          "l1": {
            "days": 0,
            "card": "67",
            "pos": 4,
            "odds": "5",
            "btl": 2.75,
            "lto": 23,
            "distM": 1200,
            "rtg": 24,
            "cls": "Class 4",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "99/8",
          "rank": 6,
          "speed": 12.37,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 23,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 5,
        "plc": 2,
        "upset": 3,
        "lto": [
          2,
          5,
          3,
          4
        ],
        "hcpRtg": [
          5,
          2,
          3,
          4
        ],
        "speed": [
          3,
          5,
          2,
          8
        ]
      }
    },
    {
      "no": 5,
      "official": 68,
      "name": "Dr. M.A.M. Ramaswamy Memorial Trophy",
      "class": "Class 1 / Horses Rated 80 And Above 60-85 Eligible",
      "dist": "1200m",
      "distM": 1200,
      "time": "03:30 PM",
      "timeCode": "3.30",
      "code": "12mC1",
      "field": 3,
      "runners": [
        {
          "cloth": 1,
          "draw": 3,
          "name": "RICARDO",
          "filly": false,
          "trainer": "Arjun Mangalorkar",
          "jockey": "Aleemuddin",
          "age": "6y b h",
          "wt": 61.5,
          "al": "1.5",
          "bnc": 103,
          "rtgCh": 0,
          "l2": {
            "days": 28,
            "card": "21",
            "pos": 3,
            "odds": "20",
            "btl": 2.75,
            "lto": 96,
            "distM": 1200,
            "rtg": 103,
            "cls": "For Horses",
            "wt": 54
          },
          "l1": {
            "days": 0,
            "card": "68",
            "pos": 2,
            "odds": "68/100",
            "btl": 0.5,
            "lto": 115,
            "distM": 1200,
            "rtg": 103,
            "cls": "Class 1",
            "wt": 61.5
          },
          "nty": null,
          "open": 0.7,
          "tissue": "1/4",
          "rank": 1,
          "speed": 12.01,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 1",
          "hcp": 118,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -1.5
        },
        {
          "cloth": 2,
          "draw": 1,
          "name": "PROMISEOFTHEFUTURE",
          "filly": false,
          "trainer": "Irfan Ghatala",
          "jockey": "L Alex Rozario",
          "age": "5y ch g",
          "wt": 56,
          "al": "",
          "bnc": 92,
          "rtgCh": null,
          "l2": {
            "days": 84,
            "card": "54",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1600,
            "rtg": 92,
            "cls": "Term Race",
            "wt": 54
          },
          "l1": {
            "days": 0,
            "card": "68",
            "pos": 1,
            "odds": "12",
            "btl": 0,
            "lto": 92,
            "distM": 1200,
            "rtg": 92,
            "cls": "Class 1",
            "wt": 56
          },
          "nty": null,
          "open": 8,
          "tissue": "23/2",
          "rank": 2,
          "speed": 11.98,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 1",
          "hcp": 92,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 2,
          "name": "REGAL REALITY",
          "filly": true,
          "trainer": "S S Attaollahi",
          "jockey": "Akshay Kumar",
          "age": "5y b m",
          "wt": 56,
          "al": "",
          "bnc": 92,
          "rtgCh": -5,
          "l2": {
            "days": 110,
            "card": "62",
            "pos": 6,
            "odds": "20",
            "btl": 4.75,
            "lto": 74,
            "distM": 1400,
            "rtg": 97,
            "cls": "Class 1",
            "wt": 50
          },
          "l1": {
            "days": 0,
            "card": "68",
            "pos": 3,
            "odds": "5/2",
            "btl": 4,
            "lto": 86,
            "distM": 1200,
            "rtg": 92,
            "cls": "Class 1",
            "wt": 56
          },
          "nty": null,
          "open": 2,
          "tissue": "109/5",
          "rank": 3,
          "speed": 12.21,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 1",
          "hcp": 86,
          "dp": 0,
          "days": 0,
          "tone": "pick",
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
          3
        ],
        "hcpRtg": [
          1,
          2,
          3
        ],
        "speed": [
          2,
          1,
          3
        ]
      }
    },
    {
      "no": 6,
      "official": 69,
      "name": "The Karnataka Police Trophy",
      "class": "Class 3 / Horses Rated 40 To 65",
      "dist": "1400m",
      "distM": 1400,
      "time": "04:00 PM",
      "timeCode": "4.00",
      "code": "14mC3",
      "field": 12,
      "runners": [
        {
          "cloth": 1,
          "draw": 10,
          "name": "SHINING WAYS",
          "filly": false,
          "trainer": "Satish Narredu",
          "jockey": "Suraj Narredu",
          "age": "3y ch c",
          "wt": 61.5,
          "al": "",
          "bnc": 63,
          "rtgCh": 4,
          "l2": {
            "days": 160,
            "card": "141",
            "pos": 2,
            "odds": "20",
            "btl": 4.25,
            "lto": 43,
            "distM": 1400,
            "rtg": 51,
            "cls": "Term Race",
            "wt": 56
          },
          "l1": {
            "days": 55,
            "card": "106",
            "pos": 2,
            "odds": "18/10",
            "btl": 5,
            "lto": 58,
            "distM": 1400,
            "rtg": 59,
            "cls": "Class 3",
            "wt": 59.5
          },
          "nty": null,
          "open": 0.9,
          "tissue": "5/2",
          "rank": 1,
          "speed": 12.55,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 2,
          "cls": "Class 3",
          "hcp": 58,
          "dp": 8,
          "days": 55,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 1,
          "name": "LA MCQUEEN",
          "filly": false,
          "trainer": "Arjun Mangalorkar",
          "jockey": "Aleemuddin",
          "age": "5y b h",
          "wt": 59,
          "al": "1.5",
          "bnc": 58,
          "rtgCh": -2,
          "l2": {
            "days": 98,
            "card": "27",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1200,
            "rtg": 60,
            "cls": "Class 3",
            "wt": 60
          },
          "l1": {
            "days": 40,
            "card": "4",
            "pos": 7,
            "odds": "20",
            "btl": 8,
            "lto": 54,
            "distM": 1200,
            "rtg": 60,
            "cls": "Class 3",
            "wt": 60
          },
          "nty": null,
          "open": null,
          "tissue": "23/8",
          "rank": 2,
          "speed": 13.07,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -1,
          "cls": "Class 3",
          "hcp": 57,
          "dp": 6,
          "days": 40,
          "tone": "pick",
          "hcpKg": -1.5
        },
        {
          "cloth": 3,
          "draw": 5,
          "name": "THE LEADER",
          "filly": false,
          "trainer": "Azhar Ali",
          "jockey": "N Darshan",
          "age": "5y b g",
          "wt": 58.5,
          "al": "2.5",
          "bnc": 57,
          "rtgCh": -2,
          "l2": {
            "days": 21,
            "card": "27",
            "pos": 8,
            "odds": "15",
            "btl": 16.5,
            "lto": 31,
            "distM": 1400,
            "rtg": 59,
            "cls": "Class 3",
            "wt": 59.5
          },
          "l1": {
            "days": 6,
            "card": "58",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1400,
            "rtg": 57,
            "cls": "Class 3",
            "wt": 58.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": null,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 36,
          "dp": 1,
          "days": 6,
          "tone": "plain",
          "hcpKg": -2.5
        },
        {
          "cloth": 4,
          "draw": 3,
          "name": "KISS OF GREY",
          "filly": true,
          "trainer": "Satish Narredu",
          "jockey": "Vishwa V",
          "age": "4y gr f",
          "wt": 57,
          "al": "5",
          "bnc": 54,
          "rtgCh": 0,
          "l2": {
            "days": 54,
            "card": "109",
            "pos": 1,
            "odds": "12",
            "btl": 0,
            "lto": 44,
            "distM": 1400,
            "rtg": 44,
            "cls": "Class 4",
            "wt": 62
          },
          "l1": {
            "days": 21,
            "card": "27",
            "pos": 6,
            "odds": "8",
            "btl": 11.75,
            "lto": 31,
            "distM": 1400,
            "rtg": 54,
            "cls": "Class 3",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "91/5",
          "rank": 8,
          "speed": 12.52,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 41,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": -5
        },
        {
          "cloth": 5,
          "draw": 2,
          "name": "MONTERIO",
          "filly": false,
          "trainer": "K Pradeep Annaiah",
          "jockey": "Surya P",
          "age": "5y b g",
          "wt": 57,
          "al": "",
          "bnc": 54,
          "rtgCh": 0,
          "l2": {
            "days": 64,
            "card": "87",
            "pos": 8,
            "odds": "11/2",
            "btl": 7.25,
            "lto": 48,
            "distM": 1200,
            "rtg": 56,
            "cls": "Class 3",
            "wt": 58
          },
          "l1": {
            "days": 6,
            "card": "60",
            "pos": 3,
            "odds": "20",
            "btl": 5.75,
            "lto": 45,
            "distM": 1400,
            "rtg": 54,
            "cls": "Class 3",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "95/8",
          "rank": 6,
          "speed": 12.34,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 45,
          "dp": 1,
          "days": 6,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 11,
          "name": "ROYAL VANGUARD",
          "filly": false,
          "trainer": "Prasanna Kumar",
          "jockey": "P Trevor",
          "age": "3y dkb g",
          "wt": 56.5,
          "al": "",
          "bnc": 53,
          "rtgCh": 10,
          "l2": {
            "days": 35,
            "card": "12",
            "pos": 1,
            "odds": "14/10",
            "btl": 0,
            "lto": 33,
            "distM": 1600,
            "rtg": 33,
            "cls": "Maiden",
            "wt": 57
          },
          "l1": {
            "days": 20,
            "card": "37",
            "pos": 1,
            "odds": "70/100",
            "btl": 0,
            "lto": 53,
            "distM": 1600,
            "rtg": 43,
            "cls": "Class 4",
            "wt": 61.5
          },
          "nty": null,
          "open": 2.5,
          "tissue": "24/5",
          "rank": 3,
          "speed": 12.36,
          "track": 85,
          "distDelta": 200,
          "wtDelta": -5,
          "cls": "Class 4",
          "hcp": 53,
          "dp": 3,
          "days": 20,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 12,
          "name": "CARAT LOVE",
          "filly": true,
          "trainer": "M P Vishesh",
          "jockey": "R N Manjhi",
          "age": "5y b m",
          "wt": 55.5,
          "al": "",
          "bnc": 51,
          "rtgCh": 0,
          "l2": {
            "days": 35,
            "card": "13",
            "pos": 2,
            "odds": "12",
            "btl": 0,
            "lto": 48,
            "distM": 1200,
            "rtg": 49,
            "cls": "Class 3",
            "wt": 54.5
          },
          "l1": {
            "days": 21,
            "card": "30",
            "pos": 11,
            "odds": "12",
            "btl": 21.25,
            "lto": "###",
            "distM": 1100,
            "rtg": 51,
            "cls": "Class 3",
            "wt": 55.5
          },
          "nty": null,
          "open": null,
          "tissue": "17/2",
          "rank": 4,
          "speed": 13.21,
          "track": 85,
          "distDelta": -300,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 48,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 4,
          "name": "DYNAMIC FORCE",
          "filly": false,
          "trainer": "G Y Rajesh Babu",
          "jockey": "Tauseef Ahmed",
          "age": "6y dkb g",
          "wt": 55.5,
          "al": "",
          "bnc": 51,
          "rtgCh": 0,
          "l2": {
            "days": 70,
            "card": "80",
            "pos": 5,
            "odds": "9/2",
            "btl": 2.5,
            "lto": 47,
            "distM": 1200,
            "rtg": 51,
            "cls": "Class 3",
            "wt": 55.5
          },
          "l1": {
            "days": 7,
            "card": "54",
            "pos": 8,
            "odds": "20",
            "btl": 21.75,
            "lto": "###",
            "distM": 1300,
            "rtg": 51,
            "cls": "Class 3",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "19/2",
          "rank": 5,
          "speed": 13.03,
          "track": 85,
          "distDelta": -100,
          "wtDelta": -1.5,
          "cls": "Class 3",
          "hcp": 47,
          "dp": 1,
          "days": 7,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 9,
          "draw": 6,
          "name": "BATTLE LASS",
          "filly": false,
          "trainer": "K Pradeep Annaiah",
          "jockey": "B Nayak",
          "age": "6y dkb g",
          "wt": 54.5,
          "al": "",
          "bnc": 49,
          "rtgCh": 0,
          "l2": {
            "days": 174,
            "card": "111",
            "pos": 8,
            "odds": "20",
            "btl": 15.75,
            "lto": 22,
            "distM": 1200,
            "rtg": 51,
            "cls": "Class 3",
            "wt": 56
          },
          "l1": {
            "days": 160,
            "card": "143",
            "pos": 9,
            "odds": "25",
            "btl": 18.75,
            "lto": 13,
            "distM": 1400,
            "rtg": 49,
            "cls": "Class 3",
            "wt": 58.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 12,
          "speed": 13.06,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -4,
          "cls": "Class 3",
          "hcp": 13,
          "dp": 23,
          "days": 160,
          "tone": "risk",
          "hcpKg": 0
        },
        {
          "cloth": 10,
          "draw": 9,
          "name": "N R I VICTORY",
          "filly": true,
          "trainer": "Md Sajid Qureshi",
          "jockey": "L Alex Rozario",
          "age": "5y b m",
          "wt": 54,
          "al": "",
          "bnc": 48,
          "rtgCh": 0,
          "l2": {
            "days": 79,
            "card": "60",
            "pos": 4,
            "odds": "10",
            "btl": 8.75,
            "lto": 29,
            "distM": 1200,
            "rtg": 48,
            "cls": "Class 3",
            "wt": 54
          },
          "l1": {
            "days": 55,
            "card": "106",
            "pos": 11,
            "odds": "16",
            "btl": 21.25,
            "lto": "###",
            "distM": 1400,
            "rtg": 48,
            "cls": "Class 3",
            "wt": 54
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 11,
          "speed": 13.34,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 29,
          "dp": 8,
          "days": 55,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 11,
          "draw": 7,
          "name": "EVERYNNE",
          "filly": true,
          "trainer": "S S Attaollahi",
          "jockey": "Lave Kumar",
          "age": "3y b f",
          "wt": 50,
          "al": "3.5",
          "bnc": 40,
          "rtgCh": 3,
          "l2": {
            "days": 159,
            "card": "151",
            "pos": 6,
            "odds": "8",
            "btl": 5.5,
            "lto": 35,
            "distM": 1200,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 59.5
          },
          "l1": {
            "days": 35,
            "card": "15",
            "pos": 4,
            "odds": "9",
            "btl": 4.75,
            "lto": 35,
            "distM": 1200,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": null,
          "open": null,
          "tissue": "131/8",
          "rank": 7,
          "speed": 12.42,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -8.5,
          "cls": "Class 4",
          "hcp": 42,
          "dp": 5,
          "days": 35,
          "tone": "plain",
          "hcpKg": -3.5
        },
        {
          "cloth": 12,
          "draw": 8,
          "name": "GARZIAN",
          "filly": true,
          "trainer": "V Lokanath",
          "jockey": "V R Jagadeesh",
          "age": "3y dkb f",
          "wt": 50,
          "al": "",
          "bnc": 40,
          "rtgCh": 8,
          "l2": {
            "days": 78,
            "card": "66",
            "pos": 5,
            "odds": "15",
            "btl": 14.5,
            "lto": -2,
            "distM": 1400,
            "rtg": 32,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
            "days": 55,
            "card": "100",
            "pos": 1,
            "odds": "10",
            "btl": 0,
            "lto": 40,
            "distM": 1200,
            "rtg": 32,
            "cls": "Maiden",
            "wt": 54.5
          },
          "nty": null,
          "open": 7,
          "tissue": "81/4",
          "rank": 9,
          "speed": 12.35,
          "track": 70,
          "distDelta": -200,
          "wtDelta": -4.5,
          "cls": "Maiden",
          "hcp": 40,
          "dp": 8,
          "days": 55,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 1,
        "plc": 2,
        "upset": 6,
        "lto": [
          1,
          2,
          6,
          5
        ],
        "hcpRtg": [
          1,
          2,
          6,
          7
        ],
        "speed": [
          5,
          12,
          6,
          11
        ]
      }
    },
    {
      "no": 7,
      "official": 70,
      "name": "The Linganamakki Plate",
      "class": "Class 4 / Horses Rated 20 To 45 4 Years Old Only",
      "dist": "1400m",
      "distM": 1400,
      "time": "04:30 PM",
      "timeCode": "4.30",
      "code": "14mC4",
      "field": 9,
      "runners": [
        {
          "cloth": 1,
          "draw": 7,
          "name": "HYPERDRIVE",
          "filly": false,
          "trainer": "Irfan Ghatala",
          "jockey": "Mohd Talib",
          "age": "4y ch g",
          "wt": 61.5,
          "al": "3.5",
          "bnc": 43,
          "rtgCh": -2,
          "l2": {
            "days": 28,
            "card": "23",
            "pos": 4,
            "odds": "20",
            "btl": 10,
            "lto": 40,
            "distM": 1300,
            "rtg": 45,
            "cls": "Class 4",
            "wt": 62.5
          },
          "l1": {
            "days": 20,
            "card": "33",
            "pos": 4,
            "odds": "10",
            "btl": 6.75,
            "lto": 47,
            "distM": 1400,
            "rtg": 45,
            "cls": "Class 4",
            "wt": 62.5
          },
          "nty": null,
          "open": 5,
          "tissue": "1/2",
          "rank": 1,
          "speed": 12.64,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -1,
          "cls": "Class 4",
          "hcp": 54,
          "dp": 3,
          "days": 20,
          "tone": "pick",
          "hcpKg": -3.5
        },
        {
          "cloth": 2,
          "draw": 8,
          "name": "HIDDEN DREAMS",
          "filly": false,
          "trainer": "V Narayana Gowda",
          "jockey": "M Rajesh Kumar",
          "age": "4y b g",
          "wt": 60,
          "al": "",
          "bnc": 40,
          "rtgCh": 0,
          "l2": {
            "days": 71,
            "card": "76",
            "pos": 3,
            "odds": "9/2",
            "btl": 6.25,
            "lto": 34,
            "distM": 1200,
            "rtg": 38,
            "cls": "Class 4",
            "wt": 59
          },
          "l1": {
            "days": 20,
            "card": "33",
            "pos": 3,
            "odds": "7",
            "btl": 6.75,
            "lto": 36,
            "distM": 1400,
            "rtg": 40,
            "cls": "Class 4",
            "wt": 60
          },
          "nty": null,
          "open": 6,
          "tissue": "63/8",
          "rank": 3,
          "speed": 12.64,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 36,
          "dp": 3,
          "days": 20,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 3,
          "name": "CHARACTER",
          "filly": false,
          "trainer": "Warren Singh",
          "jockey": "R Girish",
          "age": "4y b g",
          "wt": 57.5,
          "al": "",
          "bnc": 35,
          "rtgCh": 10,
          "l2": {
            "days": 159,
            "card": "152",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1200,
            "rtg": 25,
            "cls": "Class 4",
            "wt": 58.5
          },
          "l1": {
            "days": 146,
            "card": "167",
            "pos": 1,
            "odds": "11/2",
            "btl": 0,
            "lto": 35,
            "distM": 1200,
            "rtg": 25,
            "cls": "Class 4",
            "wt": 54.5
          },
          "nty": null,
          "open": 7,
          "tissue": "44/5",
          "rank": 4,
          "speed": 12.21,
          "track": 85,
          "distDelta": -200,
          "wtDelta": 3,
          "cls": "Class 4",
          "hcp": 35,
          "dp": 21,
          "days": 146,
          "tone": "risk",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 2,
          "name": "TRICON FALCON",
          "filly": false,
          "trainer": "G Sandhu",
          "jockey": "A R Pradeep",
          "age": "4y b g",
          "wt": 57.5,
          "al": "",
          "bnc": 35,
          "rtgCh": 2,
          "l2": {
            "days": 79,
            "card": "58",
            "pos": 2,
            "odds": "10",
            "btl": 0.75,
            "lto": 30,
            "distM": 1400,
            "rtg": 31,
            "cls": "Class 4",
            "wt": 55.5
          },
          "l1": {
            "days": 20,
            "card": "31",
            "pos": 2,
            "odds": "85/100",
            "btl": 0,
            "lto": 41,
            "distM": 1400,
            "rtg": 33,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": null,
          "open": 1.8,
          "tissue": "22/5",
          "rank": 2,
          "speed": 12.41,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -1,
          "cls": "Class 4",
          "hcp": 41,
          "dp": 3,
          "days": 20,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 6,
          "name": "FILS DE FRANCE",
          "filly": false,
          "trainer": "Arjun Mangalorkar",
          "jockey": "Antony Raj S",
          "age": "4y b c",
          "wt": 57,
          "al": "",
          "bnc": 34,
          "rtgCh": 0,
          "l2": {
            "days": 20,
            "card": "33",
            "pos": 6,
            "odds": "10",
            "btl": 9.25,
            "lto": 21,
            "distM": 1400,
            "rtg": 36,
            "cls": "Class 4",
            "wt": 58
          },
          "l1": {
            "days": 6,
            "card": "56",
            "pos": 4,
            "odds": "10",
            "btl": 8,
            "lto": 26,
            "distM": 1400,
            "rtg": 34,
            "cls": "Class 4",
            "wt": 59.5
          },
          "nty": null,
          "open": 6,
          "tissue": "185/8",
          "rank": 6,
          "speed": 12.53,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -2.5,
          "cls": "Class 4",
          "hcp": 26,
          "dp": 1,
          "days": 6,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 9,
          "name": "APHELION",
          "filly": false,
          "trainer": "Darius Byramji",
          "jockey": "P Trevor",
          "age": "4y b r",
          "wt": 53.5,
          "al": "",
          "bnc": 27,
          "rtgCh": -2,
          "l2": {
            "days": 167,
            "card": "126",
            "pos": 6,
            "odds": "6",
            "btl": 9.25,
            "lto": 10,
            "distM": 1200,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 54.5
          },
          "l1": {
            "days": 20,
            "card": "31",
            "pos": 4,
            "odds": "3",
            "btl": 2.25,
            "lto": 27,
            "distM": 1400,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 56.5
          },
          "nty": null,
          "open": 2.5,
          "tissue": "167/8",
          "rank": 5,
          "speed": 12.51,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -3,
          "cls": "Class 4",
          "hcp": 27,
          "dp": 3,
          "days": 20,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 4,
          "name": "DETECTIVE CONAN",
          "filly": false,
          "trainer": "G Sandhu",
          "jockey": "Shreyas Singh",
          "age": "4y dkb g",
          "wt": 51.5,
          "al": "",
          "bnc": 23,
          "rtgCh": 0,
          "l2": {
            "days": 173,
            "card": "118",
            "pos": 8,
            "odds": "30",
            "btl": 19.75,
            "lto": -7,
            "distM": 1600,
            "rtg": 23,
            "cls": "Class 5",
            "wt": 61.5
          },
          "l1": {
            "days": 28,
            "card": "19",
            "pos": 8,
            "odds": "20",
            "btl": 8.5,
            "lto": 2,
            "distM": 1300,
            "rtg": 23,
            "cls": "Class 4",
            "wt": 54
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.8,
          "track": 85,
          "distDelta": -100,
          "wtDelta": -2.5,
          "cls": "Class 4",
          "hcp": 2,
          "dp": 4,
          "days": 28,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 1,
          "name": "SUSTAINING GRACE",
          "filly": true,
          "trainer": "Faraz Arshad",
          "jockey": "R Rayan Ahmed",
          "age": "4y b f",
          "wt": 51,
          "al": "",
          "bnc": 22,
          "rtgCh": 0,
          "l2": {
            "days": 140,
            "card": "190",
            "pos": 10,
            "odds": "10",
            "btl": 14.25,
            "lto": -2,
            "distM": 1200,
            "rtg": 22,
            "cls": "Class 4",
            "wt": 57
          },
          "l1": {
            "days": 40,
            "card": "7",
            "pos": 12,
            "odds": "20",
            "btl": 15.75,
            "lto": -17,
            "distM": 1200,
            "rtg": 22,
            "cls": "Class 4",
            "wt": 51
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 13.42,
          "track": 85,
          "distDelta": -200,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": -17,
          "dp": 6,
          "days": 40,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 9,
          "draw": 5,
          "name": "CR SEVEN",
          "filly": false,
          "trainer": "V Narayana Gowda",
          "jockey": "Rushal G A",
          "age": "4y b g",
          "wt": 50,
          "al": "",
          "bnc": 20,
          "rtgCh": 2,
          "l2": {
            "days": 35,
            "card": "9",
            "pos": 4,
            "odds": "17/10",
            "btl": 7.25,
            "lto": 15,
            "distM": 1400,
            "rtg": 18,
            "cls": "Class 5",
            "wt": 59
          },
          "l1": {
            "days": 7,
            "card": "46",
            "pos": 2,
            "odds": "7/2",
            "btl": 4.5,
            "lto": 22,
            "distM": 1500,
            "rtg": 18,
            "cls": "Class 5",
            "wt": 59
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.7,
          "track": 85,
          "distDelta": 100,
          "wtDelta": -9,
          "cls": "Class 5",
          "hcp": 22,
          "dp": 1,
          "days": 7,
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
          2,
          3
        ],
        "hcpRtg": [
          1,
          4,
          2,
          3
        ],
        "speed": [
          3,
          4,
          6,
          5
        ]
      }
    },
    {
      "no": 8,
      "official": 71,
      "name": "The Krishna Plate Div-1",
      "class": "Class 4 / Horses Rated 20 To 45 5 Years Old And Over",
      "dist": "1200m",
      "distM": 1200,
      "time": "05:00 PM",
      "timeCode": "5.00",
      "code": "12mC4",
      "field": 8,
      "runners": [
        {
          "cloth": 1,
          "draw": 6,
          "name": "AHERNE",
          "filly": false,
          "trainer": "Imtiaz Khan",
          "jockey": "R N Darshan",
          "age": "8y b g",
          "wt": 61.5,
          "al": "",
          "bnc": 43,
          "rtgCh": -2,
          "l2": {
            "days": 35,
            "card": "13",
            "pos": 6,
            "odds": "25",
            "btl": 8,
            "lto": 28,
            "distM": 1200,
            "rtg": 47,
            "cls": "Class 3",
            "wt": 53.5
          },
          "l1": {
            "days": 20,
            "card": "33",
            "pos": 5,
            "odds": "20",
            "btl": 8,
            "lto": 44,
            "distM": 1400,
            "rtg": 45,
            "cls": "Class 4",
            "wt": 62.5
          },
          "nty": null,
          "open": 5,
          "tissue": "5/2",
          "rank": 2,
          "speed": 12.7,
          "track": 85,
          "distDelta": 200,
          "wtDelta": -1,
          "cls": "Class 4",
          "hcp": 44,
          "dp": 3,
          "days": 20,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 2,
          "name": "STAR SYMPHONY",
          "filly": true,
          "trainer": "K Pradeep Annaiah",
          "jockey": "H Rahul",
          "age": "5y b m",
          "wt": 61.5,
          "al": "",
          "bnc": 43,
          "rtgCh": 13,
          "l2": {
            "days": 78,
            "card": "65",
            "pos": 2,
            "odds": "3",
            "btl": 2,
            "lto": 26,
            "distM": 1200,
            "rtg": 25,
            "cls": "Class 4",
            "wt": 57.5
          },
          "l1": {
            "days": 55,
            "card": "101",
            "pos": 1,
            "odds": "7",
            "btl": 0,
            "lto": 43,
            "distM": 1200,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 55
          },
          "nty": null,
          "open": 5,
          "tissue": "29/10",
          "rank": 3,
          "speed": 12.41,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 6.5,
          "cls": "Class 4",
          "hcp": 43,
          "dp": 8,
          "days": 55,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 4,
          "name": "AGERA",
          "filly": false,
          "trainer": "K Pradeep Annaiah",
          "jockey": "Surya P",
          "age": "7y b g",
          "wt": 59.5,
          "al": "",
          "bnc": 39,
          "rtgCh": -2,
          "l2": {
            "days": 21,
            "card": "29",
            "pos": 8,
            "odds": "25",
            "btl": 11,
            "lto": 35,
            "distM": 1100,
            "rtg": 43,
            "cls": "Class 4",
            "wt": 61.5
          },
          "l1": {
            "days": 6,
            "card": "63",
            "pos": 5,
            "odds": "20",
            "btl": 13,
            "lto": 24,
            "distM": 1400,
            "rtg": 41,
            "cls": "Class 4",
            "wt": 60.5
          },
          "nty": null,
          "open": 6,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.85,
          "track": 85,
          "distDelta": 200,
          "wtDelta": -1,
          "cls": "Class 4",
          "hcp": 24,
          "dp": 1,
          "days": 6,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 7,
          "name": "EBOTSE",
          "filly": false,
          "trainer": "Arjun Mangalorkar",
          "jockey": "Aleemuddin",
          "age": "6y dkb g",
          "wt": 58.5,
          "al": "1.5",
          "bnc": 37,
          "rtgCh": 0,
          "l2": {
            "days": 28,
            "card": "17",
            "pos": 1,
            "odds": "8",
            "btl": 0,
            "lto": 30,
            "distM": 1200,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 55
          },
          "l1": {
            "days": 21,
            "card": "24",
            "pos": 8,
            "odds": "11/4",
            "btl": 5.75,
            "lto": 36,
            "distM": 1100,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 60
          },
          "nty": null,
          "open": null,
          "tissue": "24/5",
          "rank": 4,
          "speed": 12.64,
          "track": 85,
          "distDelta": -100,
          "wtDelta": -1.5,
          "cls": "Class 4",
          "hcp": 39,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": -1.5
        },
        {
          "cloth": 5,
          "draw": 8,
          "name": "JAILER",
          "filly": false,
          "trainer": "G Sandhu",
          "jockey": "Laxman Singh",
          "age": "5y b g",
          "wt": 58.5,
          "al": "5",
          "bnc": 37,
          "rtgCh": 12,
          "l2": {
            "days": 78,
            "card": "65",
            "pos": 10,
            "odds": "3",
            "btl": 15.5,
            "lto": -1,
            "distM": 1200,
            "rtg": 25,
            "cls": "Class 4",
            "wt": 57.5
          },
          "l1": {
            "days": 6,
            "card": "57",
            "pos": 1,
            "odds": "EVEN",
            "btl": 0,
            "lto": 37,
            "distM": 1200,
            "rtg": 25,
            "cls": "Class 5",
            "wt": 62.5
          },
          "nty": null,
          "open": 1.2,
          "tissue": "13/8",
          "rank": 1,
          "speed": 12.06,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -4,
          "cls": "Class 5",
          "hcp": 47,
          "dp": 1,
          "days": 6,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 6,
          "draw": 1,
          "name": "LAUTERBRUNNEN",
          "filly": false,
          "trainer": "V Narayana Gowda",
          "jockey": "M Rajesh Kumar",
          "age": "8y ch g",
          "wt": 57.5,
          "al": "",
          "bnc": 35,
          "rtgCh": -2,
          "l2": {
            "days": 21,
            "card": "29",
            "pos": 4,
            "odds": "5",
            "btl": 6.25,
            "lto": 32,
            "distM": 1100,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 58.5
          },
          "l1": {
            "days": 7,
            "card": "50",
            "pos": 6,
            "odds": "8",
            "btl": 18.25,
            "lto": 8,
            "distM": 1200,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": null,
          "open": 7,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.98,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -1,
          "cls": "Class 4",
          "hcp": 8,
          "dp": 1,
          "days": 7,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 5,
          "name": "IL VOLO",
          "filly": false,
          "trainer": "G Y Rajesh Babu",
          "jockey": "P Kiran Rai",
          "age": "5y b g",
          "wt": 56,
          "al": "",
          "bnc": 32,
          "rtgCh": -2,
          "l2": {
            "days": 20,
            "card": "37",
            "pos": 7,
            "odds": "30",
            "btl": 6.75,
            "lto": 26,
            "distM": 1600,
            "rtg": 36,
            "cls": "Class 4",
            "wt": 58
          },
          "l1": {
            "days": 6,
            "card": "59",
            "pos": 7,
            "odds": "25",
            "btl": 5.75,
            "lto": 23,
            "distM": 1800,
            "rtg": 34,
            "cls": "Class 4",
            "wt": 57
          },
          "nty": null,
          "open": 3,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.5,
          "track": 85,
          "distDelta": 600,
          "wtDelta": -1,
          "cls": "Class 4",
          "hcp": 23,
          "dp": 1,
          "days": 6,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 3,
          "name": "NOBLE CAUSE",
          "filly": false,
          "trainer": "Sharat Kumar",
          "jockey": "N Ganesh",
          "age": "5y b g",
          "wt": 53.5,
          "al": "",
          "bnc": 27,
          "rtgCh": 0,
          "l2": {
            "days": 20,
            "card": "31",
            "pos": 5,
            "odds": "15",
            "btl": 5,
            "lto": 21,
            "distM": 1400,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 56.5
          },
          "l1": {
            "days": 7,
            "card": "47",
            "pos": 8,
            "odds": "15",
            "btl": 23.25,
            "lto": "###",
            "distM": 1200,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 53.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 13.4,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 21,
          "dp": 1,
          "days": 7,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 5,
        "plc": 1,
        "upset": 2,
        "lto": [
          1,
          2,
          5,
          4
        ],
        "hcpRtg": [
          5,
          1,
          2,
          4
        ],
        "speed": [
          5,
          2,
          7,
          4
        ]
      }
    }
  ]
};

export const NIGHT = {
  "banner": "BTC BANGALORE",
  "title": "NIGHT / MORNING / OPENING ODDS",
  "version": "AUTO",
  "when": "18-12-2026 - BAN - FRIDAY - 8 CARD",
  "source": "IndiaRace odds page: Night Odds, Morning Odds and Opening Odds, converted to the same to-1 scale.",
  "note": "Green is a positive night call (two shortest), red is a fade (two longest), yellow is a watch. Morning and opening fill when IndiaRace posts them. After the race, Morning falls back to official SP.",
  "odds": {
    "1": [
      {
        "cloth": 1,
        "night": null,
        "morning": 1.8,
        "opening": 2.5,
        "call": "pos"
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
        "night": null,
        "morning": 7,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 5,
        "night": null,
        "morning": 0.65,
        "opening": 0.6,
        "call": "pos"
      }
    ],
    "2": [
      {
        "cloth": 1,
        "night": null,
        "morning": 2.5,
        "opening": 3.5,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 4,
        "opening": 5,
        "call": "watch"
      },
      {
        "cloth": 3,
        "night": null,
        "morning": null,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 4,
        "night": null,
        "morning": 2,
        "opening": 2.75,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": null,
        "morning": 6,
        "opening": 7,
        "call": "neg"
      },
      {
        "cloth": 8,
        "night": null,
        "morning": 4.5,
        "opening": 5,
        "call": "watch"
      }
    ],
    "3": [
      {
        "cloth": 2,
        "night": null,
        "morning": 5,
        "opening": 4,
        "call": "watch"
      },
      {
        "cloth": 3,
        "night": null,
        "morning": 6,
        "opening": null,
        "call": "watch"
      },
      {
        "cloth": 4,
        "night": null,
        "morning": 1.1,
        "opening": 1.2,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": null,
        "morning": 4,
        "opening": 5,
        "call": "pos"
      },
      {
        "cloth": 7,
        "night": null,
        "morning": 6,
        "opening": 7,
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
    "4": [
      {
        "cloth": 2,
        "night": null,
        "morning": 0.9,
        "opening": 1.1,
        "call": "pos"
      },
      {
        "cloth": 3,
        "night": null,
        "morning": 5,
        "opening": 4.5,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": null,
        "morning": 5,
        "opening": 6,
        "call": "neg"
      },
      {
        "cloth": 7,
        "night": null,
        "morning": 5,
        "opening": 6,
        "call": "neg"
      }
    ],
    "5": [
      {
        "cloth": 1,
        "night": null,
        "morning": 0.65,
        "opening": 0.7,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 6,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 3,
        "night": null,
        "morning": 1.8,
        "opening": 2,
        "call": "pos"
      }
    ],
    "6": [
      {
        "cloth": 1,
        "night": null,
        "morning": 0.8,
        "opening": 0.9,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": null,
        "morning": 2.75,
        "opening": 2.5,
        "call": "pos"
      },
      {
        "cloth": 12,
        "night": null,
        "morning": 6,
        "opening": 7,
        "call": "neg"
      }
    ],
    "7": [
      {
        "cloth": 1,
        "night": null,
        "morning": 5,
        "opening": 5,
        "call": "watch"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 5,
        "opening": 6,
        "call": "watch"
      },
      {
        "cloth": 3,
        "night": null,
        "morning": 6,
        "opening": 7,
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
        "cloth": 5,
        "night": null,
        "morning": 6,
        "opening": 6,
        "call": "neg"
      },
      {
        "cloth": 6,
        "night": null,
        "morning": 2.5,
        "opening": 2.5,
        "call": "pos"
      }
    ],
    "8": [
      {
        "cloth": 1,
        "night": null,
        "morning": 6,
        "opening": 5,
        "call": "neg"
      },
      {
        "cloth": 2,
        "night": null,
        "morning": 4,
        "opening": 5,
        "call": "watch"
      },
      {
        "cloth": 3,
        "night": null,
        "morning": 4,
        "opening": 6,
        "call": "watch"
      },
      {
        "cloth": 5,
        "night": null,
        "morning": 1.1,
        "opening": 1.2,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": null,
        "morning": 6,
        "opening": 7,
        "call": "neg"
      },
      {
        "cloth": 7,
        "night": null,
        "morning": 3.5,
        "opening": 3,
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
    6,
    7,
    8,
    12
  ]
};
