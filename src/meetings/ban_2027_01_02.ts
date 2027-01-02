import type { Race } from "../data.ts";
import type { SheetMeeting } from "../lto.ts";

export const MEETING = {
  "venue": "BANGALORE (BAN)",
  "date": "Saturday 2 January 2027",
  "first": "01:00 PM",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 02 Jan 27.",
  "going": "Bangalore turf. Auto-built from the IndiaRace card; going is not independently verified.",
  "dayBest": "ECHOES OF TIME",
  "dayBestRace": 5,
  "nextBest": "VALIANT STREAM",
  "longshot": "EFFICACY",
  "irDayBest": "MONEY BAGS 5 (2)",
  "feature": "The New Year Cup (Gr.3)"
};

export const races: Race[] = [
  {
    "no": 1,
    "official": 80,
    "name": "The Dharwar Plate Div-2",
    "class": "Class 4 / Horses Rated 20 To 45 5 Years Old And Over",
    "dist": "1300m",
    "time": "01:00 PM",
    "purse": "₹510000",
    "record": "-",
    "shape": "8-runner. Class 4 / Horses Rated 20 To 45 5 Years Old And Over",
    "similarRace": "IndiaRace: 1. ALAMGIR (1) 2. DOUBLE SCOTCH (8) 3. LG'S STAR (3). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win ALAMGIR (1).",
    "irPick": "1. ALAMGIR (1) 2. DOUBLE SCOTCH (8) 3. LG'S STAR (3)",
    "ourPick": "ALAMGIR (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 7,
        "name": "ALAMGIR",
        "age": "5y dkb g",
        "pedigree": "Leitir Mor(IRE) - Rhinefall",
        "trainer": "Irfan Ghatala",
        "jockey": "L Alex Rozario",
        "wt": "61.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "43 / 43",
        "last5": "2-2-4-3-1-.",
        "tissue": "1/2",
        "rank": 1,
        "verdict": "Last: 02 Jan 27 BAN 1300M 1/8 beaten won at 65/100 off 43, 61.5kg. 0 days out. HCP 43. Latest work 25 Jul BAN: Stalingrad (Rozario), Alamgir (Arvind Kumar N), 1-58.5 1400 In 1-41.5 1200 In 1-26.5 1000 In 1-12 600 In 43 They Worked Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 1/8 beaten 0 vs ALAMGIR.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "61.5",
            "odds": "65/100",
            "winner": "ALAMGIR"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "3",
            "field": "8",
            "beaten": "4.25L",
            "wt": "61.5",
            "odds": "9/2",
            "winner": "EXCELLENCE"
          },
          {
            "date": "30 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "0",
            "field": "12",
            "beaten": "0L",
            "wt": "51.5",
            "odds": "",
            "winner": "SICYON"
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "1800m",
            "cls": "Class 3",
            "pos": "4",
            "field": "8",
            "beaten": "6.25L",
            "wt": "53.5",
            "odds": "7",
            "winner": "YOUREMANORBORNE"
          }
        ],
        "work": [
          {
            "date": "25 Jul",
            "venue": "BAN",
            "clock": "1600m outer sand (-1)",
            "note": "Stalingrad (Rozario), Alamgir (Arvind Kumar N), 1-58.5 1400 In 1-41.5 1200 In 1-26.5 1000 In 1-12 600 In 43 They Worked Well."
          },
          {
            "date": "07 Jul",
            "venue": "BAN",
            "clock": "1400m outer sand (-5)",
            "note": "Sunshine (Arvind Kumar N), Alamgir (Pavan), 1-39.5 1200 In 1-24.5 1000 In 1-10.5 600 In 42.5 Former Impressed And Finished 3 Lengths Ahead."
          },
          {
            "date": "01 Jul",
            "venue": "BAN",
            "clock": "1400m outer sand (-3)",
            "note": "Alamgir (Arvind Kumar N), Exotic Black (Rozario), 1-41.5 1200 In 1-27.5 1000 In 1-13 600 In 44 They Impressed."
          },
          {
            "date": "26 Jun",
            "venue": "BAN",
            "clock": "1200m outer sand (+1)",
            "note": "Alamgir (Rozario), On The Rise (Pavan), 1-31 1000 In 1-16 600 In 45.5 Former 3 Lengths Ahead."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 8,
        "name": "BRAVE ANJANI",
        "age": "5y ch m",
        "pedigree": "Sanus Per Aquam(IRE) - Chilli Girl",
        "trainer": "Sharat Kumar",
        "jockey": "Ankit Pal",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "33 / 33",
        "last5": "2-5-8-6-3-.",
        "tissue": "39/10",
        "rank": 3,
        "verdict": "Last: 02 Jan 27 BAN 1300M 3/8 beaten 2.25 at 4 off 33, 56.5kg. 0 days out. HCP 31.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 3/8 beaten 2.25 vs ALAMGIR.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "3",
            "field": "8",
            "beaten": "2.25L",
            "wt": "56.5",
            "odds": "4",
            "winner": "ALAMGIR"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "6",
            "field": "12",
            "beaten": "15L",
            "wt": "56.5",
            "odds": "50",
            "winner": "ASTRAEUS"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "8",
            "field": "12",
            "beaten": "8.75L",
            "wt": "56.5",
            "odds": "25",
            "winner": "FORTISSIMA"
          },
          {
            "date": "31 May 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "5",
            "field": "9",
            "beaten": "13.5L",
            "wt": "57",
            "odds": "2",
            "winner": "NIGHT RAIDER"
          }
        ],
        "work": []
      },
      {
        "cloth": 3,
        "draw": 4,
        "name": "LG'S STAR",
        "age": "6y b m",
        "pedigree": "Sanus Per Aquam(IRE) - Athabasca Star",
        "trainer": "V Lokanath",
        "jockey": "Anish Hangal",
        "wt": "55",
        "al": "5",
        "shoes": "A",
        "eq": "TS-HBB",
        "rtg": "30 / 30",
        "last5": "6-1-7-3-4-.",
        "tissue": "21/8",
        "rank": 2,
        "verdict": "Last: 02 Jan 27 BAN 1300M 4/8 beaten 2.75 at 12 off 30, 55kg. 0 days out. 5kg claim. HCP 34. Latest work 30 Jun BAN: Lg s Script (Suhas.K), Lg s Star (V R Jagadeesh), 1-21.5 1200 To 600 In 41.5 Level Jump And Former 8 Lengths Ahead.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 4/8 beaten 2.75 vs ALAMGIR.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "4",
            "field": "8",
            "beaten": "2.75L",
            "wt": "55",
            "odds": "12",
            "winner": "ALAMGIR"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "3",
            "field": "9",
            "beaten": "12L",
            "wt": "56.5",
            "odds": "25",
            "winner": "ZAKHAROVA"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "7",
            "field": "11",
            "beaten": "7.5L",
            "wt": "55",
            "odds": "5",
            "winner": "EBOTSE"
          },
          {
            "date": "16 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "59",
            "odds": "6",
            "winner": "LG'S STAR"
          }
        ],
        "work": [
          {
            "date": "30 Jun",
            "venue": "BAN",
            "clock": "1200m gate practice (-8)",
            "note": "Lg s Script (Suhas.K), Lg s Star (V R Jagadeesh), 1-21.5 1200 To 600 In 41.5 Level Jump And Former 8 Lengths Ahead."
          },
          {
            "date": "06 May",
            "venue": "BAN",
            "clock": "600m outer sand (+1)",
            "note": "Lg S Star (Rb) 46 Freely."
          },
          {
            "date": "04 Apr",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Feeling Good (Suhas K), Lg s Star (Jagadeesh), 1-14 600/44 Pair Moved Well."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 6,
        "name": "FOREVER ROYAL",
        "age": "6y b h",
        "pedigree": "Smuggler's Cove(IRE) - Starry Moment",
        "trainer": "V Narayana Gowda",
        "jockey": "P Kiran Rai",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "29 / 29",
        "last5": "6-1-2-3-8-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 02 Jan 27 BAN 1300M 8/8 beaten 18.5 at 6 off 29, 54.5kg. 0 days out. HCP -12. Latest work 10 Dec BAN: Forever Royal (M Rajesh Kumar), Tiger Bay (Kiran Rai P), 1-35 1400 To 600 In 53 Level Jump And Former 5 Lengths Ahead.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 8/8 beaten 18.5 vs ALAMGIR.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "8",
            "field": "8",
            "beaten": "18.5L",
            "wt": "54.5",
            "odds": "6",
            "winner": "ALAMGIR"
          },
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
        "cloth": 5,
        "draw": 2,
        "name": "ANZAC PARADE",
        "age": "6y b m",
        "pedigree": "Dali(USA) - Semper Fidelis",
        "trainer": "S Dominic",
        "jockey": "Bharat Mal",
        "wt": "54",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "27 / 28",
        "last5": "1-5-2-2-6-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 02 Jan 27 BAN 1300M 6/8 beaten 11.5 at 20 off 28, 54kg. 0 days out. HCP 1. Latest work 31 Oct BAN: Anzac Parade (D Patel), Whitney (Tousif Khan), 40 They Level.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 6/8 beaten 11.5 vs ALAMGIR.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "6",
            "field": "8",
            "beaten": "11.5L",
            "wt": "54",
            "odds": "20",
            "winner": "ALAMGIR"
          },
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
        "draw": 3,
        "name": "TYAARAA",
        "age": "5y b m",
        "pedigree": "Leitir Mor(IRE) - Rumba",
        "trainer": "Faraz Arshad",
        "jockey": "R Rayan Ahmed",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "27 / 25",
        "last5": "9-12-7-8-5-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 02 Jan 27 BAN 1300M 5/8 beaten 11.5 at 20 off 25, 52.5kg. 0 days out. HCP -5. Latest work 17 Nov BAN: Tyaaraa (Rayan Ahmed) 1-9 600/39 Stretched out well",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 5/8 beaten 11.5 vs ALAMGIR.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "5",
            "field": "8",
            "beaten": "11.5L",
            "wt": "52.5",
            "odds": "20",
            "winner": "ALAMGIR"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "8",
            "field": "11",
            "beaten": "13.25L",
            "wt": "56",
            "odds": "25",
            "winner": "AUCTAV"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "7",
            "field": "12",
            "beaten": "19.5L",
            "wt": "54.5",
            "odds": "30",
            "winner": "ASTRAEUS"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "12",
            "field": "16",
            "beaten": "16L",
            "wt": "55.5",
            "odds": "15",
            "winner": "DESERT SHIELD"
          }
        ],
        "work": [
          {
            "date": "17 Nov",
            "venue": "BAN",
            "clock": "1000m inner sand (-6)",
            "note": "Tyaaraa (Rayan Ahmed) 1-9 600/39 Stretched out well"
          },
          {
            "date": "19 Sep",
            "venue": "BAN",
            "clock": "1200m inner sand (-9)",
            "note": "Tyaaraa (Vinod Shinde) 1-21 1000 In 1-6.5 600 In 39.5 Impressed."
          },
          {
            "date": "15 Sep",
            "venue": "BAN",
            "clock": "1200m gate practice (-5)",
            "note": "Tyaaraa (Vinod Shinde), Sustaining Grace (Rayan Ahmed), 1-24.5 1200 To 600 In 40 They Jumped Out Well."
          },
          {
            "date": "21 Jul",
            "venue": "BAN",
            "clock": "1400m outer sand (-1)",
            "note": "Bruce Almighty (Rayan Ahmed), Tyaaraa (Vinod Shinde), 1-44 1200 In 1-28 1000 In 1-13 600 In 44.5 Stretched Out Well."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 5,
        "name": "TURKOMAN",
        "age": "9y b g",
        "pedigree": "Win Legend(JPN) - Annakita",
        "trainer": "Praveen Jesu",
        "jockey": "Surya P",
        "wt": "52",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "22 / 24",
        "last5": "5-2-7-2-7-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 02 Jan 27 BAN 1300M 7/8 beaten 13.25 at 20 off 24, 52kg. 0 days out. HCP -11. Latest work 28 Nov BAN: Turkoman (Rb), Queen Maxima (B Nayak), 44.5 They Level.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 7/8 beaten 13.25 vs ALAMGIR.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "7",
            "field": "8",
            "beaten": "13.25L",
            "wt": "52",
            "odds": "20",
            "winner": "ALAMGIR"
          },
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
        "cloth": 8,
        "draw": 1,
        "name": "DOUBLE SCOTCH",
        "age": "7y ch g",
        "pedigree": "Win Legend(JPN) - Twice Over",
        "trainer": "S Shoban Babu",
        "jockey": "V R Jagadeesh",
        "wt": "51.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "19 / 23",
        "last5": "2-3-4-2-2-.",
        "tissue": "24/1",
        "rank": 4,
        "verdict": "Last: 02 Jan 27 BAN 1300M 2/8 beaten 1.75 at 12 off 23, 51.5kg. 0 days out. HCP 12. Latest work 22 Dec BAN: Mega Success (V R Jagadeesh), Double Scotch (A R Pradeep), 44 They Level.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 2/8 beaten 1.75 vs ALAMGIR.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "2",
            "field": "8",
            "beaten": "1.75L",
            "wt": "51.5",
            "odds": "12",
            "winner": "ALAMGIR"
          },
          {
            "date": "25 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "2",
            "field": "12",
            "beaten": "1.5L",
            "wt": "59.5",
            "odds": "10",
            "winner": "ALLEGRO DANCE"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1500m",
            "cls": "Class 5",
            "pos": "4",
            "field": "10",
            "beaten": "5.75L",
            "wt": "60.5",
            "odds": "13/4",
            "winner": "FIERY LEXI"
          },
          {
            "date": "16 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "3",
            "field": "12",
            "beaten": "2.5L",
            "wt": "59.5",
            "odds": "10",
            "winner": "LEGENDARY IMPACT"
          }
        ],
        "work": [
          {
            "date": "22 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Mega Success (V R Jagadeesh), Double Scotch (A R Pradeep), 44 They Level."
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (+1)",
            "note": "Double Scotch (V R Jagadeesh) 1-16 600/45 Freely"
          },
          {
            "date": "01 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Double Scotch (V R Jagadeesh) 1-14 600 In 44 Extended."
          },
          {
            "date": "10 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (-7)",
            "note": "Double Scotch (V R Jagadeesh), Double Vision (Chethan Kalay), 1-23 1200 To 600 In 43 Level Jump Former 2 Lengths Ahead."
          }
        ]
      }
    ]
  },
  {
    "no": 2,
    "official": 81,
    "name": "The Dharwar Plate Div-1",
    "class": "Class 4 / Horses Rated 20 To 45 5 Years Old And Over",
    "dist": "1300m",
    "time": "01:30 PM",
    "purse": "₹510000",
    "record": "-",
    "shape": "8-runner. Class 4 / Horses Rated 20 To 45 5 Years Old And Over",
    "similarRace": "IndiaRace: 1. HYPERDRIVE (1) 2. QUEENDOM (6) 3. STAR COMET (8). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win HYPERDRIVE (1).",
    "irPick": "1. HYPERDRIVE (1) 2. QUEENDOM (6) 3. STAR COMET (8)",
    "ourPick": "HYPERDRIVE (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 5,
        "name": "HYPERDRIVE",
        "age": "5y ch g",
        "pedigree": "Lord Admiral(USA) - Power Drive",
        "trainer": "Irfan Ghatala",
        "jockey": "Mohd Talib",
        "wt": "62.5",
        "al": "3.5",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "43 / 45",
        "last5": "10-4-4-2-2-.",
        "tissue": "1/4",
        "rank": 1,
        "verdict": "Last: 02 Jan 27 BAN 1300M 2/8 beaten 3.5 at 9/4 off 45, 62.5kg. 0 days out. 3.5kg claim. HCP 61. Latest work 17 Nov BAN: Hyperdrive (RB) 1-31 600/48.5 Good jump",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 2/8 beaten 3.5 vs STAR COMET.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "2",
            "field": "8",
            "beaten": "3.5L",
            "wt": "62.5",
            "odds": "9/4",
            "winner": "STAR COMET"
          },
          {
            "date": "18 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "9",
            "beaten": "6.5L",
            "wt": "61.5",
            "odds": "9/2",
            "winner": "HIDDEN DREAMS"
          },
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
        "draw": 2,
        "name": "SOUTHERN FORCE",
        "age": "8y b g",
        "pedigree": "Roderic O'connor(IRE) - Meohmy(GB)",
        "trainer": "Faraz Arshad",
        "jockey": "Tousif Khan",
        "wt": "62.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "42 / 45",
        "last5": "4-2-5-2-4-.",
        "tissue": "22/5",
        "rank": 2,
        "verdict": "Last: 02 Jan 27 BAN 1300M 4/8 beaten 7.25 at 15 off 45, 62.5kg. 0 days out. HCP 46. Latest work 29 Dec BAN: Sentimental Baby (Rayan Ahmed), Southern Force (Tousif Khan), 1-27.5 1200 To 600 In 46 They Jumped Out Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 4/8 beaten 7.25 vs STAR COMET.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "4",
            "field": "8",
            "beaten": "7.25L",
            "wt": "62.5",
            "odds": "15",
            "winner": "STAR COMET"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "12",
            "beaten": "2L",
            "wt": "61",
            "odds": "6",
            "winner": "SASSY"
          },
          {
            "date": "19 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "5",
            "field": "8",
            "beaten": "6.75L",
            "wt": "51.5",
            "odds": "6",
            "winner": "AQUAMATIC"
          },
          {
            "date": "07 Jun 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "12",
            "beaten": "2.75L",
            "wt": "60.5",
            "odds": "9/4",
            "winner": "STAR COMET"
          }
        ],
        "work": [
          {
            "date": "29 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (-2)",
            "note": "Sentimental Baby (Rayan Ahmed), Southern Force (Tousif Khan), 1-27.5 1200 To 600 In 46 They Jumped Out Well."
          },
          {
            "date": "01 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Magnus (Rayan Ahmed), Southern Force (Tousif Khan), 1-12.5 600 In 45.5 Former Pushed And Finished 8 Lengths Ahead."
          },
          {
            "date": "26 Nov",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-8)",
            "note": "Magnus (Rayan Ahmed), Southern Force (Tousif Khan), 1-37 1400 To 600 In 55.5 Level Jump And Former Distance Ahead."
          },
          {
            "date": "13 Oct",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-4)",
            "note": "Sustaining Grace (Rayan Ahmed), Southern Force (Vinod Shinde), 1-25.5 1200 To 600 In 40 Level Jump And Former 4 Finished 4 Lengths Ahead"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 1,
        "name": "YOURMYLOVE",
        "age": "6y b m",
        "pedigree": "Win Legend(JPN) - Fashion High",
        "trainer": "V Lokanath",
        "jockey": "Shreyas Singh",
        "wt": "60",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "17 / 40",
        "last5": "8-7-6-1-6-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 02 Jan 27 BAN 1300M 6/8 beaten 15 at 15 off 40, 60kg. 0 days out. HCP 18. Latest work 11 Dec BAN: Positano (Akshay Kumar), Renoir (Ashhad Asbar), Superstar (Shreyas Singh), Youreforfame (P Surya), Yourmylove (Suhas.k), 1-24.97 Won by:1 1/2,1 3/4,9 1/2 & 3/4 1st and 2nd named impressed",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 6/8 beaten 15 vs STAR COMET.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "6",
            "field": "8",
            "beaten": "15L",
            "wt": "60",
            "odds": "15",
            "winner": "STAR COMET"
          },
          {
            "date": "26 Feb 26",
            "venue": "MUM",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "55",
            "odds": "7",
            "winner": "YOURMYLOVE"
          },
          {
            "date": "10 Jan 26",
            "venue": "MUM",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "6",
            "field": "13",
            "beaten": "5.5L",
            "wt": "54.5",
            "odds": "9/2",
            "winner": "LA DOLCE VITA"
          },
          {
            "date": "02 Nov 24",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "7",
            "field": "11",
            "beaten": "8L",
            "wt": "54.5",
            "odds": "20",
            "winner": "FABLE"
          }
        ],
        "work": [
          {
            "date": "11 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (-20)",
            "note": "Positano (Akshay Kumar), Renoir (Ashhad Asbar), Superstar (Shreyas Singh), Youreforfame (P Surya), Yourmylove (Suhas.k), 1-24.97 Won by:1 1/2,1 3/4,9 1/2 & 3/4 1st and 2nd named impressed"
          },
          {
            "date": "10 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Youreforfame (Rg), Yourmylove (Ashhad Asbar), 44 They Level."
          },
          {
            "date": "28 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Yourmylove (M Naveen) 43.5 Moved Well."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 8,
        "name": "VERSACE",
        "age": "7y dkb m",
        "pedigree": "Sanus Per Aquam(IRE) - Aprillia",
        "trainer": "M P Vishesh",
        "jockey": "R N Manjhi",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "40 / 38",
        "last5": "6-5-8-13-5-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 02 Jan 27 BAN 1300M 5/8 beaten 9 at 20 off 38, 59kg. 0 days out. HCP 27. Latest work 23 Dec BAN: Versace (Indrajeet) 45 Handy.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 5/8 beaten 9 vs STAR COMET.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "5",
            "field": "8",
            "beaten": "9L",
            "wt": "59",
            "odds": "20",
            "winner": "STAR COMET"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "13",
            "field": "16",
            "beaten": "16.75L",
            "wt": "60",
            "odds": "20",
            "winner": "DESERT SHIELD"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "8",
            "field": "12",
            "beaten": "10.75L",
            "wt": "60",
            "odds": "10",
            "winner": "SASSY"
          },
          {
            "date": "25 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "5",
            "field": "10",
            "beaten": "6.5L",
            "wt": "60",
            "odds": "4",
            "winner": "BEZAWADA BAASHA"
          }
        ],
        "work": [
          {
            "date": "23 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (Even)",
            "note": "Versace (Indrajeet) 45 Handy."
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (-6)",
            "note": "Amazing Storm (Bharat Mal), Versace (Ram Nandan Manjhi), 1-23.5 600/43 Level jump and former 3 lengths ahead"
          },
          {
            "date": "01 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (Even)",
            "note": "Versace (Ram Nandan Manjhi) 1-15 600 In 43.5 Pushed."
          },
          {
            "date": "28 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (+0)",
            "note": "Versace (Ram Nandan Manjhi) 1-29.5 1000 In 1-15 600 In 45 Easy."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 7,
        "name": "MAGESTIC PERSONA",
        "age": "5y b m",
        "pedigree": "Fiero(JPN) - Leptis Magna",
        "trainer": "Sharat Kumar",
        "jockey": "H Rahul",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "37 / 37",
        "last5": "3-7-8-9-7-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 02 Jan 27 BAN 1300M 7/8 beaten 24.25 at 20 off 37, 58.5kg. 0 days out. HCP 1. Latest work 16 Jun BAN: Magestic Persona (M Naveen) 1-10 600 In 39.5 Extended.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 7/8 beaten 24.25 vs STAR COMET.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "7",
            "field": "8",
            "beaten": "24.25L",
            "wt": "58.5",
            "odds": "20",
            "winner": "STAR COMET"
          },
          {
            "date": "25 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "9",
            "field": "12",
            "beaten": "19L",
            "wt": "58.5",
            "odds": "20",
            "winner": "COSMIC QUEEN"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "0",
            "field": "11",
            "beaten": "0L",
            "wt": "58.5",
            "odds": "",
            "winner": "STAR HONOUR"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "11",
            "beaten": "9L",
            "wt": "59.5",
            "odds": "15",
            "winner": "WAITARA"
          }
        ],
        "work": [
          {
            "date": "16 Jun",
            "venue": "BAN",
            "clock": "1000m inner sand (-5)",
            "note": "Magestic Persona (M Naveen) 1-10 600 In 39.5 Extended."
          },
          {
            "date": "06 Jun",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Magestic Persona (M Naveen) 39.5 Good."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 6,
        "name": "QUEENDOM",
        "age": "5y dkb m",
        "pedigree": "Fiero(JPN) - Windsor Forest",
        "trainer": "S S Attaollahi",
        "jockey": "Akshay Kumar",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "35 / 35",
        "last5": "1-9-2-4-3-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 02 Jan 27 BAN 1300M 3/8 beaten 5.75 at 11/10 off 35, 57.5kg. 0 days out. HCP 28. Latest work 26 Dec BAN: Queendom (Shreyas Singh) 1-36.5 1200 In 1-21.5 1000 In 1-8 600 In 40.5 Worked Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 3/8 beaten 5.75 vs STAR COMET.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "3",
            "field": "8",
            "beaten": "5.75L",
            "wt": "57.5",
            "odds": "11/10",
            "winner": "STAR COMET"
          },
          {
            "date": "19 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "9",
            "beaten": "5L",
            "wt": "57.5",
            "odds": "4",
            "winner": "ASHWA NEW YORK"
          },
          {
            "date": "28 Jun 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "2",
            "field": "8",
            "beaten": "4.75L",
            "wt": "60",
            "odds": "10",
            "winner": "STEELY CHALLENGE"
          },
          {
            "date": "07 Jun 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "9",
            "field": "12",
            "beaten": "30.5L",
            "wt": "56",
            "odds": "7/2",
            "winner": "TURF PARADISE"
          }
        ],
        "work": [
          {
            "date": "26 Dec",
            "venue": "BAN",
            "clock": "1400m inner sand (-8)",
            "note": "Queendom (Shreyas Singh) 1-36.5 1200 In 1-21.5 1000 In 1-8 600 In 40.5 Worked Well."
          },
          {
            "date": "18 Apr",
            "venue": "BAN",
            "clock": "1200m mock race (-16)",
            "note": "Queendom (Shreyas S), Carat Love (Mukesh mys), Mystikos (A.R.Pradeep), Felisa (Pavan), The Make Sure (A.Ramu), Acantha (AnishAnamo H), Sweet Winner (ChetanKalay), Tyaaraa (P.Mani), 1-13.87 won by:- 51/4,Nk, 11/2, 61/4, Lnk, 13/4. First named impressed."
          },
          {
            "date": "09 Apr",
            "venue": "BAN",
            "clock": "1400m inner sand (-6)",
            "note": "Queendom (Shreyas S) 1-38.5 1200/1-23 1000/1-9 600/41 Well In Hand."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 4,
        "name": "STALINGRAD",
        "age": "5y b g",
        "pedigree": "Air Support(USA) - Sovetskaya",
        "trainer": "K Pradeep Annaiah",
        "jockey": "Withdrawn",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "0 / 35",
        "last5": "5-3-1-7-4-.",
        "tissue": "76/5",
        "rank": 3,
        "verdict": "Last: 02 Jan 27 BAN 1300M 0/8 beaten 0 at ? off 35, 57.5kg. 0 days out. HCP 35. Latest work 15 Dec BAN: Mamacita (Anish Anamo Hangal), Stalingrad (Arvind Kumar N), 1-25.5 1200 To 600 In 41 Level Jump And Former6 Lengths Ahead.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 0/8 beaten 0 vs STAR COMET.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "0",
            "field": "8",
            "beaten": "0L",
            "wt": "57.5",
            "odds": "",
            "winner": "STAR COMET"
          },
          {
            "date": "30 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "4",
            "field": "12",
            "beaten": "2.5L",
            "wt": "57.5",
            "odds": "6",
            "winner": "LOTS OF LUCK"
          },
          {
            "date": "05 Jul 26",
            "venue": "BAN",
            "dist": "1800m",
            "cls": "Class 4",
            "pos": "7",
            "field": "7",
            "beaten": "18L",
            "wt": "57.5",
            "odds": "9/4",
            "winner": "MANDATE"
          },
          {
            "date": "14 Jun 26",
            "venue": "BAN",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "1",
            "field": "5",
            "beaten": "won",
            "wt": "53.5",
            "odds": "13/10",
            "winner": "STALINGRAD"
          }
        ],
        "work": [
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (-4)",
            "note": "Mamacita (Anish Anamo Hangal), Stalingrad (Arvind Kumar N), 1-25.5 1200 To 600 In 41 Level Jump And Former6 Lengths Ahead."
          },
          {
            "date": "25 Jul",
            "venue": "BAN",
            "clock": "1600m outer sand (-1)",
            "note": "Stalingrad (Rozario), Alamgir (Arvind Kumar N), 1-58.5 1400 In 1-41.5 1200 In 1-26.5 1000 In 1-12 600 In 43 They Worked Well."
          },
          {
            "date": "30 Jun",
            "venue": "BAN",
            "clock": "1400m outer sand (-5)",
            "note": "Stalingrad (Rozario) 1-40 1200 In 1-25 1000 In 1-11.5 600 In 42.5 Impressed."
          },
          {
            "date": "09 Jun",
            "venue": "BAN",
            "clock": "1400m outer sand (-7)",
            "note": "Black Irish (Pavan), Stalingrad (Arvind Kumar N), 1-37.5 1200 In 1-24.5 1000 In 1-12 600 In 45 Former 1 Lengths Infront."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 3,
        "name": "STAR COMET",
        "age": "8y b m",
        "pedigree": "Saamidd(GB) - Indispensable",
        "trainer": "Aravind Ganapathy",
        "jockey": "A Sandesh",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "35 / 33",
        "last5": "4-5-7-7-1-.",
        "tissue": "94/5",
        "rank": 4,
        "verdict": "Last: 02 Jan 27 BAN 1300M 1/8 beaten won at 9 off 33, 56.5kg. 0 days out. HCP 33. Latest work 27 Dec BAN: Star Comet (Md Ashraf Reza) 1-14 600 In 42.5 Extended.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1300M Class 4, 1/8 beaten 0 vs STAR COMET.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "56.5",
            "odds": "9",
            "winner": "STAR COMET"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "7",
            "field": "11",
            "beaten": "12L",
            "wt": "60",
            "odds": "15",
            "winner": "AUCTAV"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "7",
            "field": "12",
            "beaten": "10.25L",
            "wt": "58.5",
            "odds": "20",
            "winner": "JADE MOUNTAIN"
          },
          {
            "date": "01 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "10",
            "beaten": "8.5L",
            "wt": "59.5",
            "odds": "9/2",
            "winner": "MARTINO"
          }
        ],
        "work": [
          {
            "date": "27 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Star Comet (Md Ashraf Reza) 1-14 600 In 42.5 Extended."
          },
          {
            "date": "22 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (+1)",
            "note": "Star Comet (Md Ashraf Reza), Queen Mab (Rayan Ahmed), 1-31 1200 To 600 In 45 They Jumped Out Well."
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (+5)",
            "note": "Star Comet (Shreyas Singh), Prince Of Lir/amare (Ashhad Asbar), 1-35 600/48 They jumped out well"
          },
          {
            "date": "21 Sep",
            "venue": "BAN",
            "clock": "1000m outer sand (-3)",
            "note": "Mystic Dew (Vinod Shinde), Star Comet (Md Ashraf Reza), 1-12 600 In 42 Former Better."
          }
        ]
      }
    ]
  },
  {
    "no": 3,
    "official": 82,
    "name": "The Octogonal Plate",
    "class": "Class 3 / Horses Rated 40 To 65",
    "dist": "2000m",
    "time": "02:00 PM",
    "purse": "₹630000",
    "record": "13 Jul 2008 SET ALIGHT 54.5 Kgs 2:02.32 Secs",
    "shape": "8-runner. Class 3 / Horses Rated 40 To 65",
    "similarRace": "IndiaRace: 1. PEARL STAR (5) 2. TIPPED OFF (6) 3. MAGNUS (2). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win JADE MOUNTAIN (1).",
    "irPick": "1. PEARL STAR (5) 2. TIPPED OFF (6) 3. MAGNUS (2)",
    "ourPick": "JADE MOUNTAIN (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 5,
        "name": "JADE MOUNTAIN",
        "age": "5y b r",
        "pedigree": "Win Legend(JPN) - Eastern Summit",
        "trainer": "V Lokanath",
        "jockey": "V R Jagadeesh",
        "wt": "60",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "53 / 58",
        "last5": "1-2-1-2-2-.",
        "tissue": "1/4",
        "rank": 1,
        "verdict": "Last: 02 Jan 27 BAN 2000M 2/8 beaten 0.5 at 6 off 58, 60kg. 0 days out. HCP 73. Latest work 24 Dec BAN: Jade Mountain (V R Jagadeesh) 1-27.5 1000 In 1-12.5 600 In 42.5 Good.",
        "similar": "Nearest trip: 02 Jan 27 BAN 2000M Class 3, 2/8 beaten 0.5 vs TIPPED OFF.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "2",
            "field": "8",
            "beaten": "0.5L",
            "wt": "60",
            "odds": "6",
            "winner": "TIPPED OFF"
          },
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "2",
            "field": "11",
            "beaten": "3.75L",
            "wt": "56.5",
            "odds": "6",
            "winner": "BLACK IRISH"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "1",
            "field": "12",
            "beaten": "won",
            "wt": "61.5",
            "odds": "2",
            "winner": "JADE MOUNTAIN"
          },
          {
            "date": "25 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "0",
            "field": "16",
            "beaten": "0L",
            "wt": "61.5",
            "odds": "",
            "winner": "KISS OF GREY"
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Jade Mountain (V R Jagadeesh) 1-27.5 1000 In 1-12.5 600 In 42.5 Good."
          },
          {
            "date": "17 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-3)",
            "note": "Jade Mountain (V R Jagadeesh), Ziva (Suhas.k), 1-26.5 1000/1-11, 600/42.5 They moved together"
          },
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (+0)",
            "note": "Jade Mountain (Ashhad Asbar) 1-14.5 600/43.5 Moved well"
          },
          {
            "date": "18 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-4)",
            "note": "Jade Mountain (G.vivek), Ziva (Suhas.k), 1-10.5 600/41.5 They moved together"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 3,
        "name": "MAGNUS",
        "age": "7y ch g",
        "pedigree": "Speaking Of Which(IRE) - Star Nijinsky",
        "trainer": "Faraz Arshad",
        "jockey": "Antony Raj S",
        "wt": "59.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "60 / 57",
        "last5": "7-4-3-8-4-.",
        "tissue": "53/10",
        "rank": 2,
        "verdict": "Last: 02 Jan 27 BAN 2000M 4/8 beaten 5.25 at 12 off 57, 59.5kg. 0 days out. HCP 55. Latest work 30 Dec BAN: Magnus (Rayan Ahmed) 1-28.5 1000 In 1-13 600 In 43.5 Moved Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 2000M Class 3, 4/8 beaten 5.25 vs TIPPED OFF.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "4",
            "field": "8",
            "beaten": "5.25L",
            "wt": "59.5",
            "odds": "12",
            "winner": "TIPPED OFF"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "8",
            "field": "9",
            "beaten": "9.5L",
            "wt": "60",
            "odds": "6",
            "winner": "FINAL CALL"
          },
          {
            "date": "25 Oct 26",
            "venue": "MYS",
            "dist": "1800m",
            "cls": "Class 3",
            "pos": "3",
            "field": "8",
            "beaten": "10.75L",
            "wt": "59",
            "odds": "15",
            "winner": "MAANA"
          },
          {
            "date": "30 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "4",
            "field": "12",
            "beaten": "8L",
            "wt": "59",
            "odds": "12",
            "winner": "MISTER BROWN"
          }
        ],
        "work": [
          {
            "date": "30 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Magnus (Rayan Ahmed) 1-28.5 1000 In 1-13 600 In 43.5 Moved Well."
          },
          {
            "date": "28 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Magnus (Rayan Ahmed), Don Carlos (Tousif Khan), 1-14 600 In 46 They Were Handy And Level."
          },
          {
            "date": "26 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Magnus (Rayan Ahmed) 1-29 1000 In 1-15 600 In 45.5 Freely."
          },
          {
            "date": "24 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Magnus (Rayan Ahmed) 44 Stretched."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 8,
        "name": "D FRONX",
        "age": "8y b g",
        "pedigree": "Kingda Ka(AUS) - Sentimental",
        "trainer": "Umar Shariff",
        "jockey": "Salman Khan",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "51 / 51",
        "last5": "6-5-11-8-5-.",
        "tissue": "24/1",
        "rank": 4,
        "verdict": "Last: 02 Jan 27 BAN 2000M 5/8 beaten 7 at 30 off 51, 56.5kg. 0 days out. HCP 33. Latest work 25 Dec BAN: Echoes Of Time (Ashhad Asbar), Lone Ranger (Vishal Shivhare), D Fronx (Salman Khan), Gallon Of My Love (Angad), Charming Prospect (P Surya), Dr Colchester (V R Jagadeesh), Executive One (A R Pradeep), Rightly Noble (Suhas.k), Ladyness (Shreyas Singh), Flaming Sword (Tousif Khan), Ashwa New York (Darshan R N), 1-18.59 Won by:11 3/4,1 3/4,6 1/4,2,5 1/4,shd & 33 3/4 1st named impressed and last three named planted at gate",
        "similar": "Nearest trip: 02 Jan 27 BAN 2000M Class 3, 5/8 beaten 7 vs TIPPED OFF.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "5",
            "field": "8",
            "beaten": "7L",
            "wt": "56.5",
            "odds": "30",
            "winner": "TIPPED OFF"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "8",
            "field": "10",
            "beaten": "13.75L",
            "wt": "55.5",
            "odds": "40",
            "winner": "KNOTTY EMPEROR"
          },
          {
            "date": "30 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "11",
            "field": "12",
            "beaten": "45.5L",
            "wt": "55.5",
            "odds": "10",
            "winner": "VIBRANT QUEEN"
          },
          {
            "date": "11 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "5",
            "field": "8",
            "beaten": "9.25L",
            "wt": "56.5",
            "odds": "7",
            "winner": "FELISA"
          }
        ],
        "work": [
          {
            "date": "25 Dec",
            "venue": "BAN",
            "clock": "1300m mock race (-18)",
            "note": "Echoes Of Time (Ashhad Asbar), Lone Ranger (Vishal Shivhare), D Fronx (Salman Khan), Gallon Of My Love (Angad), Charming Prospect (P Surya), Dr Colchester (V R Jagadeesh), Executive One (A R Pradeep), Rightly Noble (Suhas.k), Ladyness (Shreyas Singh), Flaming Sword (Tousif Khan), Ashwa New York (Darshan R N), 1-18.59 Won by:11 3/4,1 3/4,6 1/4,2,5 1/4,shd & 33 3/4 1st named impressed and last three named planted at gate"
          },
          {
            "date": "13 Nov",
            "venue": "BAN",
            "clock": "1200m mock race (-13)",
            "note": "D Fronx (Salman Khan), Fiery Lexi (Darshan.N), Javelin (Rozario), Tefillah (Laxman), 1-16.73 Won by: 1 1/4, 4 & 2, 1st named impressed."
          },
          {
            "date": "18 Oct",
            "venue": "BAN",
            "clock": "1400m outer sand (-4)",
            "note": "Densetsu (B L Paswan), D Fronx (Salman Khan), 1-41 1200 In 1-23.5, 1000 In 1-10, 600 In 42 Former Started 4 Lengths Behind And Finished 3 Lengths Ahead."
          },
          {
            "date": "19 Sep",
            "venue": "BAN",
            "clock": "1000m outer sand (-3)",
            "note": "D Fronx (Salman Khan) 1-11.5 600 In 44.5 Handy."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 6,
        "name": "BADSHAAH",
        "age": "9y dkb g",
        "pedigree": "Phoenix Tower(USA) - My Meltemi(IRE)",
        "trainer": "K Pradeep Annaiah",
        "jockey": "S Saqlain",
        "wt": "55.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "49 / 49",
        "last5": "4-10-5-4-6-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 02 Jan 27 BAN 2000M 6/8 beaten 8.75 at 8 off 49, 55.5kg. 0 days out. HCP 22. Latest work 08 Dec BAN: Badshaah (RB) 1-15 600/43 Extended",
        "similar": "Nearest trip: 02 Jan 27 BAN 2000M Class 3, 6/8 beaten 8.75 vs TIPPED OFF.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "6",
            "field": "8",
            "beaten": "8.75L",
            "wt": "55.5",
            "odds": "8",
            "winner": "TIPPED OFF"
          },
          {
            "date": "25 Dec 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "4",
            "field": "12",
            "beaten": "5.5L",
            "wt": "54.5",
            "odds": "12",
            "winner": "MISTER BROWN"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "5",
            "field": "9",
            "beaten": "4L",
            "wt": "55.5",
            "odds": "2",
            "winner": "ABSOLUTE FORCE"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "0",
            "field": "16",
            "beaten": "0L",
            "wt": "55.5",
            "odds": "",
            "winner": "REFINED AGGRESSION"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (Even)",
            "note": "Badshaah (RB) 1-15 600/43 Extended"
          },
          {
            "date": "21 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-5)",
            "note": "Badshaah (RB) 1-25 1000/1-11, 600/43.5 Extended"
          },
          {
            "date": "20 Oct",
            "venue": "BAN",
            "clock": "1400m outer sand (-3)",
            "note": "Badshaah (Faizan Khan) 1-41.5 1200 In 1-25.5 1000 In 1-11.5 600 In 42.5 Stretched Out Well."
          },
          {
            "date": "27 Sep",
            "venue": "BAN",
            "clock": "1000m inner sand (-9)",
            "note": "Badshaah (Rb), Black Rainstorm (Rb), 1-6 600 In 39 They Moved Well."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 4,
        "name": "PEARL STAR",
        "age": "4y dkb f",
        "pedigree": "Masar(IRE) - Mannaal(IRE)",
        "trainer": "Prasanna Kumar",
        "jockey": "Akshay Kumar",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "HOOD-TS",
        "rtg": "43 / 43",
        "last5": "8-1-7-6-8-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 02 Jan 27 BAN 2000M 8/8 beaten 15 at 5/2 off 43, 52.5kg. 0 days out. HCP -15. Latest work 18 Dec BAN: Pearl Star (J H Arul) 39 Moved Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 2000M Class 3, 8/8 beaten 15 vs TIPPED OFF.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "8",
            "field": "8",
            "beaten": "15L",
            "wt": "52.5",
            "odds": "5/2",
            "winner": "TIPPED OFF"
          },
          {
            "date": "18 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "6",
            "field": "6",
            "beaten": "16.25L",
            "wt": "56",
            "odds": "12",
            "winner": "ROYAL LEGACY"
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "7",
            "field": "8",
            "beaten": "10L",
            "wt": "54.5",
            "odds": "20",
            "winner": "D'ARTAGNAN"
          },
          {
            "date": "13 Jun 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "54.5",
            "odds": "60/100",
            "winner": "PEARL STAR"
          }
        ],
        "work": [
          {
            "date": "18 Dec",
            "venue": "BAN",
            "clock": "600m inner sand (-6)",
            "note": "Pearl Star (J H Arul) 39 Moved Well."
          },
          {
            "date": "26 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (-2)",
            "note": "Pearl Star (J H Arul) 1-43 1200 In 1-28 1000 In 1-14 600 In 45 Moved Well."
          },
          {
            "date": "21 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-4)",
            "note": "Pearl Star (R Girish) 1-25.5 1000/1-11, 600/44.5 Stretched out well"
          },
          {
            "date": "13 Nov",
            "venue": "BAN",
            "clock": "1400m mock race (-17)",
            "note": "Mayne Magic (P P Dhebe), Majestic Legacy (Aleemuddin), Pearl Star (J H Arul), Srivalli (B L Paswan), Jailer (Shreyas Singh), Ladyness (A R Pradeep), 1-27.70 Won by: 1 1/4, 7 3/4, 1 1/2 & lnk, 1st named caught the eye ladyness planted and after jump."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 1,
        "name": "TIPPED OFF",
        "age": "4y ch c",
        "pedigree": "Win Legend(JPN) - Aksinya",
        "trainer": "James Mckeown",
        "jockey": "Dario Vargiu",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "43 / 43",
        "last5": "1-9-2-8-1-.",
        "tissue": "159/8",
        "rank": 3,
        "verdict": "Last: 02 Jan 27 BAN 2000M 1/8 beaten won at 8 off 43, 52.5kg. 0 days out. HCP 43. Latest work 27 Dec BAN: Tipped Off (D Patel) 1-29 1000 In 1-11.5 600 In 42.5 Stretched Out Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 2000M Class 3, 1/8 beaten 0 vs TIPPED OFF.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "52.5",
            "odds": "8",
            "winner": "TIPPED OFF"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1800m",
            "cls": "Class 4",
            "pos": "8",
            "field": "12",
            "beaten": "8.75L",
            "wt": "61.5",
            "odds": "7",
            "winner": "ASTRAEUS"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "2",
            "field": "9",
            "beaten": "1.5L",
            "wt": "60.5",
            "odds": "17/4",
            "winner": "ROYAL VANGUARD"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "9",
            "field": "11",
            "beaten": "16.25L",
            "wt": "56",
            "odds": "20",
            "winner": "ROYAL LEGACY"
          }
        ],
        "work": [
          {
            "date": "27 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Tipped Off (D Patel) 1-29 1000 In 1-11.5 600 In 42.5 Stretched Out Well."
          },
          {
            "date": "06 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (-2)",
            "note": "Tipped Off (Ritesh G) 1-43 1200 In 1-26 1000 In 1-11.5 600 In 45 Extended."
          },
          {
            "date": "21 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-3)",
            "note": "Tipped Off (D Patel) 1-27 1000/1-10, 600/41.5 Improved"
          },
          {
            "date": "14 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Tipped Off (Ritesh.G) 1-27.5 1000 in 1-12, 600 in 43 Moved well"
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 7,
        "name": "MANDATE",
        "age": "5y b g",
        "pedigree": "Deauville(IRE) - Manifold",
        "trainer": "Arjun Mangalorkar",
        "jockey": "A Sandesh",
        "wt": "52",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "42 / 42",
        "last5": "7-2-2-5-3-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 02 Jan 27 BAN 2000M 3/8 beaten 3.75 at 13/4 off 42, 52kg. 0 days out. HCP 20. Latest work 26 Dec BAN: Mandate (Saqlain S) 1-55 1400 In 1-41 1200 In 1-26 1000 In 1-12.5 600 In 44 Impressed.",
        "similar": "Nearest trip: 02 Jan 27 BAN 2000M Class 3, 3/8 beaten 3.75 vs TIPPED OFF.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "3",
            "field": "8",
            "beaten": "3.75L",
            "wt": "52",
            "odds": "13/4",
            "winner": "TIPPED OFF"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1800m",
            "cls": "Class 4",
            "pos": "5",
            "field": "12",
            "beaten": "3.75L",
            "wt": "61",
            "odds": "12",
            "winner": "ASTRAEUS"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "2",
            "field": "8",
            "beaten": "2.75L",
            "wt": "60",
            "odds": "17/4",
            "winner": "EMINENT GOLD"
          },
          {
            "date": "30 Aug 26",
            "venue": "HYD",
            "dist": "1800m",
            "cls": "Clas 4",
            "pos": "2",
            "field": "6",
            "beaten": "1.5L",
            "wt": "59",
            "odds": "45/100",
            "winner": "THEOS"
          }
        ],
        "work": [
          {
            "date": "26 Dec",
            "venue": "BAN",
            "clock": "1600m outer sand (-5)",
            "note": "Mandate (Saqlain S) 1-55 1400 In 1-41 1200 In 1-26 1000 In 1-12.5 600 In 44 Impressed."
          },
          {
            "date": "26 Nov",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-8)",
            "note": "Mandate (Antony Raj) 1-36.5 1400 To 600 In 53 Good Jump."
          },
          {
            "date": "19 Oct",
            "venue": "BAN",
            "clock": "1000m outer sand (Even)",
            "note": "Mandate (A R Pradeep) 1-15 600 In 43 Moved Well."
          },
          {
            "date": "19 Sep",
            "venue": "BAN",
            "clock": "1400m outer sand (-3)",
            "note": "Mandate (Aleemuddin) 1-42 1200 In 1-27.5 1000 In 1-13 600 In 43 Good."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 2,
        "name": "ZOBEL",
        "age": "4y b c",
        "pedigree": "Cougar Mountain(IRE) - Looming(IRE)",
        "trainer": "S S Attaollahi",
        "jockey": "Arul J H",
        "wt": "52",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "30 / 42",
        "last5": "7-1-7-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 02 Jan 27 BAN 2000M 7/8 beaten 10.25 at 7 off 42, 52kg. 0 days out. HCP -2. Latest work 21 Dec BAN: Zobel (S.saqlain) 1-41 1200/1-27 1000/1-13.5 600/45 Moved well",
        "similar": "Nearest trip: 02 Jan 27 BAN 2000M Class 3, 7/8 beaten 10.25 vs TIPPED OFF.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "2000m",
            "cls": "Class 3",
            "pos": "7",
            "field": "8",
            "beaten": "10.25L",
            "wt": "52",
            "odds": "7",
            "winner": "TIPPED OFF"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "0",
            "field": "7",
            "beaten": "0L",
            "wt": "57",
            "odds": "",
            "winner": "BLACK IRISH"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 4",
            "pos": "1",
            "field": "12",
            "beaten": "won",
            "wt": "57.5",
            "odds": "9",
            "winner": "ZOBEL"
          },
          {
            "date": "21 Jun 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "7",
            "field": "12",
            "beaten": "13L",
            "wt": "56",
            "odds": "20",
            "winner": "RIZZ"
          }
        ],
        "work": [
          {
            "date": "21 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (-4)",
            "note": "Zobel (S.saqlain) 1-41 1200/1-27 1000/1-13.5 600/45 Moved well"
          },
          {
            "date": "03 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (+0)",
            "note": "Ruler Of Hearts (Akshay Kumar), Zobel (Shreyas Singh), 1-44.5 1200 In 1-28 1000 In 1-13 600 In 44 Former Started 3 Lengths Behind And Finished 4 Lengths Infront."
          },
          {
            "date": "14 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (-3)",
            "note": "The Archer (Shreyas Singh), Zobel (Aliyar), 1-41.5 1200 in 1-25, 1000 in 1-11, 600 in 44.5 Former 2 lengths ahead"
          },
          {
            "date": "06 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (-4)",
            "note": "Zobel (Trevor Patel) 1-41 1200 In 1-26 1000 In 1-13 600 In 44 Extended."
          }
        ]
      }
    ]
  },
  {
    "no": 4,
    "official": 83,
    "name": "The Sardar Sarovar Plate Div-1",
    "class": "Class 4 / Horses Rated 20 To 45",
    "dist": "1100m",
    "time": "02:30 PM",
    "purse": "₹510000",
    "record": "24 Mar 2023 SIEGE COURAGEOUS 55 Kgs 1:05.65 Secs",
    "shape": "11-runner. Class 4 / Horses Rated 20 To 45",
    "similarRace": "IndiaRace: 1. MANDALAY (5) 2. PREVIEW (3) 3. ZAKHAROVA (4). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win LASYA (1).",
    "irPick": "1. MANDALAY (5) 2. PREVIEW (3) 3. ZAKHAROVA (4)",
    "ourPick": "LASYA (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 8,
        "name": "LASYA",
        "age": "5y b m",
        "pedigree": "Saamidd(GB) - Babushka",
        "trainer": "Aravind Ganapathy",
        "jockey": "Md Ashraf Reza",
        "wt": "61",
        "al": "5",
        "shoes": "A",
        "eq": "TS-HD-CNB",
        "rtg": "42 / 42",
        "last5": "4-4-6-4-8-.",
        "tissue": "3/2",
        "rank": 1,
        "verdict": "Last: 02 Jan 27 BAN 1100M 8/11 beaten 8.5 at 15 off 42, 61kg. 0 days out. 5kg claim. HCP 47. Latest work 04 Nov BAN: Lasya (Md Ashraf Reza) 1-15 600 In 43 Extended.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 8/11 beaten 8.5 vs MANDALAY.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "8",
            "field": "11",
            "beaten": "8.5L",
            "wt": "61",
            "odds": "15",
            "winner": "MANDALAY"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "8",
            "beaten": "8L",
            "wt": "61",
            "odds": "8",
            "winner": "EXCELLENCE"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "6",
            "field": "9",
            "beaten": "11.75L",
            "wt": "52",
            "odds": "20",
            "winner": "KNOTTY IMPERADOR"
          },
          {
            "date": "24 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "4",
            "field": "6",
            "beaten": "10.5L",
            "wt": "54",
            "odds": "",
            "winner": "UNFORGETTABLE STAR"
          }
        ],
        "work": [
          {
            "date": "04 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (Even)",
            "note": "Lasya (Md Ashraf Reza) 1-15 600 In 43 Extended."
          },
          {
            "date": "20 Oct",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Lasya (Vinod Shinde) 43 Stretched."
          },
          {
            "date": "21 Sep",
            "venue": "BAN",
            "clock": "1400m outer sand (-1)",
            "note": "Lasya (Md Ashraf Reza) 1-43.5 1200 In 1-27, 1000 In 1-12.5, 600 In 45 Extended."
          },
          {
            "date": "07 Sep",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Lasya (Vinodshinde) 43 Handy."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 5,
        "name": "ECLIPSE PULSE",
        "age": "6y b g",
        "pedigree": "Win Legend(JPN) - Georgina(GB)",
        "trainer": "Azhar Ali",
        "jockey": "S Saqlain",
        "wt": "60.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "43 / 41",
        "last5": "11-10-8-7-6-.",
        "tissue": "29/8",
        "rank": 2,
        "verdict": "Last: 02 Jan 27 BAN 1100M 6/11 beaten 5.5 at 20 off 41, 60.5kg. 0 days out. HCP 41. Latest work 14 Jul BAN: Eclipse Pulse (Vinod Shinde), Jalwa (Vivek), 40 They Level.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 6/11 beaten 5.5 vs MANDALAY.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "6",
            "field": "11",
            "beaten": "5.5L",
            "wt": "60.5",
            "odds": "20",
            "winner": "MANDALAY"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "7",
            "field": "8",
            "beaten": "19.5L",
            "wt": "61.5",
            "odds": "20",
            "winner": "EXCELLENCE"
          },
          {
            "date": "18 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "8",
            "field": "12",
            "beaten": "8.25L",
            "wt": "51.5",
            "odds": "20",
            "winner": "RIVER DEEP"
          },
          {
            "date": "13 Jun 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "10",
            "field": "10",
            "beaten": "13L",
            "wt": "62.5",
            "odds": "6",
            "winner": "BREEZE BLUSTER"
          }
        ],
        "work": [
          {
            "date": "14 Jul",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Eclipse Pulse (Vinod Shinde), Jalwa (Vivek), 40 They Level."
          },
          {
            "date": "11 Jul",
            "venue": "BAN",
            "clock": "1000m inner sand (-7)",
            "note": "Eclipse Pulse (Vinod Shinde) 1-8 600 In 39.5 Moved Well."
          },
          {
            "date": "06 Jun",
            "venue": "BAN",
            "clock": "1000m inner sand (-8)",
            "note": "Eclipse Pulse (Asirvatham) 1-7 600 In 39 Impressed."
          },
          {
            "date": "21 Apr",
            "venue": "BAN",
            "clock": "1200m gate practice (-6)",
            "note": "Eclipse Pulse (B.Paswan), Blue Saint (Asirvatham), 1-24 From 1200 to 600 in 42 Former finished 6 length ahead."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 2,
        "name": "PREVIEW",
        "age": "4y b f",
        "pedigree": "Arod(IRE) - Preordained",
        "trainer": "James Mckeown",
        "jockey": "Dario Vargiu",
        "wt": "60",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "40 / 40",
        "last5": "3-8-2-3-4-.",
        "tissue": "33/8",
        "rank": 3,
        "verdict": "Last: 02 Jan 27 BAN 1100M 4/11 beaten 4.75 at 8 off 40, 60kg. 0 days out. HCP 40. Latest work 24 Dec BAN: Preview (Rb) 1-27.5 1000 In 1-11 600 In 43 Worked Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 4/11 beaten 4.75 vs MANDALAY.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "4",
            "field": "11",
            "beaten": "4.75L",
            "wt": "60",
            "odds": "8",
            "winner": "MANDALAY"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "3",
            "field": "10",
            "beaten": "6L",
            "wt": "60",
            "odds": "9/4",
            "winner": "ROUTING RUN"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "2",
            "field": "11",
            "beaten": "4.5L",
            "wt": "59",
            "odds": "12",
            "winner": "BORN TO RISE"
          },
          {
            "date": "30 Sep 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "8",
            "field": "12",
            "beaten": "8.75L",
            "wt": "59",
            "odds": "5",
            "winner": "SUPREME SUCCESS"
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Preview (Rb) 1-27.5 1000 In 1-11 600 In 43 Worked Well."
          },
          {
            "date": "06 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-4)",
            "note": "Preview (D Patel) 1-11 600 In 41.5 Impressed."
          },
          {
            "date": "29 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Preview (Ritesh.G) 1-29 1000 In 1-11.5 600 In 42 Impressed."
          },
          {
            "date": "10 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-3)",
            "note": "Ravishing Queen (D Patel), Preview (Suraj Narredu), 1-11.5 600 In 41.5 They Impressed."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 9,
        "name": "ZAKHAROVA",
        "age": "4y b f",
        "pedigree": "Sporting Chance(GB) - Varcasva",
        "trainer": "Irfan Ghatala",
        "jockey": "L Alex Rozario",
        "wt": "59",
        "al": "",
        "shoes": "A",
        "eq": "HOOD",
        "rtg": "27 / 38",
        "last5": "3-7-1-3-.",
        "tissue": "59/10",
        "rank": 4,
        "verdict": "Last: 02 Jan 27 BAN 1100M 3/11 beaten 4.75 at 9/4 off 38, 59kg. 0 days out. HCP 37. Latest work 01 Dec BAN: Zakharova (Arvind Kumar N) 1-12.5 600 In 45 Easy.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 3/11 beaten 4.75 vs MANDALAY.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "3",
            "field": "11",
            "beaten": "4.75L",
            "wt": "59",
            "odds": "9/4",
            "winner": "MANDALAY"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "55",
            "odds": "9/2",
            "winner": "ZAKHAROVA"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "7",
            "field": "12",
            "beaten": "20.5L",
            "wt": "55.5",
            "odds": "9",
            "winner": "FINE SILVER"
          },
          {
            "date": "26 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "3",
            "field": "8",
            "beaten": "9L",
            "wt": "54.5",
            "odds": "12",
            "winner": "AUSPICIOUS KING"
          }
        ],
        "work": [
          {
            "date": "01 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Zakharova (Arvind Kumar N) 1-12.5 600 In 45 Easy."
          },
          {
            "date": "03 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (-8)",
            "note": "Zakharova (Arvind Kumar N), Fortissima (Rozario), 1-22 1200 To 600 In 39.5 Level jump and former 5 lengths ahead."
          },
          {
            "date": "28 Oct",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Zakharova (Arvind Kumar N) 44 Stretched"
          },
          {
            "date": "20 Oct",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Zakharova (Arvind Kumar N) 43 Extended."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 6,
        "name": "MANDALAY",
        "age": "4y b f",
        "pedigree": "Dali(USA) - Organic",
        "trainer": "Arjun Mangalorkar",
        "jockey": "Antony Raj S",
        "wt": "58.5",
        "al": "",
        "shoes": "A",
        "eq": "CNB-HD-TS",
        "rtg": "31 / 37",
        "last5": "9-2-1-1-.",
        "tissue": "59/10",
        "rank": 5,
        "verdict": "Last: 02 Jan 27 BAN 1100M 1/11 beaten won at 9/4 off 37, 58.5kg. 0 days out. HCP 37. Latest work 30 Dec BAN: Mandalay (Antony Raj) 1-15.5 600 In 44 Stretched.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 1/11 beaten 0 vs MANDALAY.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "58.5",
            "odds": "9/4",
            "winner": "MANDALAY"
          },
          {
            "date": "25 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "0",
            "field": "12",
            "beaten": "0L",
            "wt": "58.5",
            "odds": "",
            "winner": "EVERMORE"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "1",
            "field": "10",
            "beaten": "won",
            "wt": "55.5",
            "odds": "7",
            "winner": "MANDALAY"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Maiden",
            "pos": "2",
            "field": "8",
            "beaten": "1L",
            "wt": "55.5",
            "odds": "8",
            "winner": "ROUTING RUN"
          }
        ],
        "work": [
          {
            "date": "30 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (+0)",
            "note": "Mandalay (Antony Raj) 1-15.5 600 In 44 Stretched."
          },
          {
            "date": "05 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-3)",
            "note": "Mandalay (Aleemuddin) 1-11.5 600 In 42.5 Moved Well."
          },
          {
            "date": "14 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (Even)",
            "note": "Mandalay (Antony Raj) 1-30 1000 in 1-11, 600 in 43 Handy"
          },
          {
            "date": "18 Oct",
            "venue": "BAN",
            "clock": "1000m outer sand (-3)",
            "note": "Mandalay (Aleemuddin) 1-12 600 In 45 Pushed."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 3,
        "name": "MARTANDA",
        "age": "4y b g",
        "pedigree": "French Navy(GB) - Spark Of Silver",
        "trainer": "Kishan Thomas",
        "jockey": "R Rayan Ahmed",
        "wt": "55",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "0 / 30",
        "last5": "6-5-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 02 Jan 27 BAN 1100M 5/11 beaten 5.5 at 20 off 30, 55kg. 0 days out. HCP 20. Latest work 14 Jul BAN: Iron Flame (Antony Raj), Martanda (Rayan Ahmed), 1-21.5 1200 To 600 In 40 Level Jump And Former 5 Lengths Ahead.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 5/11 beaten 5.5 vs MANDALAY.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "5",
            "field": "11",
            "beaten": "5.5L",
            "wt": "55",
            "odds": "20",
            "winner": "MANDALAY"
          },
          {
            "date": "19 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "6",
            "field": "12",
            "beaten": "3.5L",
            "wt": "56",
            "odds": "20",
            "winner": "EMINENT GOLD"
          }
        ],
        "work": [
          {
            "date": "14 Jul",
            "venue": "BAN",
            "clock": "1200m gate practice (-8)",
            "note": "Iron Flame (Antony Raj), Martanda (Rayan Ahmed), 1-21.5 1200 To 600 In 40 Level Jump And Former 5 Lengths Ahead."
          },
          {
            "date": "23 Jun",
            "venue": "BAN",
            "clock": "1200m gate practice (-9)",
            "note": "N R I Victory (Tauseef Ahmed), Martanda (Antony Raj), 1-21 1200 To 600 In 39.5 Level Jump And Former Finished 6 Lengths Ahead."
          },
          {
            "date": "09 Jun",
            "venue": "BAN",
            "clock": "1200m gate practice (-1)",
            "note": "Martanda (Rayan Ahmed), Southernaristocrat (Vishal Bunde), 1-29 1200 To 600 In 46 They Jumped Out Well."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 11,
        "name": "LOCKHEED",
        "age": "6y b g",
        "pedigree": "Win Legend(JPN) - Windunderherwings",
        "trainer": "G Y Rajesh Babu",
        "jockey": "P Kiran Rai",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "27 / 29",
        "last5": "7-6-7-2-10-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 02 Jan 27 BAN 1100M 10/11 beaten 13 at 15 off 29, 54.5kg. 0 days out. HCP 4. Latest work 18 Dec BAN: Lockheed (Angad), Fortissima (Arvind Kumar N), Martha (M Rajesh Kumar), Black Rainstorm (Vishal Shivhare), Double Vision (V R Jagadeesh), Super Charm (Darshan R N), Cosmic Reward (Ankit), Quintus Arrius (Tousif Khan), Ashwa Balwan (Mohd Talib), 1-20.35 Won By:7 1/2,1 1/2,1/2,2,2 1/2,19 3/4,7 3/4 & 43 1/2 1st Named Impressed And Double Vision And Quintus Arrius Slow Jump.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 10/11 beaten 13 vs MANDALAY.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "10",
            "field": "11",
            "beaten": "13L",
            "wt": "54.5",
            "odds": "15",
            "winner": "MANDALAY"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "2",
            "field": "11",
            "beaten": "2.25L",
            "wt": "54",
            "odds": "20",
            "winner": "CARAT LOVE"
          },
          {
            "date": "03 May 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "0",
            "field": "9",
            "beaten": "0L",
            "wt": "53.5",
            "odds": "",
            "winner": "JADE MOUNTAIN"
          },
          {
            "date": "29 Nov 25",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "7",
            "field": "10",
            "beaten": "12.5L",
            "wt": "58",
            "odds": "20",
            "winner": "DON DP"
          }
        ],
        "work": [
          {
            "date": "18 Dec",
            "venue": "BAN",
            "clock": "1200m mock race (-9)",
            "note": "Lockheed (Angad), Fortissima (Arvind Kumar N), Martha (M Rajesh Kumar), Black Rainstorm (Vishal Shivhare), Double Vision (V R Jagadeesh), Super Charm (Darshan R N), Cosmic Reward (Ankit), Quintus Arrius (Tousif Khan), Ashwa Balwan (Mohd Talib), 1-20.35 Won By:7 1/2,1 1/2,1/2,2,2 1/2,19 3/4,7 3/4 & 43 1/2 1st Named Impressed And Double Vision And Quintus Arrius Slow Jump."
          },
          {
            "date": "27 Nov",
            "venue": "BAN",
            "clock": "1400m mock race (-16)",
            "note": "Mayne Magic (P P Dhebe), Stud Poker (Antony Raj), Annabelle (Aleemuddin), Sunshine (Ashhad Asbar), Glaze (Lave Kumar), Lockheed (M Rajesh Kumar), Joyful Spirit (Tauseef Ahmed), Nimbus Speed (Tousif Khan), Kiss N Tell (Rozario), 1-28.84 Won By:Shd,14 1/2,1/2,5 3/4,3/4,4,4 & 13 3/4 1st And 2nd Named Impressed, Last Slow Jump."
          },
          {
            "date": "27 Aug",
            "venue": "BAN",
            "clock": "1200m outer sand (-5)",
            "note": "Lockheed (Kiran Rai P), Dynamic Force (M Rajesh Kumar), 1-25 1000 In 1-10 600 In 43 Former Impressed And Finished 5 Lengths Ahead."
          },
          {
            "date": "23 Aug",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Lockheed (M Rajesh Kumar) 1-13 600 In 42.5 Moved Well."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 4,
        "name": "MAXIMA",
        "age": "4y dkb f",
        "pedigree": "Roderic O'connor(IRE) - Common Wealth",
        "trainer": "Prasanna Kumar",
        "jockey": "Arul J H",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "HD-TS",
        "rtg": "27 / 29",
        "last5": "2-2-.",
        "tissue": "99/5",
        "rank": 6,
        "verdict": "Last: 02 Jan 27 BAN 1100M 2/11 beaten 1.25 at 15/4 off 29, 54.5kg. 0 days out. HCP 26. Latest work 30 Dec BAN: Maxima (J H Arul) 39 Moved Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 2/11 beaten 1.25 vs MANDALAY.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "2",
            "field": "11",
            "beaten": "1.25L",
            "wt": "54.5",
            "odds": "15/4",
            "winner": "MANDALAY"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "2",
            "field": "10",
            "beaten": "3L",
            "wt": "53.5",
            "odds": "12",
            "winner": "ROUTING RUN"
          }
        ],
        "work": [
          {
            "date": "30 Dec",
            "venue": "BAN",
            "clock": "600m inner sand (-6)",
            "note": "Maxima (J H Arul) 39 Moved Well."
          },
          {
            "date": "10 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (-6)",
            "note": "Knotty Spirit (Chethan Kalay), Maxima (P Surya), 1-24 1200 To 600 In 42 Level Jump And Level."
          },
          {
            "date": "07 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (+0)",
            "note": "Maxima (P Surya) 44.5 Stretched."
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
        "cloth": 9,
        "draw": 7,
        "name": "LIFT YOURSELF",
        "age": "4y b c",
        "pedigree": "Well Done Fox(GB) - Europa Star",
        "trainer": "Sriram Komandur",
        "jockey": "Withdrawn",
        "wt": "54",
        "al": "",
        "shoes": "A",
        "eq": "BLK-TS",
        "rtg": "30 / 28",
        "last5": "5-5-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 02 Jan 27 BAN 1100M 0/11 beaten 0 at ? off 28, 54kg. 0 days out. HCP 13. Latest work 08 Dec BAN: Lift Yourself (M Rajesh Kumar), Fiery Love (Kiran Rai P), 1-22 600/42 Level jump and former finished distance ahead",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 0/11 beaten 0 vs MANDALAY.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "0",
            "field": "11",
            "beaten": "0L",
            "wt": "54",
            "odds": "",
            "winner": "MANDALAY"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "5",
            "field": "10",
            "beaten": "8.5L",
            "wt": "57",
            "odds": "20",
            "winner": "MANDALAY"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "5",
            "field": "10",
            "beaten": "9.5L",
            "wt": "57",
            "odds": "20",
            "winner": "IRON FLAME"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (-8)",
            "note": "Lift Yourself (M Rajesh Kumar), Fiery Love (Kiran Rai P), 1-22 600/42 Level jump and former finished distance ahead"
          },
          {
            "date": "22 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (Even)",
            "note": "Lift Yourself (M Rajesh Kumar) 1-15 600 In 45.5 Handy."
          },
          {
            "date": "21 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (+0)",
            "note": "Lift Yourself (M Rajesh Kumar) 44.5 Pushed in the last part"
          },
          {
            "date": "17 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (-8)",
            "note": "Lift Yourself (M Rajesh Kumar), Kolar Gold (M Naveen), 1-22 600/42 Level jump and former 8 lengths ahead"
          }
        ]
      },
      {
        "cloth": 10,
        "draw": 10,
        "name": "ACES UP",
        "age": "5y b g",
        "pedigree": "Ampere(FR) - Marvel",
        "trainer": "V Lokanath",
        "jockey": "R Girish",
        "wt": "52.5",
        "al": "",
        "shoes": "A",
        "eq": "HBB",
        "rtg": "27 / 25",
        "last5": "2-7-5-7-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 02 Jan 27 BAN 1100M 7/11 beaten 6.75 at 30 off 25, 52.5kg. 0 days out. HCP 8. Latest work 24 Nov BAN: Aces Up (M Naveen) 1-25 600/43 Good jump",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 7/11 beaten 6.75 vs MANDALAY.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "7",
            "field": "11",
            "beaten": "6.75L",
            "wt": "52.5",
            "odds": "30",
            "winner": "MANDALAY"
          },
          {
            "date": "20 Jun 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "12",
            "beaten": "9.25L",
            "wt": "53.5",
            "odds": "20",
            "winner": "BRIGHT THUNDER"
          },
          {
            "date": "27 Jul 25",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "7",
            "field": "12",
            "beaten": "14.25L",
            "wt": "56",
            "odds": "20",
            "winner": "ROMPING HOME"
          },
          {
            "date": "21 Jun 25",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "2",
            "field": "9",
            "beaten": "2L",
            "wt": "56",
            "odds": "20",
            "winner": "SAPPORO"
          }
        ],
        "work": [
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-5)",
            "note": "Aces Up (M Naveen) 1-25 600/43 Good jump"
          },
          {
            "date": "06 Jun",
            "venue": "BAN",
            "clock": "1000m inner sand (-7)",
            "note": "Smooth Ranger (M Naveen), Aces Up (Rg), 1-8 600 In 40 Former 5 Lengths Ahead."
          },
          {
            "date": "04 Apr",
            "venue": "BAN",
            "clock": "600m inner sand (-6)",
            "note": "Lots Of Luck (A Ramu), Aces Up (M Naveen), 39 Pair Worked Well."
          }
        ]
      },
      {
        "cloth": 11,
        "draw": 1,
        "name": "ADELANTO",
        "age": "6y b g",
        "pedigree": "Air Support(USA) - Midnight Dancer",
        "trainer": "Sharat Kumar",
        "jockey": "Ganesh Shingade",
        "wt": "52.5",
        "al": "5",
        "shoes": "A",
        "eq": "TS-BLK",
        "rtg": "25 / 25",
        "last5": "11-7-10-6-9-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 02 Jan 27 BAN 1100M 9/11 beaten 12.25 at 30 off 25, 52.5kg. 0 days out. 5kg claim. HCP 8. Latest work 03 May BAN: Promiseofthefuture (Pavan), Adelanto (Kiran Rai P), Eternal Glory (Darshan R N), 1-26.86 Won By:4 1/4 & 9 1/4 1st Named Impressed.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 9/11 beaten 12.25 vs MANDALAY.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "9",
            "field": "11",
            "beaten": "12.25L",
            "wt": "52.5",
            "odds": "30",
            "winner": "MANDALAY"
          },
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
      }
    ]
  },
  {
    "no": 5,
    "official": 84,
    "name": "The New Year Cup (Gr.3)",
    "class": "Term Race / For Horses 4 Years Old And Over (No allowance can be claimed)",
    "dist": "1400m",
    "time": "03:00 PM",
    "purse": "₹2145000",
    "record": "12 Jul 2026 MONEY BAGS 52 Kgs 1:22.36 Secs",
    "shape": "8-runner. Term Race / For Horses 4 Years Old And Over (No allowance can be claimed)",
    "similarRace": "IndiaRace: 1. MONEY BAGS (2) 2. ECHOES OF TIME (1) 3. ELYSIUM (5). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win ECHOES OF TIME (1).",
    "irPick": "1. MONEY BAGS (2) 2. ECHOES OF TIME (1) 3. ELYSIUM (5)",
    "ourPick": "ECHOES OF TIME (1)",
    "nap": true,
    "runners": [
      {
        "cloth": 1,
        "draw": 3,
        "name": "ECHOES OF TIME",
        "age": "5y b c",
        "pedigree": "Planetaire(GB) - Alvarita",
        "trainer": "Aravind Ganapathy",
        "jockey": "A Sandesh",
        "wt": "61.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-XNB",
        "rtg": "107 / 115",
        "last5": "1-2-7-1-3-.",
        "tissue": "3/8",
        "rank": 1,
        "verdict": "Last: 02 Jan 27 BAN 1400M 3/8 beaten 0.75 at 8 off 115, 61.5kg. 0 days out. HCP 128. Latest work 25 Dec BAN: Echoes Of Time (Ashhad Asbar), Lone Ranger (Vishal Shivhare), D Fronx (Salman Khan), Gallon Of My Love (Angad), Charming Prospect (P Surya), Dr Colchester (V R Jagadeesh), Executive One (A R Pradeep), Rightly Noble (Suhas.k), Ladyness (Shreyas Singh), Flaming Sword (Tousif Khan), Ashwa New York (Darshan R N), 1-18.59 Won by:11 3/4,1 3/4,6 1/4,2,5 1/4,shd & 33 3/4 1st named impressed and last three named planted at gate",
        "similar": "Nearest trip: 02 Jan 27 BAN 1400M Term Race, 3/8 beaten 0.75 vs MONEY BAGS.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "3",
            "field": "8",
            "beaten": "0.75L",
            "wt": "61.5",
            "odds": "8",
            "winner": "MONEY BAGS"
          },
          {
            "date": "25 Oct 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "57",
            "odds": "10",
            "winner": "ECHOES OF TIME"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Term Race",
            "pos": "7",
            "field": "7",
            "beaten": "12.25L",
            "wt": "57",
            "odds": "12",
            "winner": "RIEKO"
          },
          {
            "date": "09 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Term Race",
            "pos": "2",
            "field": "8",
            "beaten": "2.75L",
            "wt": "56.5",
            "odds": "10",
            "winner": "MONEY BAGS"
          }
        ],
        "work": [
          {
            "date": "25 Dec",
            "venue": "BAN",
            "clock": "1300m mock race (-18)",
            "note": "Echoes Of Time (Ashhad Asbar), Lone Ranger (Vishal Shivhare), D Fronx (Salman Khan), Gallon Of My Love (Angad), Charming Prospect (P Surya), Dr Colchester (V R Jagadeesh), Executive One (A R Pradeep), Rightly Noble (Suhas.k), Ladyness (Shreyas Singh), Flaming Sword (Tousif Khan), Ashwa New York (Darshan R N), 1-18.59 Won by:11 3/4,1 3/4,6 1/4,2,5 1/4,shd & 33 3/4 1st named impressed and last three named planted at gate"
          },
          {
            "date": "19 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (+0)",
            "note": "Echoes Of Time (Ashhad Asbar) 44.5 Stretched."
          },
          {
            "date": "30 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Echoes Of Time (Ashhad Asbar) 1-13 600/43 Stretched out well"
          },
          {
            "date": "20 Oct",
            "venue": "BAN",
            "clock": "600m outer sand (-3)",
            "note": "Echoes Of Time (Ashhad Asbar) 41.5 Impressed."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 6,
        "name": "MONEY BAGS",
        "age": "5y b g",
        "pedigree": "Leitir Mor(IRE) - Maleficent",
        "trainer": "Prasanna Kumar",
        "jockey": "P Trevor",
        "wt": "60",
        "al": "",
        "shoes": "A",
        "eq": "CNB-HOOD",
        "rtg": "120 / 120",
        "last5": "1-3-2-1-1-.",
        "tissue": "21/10",
        "rank": 2,
        "verdict": "Last: 02 Jan 27 BAN 1400M 1/8 beaten won at 85/100 off 120, 60kg. 0 days out. HCP 120. Latest work 30 Dec BAN: Money Bags (Rb) 1-6 600 In 37 Good.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1400M Term Race, 1/8 beaten 0 vs MONEY BAGS.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "60",
            "odds": "85/100",
            "winner": "MONEY BAGS"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "60.5",
            "odds": "52/100",
            "winner": "MONEY BAGS"
          },
          {
            "date": "25 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "2",
            "field": "5",
            "beaten": "0.75L",
            "wt": "60",
            "odds": "9/4",
            "winner": "FREDERIKA"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Term Race",
            "pos": "3",
            "field": "7",
            "beaten": "1.75L",
            "wt": "57",
            "odds": "8/10",
            "winner": "RIEKO"
          }
        ],
        "work": [
          {
            "date": "30 Dec",
            "venue": "BAN",
            "clock": "1000m inner sand (-9)",
            "note": "Money Bags (Rb) 1-6 600 In 37 Good."
          },
          {
            "date": "25 Dec",
            "venue": "BAN",
            "clock": "1000m inner sand (-9)",
            "note": "Money Bags (RB) 1-6 600/36.5 Moved on bit"
          },
          {
            "date": "17 Dec",
            "venue": "BAN",
            "clock": "1000m inner sand (-9)",
            "note": "Money Bags (RB) 1-6 600/38 Moved well"
          },
          {
            "date": "17 Nov",
            "venue": "BAN",
            "clock": "1000m inner sand (-8)",
            "note": "Money Bags (RB) 1-7 600/36.5 Worked well"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 8,
        "name": "EFFICACY",
        "age": "5y b g",
        "pedigree": "Top Class(USA) - Organic",
        "trainer": "S S Attaollahi",
        "jockey": "Shreyas Singh",
        "wt": "55",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "111 / 111",
        "last5": "5-6-1-4-2-.",
        "tissue": "33/4",
        "rank": 3,
        "verdict": "Last: 02 Jan 27 BAN 1400M 2/8 beaten 0.75 at 20 off 111, 55kg. 0 days out. HCP 109. Latest work 27 Dec BAN: Efficacy (Shreyas Singh) 1-38 1200 In 1-23.5 1000 In 1-10 600 In 42 Stretched Out Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1400M Term Race, 2/8 beaten 0.75 vs MONEY BAGS.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "2",
            "field": "8",
            "beaten": "0.75L",
            "wt": "55",
            "odds": "20",
            "winner": "MONEY BAGS"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "4",
            "field": "8",
            "beaten": "4L",
            "wt": "55.5",
            "odds": "6",
            "winner": "MONEY BAGS"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "For Horses",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "59.5",
            "odds": "2",
            "winner": "EFFICACY"
          },
          {
            "date": "25 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "6",
            "field": "9",
            "beaten": "4.75L",
            "wt": "54",
            "odds": "",
            "winner": "SHAMROCK"
          }
        ],
        "work": [
          {
            "date": "27 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (-7)",
            "note": "Efficacy (Shreyas Singh) 1-38 1200 In 1-23.5 1000 In 1-10 600 In 42 Stretched Out Well."
          },
          {
            "date": "22 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (-3)",
            "note": "Efficacy (Shreyas Singh) 1-42 1200 In 1-27 1000 In 1-12 600 In 43 Well In Hand."
          },
          {
            "date": "04 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-7)",
            "note": "Efficacy (Shreyas Singh) 1-23 1000 In 1-9 600 In 41.5 An Excellent Display."
          },
          {
            "date": "28 Oct",
            "venue": "BAN",
            "clock": "1400m outer sand (-5)",
            "note": "Efficacy (Shreyas Singh) 1-39.5 1200 In 1-24.5 1000 In 1-10.5 600 In 42 Impressed"
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 7,
        "name": "EMPHATIC",
        "age": "6y dkb m",
        "pedigree": "Excellent Art(GB) - Klipspringer",
        "trainer": "James Mckeown",
        "jockey": "Dario Vargiu",
        "wt": "55",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "91 / 91",
        "last5": "6-3-3-4-7-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 02 Jan 27 BAN 1400M 7/8 beaten 9.5 at 20 off 91, 55kg. 0 days out. HCP 69. Latest work 29 Dec BAN: Emphatic (D Patel) 42.5 Good.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1400M Term Race, 7/8 beaten 9.5 vs MONEY BAGS.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "7",
            "field": "8",
            "beaten": "9.5L",
            "wt": "55",
            "odds": "20",
            "winner": "MONEY BAGS"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "For Horses",
            "pos": "4",
            "field": "4",
            "beaten": "13.25L",
            "wt": "57",
            "odds": "12",
            "winner": "FREDERIKA"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "For Horses",
            "pos": "3",
            "field": "7",
            "beaten": "2.75L",
            "wt": "60",
            "odds": "12",
            "winner": "EFFICACY"
          },
          {
            "date": "25 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "3",
            "field": "11",
            "beaten": "0.75L",
            "wt": "54.5",
            "odds": "10",
            "winner": "GOLD KITE"
          }
        ],
        "work": [
          {
            "date": "29 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Emphatic (D Patel) 42.5 Good."
          },
          {
            "date": "24 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Emphatic (D Patel) 1-12.5 600 In 43 Stretched."
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-3)",
            "note": "Emphatic (D Patel) 1-12 600/41.5 Good"
          },
          {
            "date": "28 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-4)",
            "note": "Emphatic (D Patel) 1-10.5 600 In 42 Good."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 1,
        "name": "ELYSIUM",
        "age": "5y ch m",
        "pedigree": "Win Legend(JPN) - Passion To Perform",
        "trainer": "S S Attaollahi",
        "jockey": "Akshay Kumar",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "99 / 105",
        "last5": "1-3-1-2-5-.",
        "tissue": "24/1",
        "rank": 4,
        "verdict": "Last: 02 Jan 27 BAN 1400M 5/8 beaten 4 at 11/2 off 105, 54.5kg. 0 days out. HCP 95. Latest work 27 Dec BAN: Elysium (Shreyas Singh) 1-20 1000 In 1-6 600 In 38 Worked Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1400M Term Race, 5/8 beaten 4 vs MONEY BAGS.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "5",
            "field": "8",
            "beaten": "4L",
            "wt": "54.5",
            "odds": "11/2",
            "winner": "MONEY BAGS"
          },
          {
            "date": "15 Nov 26",
            "venue": "PUN",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "2",
            "field": "4",
            "beaten": "2.5L",
            "wt": "54.5",
            "odds": "8",
            "winner": "FYNBOS"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1800m",
            "cls": "Term Race",
            "pos": "1",
            "field": "7",
            "beaten": "won",
            "wt": "51",
            "odds": "13/4",
            "winner": "ELYSIUM"
          },
          {
            "date": "22 Aug 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "3",
            "field": "6",
            "beaten": "1.25L",
            "wt": "57",
            "odds": "11/2",
            "winner": "DREAMER"
          }
        ],
        "work": [
          {
            "date": "27 Dec",
            "venue": "BAN",
            "clock": "1200m inner sand (-10)",
            "note": "Elysium (Shreyas Singh) 1-20 1000 In 1-6 600 In 38 Worked Well."
          },
          {
            "date": "14 Dec",
            "venue": "BAN",
            "clock": "1200m inner sand (-8)",
            "note": "Elysium (Trevor Patel) 1-22 1000/1-7, 600/39 Good"
          },
          {
            "date": "14 Nov",
            "venue": "PUN",
            "clock": "1400m inner sand (-5)",
            "note": "Elysium (Kirtish) 1-40 600/42 Easy"
          },
          {
            "date": "07 Nov",
            "venue": "PUN",
            "clock": "1600m inner sand (-15)",
            "note": "Elysium (Akshay Kumar) 1-45 1400 In 1-30 1200 In 1-17 1000 In 1-3 800 In 50 600 In 39 Worked well."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 5,
        "name": "CROWN DRIVE",
        "age": "6y b h",
        "pedigree": "Charmo(FR) - Emeritus",
        "trainer": "B Suresh",
        "jockey": "Vivek G",
        "wt": "53.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "104 / 104",
        "last5": "3-5-2-4-4-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 02 Jan 27 BAN 1400M 4/8 beaten 2.75 at 20 off ?, 53.5kg. 0 days out. HCP 80. Latest work 29 Dec MYS: Crown Drive (RB) 1-24 1000/1.05, 800/51, 600/39, Shaped Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1400M Term Race, 4/8 beaten 2.75 vs MONEY BAGS.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "4",
            "field": "8",
            "beaten": "2.75L",
            "wt": "53.5",
            "odds": "20",
            "winner": "MONEY BAGS"
          },
          {
            "date": "16 Dec 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 1",
            "pos": "4",
            "field": "9",
            "beaten": "2L",
            "wt": "62",
            "odds": "3/2",
            "winner": "RISE AGAIN"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "For Horses",
            "pos": "2",
            "field": "8",
            "beaten": "1.5L",
            "wt": "54",
            "odds": "20",
            "winner": "MONEY BAGS"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Term Race",
            "pos": "5",
            "field": "7",
            "beaten": "4L",
            "wt": "57",
            "odds": "20",
            "winner": "RIEKO"
          }
        ],
        "work": [
          {
            "date": "29 Dec",
            "venue": "MYS",
            "clock": "1200m outer sand (-6)",
            "note": "Crown Drive (RB) 1-24 1000/1.05, 800/51, 600/39, Shaped Well."
          },
          {
            "date": "27 Dec",
            "venue": "MYS",
            "clock": "1000m outer sand (-5)",
            "note": "Crown Drive (Rb) 1-10 800/56, 600/42, Un-Extended."
          },
          {
            "date": "11 Dec",
            "venue": "MYS",
            "clock": "1000m outer sand (Even)",
            "note": "Crown Drive (RB) 1-15 800/1-00, 600/45 Easy throughout"
          },
          {
            "date": "06 Dec",
            "venue": "MYS",
            "clock": "800m outer sand (-7)",
            "note": "Crown Drive (S Kabdhar) 53 600/38, Moved Impressively."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 4,
        "name": "PROMISEOFTHEFUTURE",
        "age": "6y ch g",
        "pedigree": "Speaking Of Which(IRE) - Arlene",
        "trainer": "Irfan Ghatala",
        "jockey": "L Alex Rozario",
        "wt": "53.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "92 / 97",
        "last5": "2-1-5-1-6-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 02 Jan 27 BAN 1400M 6/8 beaten 6 at 15 off 97, 53.5kg. 0 days out. HCP 80. Latest work 08 Dec BAN: Promiseofthefuture (Rozario) 1-25.5 600/44 Good jump",
        "similar": "Nearest trip: 02 Jan 27 BAN 1400M Term Race, 6/8 beaten 6 vs MONEY BAGS.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "6",
            "field": "8",
            "beaten": "6L",
            "wt": "53.5",
            "odds": "15",
            "winner": "MONEY BAGS"
          },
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
        "cloth": 8,
        "draw": 2,
        "name": "RICARDO",
        "age": "7y b h",
        "pedigree": "Dali(USA) - Earl Grey",
        "trainer": "Arjun Mangalorkar",
        "jockey": "Antony Raj S",
        "wt": "53.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "103 / 103",
        "last5": "2-4-3-2-8-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 02 Jan 27 BAN 1400M 8/8 beaten 18 at 20 off 103, 53.5kg. 0 days out. HCP 58. Latest work 12 Dec BAN: Ricardo (Antony Raj) 1-28 1000/1-11.5, 600/42 Good",
        "similar": "Nearest trip: 02 Jan 27 BAN 1400M Term Race, 8/8 beaten 18 vs MONEY BAGS.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "8",
            "field": "8",
            "beaten": "18L",
            "wt": "53.5",
            "odds": "20",
            "winner": "MONEY BAGS"
          },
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
      }
    ]
  },
  {
    "no": 6,
    "official": 85,
    "name": "The C.N. Nataraj Family & Friends Million",
    "class": "Maiden / For Horses 3 Years Old Only (No allowance can be claimed)",
    "dist": "1400m",
    "time": "03:30 PM",
    "purse": "₹1100000",
    "record": "12 Jul 2026 MONEY BAGS 52 Kgs 1:22.36 Secs",
    "shape": "6-runner. Maiden / For Horses 3 Years Old Only (No allowance can be claimed)",
    "similarRace": "IndiaRace: 1. NORTHERN WINDS (3) 2. SURGE QUANTUM (5) 3. LUCKY COMET (2). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win ZAKYNTHOS (6).",
    "irPick": "1. NORTHERN WINDS (3) 2. SURGE QUANTUM (5) 3. LUCKY COMET (2)",
    "ourPick": "ZAKYNTHOS (6)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 1,
        "name": "LEO ROYALE",
        "age": "3y b c",
        "pedigree": "Baratti(GB) - Makram",
        "trainer": "Satish Narredu",
        "jockey": "R N Darshan",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "6-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 02 Jan 27 BAN 1400M 6/6 beaten 32.25 at 40 off ?, 57kg. 0 days out. Latest work 29 Dec BAN: Qualify (Md Tahlib), Leo Royale (Darshan R N), 43.5 They Moved Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1400M Maiden, 6/6 beaten 32.25 vs ZAKYNTHOS.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "6",
            "field": "6",
            "beaten": "32.25L",
            "wt": "57",
            "odds": "40",
            "winner": "ZAKYNTHOS"
          }
        ],
        "work": [
          {
            "date": "29 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Qualify (Md Tahlib), Leo Royale (Darshan R N), 43.5 They Moved Well."
          },
          {
            "date": "22 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-3)",
            "note": "Best Of Us (Ganesh N), Leo Royale (Darshan R N), 1-26.5 1200 To 600 In 42.5 Level Jump And Level."
          },
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (+0)",
            "note": "Leo Royale (M Prabhakaran), Koepka (Darshan R N), 1-29.5 1200 To 600 In 43.5 They Jumped Out Well."
          },
          {
            "date": "09 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (+0)",
            "note": "Surge Stella (Md Tahlib), Leo Royale (Darshan R N), 45.5 They Level."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 2,
        "name": "LUCKY COMET",
        "age": "3y dkb c",
        "pedigree": "Top Class(USA) - Lucy In The Sky",
        "trainer": "S S Attaollahi",
        "jockey": "P Trevor",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "4-.",
        "tissue": "24/1",
        "rank": 4,
        "verdict": "Last: 02 Jan 27 BAN 1400M 4/6 beaten 14.5 at 12 off ?, 57kg. 0 days out. HCP -4. Latest work 29 Dec BAN: Lucky Comet (Trevor Patel), Raw Justice (Saqlain S), 1-28.5 1000 In 1-14 600 In 44 Former 1 Lengths Ahead.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1400M Maiden, 4/6 beaten 14.5 vs ZAKYNTHOS.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "4",
            "field": "6",
            "beaten": "14.5L",
            "wt": "57",
            "odds": "12",
            "winner": "ZAKYNTHOS"
          }
        ],
        "work": [
          {
            "date": "29 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Lucky Comet (Trevor Patel), Raw Justice (Saqlain S), 1-28.5 1000 In 1-14 600 In 44 Former 1 Lengths Ahead."
          },
          {
            "date": "22 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-6)",
            "note": "Tidal Vision (Shreyas Singh), Lucky Comet (Saqlain S), 1-24 1200 To 600 In 42.5 Level Jump And Former 6 Lengths Ahead."
          },
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (-2)",
            "note": "Noble Knight (Akshay Kumar), Lucky Comet (Shreyas Singh), Tidal Vision (Trevor Patel), 1-28 1200 To 600 In 46 All Level Jump And 2 & 3 Lengths Seperated Them."
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (+0)",
            "note": "Tidal Vision (Shreyas Singh), Lucky Comet (Trevor Patel), 1-15.5 600/45 Former 4 lengths ahead"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 5,
        "name": "NORTHERN WINDS",
        "age": "3y ch c",
        "pedigree": "Leitir Mor(IRE) - Ice Glacier",
        "trainer": "Prasanna Kumar",
        "jockey": "A Sandesh",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "3-.",
        "tissue": "17/1",
        "rank": 3,
        "verdict": "Last: 02 Jan 27 BAN 1400M 3/6 beaten 10.25 at 85/100 off ?, 57kg. 0 days out. HCP 6. Latest work 30 Dec BAN: Northern Winds (Chethan Kalay) 1-27 1000 In 1-10.5 600 In 41.5 Impressed.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1400M Maiden, 3/6 beaten 10.25 vs ZAKYNTHOS.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "3",
            "field": "6",
            "beaten": "10.25L",
            "wt": "57",
            "odds": "85/100",
            "winner": "ZAKYNTHOS"
          }
        ],
        "work": [
          {
            "date": "30 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-3)",
            "note": "Northern Winds (Chethan Kalay) 1-27 1000 In 1-10.5 600 In 41.5 Impressed."
          },
          {
            "date": "24 Dec",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-6)",
            "note": "Northern Winds (Chethan Kalay), Zakynthos (Rb), 1-39 1400 To 600 In 58 They Jumped Out Well."
          },
          {
            "date": "17 Dec",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-2)",
            "note": "Northern Winds (Chethan Kalay), Espumita (Trevor Patel), 1-42.5 600/1-0 Level jump and former 2 lengths ahead"
          },
          {
            "date": "11 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (+0)",
            "note": "Northern Winds (Chethan Kalay), Noble Legend (Trevor Patel), 1-15.5 600/43 They moved together"
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 4,
        "name": "RAW JUSTICE",
        "age": "3y b c",
        "pedigree": "Western Aristocrat(USA) - Esteva",
        "trainer": "S S Attaollahi",
        "jockey": "S Saqlain",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "3-5-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 02 Jan 27 BAN 1400M 5/6 beaten 17.25 at 20 off ?, 57kg. 0 days out. HCP -10. Latest work 29 Dec BAN: Lucky Comet (Trevor Patel), Raw Justice (Saqlain S), 1-28.5 1000 In 1-14 600 In 44 Former 1 Lengths Ahead.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1400M Maiden, 5/6 beaten 17.25 vs ZAKYNTHOS.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "5",
            "field": "6",
            "beaten": "17.25L",
            "wt": "57",
            "odds": "20",
            "winner": "ZAKYNTHOS"
          },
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
            "date": "29 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Lucky Comet (Trevor Patel), Raw Justice (Saqlain S), 1-28.5 1000 In 1-14 600 In 44 Former 1 Lengths Ahead."
          },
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
        "draw": 6,
        "name": "SURGE QUANTUM",
        "age": "3y ch c",
        "pedigree": "Baratti(GB) - Allagar(IRE)",
        "trainer": "Rajesh Narredu",
        "jockey": "Suraj Narredu",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "0 / 0",
        "last5": "2-.",
        "tissue": "1/1",
        "rank": 2,
        "verdict": "Last: 02 Jan 27 BAN 1400M 2/6 beaten 1 at 5/2 off ?, 57kg. 0 days out. HCP 28. Latest work 29 Dec BAN: Surge Quantum (Suraj Narredu) 1-28.5 1000 In 1-12..5 600 In 42.5 Impressed.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1400M Maiden, 2/6 beaten 1 vs ZAKYNTHOS.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "2",
            "field": "6",
            "beaten": "1L",
            "wt": "57",
            "odds": "5/2",
            "winner": "ZAKYNTHOS"
          }
        ],
        "work": [
          {
            "date": "29 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Surge Quantum (Suraj Narredu) 1-28.5 1000 In 1-12..5 600 In 42.5 Impressed."
          },
          {
            "date": "22 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Surge Quantum (Suraj Narredu), Glorious Strides (M Prabhakaran), 1-29 1000 In 1-13.5 600 In 44 Former Started 4 Lengths Behind And Finished 5 Lengths Ahead."
          },
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Surge Quantum (Suraj Narredu), Surge Starlight (Vishal Shivhare), 1-13.5 600 In 42.5 They Moved Well."
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (+1)",
            "note": "Surge Quantum (Suraj Narredu), Dowsing (Md Tahlib), 1-16 600/44 Former 6 lengths infront"
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 3,
        "name": "ZAKYNTHOS",
        "age": "3y b c",
        "pedigree": "Dali(USA) - Amazing Blaze",
        "trainer": "Prasanna Kumar",
        "jockey": "Akshay Kumar",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 0",
        "last5": "1-.",
        "tissue": "5/8",
        "rank": 1,
        "verdict": "Last: 02 Jan 27 BAN 1400M 1/6 beaten won at 9 off ?, 57kg. 0 days out. HCP 30. Latest work 30 Dec BAN: Zakynthos (Akshay Kumar), Knotty Tale (B Harish), 1-25 1000 In 1-10 600 In 42.5 Former 6 Lengths Ahead.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1400M Maiden, 1/6 beaten 0 vs ZAKYNTHOS.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "57",
            "odds": "9",
            "winner": "ZAKYNTHOS"
          }
        ],
        "work": [
          {
            "date": "30 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-5)",
            "note": "Zakynthos (Akshay Kumar), Knotty Tale (B Harish), 1-25 1000 In 1-10 600 In 42.5 Former 6 Lengths Ahead."
          },
          {
            "date": "29 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (+0)",
            "note": "Zakynthos (Rb), Knotty Tale (B Harish), 45.5 Former Better."
          },
          {
            "date": "24 Dec",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-6)",
            "note": "Northern Winds (Chethan Kalay), Zakynthos (Rb), 1-39 1400 To 600 In 58 They Jumped Out Well."
          },
          {
            "date": "17 Dec",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-3)",
            "note": "Noble Legend (Trevor Patel), Zakynthos (Akshay Kumar), 1-42 600/1-2 They jumped out well"
          }
        ]
      }
    ]
  },
  {
    "no": 7,
    "official": 86,
    "name": "The Zavaray S. Poonawalla Bangalore Oaks (Gr.2)",
    "class": "Term Race / For 4 year old Fillies (No allowance can be claimed)",
    "dist": "2400m",
    "time": "04:00 PM",
    "purse": "₹4950000",
    "record": "26 Jan 2024 JAMARI 55.5 Kgs 2:28.20 Secs",
    "shape": "6-runner. Term Race / For 4 year old Fillies (No allowance can be claimed)",
    "similarRace": "IndiaRace: 1. MOONVEIL (4) 2. MYRINA (5) 3. YARRA YARRA (6). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win YARRA YARRA (6).",
    "irPick": "1. MOONVEIL (4) 2. MYRINA (5) 3. YARRA YARRA (6)",
    "ourPick": "YARRA YARRA (6)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 3,
        "name": "ESTELLE",
        "age": "4y b f",
        "pedigree": "Top Class(USA) - Immortal Story",
        "trainer": "Arjun Mangalorkar",
        "jockey": "A Sandesh",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "HOOD-TS-CNB",
        "rtg": "34 / 34",
        "last5": "8-1-2-4-6-.",
        "tissue": "24/1",
        "rank": 4,
        "verdict": "Last: 02 Jan 27 BAN 2400M 6/6 beaten 28.5 at 20 off 34, 57kg. 0 days out. HCP 34. Latest work 26 Dec BAN: Estelle (Saqlain S) 1-57 1400 In 1-41 1200 In 1-27.5 1000 In 1-14 600 In 45.5 Stretched Out Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 2400M Term Race, 6/6 beaten 28.5 vs MOONVEIL.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "2400m",
            "cls": "Term Race",
            "pos": "6",
            "field": "6",
            "beaten": "28.5L",
            "wt": "57",
            "odds": "20",
            "winner": "MOONVEIL"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1800m",
            "cls": "Class 4",
            "pos": "4",
            "field": "12",
            "beaten": "2L",
            "wt": "57",
            "odds": "20",
            "winner": "ASTRAEUS"
          },
          {
            "date": "15 Oct 26",
            "venue": "MYS",
            "dist": "2000m",
            "cls": "Class 4",
            "pos": "2",
            "field": "12",
            "beaten": "1.75L",
            "wt": "58.5",
            "odds": "4",
            "winner": "RENOIR"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 5",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "62.5",
            "odds": "6",
            "winner": "ESTELLE"
          }
        ],
        "work": [
          {
            "date": "26 Dec",
            "venue": "BAN",
            "clock": "1600m outer sand (-3)",
            "note": "Estelle (Saqlain S) 1-57 1400 In 1-41 1200 In 1-27.5 1000 In 1-14 600 In 45.5 Stretched Out Well."
          },
          {
            "date": "05 Dec",
            "venue": "BAN",
            "clock": "1600m outer sand (-3)",
            "note": "Estelle (Aleemuddin) 1-56.5 1400 In 1-40.5 1200 In 1-26 1000 In 1-12 600 In 44 Worked Well."
          },
          {
            "date": "28 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (-4)",
            "note": "Estelle (Antony Raj) 1-41 1200 In 1-27 1000 In 1-13 600 In 44 Extended."
          },
          {
            "date": "21 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (-3)",
            "note": "Estelle (Aleemuddin) 1-42 1200/1-27, 1000/1-12.5, 600/43.5 One to note"
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 4,
        "name": "FINE SILVER",
        "age": "4y gr f",
        "pedigree": "Phoenix Tower(USA) - Excellent Queen",
        "trainer": "Darius Byramji",
        "jockey": "Akshay Kumar",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "HD-TS-RBB",
        "rtg": "40 / 40",
        "last5": "2-3-1-5-4-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 02 Jan 27 BAN 2400M 4/6 beaten 7 at 15 off 40, 57kg. 0 days out. HCP 20. Latest work 26 Dec BAN: Fine Silver (A R Pradeep) 1-29 1000 In 1-14.5 600 In 45.5 Pushed.",
        "similar": "Nearest trip: 02 Jan 27 BAN 2400M Term Race, 4/6 beaten 7 vs MOONVEIL.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "2400m",
            "cls": "Term Race",
            "pos": "4",
            "field": "6",
            "beaten": "7L",
            "wt": "57",
            "odds": "15",
            "winner": "MOONVEIL"
          },
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "5",
            "field": "5",
            "beaten": "8.25L",
            "wt": "57",
            "odds": "20",
            "winner": "MAHOGANY"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "1",
            "field": "12",
            "beaten": "won",
            "wt": "55.5",
            "odds": "4",
            "winner": "FINE SILVER"
          },
          {
            "date": "03 Sep 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "3",
            "field": "12",
            "beaten": "4.5L",
            "wt": "59.5",
            "odds": "42/100",
            "winner": "LORDS GRACE"
          }
        ],
        "work": [
          {
            "date": "26 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Fine Silver (A R Pradeep) 1-29 1000 In 1-14.5 600 In 45.5 Pushed."
          },
          {
            "date": "19 Dec",
            "venue": "BAN",
            "clock": "1600m outer sand (Even)",
            "note": "Fine Silver (A R Pradeep) 2-0 1400 In 1-43 1200 In 1-28.5 1000 In 1-14 600 In 45.5 Moved Well."
          },
          {
            "date": "12 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (-2)",
            "note": "Fine Silver (A R Pradeep) 1-42.5 1200/1-26.5, 1000/1-13, 600/44.5 Moved on the bit"
          },
          {
            "date": "21 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-1)",
            "note": "Fine Silver (A R Pradeep) 1-28.5 1000/1-13, 600/44 Well in hand"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 5,
        "name": "MAJESTIC LEGACY",
        "age": "4y b f",
        "pedigree": "Plumatic(GB) - Immortality",
        "trainer": "Arjun Mangalorkar",
        "jockey": "Antony Raj S",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-HOOD",
        "rtg": "38 / 40",
        "last5": "8-4-1-2-3-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 02 Jan 27 BAN 2400M 3/6 beaten 7 at 17/4 off 40, 57kg. 0 days out. HCP 20. Latest work 05 Dec BAN: Majestic Legacy (Aleemuddin) 1-13.5 600 In 43 Stretched.",
        "similar": "Nearest trip: 02 Jan 27 BAN 2400M Term Race, 3/6 beaten 7 vs MOONVEIL.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "2400m",
            "cls": "Term Race",
            "pos": "3",
            "field": "6",
            "beaten": "7L",
            "wt": "57",
            "odds": "17/4",
            "winner": "MOONVEIL"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1800m",
            "cls": "Class 4",
            "pos": "2",
            "field": "12",
            "beaten": "0.75L",
            "wt": "59",
            "odds": "5/2",
            "winner": "ASTRAEUS"
          },
          {
            "date": "30 Aug 26",
            "venue": "HYD",
            "dist": "1800m",
            "cls": "Maiden",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "54.5",
            "odds": "10",
            "winner": "MAJESTIC LEGACY"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "4",
            "field": "7",
            "beaten": "7.25L",
            "wt": "54.5",
            "odds": "10",
            "winner": "ROYAL LEGACY"
          }
        ],
        "work": [
          {
            "date": "05 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Majestic Legacy (Aleemuddin) 1-13.5 600 In 43 Stretched."
          },
          {
            "date": "28 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (-2)",
            "note": "Majestic Legacy (Antony Raj) 1-43 1200 In 1-28 1000 In 1-13 600 In 44 Stretched Out Well."
          },
          {
            "date": "13 Nov",
            "venue": "BAN",
            "clock": "1400m mock race (-17)",
            "note": "Mayne Magic (P P Dhebe), Majestic Legacy (Aleemuddin), Pearl Star (J H Arul), Srivalli (B L Paswan), Jailer (Shreyas Singh), Ladyness (A R Pradeep), 1-27.70 Won by: 1 1/4, 7 3/4, 1 1/2 & lnk, 1st named caught the eye ladyness planted and after jump."
          },
          {
            "date": "18 Aug",
            "venue": "BAN",
            "clock": "1200m outer sand (Even)",
            "note": "Majestic Legacy (Antony Raj) 1-30 1000 In 1-15 600 In 44 Moved Well."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 2,
        "name": "MOONVEIL",
        "age": "4y dkb f",
        "pedigree": "Sanus Per Aquam(IRE) - Electra",
        "trainer": "S S Attaollahi",
        "jockey": "P Trevor",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "68 / 68",
        "last5": "4-1-2-2-1-.",
        "tissue": "27/10",
        "rank": 2,
        "verdict": "Last: 02 Jan 27 BAN 2400M 1/6 beaten won at EVEN off 68, 57kg. 0 days out. HCP 68. Latest work 24 Dec BAN: Moonveil (Trevor Patel) 1-56 1400 In 1-40.5 1200 In 1-26 1000 In 1-12.5 600 In 43 Stretched In The Last Part.",
        "similar": "Nearest trip: 02 Jan 27 BAN 2400M Term Race, 1/6 beaten 0 vs MOONVEIL.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "2400m",
            "cls": "Term Race",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "57",
            "odds": "EVEN",
            "winner": "MOONVEIL"
          },
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "2",
            "field": "5",
            "beaten": "3L",
            "wt": "57",
            "odds": "9/4",
            "winner": "MAHOGANY"
          },
          {
            "date": "04 Oct 26",
            "venue": "HYD",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "2",
            "field": "14",
            "beaten": "2L",
            "wt": "54.5",
            "odds": "7",
            "winner": "BUDDY"
          },
          {
            "date": "30 Aug 26",
            "venue": "HYD",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "56",
            "odds": "2",
            "winner": "MOONVEIL"
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "BAN",
            "clock": "1600m outer sand (-4)",
            "note": "Moonveil (Trevor Patel) 1-56 1400 In 1-40.5 1200 In 1-26 1000 In 1-12.5 600 In 43 Stretched In The Last Part."
          },
          {
            "date": "14 Dec",
            "venue": "BAN",
            "clock": "1600m outer sand (-2)",
            "note": "Moonveil (Trevor Patel) 1-58 1400/1-42, 1200/1-27.5, 1000/1-13, 600/44 Moved well"
          },
          {
            "date": "19 Nov",
            "venue": "BAN",
            "clock": "1600m outer sand (-4)",
            "note": "Moonveil (Trevor Patel) 1-56 1400 In 1-38.5 1200 In 1-23.5 1000 In 1-10 600 In 42.5 Stretched Out Well."
          },
          {
            "date": "13 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (-3)",
            "note": "Moonveil (Trevor Patel) 1-42 1200 In 1-27 1000 In 1-14 600 In 44 Stretched out well."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 6,
        "name": "MYRINA",
        "age": "4y ch f",
        "pedigree": "Deauville(IRE) - Myrtlewood",
        "trainer": "P Shroff",
        "jockey": "Vivek G",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "36 / 36",
        "last5": "7-12-1-7-5-.",
        "tissue": "9/2",
        "rank": 3,
        "verdict": "Last: 02 Jan 27 BAN 2400M 5/6 beaten 8.5 at 7 off ?, 57kg. 0 days out. HCP 64. Latest work 25 Dec BAN: Myrina (Shreyas Singh) 1-41 1200/1-26, 1000/1-12, 600/45 Well in hand",
        "similar": "Nearest trip: 02 Jan 27 BAN 2400M Term Race, 5/6 beaten 8.5 vs MOONVEIL.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "2400m",
            "cls": "Term Race",
            "pos": "5",
            "field": "6",
            "beaten": "8.5L",
            "wt": "57",
            "odds": "7",
            "winner": "MOONVEIL"
          },
          {
            "date": "06 Dec 26",
            "venue": "HYD",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "7",
            "field": "9",
            "beaten": "6.5L",
            "wt": "57",
            "odds": "10",
            "winner": "LOVE ALL"
          },
          {
            "date": "31 Oct 26",
            "venue": "PUN",
            "dist": "1400m",
            "cls": "Maiden",
            "pos": "1",
            "field": "14",
            "beaten": "won",
            "wt": "54.5",
            "odds": "10",
            "winner": "MYRINA"
          },
          {
            "date": "02 Oct 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "12",
            "field": "13",
            "beaten": "17L",
            "wt": "50.5",
            "odds": "10",
            "winner": "GIANT GOLD"
          }
        ],
        "work": [
          {
            "date": "25 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (-4)",
            "note": "Myrina (Shreyas Singh) 1-41 1200/1-26, 1000/1-12, 600/45 Well in hand"
          },
          {
            "date": "01 Dec",
            "venue": "BAN",
            "clock": "1400m outer sand (-5)",
            "note": "Myrina (Shreyas Singh), Zayyan (Aleemuddin), 1-40 1200 In 1-25 1000 In 1-10.5 600 In 42.5 Former Started 3 Lengths Behind And Finished Level."
          },
          {
            "date": "27 Nov",
            "venue": "BAN",
            "clock": "1600m outer sand (-2)",
            "note": "Myrina (Shreyas Singh), Zuniga (G.Vivek), 1-57.5 1400 In 1-39.5 1200 In 1-25 1000 In 1-11.5 600 In 43.5 Latter Started 3 Lengths Behind And Finished Level."
          },
          {
            "date": "19 Nov",
            "venue": "BAN",
            "clock": "1400m outer sand (Even)",
            "note": "Myrina (Shreyas Singh), Zuniga (G.Vivek), 1-45 1200 In 1-29.5 1000 In 1-14.5 600 In 45 Former 3 Lengths Ahead."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 1,
        "name": "YARRA YARRA",
        "age": "4y b f",
        "pedigree": "Win Legend(JPN) - Stimulate",
        "trainer": "Arjun Mangalorkar",
        "jockey": "Dario Vargiu",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "42 / 42",
        "last5": "3-3-11-6-2-.",
        "tissue": "3/8",
        "rank": 1,
        "verdict": "Last: 02 Jan 27 BAN 2400M 2/6 beaten 5 at 12 off ?, 57kg. 0 days out. HCP 78. Latest work 25 Dec BAN: Yarra Yarra (Antony Raj) 1-54 1400/1-39, 1200/1-24.5, 1000/1-10, 600/42.5 Stretched out well",
        "similar": "Nearest trip: 02 Jan 27 BAN 2400M Term Race, 2/6 beaten 5 vs MOONVEIL.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "2400m",
            "cls": "Term Race",
            "pos": "2",
            "field": "6",
            "beaten": "5L",
            "wt": "57",
            "odds": "12",
            "winner": "MOONVEIL"
          },
          {
            "date": "06 Dec 26",
            "venue": "HYD",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "6",
            "field": "9",
            "beaten": "5.75L",
            "wt": "57",
            "odds": "20",
            "winner": "LOVE ALL"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "11",
            "field": "11",
            "beaten": "23.5L",
            "wt": "54.5",
            "odds": "15",
            "winner": "ROYAL LEGACY"
          },
          {
            "date": "18 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "3",
            "field": "6",
            "beaten": "2L",
            "wt": "56",
            "odds": "20",
            "winner": "ROYAL LEGACY"
          }
        ],
        "work": [
          {
            "date": "25 Dec",
            "venue": "BAN",
            "clock": "1600m outer sand (-6)",
            "note": "Yarra Yarra (Antony Raj) 1-54 1400/1-39, 1200/1-24.5, 1000/1-10, 600/42.5 Stretched out well"
          },
          {
            "date": "28 Nov",
            "venue": "BAN",
            "clock": "1600m outer sand (-4)",
            "note": "Yarra Yarra (Antony Raj) 1-56 1400 In 1-41 1200 In 1-26 1000 In 1-11.5 600 In 42.5 Worked Well."
          },
          {
            "date": "16 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-6)",
            "note": "Yarra Yarra (Aleemuddin) 1-24 1000/1-10 600/42.5 In Fine Display."
          },
          {
            "date": "22 Oct",
            "venue": "BAN",
            "clock": "600m outer sand (+0)",
            "note": "Yarra Yarra (Antony Raj) 45.5 Freely."
          }
        ]
      }
    ]
  },
  {
    "no": 8,
    "official": 87,
    "name": "The Hemavati Plate",
    "class": "Class 2 / Horses Rated 60 To 85",
    "dist": "1200m",
    "time": "04:30 PM",
    "purse": "₹700000",
    "record": "30 Nov 2018 MAURITANIA 59.5 Kgs 1:09.94 Secs",
    "shape": "12-runner. Class 2 / Horses Rated 60 To 85",
    "similarRace": "IndiaRace: 1. BORN TO RISE (6) 2. JERSEY KING (2) 3. PERFECT ATTITUDE (9). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win VALIANT STREAM (1).",
    "irPick": "1. BORN TO RISE (6) 2. JERSEY KING (2) 3. PERFECT ATTITUDE (9)",
    "ourPick": "VALIANT STREAM (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 8,
        "name": "VALIANT STREAM",
        "age": "5y b c",
        "pedigree": "Fiero(JPN) - Tigris",
        "trainer": "S S Attaollahi",
        "jockey": "Akshay Kumar",
        "wt": "60.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "79 / 81",
        "last5": "3-1-1-2-3-.",
        "tissue": "1/1",
        "rank": 1,
        "verdict": "Last: 02 Jan 27 BAN 1200M 3/12 beaten 0 at 8 off 81, 60.5kg. 0 days out. HCP 92. Latest work 25 Nov BAN: Valiant Stream (Shreyas S) 1-24 1000/1-10 600/44 Impressed.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1200M Class 2, 3/12 beaten 0 vs FELISA.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "3",
            "field": "12",
            "beaten": "0L",
            "wt": "60.5",
            "odds": "8",
            "winner": "FELISA"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "2",
            "field": "8",
            "beaten": "0L",
            "wt": "60",
            "odds": "10",
            "winner": "GLORIOUSNESS"
          },
          {
            "date": "11 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "1",
            "field": "12",
            "beaten": "won",
            "wt": "55",
            "odds": "7/10",
            "winner": "VALIANT STREAM"
          },
          {
            "date": "26 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "1",
            "field": "10",
            "beaten": "won",
            "wt": "60",
            "odds": "Even",
            "winner": "VALIANT STREAM"
          }
        ],
        "work": [
          {
            "date": "25 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-6)",
            "note": "Valiant Stream (Shreyas S) 1-24 1000/1-10 600/44 Impressed."
          },
          {
            "date": "12 Nov",
            "venue": "BAN",
            "clock": "1000m inner sand (-10)",
            "note": "Valiant Stream (Trevor Patel) 1-5 600 In 38 Impressed."
          },
          {
            "date": "28 Oct",
            "venue": "BAN",
            "clock": "1200m outer sand (-6)",
            "note": "Valiant Stream (Akshay Kumar) 1-23.5 1000 In 1-10 600 In 44 Moved Well"
          },
          {
            "date": "26 Oct",
            "venue": "BAN",
            "clock": "600m outer sand (+0)",
            "note": "Valiant Stream (Shreyas Singh) 45.5 Handy."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 4,
        "name": "JERSEY KING",
        "age": "6y b h",
        "pedigree": "Surfrider(IRE) - Melinda",
        "trainer": "S Dominic",
        "jockey": "Mohd Talib",
        "wt": "57.5",
        "al": "3.5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "75 / 75",
        "last5": "5-1-2-6-5-.",
        "tissue": "49/10",
        "rank": 2,
        "verdict": "Last: 02 Jan 27 BAN 1200M 5/12 beaten 3.25 at 20 off 75, 57.5kg. 0 days out. 3.5kg claim. HCP 81. Latest work 29 Dec BAN: Fire Of Love (Trevor Patel), Jersey King (Tousif Khan), 1-30 1000 In 1-13.5 600 In 43, They Moved Together.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1200M Class 2, 5/12 beaten 3.25 vs FELISA.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "5",
            "field": "12",
            "beaten": "3.25L",
            "wt": "57.5",
            "odds": "20",
            "winner": "FELISA"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "6",
            "field": "8",
            "beaten": "6.5L",
            "wt": "58",
            "odds": "10",
            "winner": "GLORIOUSNESS"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "2",
            "field": "9",
            "beaten": "0.5L",
            "wt": "58.5",
            "odds": "13/4",
            "winner": "IRISH COFFEE"
          },
          {
            "date": "11 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "60",
            "odds": "85/100",
            "winner": "JERSEY KING"
          }
        ],
        "work": [
          {
            "date": "29 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (Even)",
            "note": "Fire Of Love (Trevor Patel), Jersey King (Tousif Khan), 1-30 1000 In 1-13.5 600 In 43, They Moved Together."
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-5)",
            "note": "Jersey King (M Noornabi) 1-25 1000/1-9.5, 600/43 Stretched out well"
          },
          {
            "date": "10 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (-7)",
            "note": "Jersey King (M Noornabi), Monstera (Rozario), 1-22.5 1200 To 600 In 42 Level Jump And Former 8 Lengths Ahead."
          },
          {
            "date": "05 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-3)",
            "note": "Jersey King (M Noornabi) 1-27 1000 In 1-10.5 600 In 40.5 Impressed"
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 7,
        "name": "VIBRANT QUEEN",
        "age": "5y dkb m",
        "pedigree": "Sanus Per Aquam(IRE) - Caprile",
        "trainer": "Neil B Devaney",
        "jockey": "S Saqlain",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-RBB",
        "rtg": "71 / 75",
        "last5": "9-1-2-2-9-.",
        "tissue": "187/10",
        "rank": 6,
        "verdict": "Last: 02 Jan 27 BAN 1200M 9/12 beaten 5.5 at 12 off 75, 57.5kg. 0 days out. HCP 69. Latest work 29 Dec BAN: Careless Whisper (J H Arul), Vibrant Queen (Saqlain S), 1-22 1200 To 600 In 40 They Jumped Out Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1200M Class 2, 9/12 beaten 5.5 vs FELISA.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "9",
            "field": "12",
            "beaten": "5.5L",
            "wt": "57.5",
            "odds": "12",
            "winner": "FELISA"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "2",
            "field": "16",
            "beaten": "0.75L",
            "wt": "56",
            "odds": "10",
            "winner": "FLIGHT ON"
          },
          {
            "date": "16 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "2",
            "field": "9",
            "beaten": "1.25L",
            "wt": "55",
            "odds": "19/10",
            "winner": "GRIZZLY"
          },
          {
            "date": "30 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "1",
            "field": "12",
            "beaten": "won",
            "wt": "58.5",
            "odds": "5/2",
            "winner": "VIBRANT QUEEN"
          }
        ],
        "work": [
          {
            "date": "29 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (-8)",
            "note": "Careless Whisper (J H Arul), Vibrant Queen (Saqlain S), 1-22 1200 To 600 In 40 They Jumped Out Well."
          },
          {
            "date": "23 Sep",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-8)",
            "note": "Vibrant Queen (Chethan Kalay), Agera (Anish Anamo Hangal), 1-22 1200 To 600 In 43 Level Jump And Former 3 Lengths Ahead."
          },
          {
            "date": "16 Apr",
            "venue": "BAN",
            "clock": "1400m gate practice (-9)",
            "note": "Vibrant Queen (L.A. Rozario) 1-35.5 From 1400 to 600 in 52 Good jump."
          },
          {
            "date": "07 Apr",
            "venue": "BAN",
            "clock": "1200m gate practice (-5)",
            "note": "Emeraldo (Anish Anamo H), Vibrant Queen (L.A.Rozario), 1-24.5 From 1200/600 in 42.5 level jump and Former finished 5 length ahead."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 5,
        "name": "GLORIOUSNESS",
        "age": "5y b f",
        "pedigree": "Sanus Per Aquam(IRE) - Treasure Quest",
        "trainer": "Satish Narredu",
        "jockey": "Vishwa V",
        "wt": "57",
        "al": "5",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "67 / 74",
        "last5": "2-1-11-1-11-.",
        "tissue": "109/10",
        "rank": 4,
        "verdict": "Last: 02 Jan 27 BAN 1200M 11/12 beaten 7 at 20 off 74, 57kg. 0 days out. 5kg claim. HCP 74. Latest work 27 Sep BAN: Gloriousness (Suraj Narredu) 39.5 Moved Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1200M Class 2, 11/12 beaten 7 vs FELISA.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "11",
            "field": "12",
            "beaten": "7L",
            "wt": "57",
            "odds": "20",
            "winner": "FELISA"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "54",
            "odds": "40",
            "winner": "GLORIOUSNESS"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "11",
            "field": "16",
            "beaten": "14.75L",
            "wt": "54",
            "odds": "20",
            "winner": "FLIGHT ON"
          },
          {
            "date": "15 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "1",
            "field": "12",
            "beaten": "won",
            "wt": "59",
            "odds": "11/10",
            "winner": "GLORIOUSNESS"
          }
        ],
        "work": [
          {
            "date": "27 Sep",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Gloriousness (Suraj Narredu) 39.5 Moved Well."
          },
          {
            "date": "30 Jun",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Gloriousness (Suraj Narredu) 39.5 Moved Well."
          },
          {
            "date": "27 Apr",
            "venue": "BAN",
            "clock": "1000m inner sand (-5)",
            "note": "Gloriousness (Suraj Narredu) 1-10 600/40 Good."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 12,
        "name": "POWER OF BEAUTY",
        "age": "6y b g",
        "pedigree": "Saamidd(GB) - Rosella",
        "trainer": "K Pradeep Annaiah",
        "jockey": "Arul J H",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "75 / 73",
        "last5": "5-2-9-4-8-.",
        "tissue": "83/4",
        "rank": 7,
        "verdict": "Last: 02 Jan 27 BAN 1200M 8/12 beaten 4.25 at 20 off 73, 56.5kg. 0 days out. HCP 68. Latest work 29 Dec BAN: Power Of Beauty (J H Arul) 1-29.5 1000 In 1-14 600 In 43.5 Moved On The Bit.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1200M Class 2, 8/12 beaten 4.25 vs FELISA.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "8",
            "field": "12",
            "beaten": "4.25L",
            "wt": "56.5",
            "odds": "20",
            "winner": "FELISA"
          },
          {
            "date": "28 Nov 26",
            "venue": "BAN",
            "dist": "1500m",
            "cls": "Class 2",
            "pos": "4",
            "field": "5",
            "beaten": "18.75L",
            "wt": "57.5",
            "odds": "25",
            "winner": "REFINED AGGRESSION"
          },
          {
            "date": "15 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "9",
            "field": "10",
            "beaten": "10.75L",
            "wt": "58.5",
            "odds": "45/100",
            "winner": "SASSY SARAH"
          },
          {
            "date": "17 Sep 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "2",
            "field": "12",
            "beaten": "3.75L",
            "wt": "57",
            "odds": "10",
            "winner": "GACHCHHATU"
          }
        ],
        "work": [
          {
            "date": "29 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (+0)",
            "note": "Power Of Beauty (J H Arul) 1-29.5 1000 In 1-14 600 In 43.5 Moved On The Bit."
          },
          {
            "date": "26 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (-3)",
            "note": "Power Of Beauty (Anish Anamo Hangal) 42 Note."
          },
          {
            "date": "19 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Power Of Beauty (Anish Anamo Hangal) 1-12.5 600 In 40.5 Impressed."
          },
          {
            "date": "15 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (Even)",
            "note": "Power Of Beauty (Anish Anamo Hangal) 45 Handy."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 6,
        "name": "BORN TO RISE",
        "age": "4y b g",
        "pedigree": "Plumatic(GB) - Winds Of Fortune",
        "trainer": "Satish Narredu",
        "jockey": "Suraj Narredu",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "57 / 72",
        "last5": "5-1-1-1-2-.",
        "tissue": "109/10",
        "rank": 5,
        "verdict": "Last: 02 Jan 27 BAN 1200M 2/12 beaten 0 at 65/100 off 72, 56kg. 0 days out. HCP 74. Latest work 29 Dec BAN: Born To Rise (Suraj Narredu) 41.5 Moved Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1200M Class 2, 2/12 beaten 0 vs FELISA.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "2",
            "field": "12",
            "beaten": "0L",
            "wt": "56",
            "odds": "65/100",
            "winner": "FELISA"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 3",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "60",
            "odds": "70/100",
            "winner": "BORN TO RISE"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "61.5",
            "odds": "35/100",
            "winner": "BORN TO RISE"
          },
          {
            "date": "11 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Term Race",
            "pos": "0",
            "field": "5",
            "beaten": "0L",
            "wt": "54",
            "odds": "",
            "winner": "STORM MAJESTY"
          }
        ],
        "work": [
          {
            "date": "29 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (-3)",
            "note": "Born To Rise (Suraj Narredu) 41.5 Moved Well."
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-6)",
            "note": "Born To Rise (Suraj Narredu) 1-8.5 600 in 41.5 Caught the eye."
          },
          {
            "date": "01 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-3)",
            "note": "Born To Rise (Suraj Narredu) 1-12 600 In 43 Moved On The Bit."
          },
          {
            "date": "24 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Born To Rise (Darshan R N) 44 Freely"
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 11,
        "name": "DON CARLOS",
        "age": "6y ch h",
        "pedigree": "Cougar Mountain(IRE) - Renee",
        "trainer": "Faraz Arshad",
        "jockey": "R Rayan Ahmed",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "74 / 72",
        "last5": "8-4-6-8-10-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 02 Jan 27 BAN 1200M 10/12 beaten 6.25 at 20 off 72, 56kg. 0 days out. HCP 62. Latest work 28 Dec BAN: Magnus (Rayan Ahmed), Don Carlos (Tousif Khan), 1-14 600 In 46 They Were Handy And Level.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1200M Class 2, 10/12 beaten 6.25 vs FELISA.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "10",
            "field": "12",
            "beaten": "6.25L",
            "wt": "56",
            "odds": "20",
            "winner": "FELISA"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "8",
            "field": "8",
            "beaten": "10.25L",
            "wt": "57.5",
            "odds": "30",
            "winner": "GLORIOUSNESS"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "6",
            "field": "9",
            "beaten": "2.5L",
            "wt": "60",
            "odds": "9",
            "winner": "IRISH COFFEE"
          },
          {
            "date": "15 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "4",
            "field": "10",
            "beaten": "4.25L",
            "wt": "59",
            "odds": "12",
            "winner": "SASSY SARAH"
          }
        ],
        "work": [
          {
            "date": "28 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Magnus (Rayan Ahmed), Don Carlos (Tousif Khan), 1-14 600 In 46 They Were Handy And Level."
          },
          {
            "date": "24 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (Even)",
            "note": "Don Carlos (Rayan Ahmed) 1-15 600 In 45 Freely."
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (+1)",
            "note": "Don Carlos (Tousif Khan) 1-16 600/43.5 Stretched"
          },
          {
            "date": "17 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-32)",
            "note": "Don Carlos (Y S Srinath) 42.5 Stretched"
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 9,
        "name": "RODNEY",
        "age": "6y b g",
        "pedigree": "Arod(IRE) - Sea Fairey",
        "trainer": "Irfan Ghatala",
        "jockey": "Anish Hangal",
        "wt": "56",
        "al": "5",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "73 / 72",
        "last5": "11-1-3-4-4-.",
        "tissue": "28/5",
        "rank": 3,
        "verdict": "Last: 02 Jan 27 BAN 1200M 4/12 beaten 2.25 at 20 off 72, 56kg. 0 days out. 5kg claim. HCP 80. Latest work 29 Dec BAN: Rodney (Anish Anamo Hangal) 1-43 1200 To 600 In 50.5 Good Jump.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1200M Class 2, 4/12 beaten 2.25 vs FELISA.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "4",
            "field": "12",
            "beaten": "2.25L",
            "wt": "56",
            "odds": "20",
            "winner": "FELISA"
          },
          {
            "date": "26 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "4",
            "field": "10",
            "beaten": "5L",
            "wt": "56.5",
            "odds": "11/2",
            "winner": "AQUASTIC"
          },
          {
            "date": "30 May 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "3",
            "field": "6",
            "beaten": "11L",
            "wt": "56.5",
            "odds": "5",
            "winner": "MONEY BAGS"
          },
          {
            "date": "09 May 26",
            "venue": "BAN",
            "dist": "1300m",
            "cls": "Class 3",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "61.5",
            "odds": "7",
            "winner": "RODNEY"
          }
        ],
        "work": [
          {
            "date": "29 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (+13)",
            "note": "Rodney (Anish Anamo Hangal) 1-43 1200 To 600 In 50.5 Good Jump."
          },
          {
            "date": "19 Dec",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Rodney (R Robert), Mandarino (Arvind Kumar N), 40 They Level."
          },
          {
            "date": "18 Apr",
            "venue": "BAN",
            "clock": "1200m mock race (-15)",
            "note": "Rodney (L.A.Rozario), Allegro Dance (Jagadeesh), Mandarino (Pavan), Small Dream (Mukesh Mys), Cosmic Reward (A.Ramu), Ladyness (P.Mani), Vibrant Bliss (RayanAhmed), 1-14.83 won by:- 11/2, 9, 13/4, 73/4, 93/4. First named good.last named planted at gate."
          },
          {
            "date": "14 Apr",
            "venue": "BAN",
            "clock": "1200m gate practice (-3)",
            "note": "Rodney (L A Rozario) 1-27 From 1200 To 600 In 43 Good Jump."
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 3,
        "name": "PERFECT ATTITUDE",
        "age": "5y dkb m",
        "pedigree": "Speaking Of Which(IRE) - Great Attitude",
        "trainer": "Arjun Mangalorkar",
        "jockey": "Antony Raj S",
        "wt": "55.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "0 / 71",
        "last5": "7-1-2-1-7-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 02 Jan 27 BAN 1200M 7/12 beaten 3.75 at 10 off 71, 55.5kg. 0 days out. HCP 65. Latest work 25 Dec BAN: Perfect Attitude (Antony Raj) 1-26 1000/1-9, 600/42 Impressed",
        "similar": "Nearest trip: 02 Jan 27 BAN 1200M Class 2, 7/12 beaten 3.75 vs FELISA.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "7",
            "field": "12",
            "beaten": "3.75L",
            "wt": "55.5",
            "odds": "10",
            "winner": "FELISA"
          },
          {
            "date": "31 Aug 26",
            "venue": "HYD",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "61",
            "odds": "6/10",
            "winner": "PERFECT ATTITUDE"
          },
          {
            "date": "26 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "2",
            "field": "9",
            "beaten": "0.75L",
            "wt": "59",
            "odds": "11/4",
            "winner": "AKITANIA"
          },
          {
            "date": "11 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "54",
            "odds": "11/2",
            "winner": "PERFECT ATTITUDE"
          }
        ],
        "work": [
          {
            "date": "25 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-4)",
            "note": "Perfect Attitude (Antony Raj) 1-26 1000/1-9, 600/42 Impressed"
          },
          {
            "date": "01 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Perfect Attitude (Antony Raj) 1-27.5 1000 In 1-9 600 In 42 Impressed."
          },
          {
            "date": "25 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-6)",
            "note": "Perfect Attitude (Antony Raj) 1-9 600/41.5 Good."
          },
          {
            "date": "19 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-3)",
            "note": "Perfect Attitude (Antony Raj) 1-26.5 1000 In 1-9 600 In 41 Impressed."
          }
        ]
      },
      {
        "cloth": 10,
        "draw": 1,
        "name": "FELISA",
        "age": "6y b m",
        "pedigree": "Win Legend(JPN) - Altanza",
        "trainer": "Irfan Ghatala",
        "jockey": "N Arvind Kumar",
        "wt": "53",
        "al": "",
        "shoes": "A",
        "eq": "HOOD",
        "rtg": "68 / 66",
        "last5": "1-4-4-4-1-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 02 Jan 27 BAN 1200M 1/12 beaten won at 20 off 66, 53kg. 0 days out. HCP 66. Latest work 08 Dec BAN: Bellucci (Rozario), Felisa (Arvind Kumar N), 40 They level",
        "similar": "Nearest trip: 02 Jan 27 BAN 1200M Class 2, 1/12 beaten 0 vs FELISA.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "1",
            "field": "12",
            "beaten": "won",
            "wt": "53",
            "odds": "20",
            "winner": "FELISA"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "4",
            "field": "8",
            "beaten": "2.5L",
            "wt": "54.5",
            "odds": "10",
            "winner": "GLORIOUSNESS"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "4",
            "field": "9",
            "beaten": "2L",
            "wt": "56",
            "odds": "7",
            "winner": "IRISH COFFEE"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "4",
            "field": "6",
            "beaten": "10.75L",
            "wt": "56.5",
            "odds": "15",
            "winner": "QUATTRO"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Bellucci (Rozario), Felisa (Arvind Kumar N), 40 They level"
          },
          {
            "date": "27 Oct",
            "venue": "BAN",
            "clock": "1200m gate practice (+2)",
            "note": "Felisa (Arvind Kumar N) 1-32 1200 to 600 in 45.5 Jumped out well."
          },
          {
            "date": "18 Apr",
            "venue": "BAN",
            "clock": "1200m mock race (-16)",
            "note": "Queendom (Shreyas S), Carat Love (Mukesh mys), Mystikos (A.R.Pradeep), Felisa (Pavan), The Make Sure (A.Ramu), Acantha (AnishAnamo H), Sweet Winner (ChetanKalay), Tyaaraa (P.Mani), 1-13.87 won by:- 51/4,Nk, 11/2, 61/4, Lnk, 13/4. First named impressed."
          },
          {
            "date": "14 Apr",
            "venue": "BAN",
            "clock": "1200m gate practice (-6)",
            "note": "Felisa (Pavan) 1-23.5 From 1200 To 600 In 40 Jumped Out Well."
          }
        ]
      },
      {
        "cloth": 11,
        "draw": 2,
        "name": "N R I ACE",
        "age": "6y b m",
        "pedigree": "Smuggler's Cove(IRE) - Ascension",
        "trainer": "Md Sajid Qureshi",
        "jockey": "L Alex Rozario",
        "wt": "53",
        "al": "",
        "shoes": "A",
        "eq": "TS-HOOD",
        "rtg": "68 / 66",
        "last5": "7-9-9-5-12-.",
        "tissue": "24/1",
        "rank": 12,
        "verdict": "Last: 02 Jan 27 BAN 1200M 12/12 beaten 10.25 at 20 off 66, 53kg. 0 days out. HCP 42. Latest work 08 Dec BAN: N R I Ace (Sameer Qureshi) 43.5 Stretched",
        "similar": "Nearest trip: 02 Jan 27 BAN 1200M Class 2, 12/12 beaten 10.25 vs FELISA.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "12",
            "field": "12",
            "beaten": "10.25L",
            "wt": "53",
            "odds": "20",
            "winner": "FELISA"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "5",
            "field": "8",
            "beaten": "3L",
            "wt": "54.5",
            "odds": "40",
            "winner": "GLORIOUSNESS"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "9",
            "field": "9",
            "beaten": "10.25L",
            "wt": "57",
            "odds": "15",
            "winner": "IRISH COFFEE"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "9",
            "field": "16",
            "beaten": "13.5L",
            "wt": "56.5",
            "odds": "15",
            "winner": "FLIGHT ON"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "N R I Ace (Sameer Qureshi) 43.5 Stretched"
          },
          {
            "date": "16 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-3)",
            "note": "N R I Ace (S Qureshi) 1-11.5 600/44 Worked Well."
          },
          {
            "date": "20 Oct",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "N R I Ace (Sameer Qureshi), Count Basie (Rb), 43.5 They Level."
          },
          {
            "date": "04 Oct",
            "venue": "BAN",
            "clock": "600m outer sand (Even)",
            "note": "N R I Ace (Sameer Qureshi) 45 Handy."
          }
        ]
      },
      {
        "cloth": 12,
        "draw": 10,
        "name": "ALL ATTRACTION",
        "age": "8y b g",
        "pedigree": "Western Aristocrat(USA) - Satellite",
        "trainer": "Umar Shariff",
        "jockey": "Lave Kumar",
        "wt": "50",
        "al": "3.5",
        "shoes": "A",
        "eq": "TS",
        "rtg": "63 / 60",
        "last5": "7-10-4-9-6-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 02 Jan 27 BAN 1200M 6/12 beaten 3.75 at 20 off 60, 50kg. 0 days out. 3.5kg claim. HCP 50. Latest work 08 Dec BAN: All Attraction (Salman Khan) 39.5 Pushed",
        "similar": "Nearest trip: 02 Jan 27 BAN 1200M Class 2, 6/12 beaten 3.75 vs FELISA.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "6",
            "field": "12",
            "beaten": "3.75L",
            "wt": "50",
            "odds": "20",
            "winner": "FELISA"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "9",
            "field": "9",
            "beaten": "15L",
            "wt": "61.5",
            "odds": "20",
            "winner": "FINAL CALL"
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "4",
            "field": "11",
            "beaten": "4.5L",
            "wt": "62.5",
            "odds": "20",
            "winner": "HAZEL"
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "10",
            "field": "16",
            "beaten": "13.5L",
            "wt": "54",
            "odds": "20",
            "winner": "FLIGHT ON"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "All Attraction (Salman Khan) 39.5 Pushed"
          },
          {
            "date": "17 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Cyrus The Great (Salman Khan), All Attraction (B L Paswan), 43 Former 5 lengths ahead"
          },
          {
            "date": "12 Sep",
            "venue": "BAN",
            "clock": "1200m outer sand (+0)",
            "note": "All Attraction (Salman Khan) 1-29.5 1000 In 1-14 600 In 43 Extended."
          },
          {
            "date": "25 Aug",
            "venue": "BAN",
            "clock": "1200m gate practice (+3)",
            "note": "All Attraction (B L Paswan) 1-33 1200 To 600 In 47 Jumped Out Well."
          }
        ]
      }
    ]
  },
  {
    "no": 9,
    "official": 88,
    "name": "The Sardar Sarovar Plate Div-2",
    "class": "Class 4 / Horses Rated 20 To 45",
    "dist": "1100m",
    "time": "05:00 PM",
    "purse": "₹510000",
    "record": "24 Mar 2023 SIEGE COURAGEOUS 55 Kgs 1:05.65 Secs",
    "shape": "12-runner. Class 4 / Horses Rated 20 To 45",
    "similarRace": "IndiaRace: 1. BLACK RAINFOREST (5) 2. SIGNS OF CHANGE (4) 3. WINDCLEAVER (7). This sheet uses last-start PR on the Indian kg scale (1L = 1 kg at 1200m) plus claim and well-in vs allotted weight.",
    "tissueNote": "120% book from HCP ranks. Win DASADYU (1).",
    "irPick": "1. BLACK RAINFOREST (5) 2. SIGNS OF CHANGE (4) 3. WINDCLEAVER (7)",
    "ourPick": "DASADYU (1)",
    "nap": false,
    "runners": [
      {
        "cloth": 1,
        "draw": 3,
        "name": "DASADYU",
        "age": "5y b g",
        "pedigree": "David Livingston(IRE) - Onlybythenight(IRE)",
        "trainer": "Aravind Ganapathy",
        "jockey": "Md Ashraf Reza",
        "wt": "60",
        "al": "5",
        "shoes": "A",
        "eq": "TS- CNB",
        "rtg": "34 / 34",
        "last5": "4-10-1-5-7-.",
        "tissue": "11/10",
        "rank": 1,
        "verdict": "Last: 02 Jan 27 BAN 1100M 7/12 beaten 7.75 at 10 off 34, 60kg. 0 days out. 5kg claim. HCP 39. Latest work 27 Dec BAN: Dasadyu (Md Ashraf Reza) 43 Stretched.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 7/12 beaten 7.75 vs BLACK RAINFOREST.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "7",
            "field": "12",
            "beaten": "7.75L",
            "wt": "60",
            "odds": "10",
            "winner": "BLACK RAINFOREST"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "5",
            "field": "10",
            "beaten": "9L",
            "wt": "57",
            "odds": "15",
            "winner": "ROUTING RUN"
          },
          {
            "date": "17 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "1",
            "field": "11",
            "beaten": "won",
            "wt": "61.5",
            "odds": "2",
            "winner": "DASADYU"
          },
          {
            "date": "03 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "10",
            "field": "12",
            "beaten": "28L",
            "wt": "61.5",
            "odds": "13/2",
            "winner": "EXCELLENCE"
          }
        ],
        "work": [
          {
            "date": "27 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Dasadyu (Md Ashraf Reza) 43 Stretched."
          },
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice (-7)",
            "note": "Dasadyu (Md Ashraf Reza), Kessaar/black Martini (Ashhad Asbar), 1-23 600/43.5 They jumped out well"
          },
          {
            "date": "20 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-4)",
            "note": "Flavianus (Rayan Ahmed), Dasadyu (Md Ashraf Reza), 1-11 600 In 42 Former Pushed And Finished 8 Lengths Infront."
          },
          {
            "date": "08 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Dasadyu (Md Ashraf Reza) 42.5 Extended."
          }
        ]
      },
      {
        "cloth": 2,
        "draw": 2,
        "name": "MERICLE BEAUTY",
        "age": "6y dkb m",
        "pedigree": "Total Gallery(IRE) - Xtreme",
        "trainer": "G Y Rajesh Babu",
        "jockey": "M Rajesh Kumar",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "28 / 28",
        "last5": "4-5-7-4-6-.",
        "tissue": "13/1",
        "rank": 6,
        "verdict": "Last: 02 Jan 27 BAN 1100M 6/12 beaten 6.25 at 10 off 28, 57kg. 0 days out. HCP 20. Latest work 22 Dec BAN: Bezawada Sultan (Ganesh Shingade), Mericle Beauty (Kiran Rai P), 1-18.5 1200 To 600 In 39.5 Level Jump And Former Extended And Finished 8 Lengths Ahead.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 6/12 beaten 6.25 vs BLACK RAINFOREST.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "6",
            "field": "12",
            "beaten": "6.25L",
            "wt": "57",
            "odds": "10",
            "winner": "BLACK RAINFOREST"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "4",
            "field": "10",
            "beaten": "8.25L",
            "wt": "54",
            "odds": "20",
            "winner": "ROUTING RUN"
          },
          {
            "date": "25 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "7",
            "field": "10",
            "beaten": "12.25L",
            "wt": "54.5",
            "odds": "5",
            "winner": "BEZAWADA BAASHA"
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "5",
            "field": "11",
            "beaten": "1.75L",
            "wt": "55.5",
            "odds": "15",
            "winner": "LASYA"
          }
        ],
        "work": [
          {
            "date": "22 Dec",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (-11)",
            "note": "Bezawada Sultan (Ganesh Shingade), Mericle Beauty (Kiran Rai P), 1-18.5 1200 To 600 In 39.5 Level Jump And Former Extended And Finished 8 Lengths Ahead."
          },
          {
            "date": "09 Nov",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Mericle Beauty (Tauseef Ahmed) 1-13 600 In 43.5 Moved Well."
          },
          {
            "date": "04 Oct",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Mericle Beauty (Kiran Rai P) 1-12.5 600 In 42.5 Stretched Out Well."
          },
          {
            "date": "27 Aug",
            "venue": "BAN",
            "clock": "1000m outer sand (-2)",
            "note": "Mericle Beauty (Kiran Rai P) 1-13 600 In 42.5 Stretched."
          }
        ]
      },
      {
        "cloth": 3,
        "draw": 11,
        "name": "NIMBUS SPEED",
        "age": "4y gr c",
        "pedigree": "Sporting Chance(GB) - Sky Beauty",
        "trainer": "S Dominic",
        "jockey": "Tousif Khan",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "Hood",
        "rtg": "30 / 28",
        "last5": "6-12-7-11-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 02 Jan 27 BAN 1100M 11/12 beaten 13.25 at 20 off 28, 57kg. 0 days out. HCP 7. Latest work 08 Dec BAN: Nimbus Speed (Tousif Khan), Grandworld (Bharat Mal), 1-15 600/45 Former 6 lengths ahead",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 11/12 beaten 13.25 vs BLACK RAINFOREST.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "11",
            "field": "12",
            "beaten": "13.25L",
            "wt": "57",
            "odds": "20",
            "winner": "BLACK RAINFOREST"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "7",
            "field": "9",
            "beaten": "19L",
            "wt": "56.5",
            "odds": "25",
            "winner": "ZAKHAROVA"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Maiden",
            "pos": "0",
            "field": "8",
            "beaten": "0L",
            "wt": "57",
            "odds": "",
            "winner": "ROUTING RUN"
          },
          {
            "date": "04 Sep 26",
            "venue": "MYS",
            "dist": "1100m",
            "cls": "Maiden",
            "pos": "0",
            "field": "11",
            "beaten": "0L",
            "wt": "56",
            "odds": "",
            "winner": "BRAVE HEART"
          }
        ],
        "work": [
          {
            "date": "08 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (Even)",
            "note": "Nimbus Speed (Tousif Khan), Grandworld (Bharat Mal), 1-15 600/45 Former 6 lengths ahead"
          },
          {
            "date": "27 Nov",
            "venue": "BAN",
            "clock": "1400m mock race (-16)",
            "note": "Mayne Magic (P P Dhebe), Stud Poker (Antony Raj), Annabelle (Aleemuddin), Sunshine (Ashhad Asbar), Glaze (Lave Kumar), Lockheed (M Rajesh Kumar), Joyful Spirit (Tauseef Ahmed), Nimbus Speed (Tousif Khan), Kiss N Tell (Rozario), 1-28.84 Won By:Shd,14 1/2,1/2,5 3/4,3/4,4,4 & 13 3/4 1st And 2nd Named Impressed, Last Slow Jump."
          },
          {
            "date": "11 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (Even)",
            "note": "Nimbus Speed (Tousif Khan), Bhagya (B Nayak), 1-30 1000 In 1-15 600 In 46 Former 5 lengths ahead."
          },
          {
            "date": "28 Aug",
            "venue": "BAN",
            "clock": "1200m outer sand (-2)",
            "note": "Panache (M Noornabi), Nimbus Speed (Tousif Khan), 1-27.5 1000 In 1-12 600 In 45 They Level."
          }
        ]
      },
      {
        "cloth": 4,
        "draw": 10,
        "name": "SIGNS OF CHANGE",
        "age": "4y b c",
        "pedigree": "Multitude - Flameoftheforest",
        "trainer": "Darius Byramji",
        "jockey": "Dashrath Singh",
        "wt": "57",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "30 / 28",
        "last5": "8-6-5-.",
        "tissue": "47/5",
        "rank": 5,
        "verdict": "Last: 02 Jan 27 BAN 1100M 5/12 beaten 4.5 at 9/4 off 28, 57kg. 0 days out. HCP 23. Latest work 24 Dec BAN: Signs Of Change (Laxman), Bonifacio (Dashrath Singh), 1-14 600 In 41.5 They Impressed.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 5/12 beaten 4.5 vs BLACK RAINFOREST.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "5",
            "field": "12",
            "beaten": "4.5L",
            "wt": "57",
            "odds": "9/4",
            "winner": "BLACK RAINFOREST"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "6",
            "field": "10",
            "beaten": "10L",
            "wt": "57",
            "odds": "20",
            "winner": "MANDALAY"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "11",
            "beaten": "15L",
            "wt": "55",
            "odds": "40",
            "winner": "RAVISHING QUEEN"
          }
        ],
        "work": [
          {
            "date": "24 Dec",
            "venue": "BAN",
            "clock": "1000m outer sand (-1)",
            "note": "Signs Of Change (Laxman), Bonifacio (Dashrath Singh), 1-14 600 In 41.5 They Impressed."
          },
          {
            "date": "03 Dec",
            "venue": "BAN",
            "clock": "1200m outer sand (-5)",
            "note": "Auctav (Dashrath Singh), Signs Of Change (J H Arul), 1-25 1000 In 1-11 600 In 44 Former Better."
          },
          {
            "date": "26 Nov",
            "venue": "BAN",
            "clock": "1200m outer sand (-3)",
            "note": "Signs Of Change (Laxman), Auctav (Dashrath Singh), 1-27 1000 In 1-12 600 In 43.5 They Moved Well."
          },
          {
            "date": "03 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (-5)",
            "note": "Tefillah (Laxman), Signs Of Change (A R Pradeep), 1-25 1200 To 600 In 41 They jumped out well."
          }
        ]
      },
      {
        "cloth": 5,
        "draw": 7,
        "name": "BLACK RAINFOREST",
        "age": "6y dkb m",
        "pedigree": "Fiero(JPN) - Faithful One(IRE)",
        "trainer": "Praveen Jesu",
        "jockey": "Faizan Khan",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "27 / 27",
        "last5": "6-3-3-4-1-.",
        "tissue": "6/1",
        "rank": 3,
        "verdict": "Last: 02 Jan 27 BAN 1100M 1/12 beaten won at 5/4 off 27, 56.5kg. 0 days out. HCP 27. Latest work 17 Jul BAN: Black Rainforest (Rb) 44 Stretched.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 1/12 beaten 0 vs BLACK RAINFOREST.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "1",
            "field": "12",
            "beaten": "won",
            "wt": "56.5",
            "odds": "5/4",
            "winner": "BLACK RAINFOREST"
          },
          {
            "date": "25 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "4",
            "field": "12",
            "beaten": "2L",
            "wt": "59",
            "odds": "12",
            "winner": "APPROVAL"
          },
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "3",
            "field": "8",
            "beaten": "0.75L",
            "wt": "55",
            "odds": "5",
            "winner": "ZAYANA"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "3",
            "field": "11",
            "beaten": "0.75L",
            "wt": "53",
            "odds": "12",
            "winner": "EBOTSE"
          }
        ],
        "work": [
          {
            "date": "17 Jul",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Black Rainforest (Rb) 44 Stretched."
          },
          {
            "date": "10 Jun",
            "venue": "BAN",
            "clock": "600m inner sand (-5)",
            "note": "Black Rainforest (S Guruprasad) 39.5 Stretched."
          },
          {
            "date": "23 May",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Black Rainforest (S Guruprasad) 43 Stretched Out Well."
          },
          {
            "date": "06 May",
            "venue": "BAN",
            "clock": "600m outer sand (-1)",
            "note": "Black Rainforest (S Guruprasad) 44 Stretched."
          }
        ]
      },
      {
        "cloth": 6,
        "draw": 9,
        "name": "ICING",
        "age": "4y gr f",
        "pedigree": "Surfrider(IRE) - Snowing",
        "trainer": "S Inayathulla",
        "jockey": "V R Jagadeesh",
        "wt": "56.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 27",
        "last5": "12-.",
        "tissue": "24/1",
        "rank": 12,
        "verdict": "Last: 02 Jan 27 BAN 1100M 12/12 beaten 31.25 at 20 off 27, 56.5kg. 0 days out. Latest work 26 Dec BAN: Icing (Anish Anamo Hangal) 45 Pushed.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 12/12 beaten 31.25 vs BLACK RAINFOREST.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "12",
            "field": "12",
            "beaten": "31.25L",
            "wt": "56.5",
            "odds": "20",
            "winner": "BLACK RAINFOREST"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "0",
            "field": "11",
            "beaten": "0L",
            "wt": "53.5",
            "odds": "",
            "winner": "RAVISHING QUEEN"
          }
        ],
        "work": [
          {
            "date": "26 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (Even)",
            "note": "Icing (Anish Anamo Hangal) 45 Pushed."
          },
          {
            "date": "22 Dec",
            "venue": "BAN",
            "clock": "600m outer sand (+0)",
            "note": "Sporting Success (Anish Anamo Hangal), Icing (V R Jagadeesh), 45.5 Former Showed Out."
          },
          {
            "date": "22 Oct",
            "venue": "BAN",
            "clock": "1400m gate practice inner sand (-4)",
            "note": "Mega Success (V R Jagadeesh), Icing (Vivek), 1-41 1400 To 600 In 57 They Jumped Out Well."
          },
          {
            "date": "18 Oct",
            "venue": "BAN",
            "clock": "1000m outer sand (Even)",
            "note": "Amazing Attraction (V R Jagadeesh), Icing (Rb), 1-15 600 In 44.5 They Were Pushed Level."
          }
        ]
      },
      {
        "cloth": 7,
        "draw": 8,
        "name": "WINDCLEAVER",
        "age": "6y ch h",
        "pedigree": "Planetaire(GB) - Peritomoreno",
        "trainer": "M P Vishesh",
        "jockey": "R N Manjhi",
        "wt": "56",
        "al": "",
        "shoes": "A",
        "eq": "TS-BB",
        "rtg": "26 / 26",
        "last5": "2-6-4-3-9-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 02 Jan 27 BAN 1100M 9/12 beaten 9.5 at 8 off 26, 56kg. 0 days out. HCP 10. Latest work 20 Nov BAN: Windcleaver (Vishwa V) 43 Stretched.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 9/12 beaten 9.5 vs BLACK RAINFOREST.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "9",
            "field": "12",
            "beaten": "9.5L",
            "wt": "56",
            "odds": "8",
            "winner": "BLACK RAINFOREST"
          },
          {
            "date": "11 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "3",
            "field": "8",
            "beaten": "9.25L",
            "wt": "53",
            "odds": "5",
            "winner": "ANNABELLE"
          },
          {
            "date": "27 Nov 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "4",
            "field": "8",
            "beaten": "1.25L",
            "wt": "55.5",
            "odds": "9/2",
            "winner": "ZAYANA"
          },
          {
            "date": "13 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "11",
            "beaten": "13.5L",
            "wt": "55",
            "odds": "25",
            "winner": "BORN TO RISE"
          }
        ],
        "work": [
          {
            "date": "20 Nov",
            "venue": "BAN",
            "clock": "600m outer sand (-2)",
            "note": "Windcleaver (Vishwa V) 43 Stretched."
          },
          {
            "date": "10 Nov",
            "venue": "BAN",
            "clock": "1200m gate practice (-6)",
            "note": "Days Date (A R Pradeep), Carat Love (Anish Hangal), Windcleaver (Deepk Kumar), 1-24 1200 To 600 In 40 All Level Jump And 1 & 8 Lengths Seperated Them."
          },
          {
            "date": "26 May",
            "venue": "BAN",
            "clock": "1200m gate practice (-6)",
            "note": "Windcleaver (Anish Anamo Hangal) 1-24 800 In 40 Jumped Out Well."
          },
          {
            "date": "12 May",
            "venue": "BAN",
            "clock": "1200m gate practice (Even)",
            "note": "Windcleaver (A R Pradeep) 1-30 1200 To, 600 In 45 Jumped Out Well."
          }
        ]
      },
      {
        "cloth": 8,
        "draw": 1,
        "name": "COSMIC REWARD",
        "age": "5y b c",
        "pedigree": "Planetaire(GB) - Aahaygran(USA)",
        "trainer": "Sharat Kumar",
        "jockey": "Ankit Pal",
        "wt": "55.5",
        "al": "",
        "shoes": "A",
        "eq": "",
        "rtg": "0 / 25",
        "last5": "8-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 02 Jan 27 BAN 1100M 8/12 beaten 7.75 at 20 off 25, 55.5kg. 0 days out. HCP 12. Latest work 18 Dec BAN: Lockheed (Angad), Fortissima (Arvind Kumar N), Martha (M Rajesh Kumar), Black Rainstorm (Vishal Shivhare), Double Vision (V R Jagadeesh), Super Charm (Darshan R N), Cosmic Reward (Ankit), Quintus Arrius (Tousif Khan), Ashwa Balwan (Mohd Talib), 1-20.35 Won By:7 1/2,1 1/2,1/2,2,2 1/2,19 3/4,7 3/4 & 43 1/2 1st Named Impressed And Double Vision And Quintus Arrius Slow Jump.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 8/12 beaten 7.75 vs BLACK RAINFOREST.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "8",
            "field": "12",
            "beaten": "7.75L",
            "wt": "55.5",
            "odds": "20",
            "winner": "BLACK RAINFOREST"
          }
        ],
        "work": [
          {
            "date": "18 Dec",
            "venue": "BAN",
            "clock": "1200m mock race (-9)",
            "note": "Lockheed (Angad), Fortissima (Arvind Kumar N), Martha (M Rajesh Kumar), Black Rainstorm (Vishal Shivhare), Double Vision (V R Jagadeesh), Super Charm (Darshan R N), Cosmic Reward (Ankit), Quintus Arrius (Tousif Khan), Ashwa Balwan (Mohd Talib), 1-20.35 Won By:7 1/2,1 1/2,1/2,2,2 1/2,19 3/4,7 3/4 & 43 1/2 1st Named Impressed And Double Vision And Quintus Arrius Slow Jump."
          },
          {
            "date": "04 Jul",
            "venue": "BAN",
            "clock": "1000m outer sand (Even)",
            "note": "Cosmic Reward (A Ramu), Hushed (M Naveen), 1-15 600 In 45 They Level."
          },
          {
            "date": "22 Jun",
            "venue": "BAN",
            "clock": "1000m outer sand (+1)",
            "note": "Personal Legend (A Ramu), Cosmic Reward (Rafique Sk), 1-16 600 In 45 They Level."
          },
          {
            "date": "29 Apr",
            "venue": "BAN",
            "clock": "1000m outer sand (Even)",
            "note": "Sweet Winner (M Naveen), Cosmic Reward (Rafique Sk), 1-15 600/43.5 They Level."
          }
        ]
      },
      {
        "cloth": 9,
        "draw": 12,
        "name": "BAY VIEW",
        "age": "4y b f",
        "pedigree": "Arod(IRE) - Sea Fairey",
        "trainer": "Irfan Ghatala",
        "jockey": "Vishal Shivhare",
        "wt": "54.5",
        "al": "3.5",
        "shoes": "A",
        "eq": "CNB",
        "rtg": "25 / 23",
        "last5": "10-6-6-4-2-.",
        "tissue": "53/10",
        "rank": 2,
        "verdict": "Last: 02 Jan 27 BAN 1100M 2/12 beaten 0.75 at 12 off 23, 54.5kg. 0 days out. 3.5kg claim. HCP 28. Latest work 23 Sep BAN: Bay View (Rb) 1-35 1200 To 600 In 43 Good Jump.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 2/12 beaten 0.75 vs BLACK RAINFOREST.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "2",
            "field": "12",
            "beaten": "0.75L",
            "wt": "54.5",
            "odds": "12",
            "winner": "BLACK RAINFOREST"
          },
          {
            "date": "12 Dec 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "4",
            "field": "8",
            "beaten": "16L",
            "wt": "62.5",
            "odds": "12",
            "winner": "JAILER"
          },
          {
            "date": "20 Nov 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Maiden",
            "pos": "6",
            "field": "8",
            "beaten": "15.25L",
            "wt": "55.5",
            "odds": "40",
            "winner": "ROUTING RUN"
          },
          {
            "date": "26 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "6",
            "field": "8",
            "beaten": "13.25L",
            "wt": "54.5",
            "odds": "20",
            "winner": "ACT OF KINDNESS"
          }
        ],
        "work": [
          {
            "date": "23 Sep",
            "venue": "BAN",
            "clock": "1200m gate practice inner sand (+5)",
            "note": "Bay View (Rb) 1-35 1200 To 600 In 43 Good Jump."
          },
          {
            "date": "16 Jun",
            "venue": "BAN",
            "clock": "1200m gate practice (-3)",
            "note": "Darringer (Arvind Kumar N), Bay View (Pavan), 1-26.5 1200 To 600 In 45 Level Jump And Former 2 Lengths Ahead."
          },
          {
            "date": "01 Jun",
            "venue": "BAN",
            "clock": "1000m outer sand (+1)",
            "note": "Bay View (Pavan), Hyperdrive (Rozario), 1-16 600 In 44.5 They Level."
          },
          {
            "date": "05 May",
            "venue": "BAN",
            "clock": "1200m gate practice (+3)",
            "note": "Fortissima (Rozario), Bay View (Arvind Kumar N), 1-33 1200 To 600 In 47 Former Slow Jump And Finished Level."
          }
        ]
      },
      {
        "cloth": 10,
        "draw": 4,
        "name": "DOUBLE YOUR MONEY",
        "age": "5y b g",
        "pedigree": "Arod(IRE) - Admired",
        "trainer": "V Lokanath",
        "jockey": "Shreyas Singh",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "CNB",
        "rtg": "25 / 23",
        "last5": "3-6-6-9-4-.",
        "tissue": "129/8",
        "rank": 7,
        "verdict": "Last: 02 Jan 27 BAN 1100M 4/12 beaten 2 at 12 off 23, 54.5kg. 0 days out. HCP 18. Latest work 26 Jul BAN: Double Your Money (M Naveen), Sweet Winner (Ashhad Asbar), 1-8 600 In 39 They Moved Well.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 4/12 beaten 2 vs BLACK RAINFOREST.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "4",
            "field": "12",
            "beaten": "2L",
            "wt": "54.5",
            "odds": "12",
            "winner": "BLACK RAINFOREST"
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "0",
            "field": "11",
            "beaten": "0L",
            "wt": "52",
            "odds": "",
            "winner": "CARAT LOVE"
          },
          {
            "date": "20 Jun 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "9",
            "field": "12",
            "beaten": "13.75L",
            "wt": "52.5",
            "odds": "9/2",
            "winner": "BRIGHT THUNDER"
          },
          {
            "date": "17 May 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "6",
            "field": "10",
            "beaten": "9.5L",
            "wt": "52.5",
            "odds": "20",
            "winner": "KNOTTY CRUISE"
          }
        ],
        "work": [
          {
            "date": "26 Jul",
            "venue": "BAN",
            "clock": "1000m inner sand (-7)",
            "note": "Double Your Money (M Naveen), Sweet Winner (Ashhad Asbar), 1-8 600 In 39 They Moved Well."
          },
          {
            "date": "16 Jun",
            "venue": "BAN",
            "clock": "1000m inner sand (-6)",
            "note": "Double Your Money (Ashhad Asbar), Hushed (M Naveen), 1-9 600 In 40 They Moved Well."
          },
          {
            "date": "02 Jun",
            "venue": "BAN",
            "clock": "600m inner sand (-6)",
            "note": "Double Your Money (Ashhad Asbar), Hushed (M Naveen), 39 They Moved Well."
          },
          {
            "date": "26 Apr",
            "venue": "BAN",
            "clock": "1000m outer sand (+1)",
            "note": "Smooth Ranger (A.Ramu), Double Your Money (R.Vaibhav), 1-16 600/46 They were handy and level."
          }
        ]
      },
      {
        "cloth": 11,
        "draw": 5,
        "name": "DR ASH",
        "age": "6y b g",
        "pedigree": "Tenth Star(IRE) - Riverbank(GB)",
        "trainer": "Sharat Kumar",
        "jockey": "N Ganesh",
        "wt": "54.5",
        "al": "",
        "shoes": "A",
        "eq": "TS",
        "rtg": "25 / 23",
        "last5": "5-7-5-6-10-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 02 Jan 27 BAN 1100M 10/12 beaten 11 at 25 off 23, 54.5kg. 0 days out. HCP 2. Latest work 01 Sep BAN: Dr Ash (M Naveen) 1-34 1200 To 600 In 47 Good Jump.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 10/12 beaten 11 vs BLACK RAINFOREST.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "10",
            "field": "12",
            "beaten": "11L",
            "wt": "54.5",
            "odds": "25",
            "winner": "BLACK RAINFOREST"
          },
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
        "cloth": 12,
        "draw": 6,
        "name": "ICE QUEEN",
        "age": "5y ch m",
        "pedigree": "Moonlight Magic(GB) - Entente Cordiale",
        "trainer": "Umar Shariff",
        "jockey": "Lave Kumar",
        "wt": "54",
        "al": "3.5",
        "shoes": "A",
        "eq": "",
        "rtg": "22 / 22",
        "last5": "7-3-3-.",
        "tissue": "42/5",
        "rank": 4,
        "verdict": "Last: 02 Jan 27 BAN 1100M 3/12 beaten 2 at 15 off 22, 54kg. 0 days out. 3.5kg claim. HCP 24. Latest work 26 Dec BAN: Ice Queen (Salman Khan) 39 Stretched.",
        "similar": "Nearest trip: 02 Jan 27 BAN 1100M Class 4, 3/12 beaten 2 vs BLACK RAINFOREST.",
        "form": [
          {
            "date": "02 Jan 27",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Class 4",
            "pos": "3",
            "field": "12",
            "beaten": "2L",
            "wt": "54",
            "odds": "15",
            "winner": "BLACK RAINFOREST"
          },
          {
            "date": "13 Jun 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "3",
            "field": "8",
            "beaten": "16.5L",
            "wt": "61",
            "odds": "3",
            "winner": "COSMIC QUEEN"
          },
          {
            "date": "03 May 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "7",
            "field": "9",
            "beaten": "11.75L",
            "wt": "61",
            "odds": "25",
            "winner": "FILS DE FRANCE"
          }
        ],
        "work": [
          {
            "date": "26 Dec",
            "venue": "BAN",
            "clock": "600m inner sand (-6)",
            "note": "Ice Queen (Salman Khan) 39 Stretched."
          },
          {
            "date": "19 Dec",
            "venue": "BAN",
            "clock": "1000m inner sand (-7)",
            "note": "Ice Queen (Salman Khan) 1-8 600 In 39 Moved Well."
          },
          {
            "date": "26 May",
            "venue": "BAN",
            "clock": "600m inner sand (-6)",
            "note": "Ice Queen (B L Paswan), D Fronx (Asirvatham), 39 They Moved Well."
          },
          {
            "date": "16 Apr",
            "venue": "BAN",
            "clock": "1400m gate practice (Even)",
            "note": "Aquamatic (Salman Khan), Ice Queen (B. Paswan), 1-45 From 1400 to 600 in 1-0 Level jump and finished level."
          }
        ]
      }
    ]
  }
];

export const SHEET: SheetMeeting = {
  "banner": "BTC BANGALORE",
  "title": "HANDICAP ANALYSIS & FORM RATING (LTO)",
  "when": "02-01-2027 - BAN - SATURDAY - 9 CARD",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 02 Jan 27.",
  "note": "BNC RTG is the last published official mark. LTO and HCP use the Indian kg scale: 2 rating points = 1 kg, 1 length ≈ 0.17s, and 1 length = 1 kg at 1200m (scale factor = dist/1200). A beaten horse is mark-ran-off minus that kg-behind times 2. Last-run kg vs the class average (55 kg, or 53 kg in Class 5) is also scaled by dist/1200; maidens skip that so 56 vs 54.5 set-weights are not mixed in. HCP is that last-start figure plus 2 points per kg apprentice claim. Official allotted kg is Base + (Rating − topweight Rating)/2, capped 47–62 kg. Green HCP is well-in versus that allotted weight, red is well-out. First starters and runs beaten 20L+ show ###. Speed RTG is last winning time plus beaten lengths, per 200m (lower is faster). Tissue is a 120% book, not official odds.",
  "races": [
    {
      "no": 1,
      "official": 80,
      "name": "The Dharwar Plate Div-2",
      "class": "Class 4 / Horses Rated 20 To 45 5 Years Old And Over",
      "dist": "1300m",
      "distM": 1300,
      "time": "01:00 PM",
      "timeCode": "1.00",
      "code": "13mC4",
      "field": 8,
      "runners": [
        {
          "cloth": 1,
          "draw": 7,
          "name": "ALAMGIR",
          "filly": false,
          "trainer": "Irfan Ghatala",
          "jockey": "L Alex Rozario",
          "age": "5y dkb g",
          "wt": 61.5,
          "al": "",
          "bnc": 43,
          "rtgCh": 0,
          "l2": {
            "days": 22,
            "card": "50",
            "pos": 3,
            "odds": "9/2",
            "btl": 4.25,
            "lto": 48,
            "distM": 1200,
            "rtg": 43,
            "cls": "Class 4",
            "wt": 61.5
          },
          "l1": {
            "days": 0,
            "card": "80",
            "pos": 1,
            "odds": "65/100",
            "btl": 0,
            "lto": 43,
            "distM": 1300,
            "rtg": 43,
            "cls": "Class 4",
            "wt": 61.5
          },
          "nty": 0.75,
          "open": 0.6,
          "tissue": "1/2",
          "rank": 1,
          "speed": 12.24,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 43,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 8,
          "name": "BRAVE ANJANI",
          "filly": true,
          "trainer": "Sharat Kumar",
          "jockey": "Ankit Pal",
          "age": "5y ch m",
          "wt": 56.5,
          "al": "",
          "bnc": 33,
          "rtgCh": 0,
          "l2": {
            "days": 43,
            "card": "23",
            "pos": 6,
            "odds": "50",
            "btl": 15,
            "lto": 4,
            "distM": 1300,
            "rtg": 33,
            "cls": "Class 4",
            "wt": 56.5
          },
          "l1": {
            "days": 0,
            "card": "80",
            "pos": 3,
            "odds": "4",
            "btl": 2.25,
            "lto": 31,
            "distM": 1300,
            "rtg": 33,
            "cls": "Class 4",
            "wt": 56.5
          },
          "nty": null,
          "open": null,
          "tissue": "39/10",
          "rank": 3,
          "speed": 12.36,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 31,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 4,
          "name": "LG'S STAR",
          "filly": true,
          "trainer": "V Lokanath",
          "jockey": "Anish Hangal",
          "age": "6y b m",
          "wt": 55,
          "al": "5",
          "bnc": 30,
          "rtgCh": 0,
          "l2": {
            "days": 22,
            "card": "49",
            "pos": 3,
            "odds": "25",
            "btl": 12,
            "lto": 11,
            "distM": 1100,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 56.5
          },
          "l1": {
            "days": 0,
            "card": "80",
            "pos": 4,
            "odds": "12",
            "btl": 2.75,
            "lto": 24,
            "distM": 1300,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 55
          },
          "nty": 4.5,
          "open": 5,
          "tissue": "21/8",
          "rank": 2,
          "speed": 12.39,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 34,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 4,
          "draw": 6,
          "name": "FOREVER ROYAL",
          "filly": false,
          "trainer": "V Narayana Gowda",
          "jockey": "P Kiran Rai",
          "age": "6y b h",
          "wt": 54.5,
          "al": "",
          "bnc": 29,
          "rtgCh": 0,
          "l2": {
            "days": 15,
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
          "l1": {
            "days": 0,
            "card": "80",
            "pos": 8,
            "odds": "6",
            "btl": 18.5,
            "lto": -12,
            "distM": 1300,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 54.5
          },
          "nty": 2.5,
          "open": 3.5,
          "tissue": "24/1",
          "rank": 8,
          "speed": 13.2,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": -12,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 2,
          "name": "ANZAC PARADE",
          "filly": true,
          "trainer": "S Dominic",
          "jockey": "Bharat Mal",
          "age": "6y b m",
          "wt": 54,
          "al": "",
          "bnc": 28,
          "rtgCh": 1,
          "l2": {
            "days": 15,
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
          "l1": {
            "days": 0,
            "card": "80",
            "pos": 6,
            "odds": "20",
            "btl": 11.5,
            "lto": 1,
            "distM": 1300,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 54
          },
          "nty": 5,
          "open": 7,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.84,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 1,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 3,
          "name": "TYAARAA",
          "filly": true,
          "trainer": "Faraz Arshad",
          "jockey": "R Rayan Ahmed",
          "age": "5y b m",
          "wt": 52.5,
          "al": "",
          "bnc": 25,
          "rtgCh": -2,
          "l2": {
            "days": 21,
            "card": "56",
            "pos": 8,
            "odds": "25",
            "btl": 13.25,
            "lto": -2,
            "distM": 1400,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "80",
            "pos": 5,
            "odds": "20",
            "btl": 11.5,
            "lto": -5,
            "distM": 1300,
            "rtg": 25,
            "cls": "Class 4",
            "wt": 52.5
          },
          "nty": 6,
          "open": 8,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.83,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": -5,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 5,
          "name": "TURKOMAN",
          "filly": false,
          "trainer": "Praveen Jesu",
          "jockey": "Surya P",
          "age": "9y b g",
          "wt": 52,
          "al": "",
          "bnc": 24,
          "rtgCh": 2,
          "l2": {
            "days": 15,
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
          "l1": {
            "days": 0,
            "card": "80",
            "pos": 7,
            "odds": "20",
            "btl": 13.25,
            "lto": -11,
            "distM": 1300,
            "rtg": 24,
            "cls": "Class 4",
            "wt": 52
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.93,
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
          "cloth": 8,
          "draw": 1,
          "name": "DOUBLE SCOTCH",
          "filly": false,
          "trainer": "S Shoban Babu",
          "jockey": "V R Jagadeesh",
          "age": "7y ch g",
          "wt": 51.5,
          "al": "",
          "bnc": 23,
          "rtgCh": 4,
          "l2": {
            "days": 8,
            "card": "74",
            "pos": 2,
            "odds": "10",
            "btl": 1.5,
            "lto": 29,
            "distM": 1200,
            "rtg": 19,
            "cls": "Class 5",
            "wt": 59.5
          },
          "l1": {
            "days": 0,
            "card": "80",
            "pos": 2,
            "odds": "12",
            "btl": 1.75,
            "lto": 12,
            "distM": 1300,
            "rtg": 23,
            "cls": "Class 4",
            "wt": 51.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 4,
          "speed": 12.33,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 12,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 1,
        "plc": 3,
        "upset": 2,
        "lto": [
          1,
          2,
          3,
          8
        ],
        "hcpRtg": [
          1,
          3,
          2,
          8
        ],
        "speed": [
          1,
          8,
          2,
          3
        ]
      }
    },
    {
      "no": 2,
      "official": 81,
      "name": "The Dharwar Plate Div-1",
      "class": "Class 4 / Horses Rated 20 To 45 5 Years Old And Over",
      "dist": "1300m",
      "distM": 1300,
      "time": "01:30 PM",
      "timeCode": "1.30",
      "code": "13mC4",
      "field": 8,
      "runners": [
        {
          "cloth": 1,
          "draw": 5,
          "name": "HYPERDRIVE",
          "filly": false,
          "trainer": "Irfan Ghatala",
          "jockey": "Mohd Talib",
          "age": "5y ch g",
          "wt": 62.5,
          "al": "3.5",
          "bnc": 45,
          "rtgCh": 2,
          "l2": {
            "days": 15,
            "card": "70",
            "pos": 2,
            "odds": "9/2",
            "btl": 6.5,
            "lto": 43,
            "distM": 1400,
            "rtg": 43,
            "cls": "Class 4",
            "wt": 61.5
          },
          "l1": {
            "days": 0,
            "card": "81",
            "pos": 2,
            "odds": "9/4",
            "btl": 3.5,
            "lto": 54,
            "distM": 1300,
            "rtg": 45,
            "cls": "Class 4",
            "wt": 62.5
          },
          "nty": 2.5,
          "open": 2,
          "tissue": "1/4",
          "rank": 1,
          "speed": 12.42,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 61,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -3
        },
        {
          "cloth": 2,
          "draw": 2,
          "name": "SOUTHERN FORCE",
          "filly": false,
          "trainer": "Faraz Arshad",
          "jockey": "Tousif Khan",
          "age": "8y b g",
          "wt": 62.5,
          "al": "",
          "bnc": 45,
          "rtgCh": 3,
          "l2": {
            "days": 155,
            "card": "192",
            "pos": 2,
            "odds": "6",
            "btl": 2,
            "lto": 51,
            "distM": 1400,
            "rtg": 42,
            "cls": "Class 4",
            "wt": 61
          },
          "l1": {
            "days": 0,
            "card": "81",
            "pos": 4,
            "odds": "15",
            "btl": 7.25,
            "lto": 46,
            "distM": 1300,
            "rtg": 45,
            "cls": "Class 4",
            "wt": 62.5
          },
          "nty": null,
          "open": null,
          "tissue": "22/5",
          "rank": 2,
          "speed": 12.62,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 46,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0.5
        },
        {
          "cloth": 3,
          "draw": 1,
          "name": "YOURMYLOVE",
          "filly": true,
          "trainer": "V Lokanath",
          "jockey": "Shreyas Singh",
          "age": "6y b m",
          "wt": 60,
          "al": "",
          "bnc": 40,
          "rtgCh": 23,
          "l2": {
            "days": 310,
            "card": "135",
            "pos": 1,
            "odds": "7",
            "btl": 0,
            "lto": 15,
            "distM": 1200,
            "rtg": 15,
            "cls": "Class 5",
            "wt": 55
          },
          "l1": {
            "days": 0,
            "card": "81",
            "pos": 6,
            "odds": "15",
            "btl": 15,
            "lto": 18,
            "distM": 1300,
            "rtg": 40,
            "cls": "Class 4",
            "wt": 60
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 13.01,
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
          "cloth": 4,
          "draw": 8,
          "name": "VERSACE",
          "filly": true,
          "trainer": "M P Vishesh",
          "jockey": "R N Manjhi",
          "age": "7y dkb m",
          "wt": 59,
          "al": "",
          "bnc": 38,
          "rtgCh": -2,
          "l2": {
            "days": 70,
            "card": "99",
            "pos": 13,
            "odds": "20",
            "btl": 16.75,
            "lto": 9,
            "distM": 1600,
            "rtg": 40,
            "cls": "Class 4",
            "wt": 60
          },
          "l1": {
            "days": 0,
            "card": "81",
            "pos": 5,
            "odds": "20",
            "btl": 9,
            "lto": 27,
            "distM": 1300,
            "rtg": 38,
            "cls": "Class 4",
            "wt": 59
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.7,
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
          "cloth": 5,
          "draw": 7,
          "name": "MAGESTIC PERSONA",
          "filly": true,
          "trainer": "Sharat Kumar",
          "jockey": "H Rahul",
          "age": "5y b m",
          "wt": 58.5,
          "al": "",
          "bnc": 37,
          "rtgCh": 0,
          "l2": {
            "days": 8,
            "card": "78",
            "pos": 9,
            "odds": "20",
            "btl": 19,
            "lto": 1,
            "distM": 1400,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 58.5
          },
          "l1": {
            "days": 0,
            "card": "81",
            "pos": 7,
            "odds": "20",
            "btl": 24.25,
            "lto": "###",
            "distM": 1300,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 13.49,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 1,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 6,
          "name": "QUEENDOM",
          "filly": true,
          "trainer": "S S Attaollahi",
          "jockey": "Akshay Kumar",
          "age": "5y dkb m",
          "wt": 57.5,
          "al": "",
          "bnc": 35,
          "rtgCh": 0,
          "l2": {
            "days": 167,
            "card": "157",
            "pos": 4,
            "odds": "4",
            "btl": 5,
            "lto": 29,
            "distM": 1400,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 57.5
          },
          "l1": {
            "days": 0,
            "card": "81",
            "pos": 3,
            "odds": "11/10",
            "btl": 5.75,
            "lto": 28,
            "distM": 1300,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 57.5
          },
          "nty": 1.8,
          "open": 1.4,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.54,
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
          "cloth": 7,
          "draw": 4,
          "name": "STALINGRAD",
          "filly": false,
          "trainer": "K Pradeep Annaiah",
          "jockey": "Withdrawn",
          "age": "5y b g",
          "wt": 57.5,
          "al": "",
          "bnc": 35,
          "rtgCh": null,
          "l2": {
            "days": 156,
            "card": "188",
            "pos": 4,
            "odds": "6",
            "btl": 2.5,
            "lto": 35,
            "distM": 1600,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 57.5
          },
          "l1": {
            "days": 0,
            "card": "81",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1300,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 57.5
          },
          "nty": 2.75,
          "open": 4,
          "tissue": "76/5",
          "rank": 3,
          "speed": null,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 35,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 3,
          "name": "STAR COMET",
          "filly": true,
          "trainer": "Aravind Ganapathy",
          "jockey": "A Sandesh",
          "age": "8y b m",
          "wt": 56.5,
          "al": "",
          "bnc": 33,
          "rtgCh": -2,
          "l2": {
            "days": 21,
            "card": "56",
            "pos": 7,
            "odds": "15",
            "btl": 12,
            "lto": 19,
            "distM": 1400,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 60
          },
          "l1": {
            "days": 0,
            "card": "81",
            "pos": 1,
            "odds": "9",
            "btl": 0,
            "lto": 33,
            "distM": 1300,
            "rtg": 33,
            "cls": "Class 4",
            "wt": 56.5
          },
          "nty": 3.5,
          "open": 5,
          "tissue": "94/5",
          "rank": 4,
          "speed": 12.24,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 33,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 1,
        "plc": 2,
        "upset": 7,
        "lto": [
          1,
          2,
          8,
          6
        ],
        "hcpRtg": [
          1,
          2,
          7,
          8
        ],
        "speed": [
          8,
          1,
          6,
          2
        ]
      }
    },
    {
      "no": 3,
      "official": 82,
      "name": "The Octogonal Plate",
      "class": "Class 3 / Horses Rated 40 To 65",
      "dist": "2000m",
      "distM": 2000,
      "time": "02:00 PM",
      "timeCode": "2.00",
      "code": "20mC3",
      "field": 8,
      "runners": [
        {
          "cloth": 1,
          "draw": 5,
          "name": "JADE MOUNTAIN",
          "filly": false,
          "trainer": "V Lokanath",
          "jockey": "V R Jagadeesh",
          "age": "5y b r",
          "wt": 60,
          "al": "",
          "bnc": 58,
          "rtgCh": 5,
          "l2": {
            "days": 36,
            "card": "27",
            "pos": 2,
            "odds": "6",
            "btl": 3.75,
            "lto": 48,
            "distM": 1400,
            "rtg": 53,
            "cls": "Class 3",
            "wt": 56.5
          },
          "l1": {
            "days": 0,
            "card": "82",
            "pos": 2,
            "odds": "6",
            "btl": 0.5,
            "lto": 73,
            "distM": 2000,
            "rtg": 58,
            "cls": "Class 3",
            "wt": 60
          },
          "nty": 3,
          "open": 4,
          "tissue": "1/4",
          "rank": 1,
          "speed": 12.65,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 73,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 3,
          "name": "MAGNUS",
          "filly": false,
          "trainer": "Faraz Arshad",
          "jockey": "Antony Raj S",
          "age": "7y ch g",
          "wt": 59.5,
          "al": "",
          "bnc": 57,
          "rtgCh": -3,
          "l2": {
            "days": 21,
            "card": "60",
            "pos": 8,
            "odds": "6",
            "btl": 9.5,
            "lto": 50,
            "distM": 1400,
            "rtg": 60,
            "cls": "Class 3",
            "wt": 60
          },
          "l1": {
            "days": 0,
            "card": "82",
            "pos": 4,
            "odds": "12",
            "btl": 5.25,
            "lto": 55,
            "distM": 2000,
            "rtg": 57,
            "cls": "Class 3",
            "wt": 59.5
          },
          "nty": 5,
          "open": 6,
          "tissue": "53/10",
          "rank": 2,
          "speed": 12.82,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 55,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 8,
          "name": "D FRONX",
          "filly": false,
          "trainer": "Umar Shariff",
          "jockey": "Salman Khan",
          "age": "8y b g",
          "wt": 56.5,
          "al": "",
          "bnc": 51,
          "rtgCh": 0,
          "l2": {
            "days": 43,
            "card": "20",
            "pos": 8,
            "odds": "40",
            "btl": 13.75,
            "lto": 16,
            "distM": 1600,
            "rtg": 51,
            "cls": "Class 3",
            "wt": 55.5
          },
          "l1": {
            "days": 0,
            "card": "82",
            "pos": 5,
            "odds": "30",
            "btl": 7,
            "lto": 33,
            "distM": 2000,
            "rtg": 51,
            "cls": "Class 3",
            "wt": 56.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 4,
          "speed": 12.87,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 33,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 6,
          "name": "BADSHAAH",
          "filly": false,
          "trainer": "K Pradeep Annaiah",
          "jockey": "S Saqlain",
          "age": "9y dkb g",
          "wt": 55.5,
          "al": "",
          "bnc": 49,
          "rtgCh": 0,
          "l2": {
            "days": 8,
            "card": "75",
            "pos": 4,
            "odds": "12",
            "btl": 5.5,
            "lto": 33,
            "distM": 1600,
            "rtg": 49,
            "cls": "Class 3",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "82",
            "pos": 6,
            "odds": "8",
            "btl": 8.75,
            "lto": 22,
            "distM": 2000,
            "rtg": 49,
            "cls": "Class 3",
            "wt": 55.5
          },
          "nty": 7,
          "open": 8,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.93,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 22,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 4,
          "name": "PEARL STAR",
          "filly": true,
          "trainer": "Prasanna Kumar",
          "jockey": "Akshay Kumar",
          "age": "4y dkb f",
          "wt": 52.5,
          "al": "",
          "bnc": 43,
          "rtgCh": 0,
          "l2": {
            "days": 106,
            "card": "40",
            "pos": 6,
            "odds": "12",
            "btl": 16.25,
            "lto": 2,
            "distM": 1600,
            "rtg": 43,
            "cls": "Term Race",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "82",
            "pos": 8,
            "odds": "5/2",
            "btl": 15,
            "lto": -15,
            "distM": 2000,
            "rtg": 43,
            "cls": "Class 3",
            "wt": 52.5
          },
          "nty": 1.8,
          "open": 2.5,
          "tissue": "24/1",
          "rank": 8,
          "speed": 13.14,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": -15,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 1,
          "name": "TIPPED OFF",
          "filly": false,
          "trainer": "James Mckeown",
          "jockey": "Dario Vargiu",
          "age": "4y ch c",
          "wt": 52.5,
          "al": "",
          "bnc": 43,
          "rtgCh": 0,
          "l2": {
            "days": 21,
            "card": "59",
            "pos": 8,
            "odds": "7",
            "btl": 8.75,
            "lto": 36,
            "distM": 1800,
            "rtg": 43,
            "cls": "Class 4",
            "wt": 61.5
          },
          "l1": {
            "days": 0,
            "card": "82",
            "pos": 1,
            "odds": "8",
            "btl": 0,
            "lto": 43,
            "distM": 2000,
            "rtg": 43,
            "cls": "Class 3",
            "wt": 52.5
          },
          "nty": 2.5,
          "open": 3,
          "tissue": "159/8",
          "rank": 3,
          "speed": 12.64,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 43,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 7,
          "name": "MANDATE",
          "filly": false,
          "trainer": "Arjun Mangalorkar",
          "jockey": "A Sandesh",
          "age": "5y b g",
          "wt": 52,
          "al": "",
          "bnc": 42,
          "rtgCh": 0,
          "l2": {
            "days": 21,
            "card": "59",
            "pos": 5,
            "odds": "12",
            "btl": 3.75,
            "lto": 49,
            "distM": 1800,
            "rtg": 42,
            "cls": "Class 4",
            "wt": 61
          },
          "l1": {
            "days": 0,
            "card": "82",
            "pos": 3,
            "odds": "13/4",
            "btl": 3.75,
            "lto": 20,
            "distM": 2000,
            "rtg": 42,
            "cls": "Class 3",
            "wt": 52
          },
          "nty": 2.5,
          "open": 3,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.76,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": 20,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 2,
          "name": "ZOBEL",
          "filly": false,
          "trainer": "S S Attaollahi",
          "jockey": "Arul J H",
          "age": "4y b c",
          "wt": 52,
          "al": "",
          "bnc": 42,
          "rtgCh": 12,
          "l2": {
            "days": 21,
            "card": "61",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1600,
            "rtg": 42,
            "cls": "Term Race",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "82",
            "pos": 7,
            "odds": "7",
            "btl": 10.25,
            "lto": -2,
            "distM": 2000,
            "rtg": 42,
            "cls": "Class 3",
            "wt": 52
          },
          "nty": 6,
          "open": 7,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.98,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 3",
          "hcp": -2,
          "dp": 0,
          "days": 0,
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
          3
        ],
        "hcpRtg": [
          1,
          2,
          6,
          3
        ],
        "speed": [
          6,
          1,
          7,
          2
        ]
      }
    },
    {
      "no": 4,
      "official": 83,
      "name": "The Sardar Sarovar Plate Div-1",
      "class": "Class 4 / Horses Rated 20 To 45",
      "dist": "1100m",
      "distM": 1100,
      "time": "02:30 PM",
      "timeCode": "2.30",
      "code": "11mC4",
      "field": 11,
      "runners": [
        {
          "cloth": 1,
          "draw": 8,
          "name": "LASYA",
          "filly": true,
          "trainer": "Aravind Ganapathy",
          "jockey": "Md Ashraf Reza",
          "age": "5y b m",
          "wt": 61,
          "al": "5",
          "bnc": 42,
          "rtgCh": 0,
          "l2": {
            "days": 22,
            "card": "50",
            "pos": 4,
            "odds": "8",
            "btl": 8,
            "lto": 38,
            "distM": 1200,
            "rtg": 42,
            "cls": "Class 4",
            "wt": 61
          },
          "l1": {
            "days": 0,
            "card": "83",
            "pos": 8,
            "odds": "15",
            "btl": 8.5,
            "lto": 37,
            "distM": 1100,
            "rtg": 42,
            "cls": "Class 4",
            "wt": 61
          },
          "nty": 6,
          "open": 8,
          "tissue": "3/2",
          "rank": 1,
          "speed": 12.62,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 47,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 2,
          "draw": 5,
          "name": "ECLIPSE PULSE",
          "filly": false,
          "trainer": "Azhar Ali",
          "jockey": "S Saqlain",
          "age": "6y b g",
          "wt": 60.5,
          "al": "",
          "bnc": 41,
          "rtgCh": -2,
          "l2": {
            "days": 22,
            "card": "50",
            "pos": 7,
            "odds": "20",
            "btl": 19.5,
            "lto": 17,
            "distM": 1200,
            "rtg": 43,
            "cls": "Class 4",
            "wt": 61.5
          },
          "l1": {
            "days": 0,
            "card": "83",
            "pos": 6,
            "odds": "20",
            "btl": 5.5,
            "lto": 41,
            "distM": 1100,
            "rtg": 41,
            "cls": "Class 4",
            "wt": 60.5
          },
          "nty": null,
          "open": null,
          "tissue": "29/8",
          "rank": 2,
          "speed": 12.44,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 41,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 2,
          "name": "PREVIEW",
          "filly": true,
          "trainer": "James Mckeown",
          "jockey": "Dario Vargiu",
          "age": "4y b f",
          "wt": 60,
          "al": "",
          "bnc": 40,
          "rtgCh": 0,
          "l2": {
            "days": 22,
            "card": "53",
            "pos": 3,
            "odds": "9/4",
            "btl": 6,
            "lto": 38,
            "distM": 1100,
            "rtg": 40,
            "cls": "Class 4",
            "wt": 60
          },
          "l1": {
            "days": 0,
            "card": "83",
            "pos": 4,
            "odds": "8",
            "btl": 4.75,
            "lto": 40,
            "distM": 1100,
            "rtg": 40,
            "cls": "Class 4",
            "wt": 60
          },
          "nty": 6,
          "open": 8,
          "tissue": "33/8",
          "rank": 3,
          "speed": 12.38,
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
          "cloth": 4,
          "draw": 9,
          "name": "ZAKHAROVA",
          "filly": true,
          "trainer": "Irfan Ghatala",
          "jockey": "L Alex Rozario",
          "age": "4y b f",
          "wt": 59,
          "al": "",
          "bnc": 38,
          "rtgCh": 11,
          "l2": {
            "days": 22,
            "card": "49",
            "pos": 1,
            "odds": "9/2",
            "btl": 0,
            "lto": 27,
            "distM": 1100,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 55
          },
          "l1": {
            "days": 0,
            "card": "83",
            "pos": 3,
            "odds": "9/4",
            "btl": 4.75,
            "lto": 37,
            "distM": 1100,
            "rtg": 38,
            "cls": "Class 4",
            "wt": 59
          },
          "nty": 2.75,
          "open": 2.5,
          "tissue": "59/10",
          "rank": 4,
          "speed": 12.38,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 37,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 6,
          "name": "MANDALAY",
          "filly": true,
          "trainer": "Arjun Mangalorkar",
          "jockey": "Antony Raj S",
          "age": "4y b f",
          "wt": 58.5,
          "al": "",
          "bnc": 37,
          "rtgCh": 6,
          "l2": {
            "days": 8,
            "card": "79",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1200,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 58.5
          },
          "l1": {
            "days": 0,
            "card": "83",
            "pos": 1,
            "odds": "9/4",
            "btl": 0,
            "lto": 37,
            "distM": 1100,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 58.5
          },
          "nty": 2.5,
          "open": 2,
          "tissue": "59/10",
          "rank": 5,
          "speed": 12.09,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 37,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 3,
          "name": "MARTANDA",
          "filly": false,
          "trainer": "Kishan Thomas",
          "jockey": "R Rayan Ahmed",
          "age": "4y b g",
          "wt": 55,
          "al": "",
          "bnc": 30,
          "rtgCh": null,
          "l2": {
            "days": 167,
            "card": "160",
            "pos": 6,
            "odds": "20",
            "btl": 3.5,
            "lto": 23,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "83",
            "pos": 5,
            "odds": "20",
            "btl": 5.5,
            "lto": 20,
            "distM": 1100,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 55
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.43,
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
          "cloth": 7,
          "draw": 11,
          "name": "LOCKHEED",
          "filly": false,
          "trainer": "G Y Rajesh Babu",
          "jockey": "P Kiran Rai",
          "age": "6y b g",
          "wt": 54.5,
          "al": "",
          "bnc": 29,
          "rtgCh": 2,
          "l2": {
            "days": 155,
            "card": "197",
            "pos": 2,
            "odds": "20",
            "btl": 2.25,
            "lto": 21,
            "distM": 1200,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 54
          },
          "l1": {
            "days": 0,
            "card": "83",
            "pos": 10,
            "odds": "15",
            "btl": 13,
            "lto": 4,
            "distM": 1100,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 11,
          "speed": 12.9,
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
          "cloth": 8,
          "draw": 4,
          "name": "MAXIMA",
          "filly": true,
          "trainer": "Prasanna Kumar",
          "jockey": "Arul J H",
          "age": "4y dkb f",
          "wt": 54.5,
          "al": "",
          "bnc": 29,
          "rtgCh": 2,
          "l2": {
            "days": 22,
            "card": "53",
            "pos": 2,
            "odds": "12",
            "btl": 3,
            "lto": 19,
            "distM": 1100,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 53.5
          },
          "l1": {
            "days": 0,
            "card": "83",
            "pos": 2,
            "odds": "15/4",
            "btl": 1.25,
            "lto": 26,
            "distM": 1100,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 54.5
          },
          "nty": 1.3,
          "open": 1.8,
          "tissue": "99/5",
          "rank": 6,
          "speed": 12.17,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 26,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 9,
          "draw": 7,
          "name": "LIFT YOURSELF",
          "filly": false,
          "trainer": "Sriram Komandur",
          "jockey": "Withdrawn",
          "age": "4y b c",
          "wt": 54,
          "al": "",
          "bnc": 28,
          "rtgCh": -2,
          "l2": {
            "days": 22,
            "card": "51",
            "pos": 5,
            "odds": "20",
            "btl": 8.5,
            "lto": 13,
            "distM": 1200,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "83",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1100,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 54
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
          "hcp": 13,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 10,
          "draw": 10,
          "name": "ACES UP",
          "filly": false,
          "trainer": "V Lokanath",
          "jockey": "R Girish",
          "age": "5y b g",
          "wt": 52.5,
          "al": "",
          "bnc": 25,
          "rtgCh": -2,
          "l2": {
            "days": 196,
            "card": "100",
            "pos": 5,
            "odds": "20",
            "btl": 9.25,
            "lto": 6,
            "distM": 1200,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 53.5
          },
          "l1": {
            "days": 0,
            "card": "83",
            "pos": 7,
            "odds": "30",
            "btl": 6.75,
            "lto": 8,
            "distM": 1100,
            "rtg": 25,
            "cls": "Class 4",
            "wt": 52.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 12.52,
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
          "cloth": 11,
          "draw": 1,
          "name": "ADELANTO",
          "filly": false,
          "trainer": "Sharat Kumar",
          "jockey": "Ganesh Shingade",
          "age": "6y b g",
          "wt": 52.5,
          "al": "5",
          "bnc": 25,
          "rtgCh": 0,
          "l2": {
            "days": 15,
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
          "l1": {
            "days": 0,
            "card": "83",
            "pos": 9,
            "odds": "30",
            "btl": 12.25,
            "lto": -2,
            "distM": 1100,
            "rtg": 25,
            "cls": "Class 4",
            "wt": 52.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 12.85,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 8,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -5
        }
      ],
      "picks": {
        "win": 1,
        "plc": 2,
        "upset": 3,
        "lto": [
          2,
          3,
          1,
          4
        ],
        "hcpRtg": [
          1,
          2,
          3,
          4
        ],
        "speed": [
          5,
          8,
          3,
          4
        ]
      }
    },
    {
      "no": 5,
      "official": 84,
      "name": "The New Year Cup (Gr.3)",
      "class": "Term Race / For Horses 4 Years Old And Over (No allowance can be claimed)",
      "dist": "1400m",
      "distM": 1400,
      "time": "03:00 PM",
      "timeCode": "3.00",
      "code": "14mTRM",
      "field": 8,
      "runners": [
        {
          "cloth": 1,
          "draw": 3,
          "name": "ECHOES OF TIME",
          "filly": false,
          "trainer": "Aravind Ganapathy",
          "jockey": "A Sandesh",
          "age": "5y b c",
          "wt": 61.5,
          "al": "",
          "bnc": 115,
          "rtgCh": 8,
          "l2": {
            "days": 69,
            "card": "112",
            "pos": 1,
            "odds": "10",
            "btl": 0,
            "lto": 107,
            "distM": 1600,
            "rtg": 107,
            "cls": "Term Race",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "84",
            "pos": 3,
            "odds": "8",
            "btl": 0.75,
            "lto": 128,
            "distM": 1400,
            "rtg": 115,
            "cls": "Term Race",
            "wt": 61.5
          },
          "nty": 3.5,
          "open": 5,
          "tissue": "3/8",
          "rank": 1,
          "speed": 11.89,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 128,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 6,
          "name": "MONEY BAGS",
          "filly": false,
          "trainer": "Prasanna Kumar",
          "jockey": "P Trevor",
          "age": "5y b g",
          "wt": 60,
          "al": "",
          "bnc": 120,
          "rtgCh": 0,
          "l2": {
            "days": 43,
            "card": "21",
            "pos": 1,
            "odds": "52/100",
            "btl": 0,
            "lto": 120,
            "distM": 1200,
            "rtg": 120,
            "cls": "For Horses",
            "wt": 60.5
          },
          "l1": {
            "days": 0,
            "card": "84",
            "pos": 1,
            "odds": "85/100",
            "btl": 0,
            "lto": 120,
            "distM": 1400,
            "rtg": 120,
            "cls": "Term Race",
            "wt": 60
          },
          "nty": 0.45,
          "open": 0.5,
          "tissue": "21/10",
          "rank": 2,
          "speed": 11.84,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 120,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -2
        },
        {
          "cloth": 3,
          "draw": 8,
          "name": "EFFICACY",
          "filly": false,
          "trainer": "S S Attaollahi",
          "jockey": "Shreyas Singh",
          "age": "5y b g",
          "wt": 55,
          "al": "",
          "bnc": 111,
          "rtgCh": 0,
          "l2": {
            "days": 43,
            "card": "21",
            "pos": 4,
            "odds": "6",
            "btl": 4,
            "lto": 104,
            "distM": 1200,
            "rtg": 111,
            "cls": "For Horses",
            "wt": 55.5
          },
          "l1": {
            "days": 0,
            "card": "84",
            "pos": 2,
            "odds": "20",
            "btl": 0.75,
            "lto": 109,
            "distM": 1400,
            "rtg": 111,
            "cls": "Term Race",
            "wt": 55
          },
          "nty": null,
          "open": null,
          "tissue": "33/4",
          "rank": 3,
          "speed": 11.88,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 109,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -4.5
        },
        {
          "cloth": 4,
          "draw": 7,
          "name": "EMPHATIC",
          "filly": true,
          "trainer": "James Mckeown",
          "jockey": "Dario Vargiu",
          "age": "6y dkb m",
          "wt": 55,
          "al": "",
          "bnc": 91,
          "rtgCh": 0,
          "l2": {
            "days": 22,
            "card": "43",
            "pos": 4,
            "odds": "12",
            "btl": 13.25,
            "lto": 61,
            "distM": 1600,
            "rtg": 91,
            "cls": "For Horses",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "84",
            "pos": 7,
            "odds": "20",
            "btl": 9.5,
            "lto": 69,
            "distM": 1400,
            "rtg": 91,
            "cls": "Term Race",
            "wt": 55
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.3,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 69,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 5.5
        },
        {
          "cloth": 5,
          "draw": 1,
          "name": "ELYSIUM",
          "filly": true,
          "trainer": "S S Attaollahi",
          "jockey": "Akshay Kumar",
          "age": "5y ch m",
          "wt": 54.5,
          "al": "",
          "bnc": 105,
          "rtgCh": 6,
          "l2": {
            "days": 48,
            "card": "163",
            "pos": 2,
            "odds": "8",
            "btl": 2.5,
            "lto": 89,
            "distM": 2000,
            "rtg": 99,
            "cls": "Term Race",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "84",
            "pos": 5,
            "odds": "11/2",
            "btl": 4,
            "lto": 95,
            "distM": 1400,
            "rtg": 105,
            "cls": "Term Race",
            "wt": 54.5
          },
          "nty": 4.5,
          "open": 5,
          "tissue": "24/1",
          "rank": 4,
          "speed": 12.04,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 95,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -2
        },
        {
          "cloth": 6,
          "draw": 5,
          "name": "CROWN DRIVE",
          "filly": false,
          "trainer": "B Suresh",
          "jockey": "Vivek G",
          "age": "6y b h",
          "wt": 53.5,
          "al": "",
          "bnc": 104,
          "rtgCh": 0,
          "l2": {
            "days": 17,
            "card": "26",
            "pos": 4,
            "odds": "3/2",
            "btl": 2,
            "lto": 114,
            "distM": 1200,
            "rtg": 104,
            "cls": "Class 1",
            "wt": 62
          },
          "l1": {
            "days": 0,
            "card": "84",
            "pos": 4,
            "odds": "20",
            "btl": 2.75,
            "lto": 80,
            "distM": 1400,
            "rtg": null,
            "cls": "Term Race",
            "wt": 53.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 5,
          "speed": 11.98,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 80,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -2.5
        },
        {
          "cloth": 7,
          "draw": 4,
          "name": "PROMISEOFTHEFUTURE",
          "filly": false,
          "trainer": "Irfan Ghatala",
          "jockey": "L Alex Rozario",
          "age": "6y ch g",
          "wt": 53.5,
          "al": "",
          "bnc": 97,
          "rtgCh": 5,
          "l2": {
            "days": 15,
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
          "l1": {
            "days": 0,
            "card": "84",
            "pos": 6,
            "odds": "15",
            "btl": 6,
            "lto": 80,
            "distM": 1400,
            "rtg": 97,
            "cls": "Term Race",
            "wt": 53.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.14,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 80,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 1
        },
        {
          "cloth": 8,
          "draw": 2,
          "name": "RICARDO",
          "filly": false,
          "trainer": "Arjun Mangalorkar",
          "jockey": "Antony Raj S",
          "age": "7y b h",
          "wt": 53.5,
          "al": "",
          "bnc": 103,
          "rtgCh": 0,
          "l2": {
            "days": 15,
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
          "l1": {
            "days": 0,
            "card": "84",
            "pos": 8,
            "odds": "20",
            "btl": 18,
            "lto": 58,
            "distM": 1400,
            "rtg": 103,
            "cls": "Term Race",
            "wt": 53.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.71,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 58,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -2
        }
      ],
      "picks": {
        "win": 1,
        "plc": 2,
        "upset": 3,
        "lto": [
          1,
          2,
          3,
          5
        ],
        "hcpRtg": [
          1,
          2,
          3,
          5
        ],
        "speed": [
          2,
          3,
          1,
          6
        ]
      }
    },
    {
      "no": 6,
      "official": 85,
      "name": "The C.N. Nataraj Family & Friends Million",
      "class": "Maiden / For Horses 3 Years Old Only (No allowance can be claimed)",
      "dist": "1400m",
      "distM": 1400,
      "time": "03:30 PM",
      "timeCode": "3.30",
      "code": "14mMDN",
      "field": 6,
      "runners": [
        {
          "cloth": 1,
          "draw": 1,
          "name": "LEO ROYALE",
          "filly": false,
          "trainer": "Satish Narredu",
          "jockey": "R N Darshan",
          "age": "3y b c",
          "wt": 57,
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
            "card": "85",
            "pos": 6,
            "odds": "40",
            "btl": 32.25,
            "lto": "###",
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 57
          },
          "nty": null,
          "open": 8,
          "tissue": "24/1",
          "rank": 6,
          "speed": 13.72,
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
          "cloth": 2,
          "draw": 2,
          "name": "LUCKY COMET",
          "filly": false,
          "trainer": "S S Attaollahi",
          "jockey": "P Trevor",
          "age": "3y dkb c",
          "wt": 57,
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
            "card": "85",
            "pos": 4,
            "odds": "12",
            "btl": 14.5,
            "lto": -4,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 4,
          "speed": 12.87,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": -4,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 3,
          "draw": 5,
          "name": "NORTHERN WINDS",
          "filly": false,
          "trainer": "Prasanna Kumar",
          "jockey": "A Sandesh",
          "age": "3y ch c",
          "wt": 57,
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
            "card": "85",
            "pos": 3,
            "odds": "85/100",
            "btl": 10.25,
            "lto": 6,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 57
          },
          "nty": null,
          "open": 1.2,
          "tissue": "17/1",
          "rank": 3,
          "speed": 12.67,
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
          "cloth": 4,
          "draw": 4,
          "name": "RAW JUSTICE",
          "filly": false,
          "trainer": "S S Attaollahi",
          "jockey": "S Saqlain",
          "age": "3y b c",
          "wt": 57,
          "al": "",
          "bnc": 0,
          "rtgCh": null,
          "l2": {
            "days": 15,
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
          "l1": {
            "days": 0,
            "card": "85",
            "pos": 5,
            "odds": "20",
            "btl": 17.25,
            "lto": -10,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 5,
          "speed": 13,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": -10,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 6,
          "name": "SURGE QUANTUM",
          "filly": false,
          "trainer": "Rajesh Narredu",
          "jockey": "Suraj Narredu",
          "age": "3y ch c",
          "wt": 57,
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
            "card": "85",
            "pos": 2,
            "odds": "5/2",
            "btl": 1,
            "lto": 28,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 57
          },
          "nty": null,
          "open": 1.2,
          "tissue": "1/1",
          "rank": 2,
          "speed": 12.23,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 28,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 3,
          "name": "ZAKYNTHOS",
          "filly": false,
          "trainer": "Prasanna Kumar",
          "jockey": "Akshay Kumar",
          "age": "3y b c",
          "wt": 57,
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
            "card": "85",
            "pos": 1,
            "odds": "9",
            "btl": 0,
            "lto": 30,
            "distM": 1400,
            "rtg": null,
            "cls": "Maiden",
            "wt": 57
          },
          "nty": null,
          "open": 6,
          "tissue": "5/8",
          "rank": 1,
          "speed": 12.18,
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
        "win": 6,
        "plc": 5,
        "upset": 3,
        "lto": [
          6,
          5,
          3,
          2
        ],
        "hcpRtg": [
          6,
          5,
          3,
          2
        ],
        "speed": [
          6,
          5,
          3,
          2
        ]
      }
    },
    {
      "no": 7,
      "official": 86,
      "name": "The Zavaray S. Poonawalla Bangalore Oaks (Gr.2)",
      "class": "Term Race / For 4 year old Fillies (No allowance can be claimed)",
      "dist": "2400m",
      "distM": 2400,
      "time": "04:00 PM",
      "timeCode": "4.00",
      "code": "24mTRM",
      "field": 6,
      "runners": [
        {
          "cloth": 1,
          "draw": 3,
          "name": "ESTELLE",
          "filly": true,
          "trainer": "Arjun Mangalorkar",
          "jockey": "A Sandesh",
          "age": "4y b f",
          "wt": 57,
          "al": "",
          "bnc": 34,
          "rtgCh": 0,
          "l2": {
            "days": 21,
            "card": "59",
            "pos": 4,
            "odds": "20",
            "btl": 2,
            "lto": 34,
            "distM": 1800,
            "rtg": 34,
            "cls": "Class 4",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "86",
            "pos": 6,
            "odds": "20",
            "btl": 28.5,
            "lto": "###",
            "distM": 2400,
            "rtg": 34,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": 6,
          "open": 8,
          "tissue": "24/1",
          "rank": 4,
          "speed": 13.37,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 34,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 2,
          "draw": 4,
          "name": "FINE SILVER",
          "filly": true,
          "trainer": "Darius Byramji",
          "jockey": "Akshay Kumar",
          "age": "4y gr f",
          "wt": 57,
          "al": "",
          "bnc": 40,
          "rtgCh": 0,
          "l2": {
            "days": 36,
            "card": "28",
            "pos": 5,
            "odds": "20",
            "btl": 8.25,
            "lto": 23,
            "distM": 1600,
            "rtg": 40,
            "cls": "Term Race",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "86",
            "pos": 4,
            "odds": "15",
            "btl": 7,
            "lto": 20,
            "distM": 2400,
            "rtg": 40,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": 6,
          "open": 8,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.77,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 20,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 3,
          "draw": 5,
          "name": "MAJESTIC LEGACY",
          "filly": true,
          "trainer": "Arjun Mangalorkar",
          "jockey": "Antony Raj S",
          "age": "4y b f",
          "wt": 57,
          "al": "",
          "bnc": 40,
          "rtgCh": 2,
          "l2": {
            "days": 21,
            "card": "59",
            "pos": 2,
            "odds": "5/2",
            "btl": 0.75,
            "lto": 48,
            "distM": 1800,
            "rtg": 38,
            "cls": "Class 4",
            "wt": 59
          },
          "l1": {
            "days": 0,
            "card": "86",
            "pos": 3,
            "odds": "17/4",
            "btl": 7,
            "lto": 20,
            "distM": 2400,
            "rtg": 40,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": 2.75,
          "open": 3,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.76,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 20,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 10
        },
        {
          "cloth": 4,
          "draw": 2,
          "name": "MOONVEIL",
          "filly": true,
          "trainer": "S S Attaollahi",
          "jockey": "P Trevor",
          "age": "4y dkb f",
          "wt": 57,
          "al": "",
          "bnc": 68,
          "rtgCh": 0,
          "l2": {
            "days": 36,
            "card": "28",
            "pos": 2,
            "odds": "9/4",
            "btl": 3,
            "lto": 65,
            "distM": 1600,
            "rtg": 68,
            "cls": "Term Race",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "86",
            "pos": 1,
            "odds": "EVEN",
            "btl": 0,
            "lto": 68,
            "distM": 2400,
            "rtg": 68,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": 0.65,
          "open": 0.85,
          "tissue": "27/10",
          "rank": 2,
          "speed": 12.57,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 68,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 6,
          "name": "MYRINA",
          "filly": true,
          "trainer": "P Shroff",
          "jockey": "Vivek G",
          "age": "4y ch f",
          "wt": 57,
          "al": "",
          "bnc": 36,
          "rtgCh": 0,
          "l2": {
            "days": 27,
            "card": "56",
            "pos": 7,
            "odds": "10",
            "btl": 6.5,
            "lto": 24,
            "distM": 1600,
            "rtg": 36,
            "cls": "Term Race",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "86",
            "pos": 5,
            "odds": "7",
            "btl": 8.5,
            "lto": 64,
            "distM": 2400,
            "rtg": null,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": 6,
          "open": 8,
          "tissue": "9/2",
          "rank": 3,
          "speed": 12.81,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 64,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 10
        },
        {
          "cloth": 6,
          "draw": 1,
          "name": "YARRA YARRA",
          "filly": true,
          "trainer": "Arjun Mangalorkar",
          "jockey": "Dario Vargiu",
          "age": "4y b f",
          "wt": 57,
          "al": "",
          "bnc": 42,
          "rtgCh": 0,
          "l2": {
            "days": 27,
            "card": "56",
            "pos": 6,
            "odds": "20",
            "btl": 5.75,
            "lto": 32,
            "distM": 1600,
            "rtg": 42,
            "cls": "Term Race",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "86",
            "pos": 2,
            "odds": "12",
            "btl": 5,
            "lto": 78,
            "distM": 2400,
            "rtg": null,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": 6,
          "open": 8,
          "tissue": "3/8",
          "rank": 1,
          "speed": 12.71,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 78,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 10
        }
      ],
      "picks": {
        "win": 6,
        "plc": 4,
        "upset": 5,
        "lto": [
          6,
          4,
          5,
          2
        ],
        "hcpRtg": [
          6,
          4,
          5,
          1
        ],
        "speed": [
          4,
          6,
          3,
          2
        ]
      }
    },
    {
      "no": 8,
      "official": 87,
      "name": "The Hemavati Plate",
      "class": "Class 2 / Horses Rated 60 To 85",
      "dist": "1200m",
      "distM": 1200,
      "time": "04:30 PM",
      "timeCode": "4.30",
      "code": "12mC2",
      "field": 12,
      "runners": [
        {
          "cloth": 1,
          "draw": 8,
          "name": "VALIANT STREAM",
          "filly": false,
          "trainer": "S S Attaollahi",
          "jockey": "Akshay Kumar",
          "age": "5y b c",
          "wt": 60.5,
          "al": "",
          "bnc": 81,
          "rtgCh": 2,
          "l2": {
            "days": 21,
            "card": "62",
            "pos": 2,
            "odds": "10",
            "btl": 0,
            "lto": 89,
            "distM": 1200,
            "rtg": 79,
            "cls": "Class 2",
            "wt": 60
          },
          "l1": {
            "days": 0,
            "card": "87",
            "pos": 3,
            "odds": "8",
            "btl": 0,
            "lto": 92,
            "distM": 1200,
            "rtg": 81,
            "cls": "Class 2",
            "wt": 60.5
          },
          "nty": 6,
          "open": 8,
          "tissue": "1/1",
          "rank": 1,
          "speed": 11.95,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 92,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 2,
          "draw": 4,
          "name": "JERSEY KING",
          "filly": false,
          "trainer": "S Dominic",
          "jockey": "Mohd Talib",
          "age": "6y b h",
          "wt": 57.5,
          "al": "3.5",
          "bnc": 75,
          "rtgCh": 0,
          "l2": {
            "days": 21,
            "card": "62",
            "pos": 6,
            "odds": "10",
            "btl": 6.5,
            "lto": 68,
            "distM": 1200,
            "rtg": 75,
            "cls": "Class 2",
            "wt": 58
          },
          "l1": {
            "days": 0,
            "card": "87",
            "pos": 5,
            "odds": "20",
            "btl": 3.25,
            "lto": 74,
            "distM": 1200,
            "rtg": 75,
            "cls": "Class 2",
            "wt": 57.5
          },
          "nty": null,
          "open": null,
          "tissue": "49/10",
          "rank": 2,
          "speed": 12.13,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 81,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -3.5
        },
        {
          "cloth": 3,
          "draw": 7,
          "name": "VIBRANT QUEEN",
          "filly": true,
          "trainer": "Neil B Devaney",
          "jockey": "S Saqlain",
          "age": "5y dkb m",
          "wt": 57.5,
          "al": "",
          "bnc": 75,
          "rtgCh": 4,
          "l2": {
            "days": 70,
            "card": "103",
            "pos": 2,
            "odds": "10",
            "btl": 0.75,
            "lto": 72,
            "distM": 1200,
            "rtg": 71,
            "cls": "Class 2",
            "wt": 56
          },
          "l1": {
            "days": 0,
            "card": "87",
            "pos": 9,
            "odds": "12",
            "btl": 5.5,
            "lto": 69,
            "distM": 1200,
            "rtg": 75,
            "cls": "Class 2",
            "wt": 57.5
          },
          "nty": 6,
          "open": 8,
          "tissue": "187/10",
          "rank": 6,
          "speed": 12.26,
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
          "cloth": 4,
          "draw": 5,
          "name": "GLORIOUSNESS",
          "filly": true,
          "trainer": "Satish Narredu",
          "jockey": "Vishwa V",
          "age": "5y b f",
          "wt": 57,
          "al": "5",
          "bnc": 74,
          "rtgCh": 7,
          "l2": {
            "days": 21,
            "card": "62",
            "pos": 1,
            "odds": "40",
            "btl": 0,
            "lto": 67,
            "distM": 1200,
            "rtg": 67,
            "cls": "Class 2",
            "wt": 54
          },
          "l1": {
            "days": 0,
            "card": "87",
            "pos": 11,
            "odds": "20",
            "btl": 7,
            "lto": 64,
            "distM": 1200,
            "rtg": 74,
            "cls": "Class 2",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "109/10",
          "rank": 4,
          "speed": 12.35,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 74,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -5
        },
        {
          "cloth": 5,
          "draw": 12,
          "name": "POWER OF BEAUTY",
          "filly": false,
          "trainer": "K Pradeep Annaiah",
          "jockey": "Arul J H",
          "age": "6y b g",
          "wt": 56.5,
          "al": "",
          "bnc": 73,
          "rtgCh": -2,
          "l2": {
            "days": 35,
            "card": "36",
            "pos": 4,
            "odds": "25",
            "btl": 18.75,
            "lto": 34,
            "distM": 1500,
            "rtg": 75,
            "cls": "Class 2",
            "wt": 57.5
          },
          "l1": {
            "days": 0,
            "card": "87",
            "pos": 8,
            "odds": "20",
            "btl": 4.25,
            "lto": 68,
            "distM": 1200,
            "rtg": 73,
            "cls": "Class 2",
            "wt": 56.5
          },
          "nty": null,
          "open": null,
          "tissue": "83/4",
          "rank": 7,
          "speed": 12.19,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 68,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 6,
          "name": "BORN TO RISE",
          "filly": false,
          "trainer": "Satish Narredu",
          "jockey": "Suraj Narredu",
          "age": "4y b g",
          "wt": 56,
          "al": "",
          "bnc": 72,
          "rtgCh": 15,
          "l2": {
            "days": 22,
            "card": "54",
            "pos": 1,
            "odds": "70/100",
            "btl": 0,
            "lto": 57,
            "distM": 1300,
            "rtg": 57,
            "cls": "Class 3",
            "wt": 60
          },
          "l1": {
            "days": 0,
            "card": "87",
            "pos": 2,
            "odds": "65/100",
            "btl": 0,
            "lto": 74,
            "distM": 1200,
            "rtg": 72,
            "cls": "Class 2",
            "wt": 56
          },
          "nty": 0.25,
          "open": 0.32,
          "tissue": "109/10",
          "rank": 5,
          "speed": 11.94,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 74,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 11,
          "name": "DON CARLOS",
          "filly": false,
          "trainer": "Faraz Arshad",
          "jockey": "R Rayan Ahmed",
          "age": "6y ch h",
          "wt": 56,
          "al": "",
          "bnc": 72,
          "rtgCh": -2,
          "l2": {
            "days": 21,
            "card": "62",
            "pos": 8,
            "odds": "30",
            "btl": 10.25,
            "lto": 59,
            "distM": 1200,
            "rtg": 74,
            "cls": "Class 2",
            "wt": 57.5
          },
          "l1": {
            "days": 0,
            "card": "87",
            "pos": 10,
            "odds": "20",
            "btl": 6.25,
            "lto": 62,
            "distM": 1200,
            "rtg": 72,
            "cls": "Class 2",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 12.3,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 62,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 9,
          "name": "RODNEY",
          "filly": false,
          "trainer": "Irfan Ghatala",
          "jockey": "Anish Hangal",
          "age": "6y b g",
          "wt": 56,
          "al": "5",
          "bnc": 72,
          "rtgCh": -1,
          "l2": {
            "days": 160,
            "card": "178",
            "pos": 4,
            "odds": "11/2",
            "btl": 5,
            "lto": 66,
            "distM": 1200,
            "rtg": 73,
            "cls": "Class 2",
            "wt": 56.5
          },
          "l1": {
            "days": 0,
            "card": "87",
            "pos": 4,
            "odds": "20",
            "btl": 2.25,
            "lto": 70,
            "distM": 1200,
            "rtg": 72,
            "cls": "Class 2",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "28/5",
          "rank": 3,
          "speed": 12.07,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 80,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 9,
          "draw": 3,
          "name": "PERFECT ATTITUDE",
          "filly": true,
          "trainer": "Arjun Mangalorkar",
          "jockey": "Antony Raj S",
          "age": "5y dkb m",
          "wt": 55.5,
          "al": "",
          "bnc": 71,
          "rtgCh": null,
          "l2": {
            "days": 124,
            "card": "69",
            "pos": 1,
            "odds": "6/10",
            "btl": 0,
            "lto": 65,
            "distM": 1200,
            "rtg": 65,
            "cls": "Class 3",
            "wt": 61
          },
          "l1": {
            "days": 0,
            "card": "87",
            "pos": 7,
            "odds": "10",
            "btl": 3.75,
            "lto": 65,
            "distM": 1200,
            "rtg": 71,
            "cls": "Class 2",
            "wt": 55.5
          },
          "nty": 6,
          "open": 8,
          "tissue": "24/1",
          "rank": 9,
          "speed": 12.16,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 65,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 10,
          "draw": 1,
          "name": "FELISA",
          "filly": true,
          "trainer": "Irfan Ghatala",
          "jockey": "N Arvind Kumar",
          "age": "6y b m",
          "wt": 53,
          "al": "",
          "bnc": 66,
          "rtgCh": -2,
          "l2": {
            "days": 21,
            "card": "62",
            "pos": 4,
            "odds": "10",
            "btl": 2.5,
            "lto": 62,
            "distM": 1200,
            "rtg": 68,
            "cls": "Class 2",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "87",
            "pos": 1,
            "odds": "20",
            "btl": 0,
            "lto": 66,
            "distM": 1200,
            "rtg": 66,
            "cls": "Class 2",
            "wt": 53
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 11.94,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 66,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 11,
          "draw": 2,
          "name": "N R I ACE",
          "filly": true,
          "trainer": "Md Sajid Qureshi",
          "jockey": "L Alex Rozario",
          "age": "6y b m",
          "wt": 53,
          "al": "",
          "bnc": 66,
          "rtgCh": -2,
          "l2": {
            "days": 21,
            "card": "62",
            "pos": 5,
            "odds": "40",
            "btl": 3,
            "lto": 61,
            "distM": 1200,
            "rtg": 68,
            "cls": "Class 2",
            "wt": 54.5
          },
          "l1": {
            "days": 0,
            "card": "87",
            "pos": 12,
            "odds": "20",
            "btl": 10.25,
            "lto": 42,
            "distM": 1200,
            "rtg": 66,
            "cls": "Class 2",
            "wt": 53
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 12,
          "speed": 12.53,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 42,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 12,
          "draw": 10,
          "name": "ALL ATTRACTION",
          "filly": false,
          "trainer": "Umar Shariff",
          "jockey": "Lave Kumar",
          "age": "8y b g",
          "wt": 50,
          "al": "3.5",
          "bnc": 60,
          "rtgCh": -3,
          "l2": {
            "days": 21,
            "card": "60",
            "pos": 9,
            "odds": "20",
            "btl": 15,
            "lto": 43,
            "distM": 1400,
            "rtg": 63,
            "cls": "Class 3",
            "wt": 61.5
          },
          "l1": {
            "days": 0,
            "card": "87",
            "pos": 6,
            "odds": "20",
            "btl": 3.75,
            "lto": 43,
            "distM": 1200,
            "rtg": 60,
            "cls": "Class 2",
            "wt": 50
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 11,
          "speed": 12.16,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 2",
          "hcp": 50,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -3.5
        }
      ],
      "picks": {
        "win": 1,
        "plc": 2,
        "upset": 8,
        "lto": [
          1,
          2,
          6,
          8
        ],
        "hcpRtg": [
          1,
          2,
          8,
          4
        ],
        "speed": [
          6,
          10,
          1,
          8
        ]
      }
    },
    {
      "no": 9,
      "official": 88,
      "name": "The Sardar Sarovar Plate Div-2",
      "class": "Class 4 / Horses Rated 20 To 45",
      "dist": "1100m",
      "distM": 1100,
      "time": "05:00 PM",
      "timeCode": "5.00",
      "code": "11mC4",
      "field": 12,
      "runners": [
        {
          "cloth": 1,
          "draw": 3,
          "name": "DASADYU",
          "filly": false,
          "trainer": "Aravind Ganapathy",
          "jockey": "Md Ashraf Reza",
          "age": "5y b g",
          "wt": 60,
          "al": "5",
          "bnc": 34,
          "rtgCh": 0,
          "l2": {
            "days": 22,
            "card": "53",
            "pos": 5,
            "odds": "15",
            "btl": 9,
            "lto": 21,
            "distM": 1100,
            "rtg": 34,
            "cls": "Class 4",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "88",
            "pos": 7,
            "odds": "10",
            "btl": 7.75,
            "lto": 29,
            "distM": 1100,
            "rtg": 34,
            "cls": "Class 4",
            "wt": 60
          },
          "nty": null,
          "open": null,
          "tissue": "11/10",
          "rank": 1,
          "speed": 12.7,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 39,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -5
        },
        {
          "cloth": 2,
          "draw": 2,
          "name": "MERICLE BEAUTY",
          "filly": true,
          "trainer": "G Y Rajesh Babu",
          "jockey": "M Rajesh Kumar",
          "age": "6y dkb m",
          "wt": 57,
          "al": "",
          "bnc": 28,
          "rtgCh": 0,
          "l2": {
            "days": 22,
            "card": "53",
            "pos": 4,
            "odds": "20",
            "btl": 8.25,
            "lto": 11,
            "distM": 1100,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 54
          },
          "l1": {
            "days": 0,
            "card": "88",
            "pos": 6,
            "odds": "10",
            "btl": 6.25,
            "lto": 20,
            "distM": 1100,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 57
          },
          "nty": 1.2,
          "open": 1.7,
          "tissue": "13/1",
          "rank": 6,
          "speed": 12.61,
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
          "cloth": 3,
          "draw": 11,
          "name": "NIMBUS SPEED",
          "filly": false,
          "trainer": "S Dominic",
          "jockey": "Tousif Khan",
          "age": "4y gr c",
          "wt": 57,
          "al": "",
          "bnc": 28,
          "rtgCh": -2,
          "l2": {
            "days": 22,
            "card": "49",
            "pos": 7,
            "odds": "25",
            "btl": 19,
            "lto": -2,
            "distM": 1100,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 56.5
          },
          "l1": {
            "days": 0,
            "card": "88",
            "pos": 11,
            "odds": "20",
            "btl": 13.25,
            "lto": 7,
            "distM": 1100,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 57
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 13.04,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 7,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 4,
          "draw": 10,
          "name": "SIGNS OF CHANGE",
          "filly": false,
          "trainer": "Darius Byramji",
          "jockey": "Dashrath Singh",
          "age": "4y b c",
          "wt": 57,
          "al": "",
          "bnc": 28,
          "rtgCh": -2,
          "l2": {
            "days": 22,
            "card": "51",
            "pos": 6,
            "odds": "20",
            "btl": 10,
            "lto": 10,
            "distM": 1200,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 57
          },
          "l1": {
            "days": 0,
            "card": "88",
            "pos": 5,
            "odds": "9/4",
            "btl": 4.5,
            "lto": 23,
            "distM": 1100,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 57
          },
          "nty": 3.5,
          "open": 3.5,
          "tissue": "47/5",
          "rank": 5,
          "speed": 12.5,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 23,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 5,
          "draw": 7,
          "name": "BLACK RAINFOREST",
          "filly": true,
          "trainer": "Praveen Jesu",
          "jockey": "Faizan Khan",
          "age": "6y dkb m",
          "wt": 56.5,
          "al": "",
          "bnc": 27,
          "rtgCh": 0,
          "l2": {
            "days": 8,
            "card": "73",
            "pos": 4,
            "odds": "12",
            "btl": 2,
            "lto": 31,
            "distM": 1200,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 59
          },
          "l1": {
            "days": 0,
            "card": "88",
            "pos": 1,
            "odds": "5/4",
            "btl": 0,
            "lto": 27,
            "distM": 1100,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 56.5
          },
          "nty": 3.5,
          "open": 4,
          "tissue": "6/1",
          "rank": 3,
          "speed": 12.21,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 27,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": 0
        },
        {
          "cloth": 6,
          "draw": 9,
          "name": "ICING",
          "filly": true,
          "trainer": "S Inayathulla",
          "jockey": "V R Jagadeesh",
          "age": "4y gr f",
          "wt": 56.5,
          "al": "",
          "bnc": 27,
          "rtgCh": null,
          "l2": {
            "days": 50,
            "card": "15",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1200,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 53.5
          },
          "l1": {
            "days": 0,
            "card": "88",
            "pos": 12,
            "odds": "20",
            "btl": 31.25,
            "lto": "###",
            "distM": 1100,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 56.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 12,
          "speed": 14.14,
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
          "draw": 8,
          "name": "WINDCLEAVER",
          "filly": false,
          "trainer": "M P Vishesh",
          "jockey": "R N Manjhi",
          "age": "6y ch h",
          "wt": 56,
          "al": "",
          "bnc": 26,
          "rtgCh": 0,
          "l2": {
            "days": 22,
            "card": "47",
            "pos": 3,
            "odds": "5",
            "btl": 9.25,
            "lto": 4,
            "distM": 1200,
            "rtg": 26,
            "cls": "Class 4",
            "wt": 53
          },
          "l1": {
            "days": 0,
            "card": "88",
            "pos": 9,
            "odds": "8",
            "btl": 9.5,
            "lto": 10,
            "distM": 1100,
            "rtg": 26,
            "cls": "Class 4",
            "wt": 56
          },
          "nty": 3.5,
          "open": 5,
          "tissue": "24/1",
          "rank": 9,
          "speed": 12.82,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 10,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 8,
          "draw": 1,
          "name": "COSMIC REWARD",
          "filly": false,
          "trainer": "Sharat Kumar",
          "jockey": "Ankit Pal",
          "age": "5y b c",
          "wt": 55.5,
          "al": "",
          "bnc": 25,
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
            "card": "88",
            "pos": 8,
            "odds": "20",
            "btl": 7.75,
            "lto": 12,
            "distM": 1100,
            "rtg": 25,
            "cls": "Class 4",
            "wt": 55.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.71,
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
          "cloth": 9,
          "draw": 12,
          "name": "BAY VIEW",
          "filly": true,
          "trainer": "Irfan Ghatala",
          "jockey": "Vishal Shivhare",
          "age": "4y b f",
          "wt": 54.5,
          "al": "3.5",
          "bnc": 23,
          "rtgCh": -2,
          "l2": {
            "days": 21,
            "card": "57",
            "pos": 4,
            "odds": "12",
            "btl": 16,
            "lto": 12,
            "distM": 1200,
            "rtg": 25,
            "cls": "Class 5",
            "wt": 62.5
          },
          "l1": {
            "days": 0,
            "card": "88",
            "pos": 2,
            "odds": "12",
            "btl": 0.75,
            "lto": 21,
            "distM": 1100,
            "rtg": 23,
            "cls": "Class 4",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "53/10",
          "rank": 2,
          "speed": 12.26,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 28,
          "dp": 0,
          "days": 0,
          "tone": "pick",
          "hcpKg": -3.5
        },
        {
          "cloth": 10,
          "draw": 4,
          "name": "DOUBLE YOUR MONEY",
          "filly": false,
          "trainer": "V Lokanath",
          "jockey": "Shreyas Singh",
          "age": "5y b g",
          "wt": 54.5,
          "al": "",
          "bnc": 23,
          "rtgCh": -2,
          "l2": {
            "days": 155,
            "card": "197",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1200,
            "rtg": 23,
            "cls": "Class 4",
            "wt": 52
          },
          "l1": {
            "days": 0,
            "card": "88",
            "pos": 4,
            "odds": "12",
            "btl": 2,
            "lto": 18,
            "distM": 1100,
            "rtg": 23,
            "cls": "Class 4",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "129/8",
          "rank": 7,
          "speed": 12.35,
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
          "cloth": 11,
          "draw": 5,
          "name": "DR ASH",
          "filly": false,
          "trainer": "Sharat Kumar",
          "jockey": "N Ganesh",
          "age": "6y b g",
          "wt": 54.5,
          "al": "",
          "bnc": 23,
          "rtgCh": -2,
          "l2": {
            "days": 15,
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
          "l1": {
            "days": 0,
            "card": "88",
            "pos": 10,
            "odds": "25",
            "btl": 11,
            "lto": 2,
            "distM": 1100,
            "rtg": 23,
            "cls": "Class 4",
            "wt": 54.5
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 11,
          "speed": 12.91,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 2,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 12,
          "draw": 6,
          "name": "ICE QUEEN",
          "filly": true,
          "trainer": "Umar Shariff",
          "jockey": "Lave Kumar",
          "age": "5y ch m",
          "wt": 54,
          "al": "3.5",
          "bnc": 22,
          "rtgCh": 0,
          "l2": {
            "days": 203,
            "card": "82",
            "pos": 3,
            "odds": "3",
            "btl": 16.5,
            "lto": 2,
            "distM": 1400,
            "rtg": 22,
            "cls": "Class 5",
            "wt": 61
          },
          "l1": {
            "days": 0,
            "card": "88",
            "pos": 3,
            "odds": "15",
            "btl": 2,
            "lto": 17,
            "distM": 1100,
            "rtg": 22,
            "cls": "Class 4",
            "wt": 54
          },
          "nty": null,
          "open": null,
          "tissue": "42/5",
          "rank": 4,
          "speed": 12.34,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 24,
          "dp": 0,
          "days": 0,
          "tone": "plain",
          "hcpKg": -3.5
        }
      ],
      "picks": {
        "win": 1,
        "plc": 9,
        "upset": 5,
        "lto": [
          1,
          5,
          4,
          9
        ],
        "hcpRtg": [
          1,
          9,
          5,
          12
        ],
        "speed": [
          5,
          9,
          12,
          10
        ]
      }
    }
  ]
};

export const NIGHT = {
  "banner": "BTC BANGALORE",
  "title": "NIGHT / MORNING / OPENING ODDS",
  "version": "AUTO",
  "when": "02-01-2027 - BAN - SATURDAY - 9 CARD",
  "source": "IndiaRace odds page: Night Odds, Morning Odds and Opening Odds, converted to the same to-1 scale.",
  "note": "Green is a positive night call (two shortest), red is a fade (two longest), yellow is a watch. Morning and opening fill when IndiaRace posts them. After the race, Morning falls back to official SP.",
  "odds": {
    "1": [
      {
        "cloth": 1,
        "night": 0.75,
        "morning": null,
        "opening": 0.6,
        "call": "pos"
      },
      {
        "cloth": 3,
        "night": 4.5,
        "morning": null,
        "opening": 5,
        "call": "watch"
      },
      {
        "cloth": 4,
        "night": 2.5,
        "morning": null,
        "opening": 3.5,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 5,
        "morning": null,
        "opening": 7,
        "call": "neg"
      },
      {
        "cloth": 6,
        "night": 6,
        "morning": null,
        "opening": 8,
        "call": "neg"
      }
    ],
    "2": [
      {
        "cloth": 1,
        "night": 2.5,
        "morning": null,
        "opening": 2,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": 1.8,
        "morning": null,
        "opening": 1.4,
        "call": "pos"
      },
      {
        "cloth": 7,
        "night": 2.75,
        "morning": null,
        "opening": 4,
        "call": "neg"
      },
      {
        "cloth": 8,
        "night": 3.5,
        "morning": null,
        "opening": 5,
        "call": "neg"
      }
    ],
    "3": [
      {
        "cloth": 1,
        "night": 3,
        "morning": null,
        "opening": 4,
        "call": "watch"
      },
      {
        "cloth": 2,
        "night": 5,
        "morning": null,
        "opening": 6,
        "call": "watch"
      },
      {
        "cloth": 4,
        "night": 7,
        "morning": null,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 5,
        "night": 1.8,
        "morning": null,
        "opening": 2.5,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": 2.5,
        "morning": null,
        "opening": 3,
        "call": "pos"
      },
      {
        "cloth": 7,
        "night": 2.5,
        "morning": null,
        "opening": 3,
        "call": "watch"
      },
      {
        "cloth": 8,
        "night": 6,
        "morning": null,
        "opening": 7,
        "call": "neg"
      }
    ],
    "4": [
      {
        "cloth": 1,
        "night": 6,
        "morning": null,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 3,
        "night": 6,
        "morning": null,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 4,
        "night": 2.75,
        "morning": null,
        "opening": 2.5,
        "call": "watch"
      },
      {
        "cloth": 5,
        "night": 2.5,
        "morning": null,
        "opening": 2,
        "call": "pos"
      },
      {
        "cloth": 8,
        "night": 1.3,
        "morning": null,
        "opening": 1.8,
        "call": "pos"
      }
    ],
    "5": [
      {
        "cloth": 1,
        "night": 3.5,
        "morning": null,
        "opening": 5,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": 0.45,
        "morning": null,
        "opening": 0.5,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 4.5,
        "morning": null,
        "opening": 5,
        "call": "neg"
      }
    ],
    "6": [
      {
        "cloth": 1,
        "night": null,
        "morning": null,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 3,
        "night": null,
        "morning": null,
        "opening": 1.2,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": null,
        "morning": null,
        "opening": 1.2,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": null,
        "morning": null,
        "opening": 6,
        "call": "neg"
      }
    ],
    "7": [
      {
        "cloth": 1,
        "night": 6,
        "morning": null,
        "opening": 8,
        "call": "watch"
      },
      {
        "cloth": 2,
        "night": 6,
        "morning": null,
        "opening": 8,
        "call": "watch"
      },
      {
        "cloth": 3,
        "night": 2.75,
        "morning": null,
        "opening": 3,
        "call": "pos"
      },
      {
        "cloth": 4,
        "night": 0.65,
        "morning": null,
        "opening": 0.85,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 6,
        "morning": null,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 6,
        "night": 6,
        "morning": null,
        "opening": 8,
        "call": "neg"
      }
    ],
    "8": [
      {
        "cloth": 1,
        "night": 6,
        "morning": null,
        "opening": 8,
        "call": "pos"
      },
      {
        "cloth": 3,
        "night": 6,
        "morning": null,
        "opening": 8,
        "call": "neg"
      },
      {
        "cloth": 6,
        "night": 0.25,
        "morning": null,
        "opening": 0.32,
        "call": "pos"
      },
      {
        "cloth": 9,
        "night": 6,
        "morning": null,
        "opening": 8,
        "call": "neg"
      }
    ],
    "9": [
      {
        "cloth": 2,
        "night": 1.2,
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
        "cloth": 5,
        "night": 3.5,
        "morning": null,
        "opening": 4,
        "call": "neg"
      },
      {
        "cloth": 7,
        "night": 3.5,
        "morning": null,
        "opening": 5,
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
    9
  ]
};
