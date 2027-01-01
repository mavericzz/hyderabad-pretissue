import type { Race } from "../data.ts";
import type { SheetMeeting } from "../lto.ts";

export const MEETING = {
  "venue": "BANGALORE (BAN)",
  "date": "Saturday 2 January 2027",
  "first": "01:00 PM",
  "source": "IndiaRace racecard, previous runs with track, and published trackwork as of 02 Jan 27.",
  "going": "Bangalore turf. Auto-built from the IndiaRace card; going is not independently verified.",
  "dayBest": "MONEY BAGS",
  "dayBestRace": 5,
  "nextBest": "VALIANT STREAM",
  "longshot": "RICARDO",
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
        "last5": "3-2-2-4-3-.",
        "tissue": "3/5",
        "rank": 1,
        "verdict": "Last: 11 Dec 26 BAN 1200M 3/8 beaten 4.25 at 9/2 off 43, 61.5kg. 22 days out. HCP 48. Latest work 25 Jul BAN: Stalingrad (Rozario), Alamgir (Arvind Kumar N), 1-58.5 1400 In 1-41.5 1200 In 1-26.5 1000 In 1-12 600 In 43 They Worked Well.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1200M Class 4, 3/8 beaten 4.25 vs EXCELLENCE.",
        "form": [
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
          },
          {
            "date": "20 Jun 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "2",
            "field": "11",
            "beaten": "5.75L",
            "wt": "56",
            "odds": "7",
            "winner": "PRINCE OF WALES"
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
        "last5": "1-2-5-8-6-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 20 Nov 26 BAN 1300M 6/12 beaten 15 at 50 off 33, 56.5kg. 43 days out. HCP 4.",
        "similar": "Nearest trip: 20 Nov 26 BAN 1300M Class 4, 6/12 beaten 15 vs ASTRAEUS.",
        "form": [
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
          },
          {
            "date": "09 May 26",
            "venue": "BAN",
            "dist": "1500m",
            "cls": "Class 4",
            "pos": "2",
            "field": "8",
            "beaten": "3.75L",
            "wt": "55.5",
            "odds": "10",
            "winner": "PLEDGE"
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
        "last5": "5-6-1-7-3-.",
        "tissue": "227/10",
        "rank": 6,
        "verdict": "Last: 11 Dec 26 BAN 1100M 3/9 beaten 12 at 25 off 30, 56.5kg. 22 days out. 5kg claim. HCP 21. Latest work 30 Jun BAN: Lg s Script (Suhas.K), Lg s Star (V R Jagadeesh), 1-21.5 1200 To 600 In 41.5 Level Jump And Former 8 Lengths Ahead.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1100M Class 4, 3/9 beaten 12 vs ZAKHAROVA.",
        "form": [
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
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "10",
            "beaten": "7.75L",
            "wt": "56",
            "odds": "30",
            "winner": "POWER OF THE SEA"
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
        "last5": "10-6-1-2-3-.",
        "tissue": "11/2",
        "rank": 2,
        "verdict": "Last: 18 Dec 26 BAN 1200M 3/8 beaten 2 at 90/100 off 29, 59.5kg. 15 days out. HCP 34. Latest work 10 Dec BAN: Forever Royal (M Rajesh Kumar), Tiger Bay (Kiran Rai P), 1-35 1400 To 600 In 53 Level Jump And Former 5 Lengths Ahead.",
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
        "last5": "6-1-5-2-2-.",
        "tissue": "11/2",
        "rank": 3,
        "verdict": "Last: 18 Dec 26 BAN 1200M 2/8 beaten 0 at 6 off 27, 58.5kg. 15 days out. HCP 34. Latest work 31 Oct BAN: Anzac Parade (D Patel), Whitney (Tousif Khan), 40 They Level.",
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
        "last5": "1-9-12-7-8-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 12 Dec 26 BAN 1400M 8/11 beaten 13.25 at 25 off 27, 56kg. 21 days out. HCP -2. Latest work 17 Nov BAN: Tyaaraa (Rayan Ahmed) 1-9 600/39 Stretched out well",
        "similar": "Nearest trip: 12 Dec 26 BAN 1400M Class 4, 8/11 beaten 13.25 vs AUCTAV.",
        "form": [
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
          },
          {
            "date": "24 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "9",
            "field": "12",
            "beaten": "13.25L",
            "wt": "58",
            "odds": "",
            "winner": "TIPPED OFF"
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
        "last5": "7-5-2-7-2-.",
        "tissue": "77/10",
        "rank": 4,
        "verdict": "Last: 18 Dec 26 BAN 1400M 2/8 beaten 4.25 at 9 off 22, 61kg. 15 days out. HCP 31. Latest work 28 Nov BAN: Turkoman (Rb), Queen Maxima (B Nayak), 44.5 They Level.",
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
        "last5": "2-2-3-4-2-.",
        "tissue": "77/8",
        "rank": 5,
        "verdict": "Last: 25 Dec 26 BAN 1200M 2/12 beaten 1.5 at 10 off 19, 59.5kg. 8 days out. HCP 29. Latest work 22 Dec BAN: Mega Success (V R Jagadeesh), Double Scotch (A R Pradeep), 44 They Level.",
        "similar": "Nearest trip: 25 Dec 26 BAN 1200M Class 5, 2/12 beaten 1.5 vs ALLEGRO DANCE.",
        "form": [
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
          },
          {
            "date": "18 Sep 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 5",
            "pos": "2",
            "field": "12",
            "beaten": "11L",
            "wt": "58.5",
            "odds": "6",
            "winner": "MAJOR SAAB"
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
    "tissueNote": "120% book from HCP ranks. Win SOUTHERN FORCE (2).",
    "irPick": "1. HYPERDRIVE (1) 2. QUEENDOM (6) 3. STAR COMET (8)",
    "ourPick": "SOUTHERN FORCE (2)",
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
        "last5": "1-10-4-4-2-.",
        "tissue": "7/5",
        "rank": 2,
        "verdict": "Last: 18 Dec 26 BAN 1400M 2/9 beaten 6.5 at 9/2 off 43, 61.5kg. 15 days out. 3.5kg claim. HCP 50. Latest work 17 Nov BAN: Hyperdrive (RB) 1-31 600/48.5 Good jump",
        "similar": "Nearest trip: 18 Dec 26 BAN 1400M Class 4, 2/9 beaten 6.5 vs HIDDEN DREAMS.",
        "form": [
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
        "last5": "3-4-2-5-2-.",
        "tissue": "6/5",
        "rank": 1,
        "verdict": "Last: 31 Jul 26 BAN 1400M 2/12 beaten 2 at 6 off 42, 61kg. 155 days out. HCP 51. Latest work 29 Dec BAN: Sentimental Baby (Rayan Ahmed), Southern Force (Tousif Khan), 1-27.5 1200 To 600 In 46 They Jumped Out Well.",
        "similar": "Nearest trip: 31 Jul 26 BAN 1400M Class 4, 2/12 beaten 2 vs SASSY.",
        "form": [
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
          },
          {
            "date": "30 May 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "0",
            "field": "9",
            "beaten": "0L",
            "wt": "60.5",
            "odds": "",
            "winner": "STRAVINSKY"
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
        "last5": "8-8-7-6-1-.",
        "tissue": "11/2",
        "rank": 3,
        "verdict": "Last: 26 Feb 26 MUM 1200M 1/11 beaten won at 7 off 15, 55kg. 310 days out. HCP 40. Latest work 11 Dec BAN: Positano (Akshay Kumar), Renoir (Ashhad Asbar), Superstar (Shreyas Singh), Youreforfame (P Surya), Yourmylove (Suhas.k), 1-24.97 Won by:1 1/2,1 3/4,9 1/2 & 3/4 1st and 2nd named impressed",
        "similar": "Nearest trip: 26 Feb 26 MUM 1200M Class 5, 1/11 beaten 0 vs YOURMYLOVE.",
        "form": [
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
          },
          {
            "date": "05 Oct 24",
            "venue": "PUN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "8",
            "field": "13",
            "beaten": "7.5L",
            "wt": "51",
            "odds": "15",
            "winner": "ZENDAYA"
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
        "last5": "1-6-5-8-13-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 24 Oct 26 MYS 1600M 13/16 beaten 16.75 at 20 off 40, 60kg. 70 days out. HCP 9. Latest work 23 Dec BAN: Versace (Indrajeet) 45 Handy.",
        "similar": "Nearest trip: 31 Jul 26 BAN 1400M Class 4, 8/12 beaten 10.75 vs SASSY.",
        "form": [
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
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "10",
            "beaten": "8.75L",
            "wt": "59.5",
            "odds": "20",
            "winner": "IDI MINNAL"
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
        "last5": "1-3-7-8-9-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 25 Dec 26 BAN 1400M 9/12 beaten 19 at 20 off 37, 58.5kg. 8 days out. HCP 1. Latest work 16 Jun BAN: Magestic Persona (M Naveen) 1-10 600 In 39.5 Extended.",
        "similar": "Nearest trip: 25 Dec 26 BAN 1400M Class 4, 9/12 beaten 19 vs COSMIC QUEEN.",
        "form": [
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
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "7",
            "field": "10",
            "beaten": "10L",
            "wt": "60.5",
            "odds": "12",
            "winner": "IDI MINNAL"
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
        "last5": "2-1-9-2-4-.",
        "tissue": "149/8",
        "rank": 5,
        "verdict": "Last: 19 Jul 26 BAN 1400M 4/9 beaten 5 at 4 off 35, 57.5kg. 167 days out. HCP 29. Latest work 26 Dec BAN: Queendom (Shreyas Singh) 1-36.5 1200 In 1-21.5 1000 In 1-8 600 In 40.5 Worked Well.",
        "similar": "Nearest trip: 19 Jul 26 BAN 1400M Class 4, 4/9 beaten 5 vs ASHWA NEW YORK.",
        "form": [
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
          },
          {
            "date": "23 May 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "53",
            "odds": "2",
            "winner": "QUEENDOM"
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
        "jockey": "N Arvind Kumar",
        "wt": "57.5",
        "al": "",
        "shoes": "A",
        "eq": "TS-CNB",
        "rtg": "0 / 35",
        "last5": "5-3-1-7-4-.",
        "tissue": "49/5",
        "rank": 4,
        "verdict": "Last: 30 Jul 26 BAN 1600M 4/12 beaten 2.5 at 6 off 35, 57.5kg. 156 days out. HCP 35. Latest work 15 Dec BAN: Mamacita (Anish Anamo Hangal), Stalingrad (Arvind Kumar N), 1-25.5 1200 To 600 In 41 Level Jump And Former6 Lengths Ahead.",
        "similar": "Nearest trip: 01 May 26 BAN 1300M Class 4, 5/10 beaten 9.75 vs FREDERIKA.",
        "form": [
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
          },
          {
            "date": "24 May 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "3",
            "field": "9",
            "beaten": "2.25L",
            "wt": "53",
            "odds": "12",
            "winner": "STAR OF INDIA"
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
        "last5": "3-4-5-7-7-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 12 Dec 26 BAN 1400M 7/11 beaten 12 at 15 off 35, 60kg. 21 days out. HCP 19. Latest work 27 Dec BAN: Star Comet (Md Ashraf Reza) 1-14 600 In 42.5 Extended.",
        "similar": "Nearest trip: 12 Dec 26 BAN 1400M Class 4, 7/11 beaten 12 vs AUCTAV.",
        "form": [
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
          },
          {
            "date": "25 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "4",
            "field": "9",
            "beaten": "5.25L",
            "wt": "59.5",
            "odds": "",
            "winner": "DYNAMIC FORCE"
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
    "tissueNote": "120% book from HCP ranks. Win MAGNUS (2).",
    "irPick": "1. PEARL STAR (5) 2. TIPPED OFF (6) 3. MAGNUS (2)",
    "ourPick": "MAGNUS (2)",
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
        "last5": "4-1-2-1-2-.",
        "tissue": "12/5",
        "rank": 3,
        "verdict": "Last: 27 Nov 26 BAN 1400M 2/11 beaten 3.75 at 6 off 53, 56.5kg. 36 days out. HCP 48. Latest work 24 Dec BAN: Jade Mountain (V R Jagadeesh) 1-27.5 1000 In 1-12.5 600 In 42.5 Good.",
        "similar": "Nearest trip: 27 Nov 26 BAN 1400M Class 3, 2/11 beaten 3.75 vs BLACK IRISH.",
        "form": [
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
          },
          {
            "date": "24 May 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "2",
            "field": "8",
            "beaten": "2.25L",
            "wt": "60.5",
            "odds": "Even",
            "winner": "GLORIOUSNESS"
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
        "last5": "5-7-4-3-8-.",
        "tissue": "7/4",
        "rank": 1,
        "verdict": "Last: 12 Dec 26 BAN 1400M 8/9 beaten 9.5 at 6 off 60, 60kg. 21 days out. HCP 50. Latest work 30 Dec BAN: Magnus (Rayan Ahmed) 1-28.5 1000 In 1-13 600 In 43.5 Moved Well.",
        "similar": "Nearest trip: 25 Oct 26 MYS 1800M Class 3, 3/8 beaten 10.75 vs MAANA.",
        "form": [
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
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "1800m",
            "cls": "Class 3",
            "pos": "7",
            "field": "8",
            "beaten": "16.25L",
            "wt": "60",
            "odds": "15",
            "winner": "YOUREMANORBORNE"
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
        "last5": "6-6-5-11-8-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 20 Nov 26 BAN 1600M 8/10 beaten 13.75 at 40 off 51, 55.5kg. 43 days out. HCP 16. Latest work 25 Dec BAN: Echoes Of Time (Ashhad Asbar), Lone Ranger (Vishal Shivhare), D Fronx (Salman Khan), Gallon Of My Love (Angad), Charming Prospect (P Surya), Dr Colchester (V R Jagadeesh), Executive One (A R Pradeep), Rightly Noble (Suhas.k), Ladyness (Shreyas Singh), Flaming Sword (Tousif Khan), Ashwa New York (Darshan R N), 1-18.59 Won by:11 3/4,1 3/4,6 1/4,2,5 1/4,shd & 33 3/4 1st named impressed and last three named planted at gate",
        "similar": "Nearest trip: 20 Nov 26 BAN 1600M Class 3, 8/10 beaten 13.75 vs KNOTTY EMPEROR.",
        "form": [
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
          },
          {
            "date": "04 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "6",
            "field": "8",
            "beaten": "11.75L",
            "wt": "60",
            "odds": "7",
            "winner": "MANWAR"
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
        "last5": "4-4-10-5-4-.",
        "tissue": "71/5",
        "rank": 5,
        "verdict": "Last: 25 Dec 26 BAN 1600M 4/12 beaten 5.5 at 12 off 49, 54.5kg. 8 days out. HCP 33. Latest work 08 Dec BAN: Badshaah (RB) 1-15 600/43 Extended",
        "similar": "Nearest trip: 27 Jun 26 BAN 2000M Class 3, 4/8 beaten 3.75 vs YOUREMANORBORNE.",
        "form": [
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
          },
          {
            "date": "30 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 3",
            "pos": "10",
            "field": "12",
            "beaten": "10.75L",
            "wt": "56.5",
            "odds": "8",
            "winner": "SICYON"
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
        "last5": "8-1-7-6-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 18 Sep 26 MYS 1600M 6/6 beaten 16.25 at 12 off 43, 56kg. 106 days out. HCP 2. Latest work 18 Dec BAN: Pearl Star (J H Arul) 39 Moved Well.",
        "similar": "Nearest trip: 12 Jul 26 BAN 2000M Term Race, 7/8 beaten 10 vs D'ARTAGNAN.",
        "form": [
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
          },
          {
            "date": "03 May 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "8",
            "field": "11",
            "beaten": "8.5L",
            "wt": "54.5",
            "odds": "5",
            "winner": "BULLETPROOF"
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
        "last5": "3-1-9-2-8-.",
        "tissue": "41/4",
        "rank": 4,
        "verdict": "Last: 12 Dec 26 BAN 1800M 8/12 beaten 8.75 at 7 off 43, 61.5kg. 21 days out. HCP 36. Latest work 27 Dec BAN: Tipped Off (D Patel) 1-29 1000 In 1-11.5 600 In 42.5 Stretched Out Well.",
        "similar": "Nearest trip: 12 Dec 26 BAN 1800M Class 4, 8/12 beaten 8.75 vs ASTRAEUS.",
        "form": [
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
          },
          {
            "date": "24 Sep 26",
            "venue": "MYS",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "1",
            "field": "12",
            "beaten": "won",
            "wt": "58.5",
            "odds": "",
            "winner": "TIPPED OFF"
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
        "last5": "1-7-2-2-5-.",
        "tissue": "21/10",
        "rank": 2,
        "verdict": "Last: 12 Dec 26 BAN 1800M 5/12 beaten 3.75 at 12 off 42, 61kg. 21 days out. HCP 49. Latest work 26 Dec BAN: Mandate (Saqlain S) 1-55 1400 In 1-41 1200 In 1-26 1000 In 1-12.5 600 In 44 Impressed.",
        "similar": "Nearest trip: 12 Dec 26 BAN 1800M Class 4, 5/12 beaten 3.75 vs ASTRAEUS.",
        "form": [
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
          },
          {
            "date": "30 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 4",
            "pos": "7",
            "field": "12",
            "beaten": "5.75L",
            "wt": "55.5",
            "odds": "11/2",
            "winner": "LOTS OF LUCK"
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
        "last5": "7-1-.",
        "tissue": "39/2",
        "rank": 6,
        "verdict": "Last: 12 Dec 26 BAN 1600M 0/7 beaten 0 at ? off 42, 57kg. 21 days out. HCP 30. Latest work 21 Dec BAN: Zobel (S.saqlain) 1-41 1200/1-27 1000/1-13.5 600/45 Moved well",
        "similar": "Nearest trip: 12 Dec 26 BAN 1600M Term Race, 0/7 beaten 0 vs BLACK IRISH.",
        "form": [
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
        "last5": "6-4-4-6-4-.",
        "tissue": "1/1",
        "rank": 1,
        "verdict": "Last: 11 Dec 26 BAN 1200M 4/8 beaten 8 at 8 off 42, 61kg. 22 days out. 5kg claim. HCP 48. Latest work 04 Nov BAN: Lasya (Md Ashraf Reza) 1-15 600 In 43 Extended.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1200M Class 4, 4/8 beaten 8 vs EXCELLENCE.",
        "form": [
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
          },
          {
            "date": "10 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "4",
            "field": "12",
            "beaten": "8.5L",
            "wt": "54.5",
            "odds": "12",
            "winner": "FLAMING SWORD"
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
        "last5": "8-11-10-8-7-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 11 Dec 26 BAN 1200M 7/8 beaten 19.5 at 20 off 43, 61.5kg. 22 days out. HCP 17. Latest work 14 Jul BAN: Eclipse Pulse (Vinod Shinde), Jalwa (Vivek), 40 They Level.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1200M Class 4, 7/8 beaten 19.5 vs EXCELLENCE.",
        "form": [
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
          },
          {
            "date": "23 May 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "11",
            "field": "11",
            "beaten": "40.75L",
            "wt": "53",
            "odds": "20",
            "winner": "ALFONSINE"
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
        "last5": "1-3-8-2-3-.",
        "tissue": "43/10",
        "rank": 2,
        "verdict": "Last: 11 Dec 26 BAN 1100M 3/10 beaten 6 at 9/4 off 40, 60kg. 22 days out. HCP 38. Latest work 24 Dec BAN: Preview (Rb) 1-27.5 1000 In 1-11 600 In 43 Worked Well.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1100M Class 4, 3/10 beaten 6 vs ROUTING RUN.",
        "form": [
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
          },
          {
            "date": "19 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "3",
            "field": "10",
            "beaten": "4.75L",
            "wt": "60",
            "odds": "80/100",
            "winner": "DONCASTER BELLE"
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
        "last5": "3-7-1-.",
        "tissue": "43/10",
        "rank": 3,
        "verdict": "Last: 11 Dec 26 BAN 1100M 1/9 beaten won at 9/2 off 27, 55kg. 22 days out. HCP 38. Latest work 01 Dec BAN: Zakharova (Arvind Kumar N) 1-12.5 600 In 45 Easy.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1100M Class 4, 1/9 beaten 0 vs ZAKHAROVA.",
        "form": [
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
        "last5": "9-2-1-.",
        "tissue": "97/10",
        "rank": 4,
        "verdict": "Last: 25 Dec 26 BAN 1200M 0/12 beaten 0 at ? off 37, 58.5kg. 8 days out. HCP 31. Latest work 30 Dec BAN: Mandalay (Antony Raj) 1-15.5 600 In 44 Stretched.",
        "similar": "Nearest trip: 25 Dec 26 BAN 1200M Class 4, 0/12 beaten 0 vs EVERMORE.",
        "form": [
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
          },
          {
            "date": "24 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "9",
            "field": "16",
            "beaten": "10L",
            "wt": "54.5",
            "odds": "10",
            "winner": "GARZIAN"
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
        "last5": "6-.",
        "tissue": "183/8",
        "rank": 6,
        "verdict": "Last: 19 Jul 26 BAN 1200M 6/12 beaten 3.5 at 20 off ?, 56kg. 167 days out. HCP 23. Latest work 14 Jul BAN: Iron Flame (Antony Raj), Martanda (Rayan Ahmed), 1-21.5 1200 To 600 In 40 Level Jump And Former 5 Lengths Ahead.",
        "similar": "Nearest trip: 19 Jul 26 BAN 1200M Maiden, 6/12 beaten 3.5 vs EMINENT GOLD.",
        "form": [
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
        "last5": "8-7-6-7-2-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 31 Jul 26 BAN 1200M 2/11 beaten 2.25 at 20 off 27, 54kg. 155 days out. HCP 21. Latest work 18 Dec BAN: Lockheed (Angad), Fortissima (Arvind Kumar N), Martha (M Rajesh Kumar), Black Rainstorm (Vishal Shivhare), Double Vision (V R Jagadeesh), Super Charm (Darshan R N), Cosmic Reward (Ankit), Quintus Arrius (Tousif Khan), Ashwa Balwan (Mohd Talib), 1-20.35 Won By:7 1/2,1 1/2,1/2,2,2 1/2,19 3/4,7 3/4 & 43 1/2 1st Named Impressed And Double Vision And Quintus Arrius Slow Jump.",
        "similar": "Nearest trip: 31 Jul 26 BAN 1200M Class 4, 2/11 beaten 2.25 vs CARAT LOVE.",
        "form": [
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
          },
          {
            "date": "12 Jul 25",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "6",
            "field": "9",
            "beaten": "14.5L",
            "wt": "58",
            "odds": "20",
            "winner": "STAR OF INDIA"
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
        "last5": "2-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 11 Dec 26 BAN 1100M 2/10 beaten 3 at 12 off 27, 53.5kg. 22 days out. HCP 19. Latest work 30 Dec BAN: Maxima (J H Arul) 39 Moved Well.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1100M Class 4, 2/10 beaten 3 vs ROUTING RUN.",
        "form": [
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
        "jockey": "M Rajesh Kumar",
        "wt": "54",
        "al": "",
        "shoes": "A",
        "eq": "BLK-TS",
        "rtg": "30 / 28",
        "last5": "5-5-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 11 Dec 26 BAN 1200M 5/10 beaten 8.5 at 20 off 30, 57kg. 22 days out. HCP 13. Latest work 08 Dec BAN: Lift Yourself (M Rajesh Kumar), Fiery Love (Kiran Rai P), 1-22 600/42 Level jump and former finished distance ahead",
        "similar": "Nearest trip: 11 Dec 26 BAN 1200M Maiden, 5/10 beaten 8.5 vs MANDALAY.",
        "form": [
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
        "last5": "2-7-5-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 20 Jun 26 BAN 1200M 5/12 beaten 9.25 at 20 off 27, 53.5kg. 196 days out. HCP 6. Latest work 24 Nov BAN: Aces Up (M Naveen) 1-25 600/43 Good jump",
        "similar": "Nearest trip: 20 Jun 26 BAN 1200M Class 4, 5/12 beaten 9.25 vs BRIGHT THUNDER.",
        "form": [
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
        "last5": "9-11-7-10-6-.",
        "tissue": "27/2",
        "rank": 5,
        "verdict": "Last: 18 Dec 26 BAN 1400M 6/8 beaten 12.5 at 12 off 25, 62.5kg. 15 days out. 5kg claim. HCP 28. Latest work 03 May BAN: Promiseofthefuture (Pavan), Adelanto (Kiran Rai P), Eternal Glory (Darshan R N), 1-26.86 Won By:4 1/4 & 9 1/4 1st Named Impressed.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1100M Class 4, 10/10 beaten 34.25 vs ROUTING RUN.",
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
    "tissueNote": "120% book from HCP ranks. Win MONEY BAGS (2).",
    "irPick": "1. MONEY BAGS (2) 2. ECHOES OF TIME (1) 3. ELYSIUM (5)",
    "ourPick": "MONEY BAGS (2)",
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
        "last5": "3-1-2-7-1-.",
        "tissue": "33/10",
        "rank": 2,
        "verdict": "Last: 25 Oct 26 MYS 1600M 1/7 beaten won at 10 off 107, 57kg. 69 days out. HCP 115. Latest work 25 Dec BAN: Echoes Of Time (Ashhad Asbar), Lone Ranger (Vishal Shivhare), D Fronx (Salman Khan), Gallon Of My Love (Angad), Charming Prospect (P Surya), Dr Colchester (V R Jagadeesh), Executive One (A R Pradeep), Rightly Noble (Suhas.k), Ladyness (Shreyas Singh), Flaming Sword (Tousif Khan), Ashwa New York (Darshan R N), 1-18.59 Won by:11 3/4,1 3/4,6 1/4,2,5 1/4,shd & 33 3/4 1st named impressed and last three named planted at gate",
        "similar": "Nearest trip: 25 Oct 26 MYS 1600M Term Race, 1/7 beaten 0 vs ECHOES OF TIME.",
        "form": [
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
          },
          {
            "date": "30 Aug 26",
            "venue": "HYD",
            "dist": "1400m",
            "cls": "Class 1",
            "pos": "1",
            "field": "9",
            "beaten": "won",
            "wt": "50",
            "odds": "13/4",
            "winner": "ECHOES OF TIME"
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
        "last5": "1-1-3-2-1-.",
        "tissue": "8/5",
        "rank": 1,
        "verdict": "Last: 20 Nov 26 BAN 1200M 1/8 beaten won at 52/100 off 120, 60.5kg. 43 days out. HCP 120. Latest work 30 Dec BAN: Money Bags (Rb) 1-6 600 In 37 Good.",
        "similar": "Nearest trip: 20 Nov 26 BAN 1200M For Horses, 1/8 beaten 0 vs MONEY BAGS.",
        "form": [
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
          },
          {
            "date": "09 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Term Race",
            "pos": "1",
            "field": "8",
            "beaten": "won",
            "wt": "60",
            "odds": "65/100",
            "winner": "MONEY BAGS"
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
        "last5": "1-5-6-1-4-.",
        "tissue": "95/8",
        "rank": 5,
        "verdict": "Last: 20 Nov 26 BAN 1200M 4/8 beaten 4 at 6 off 111, 55.5kg. 43 days out. HCP 104. Latest work 27 Dec BAN: Efficacy (Shreyas Singh) 1-38 1200 In 1-23.5 1000 In 1-10 600 In 42 Stretched Out Well.",
        "similar": "Nearest trip: 20 Nov 26 BAN 1200M For Horses, 4/8 beaten 4 vs MONEY BAGS.",
        "form": [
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
          },
          {
            "date": "04 Sep 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Term Race",
            "pos": "5",
            "field": "5",
            "beaten": "5.5L",
            "wt": "54",
            "odds": "13/2",
            "winner": "MONEY BAGS"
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
        "last5": "1-6-3-3-4-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 11 Dec 26 BAN 1600M 4/4 beaten 13.25 at 12 off 91, 57kg. 22 days out. HCP 61. Latest work 29 Dec BAN: Emphatic (D Patel) 42.5 Good.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1600M For Horses, 4/4 beaten 13.25 vs FREDERIKA.",
        "form": [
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
          },
          {
            "date": "24 Sep 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 1",
            "pos": "6",
            "field": "12",
            "beaten": "5.5L",
            "wt": "54.5",
            "odds": "",
            "winner": "MASATO"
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
        "last5": "2-1-3-1-2-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 15 Nov 26 PUN 2000M 2/4 beaten 2.5 at 8 off 99, 54.5kg. 48 days out. HCP 89. Latest work 27 Dec BAN: Elysium (Shreyas Singh) 1-20 1000 In 1-6 600 In 38 Worked Well.",
        "similar": "Nearest trip: 22 Aug 26 PUN 1600M Class 2, 3/6 beaten 1.25 vs DREAMER.",
        "form": [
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
          },
          {
            "date": "11 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Class 2",
            "pos": "1",
            "field": "6",
            "beaten": "won",
            "wt": "56.5",
            "odds": "7/2",
            "winner": "ELYSIUM"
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
        "last5": "10-3-5-2-4-.",
        "tissue": "15/4",
        "rank": 4,
        "verdict": "Last: 16 Dec 26 MYS 1200M 4/9 beaten 2 at 3/2 off 104, 62kg. 17 days out. HCP 114. Latest work 29 Dec MYS: Crown Drive (RB) 1-24 1000/1.05, 800/51, 600/39, Shaped Well.",
        "similar": "Nearest trip: 16 Dec 26 MYS 1200M Class 1, 4/9 beaten 2 vs RISE AGAIN.",
        "form": [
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
          },
          {
            "date": "09 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Term Race",
            "pos": "3",
            "field": "8",
            "beaten": "4L",
            "wt": "55",
            "odds": "15",
            "winner": "MONEY BAGS"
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
        "last5": "3-2-1-5-1-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 18 Dec 26 BAN 1200M 1/3 beaten won at 12 off 92, 56kg. 15 days out. HCP 97. Latest work 08 Dec BAN: Promiseofthefuture (Rozario) 1-25.5 600/44 Good jump",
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
        "last5": "8-2-4-3-2-.",
        "tissue": "33/10",
        "rank": 3,
        "verdict": "Last: 18 Dec 26 BAN 1200M 2/3 beaten 0.5 at 68/100 off 103, 61.5kg. 15 days out. HCP 115. Latest work 12 Dec BAN: Ricardo (Antony Raj) 1-28 1000/1-11.5, 600/42 Good",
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
    "tissueNote": "120% book from HCP ranks. Win RAW JUSTICE (4).",
    "irPick": "1. NORTHERN WINDS (3) 2. SURGE QUANTUM (5) 3. LUCKY COMET (2)",
    "ourPick": "RAW JUSTICE (4)",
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
        "last5": "-",
        "tissue": "47/10",
        "rank": 2,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 0.",
        "similar": "No race form.",
        "form": [],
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
        "last5": "-",
        "tissue": "47/10",
        "rank": 3,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 0.",
        "similar": "No race form.",
        "form": [],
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
        "last5": "-",
        "tissue": "47/10",
        "rank": 4,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 0.",
        "similar": "No race form.",
        "form": [],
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
        "last5": "3-.",
        "tissue": "17/8",
        "rank": 1,
        "verdict": "Last: 18 Dec 26 BAN 1300M 3/5 beaten 11.25 at 20 off ?, 56kg. 15 days out. HCP 6. Latest work 29 Dec BAN: Lucky Comet (Trevor Patel), Raw Justice (Saqlain S), 1-28.5 1000 In 1-14 600 In 44 Former 1 Lengths Ahead.",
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
        "last5": "-",
        "tissue": "47/10",
        "rank": 5,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 0.",
        "similar": "No race form.",
        "form": [],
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
        "last5": "-",
        "tissue": "47/10",
        "rank": 6,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 0.",
        "similar": "No race form.",
        "form": [],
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
    "tissueNote": "120% book from HCP ranks. Win MOONVEIL (4).",
    "irPick": "1. MOONVEIL (4) 2. MYRINA (5) 3. YARRA YARRA (6)",
    "ourPick": "MOONVEIL (4)",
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
        "last5": "6-8-1-2-4-.",
        "tissue": "23/1",
        "rank": 3,
        "verdict": "Last: 12 Dec 26 BAN 1800M 4/12 beaten 2 at 20 off 34, 57kg. 21 days out. HCP 34. Latest work 26 Dec BAN: Estelle (Saqlain S) 1-57 1400 In 1-41 1200 In 1-27.5 1000 In 1-14 600 In 45.5 Stretched Out Well.",
        "similar": "Nearest trip: 12 Dec 26 BAN 1800M Class 4, 4/12 beaten 2 vs ASTRAEUS.",
        "form": [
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
          },
          {
            "date": "11 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "8",
            "field": "11",
            "beaten": "7.75L",
            "wt": "53.5",
            "odds": "20",
            "winner": "LOTS OF LUCK"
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
        "last5": "10-2-3-1-5-.",
        "tissue": "24/1",
        "rank": 6,
        "verdict": "Last: 27 Nov 26 BAN 1600M 5/5 beaten 8.25 at 20 off 40, 57kg. 36 days out. HCP 23. Latest work 26 Dec BAN: Fine Silver (A R Pradeep) 1-29 1000 In 1-14.5 600 In 45.5 Pushed.",
        "similar": "Nearest trip: 27 Nov 26 BAN 1600M Term Race, 5/5 beaten 8.25 vs MAHOGANY.",
        "form": [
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
          },
          {
            "date": "31 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Maiden",
            "pos": "2",
            "field": "7",
            "beaten": "2.25L",
            "wt": "54.5",
            "odds": "20",
            "winner": "ROYAL LEGACY"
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
        "last5": "8-4-1-2-.",
        "tissue": "49/10",
        "rank": 2,
        "verdict": "Last: 12 Dec 26 BAN 1800M 2/12 beaten 0.75 at 5/2 off 38, 59kg. 21 days out. HCP 48. Latest work 05 Dec BAN: Majestic Legacy (Aleemuddin) 1-13.5 600 In 43 Stretched.",
        "similar": "Nearest trip: 12 Dec 26 BAN 1800M Class 4, 2/12 beaten 0.75 vs ASTRAEUS.",
        "form": [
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
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "8",
            "field": "10",
            "beaten": "18.5L",
            "wt": "54.5",
            "odds": "12",
            "winner": "ASTERION"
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
        "last5": "5-4-1-2-2-.",
        "tissue": "1/4",
        "rank": 1,
        "verdict": "Last: 27 Nov 26 BAN 1600M 2/5 beaten 3 at 9/4 off 68, 57kg. 36 days out. HCP 65. Latest work 24 Dec BAN: Moonveil (Trevor Patel) 1-56 1400 In 1-40.5 1200 In 1-26 1000 In 1-12.5 600 In 43 Stretched In The Last Part.",
        "similar": "Nearest trip: 27 Nov 26 BAN 1600M Term Race, 2/5 beaten 3 vs MAHOGANY.",
        "form": [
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
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "2000m",
            "cls": "Term Race",
            "pos": "4",
            "field": "8",
            "beaten": "4.5L",
            "wt": "54.5",
            "odds": "20",
            "winner": "D'ARTAGNAN"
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
        "last5": "7-12-1-7-.",
        "tissue": "24/1",
        "rank": 5,
        "verdict": "Last: 06 Dec 26 HYD 1600M 7/9 beaten 6.5 at 10 off 36, 57kg. 27 days out. HCP 24. Latest work 25 Dec BAN: Myrina (Shreyas Singh) 1-41 1200/1-26, 1000/1-12, 600/45 Well in hand",
        "similar": "Nearest trip: 06 Dec 26 HYD 1600M Term Race, 7/9 beaten 6.5 vs LOVE ALL.",
        "form": [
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
          },
          {
            "date": "13 Sep 26",
            "venue": "PUN",
            "dist": "1600m",
            "cls": "Term Race",
            "pos": "7",
            "field": "7",
            "beaten": "44.25L",
            "wt": "48.5",
            "odds": "20",
            "winner": "JAANDAAR"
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
        "last5": "4-3-3-11-6-.",
        "tissue": "24/1",
        "rank": 4,
        "verdict": "Last: 06 Dec 26 HYD 1600M 6/9 beaten 5.75 at 20 off 42, 57kg. 27 days out. HCP 32. Latest work 25 Dec BAN: Yarra Yarra (Antony Raj) 1-54 1400/1-39, 1200/1-24.5, 1000/1-10, 600/42.5 Stretched out well",
        "similar": "Nearest trip: 06 Dec 26 HYD 1600M Term Race, 6/9 beaten 5.75 vs LOVE ALL.",
        "form": [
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
          },
          {
            "date": "03 Sep 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "3",
            "field": "12",
            "beaten": "1.5L",
            "wt": "60",
            "odds": "4",
            "winner": "AUSPICIOUS KING"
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
        "last5": "5-3-1-1-2-.",
        "tissue": "11/8",
        "rank": 1,
        "verdict": "Last: 12 Dec 26 BAN 1200M 2/8 beaten 0 at 10 off 79, 60kg. 21 days out. HCP 89. Latest work 25 Nov BAN: Valiant Stream (Shreyas S) 1-24 1000/1-10 600/44 Impressed.",
        "similar": "Nearest trip: 12 Dec 26 BAN 1200M Class 2, 2/8 beaten 0 vs GLORIOUSNESS.",
        "form": [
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
          },
          {
            "date": "12 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "3",
            "field": "8",
            "beaten": "4.5L",
            "wt": "58.5",
            "odds": "20",
            "winner": "STARZELLA"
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
        "last5": "7-5-1-2-6-.",
        "tissue": "69/8",
        "rank": 4,
        "verdict": "Last: 12 Dec 26 BAN 1200M 6/8 beaten 6.5 at 10 off 75, 58kg. 21 days out. 3.5kg claim. HCP 75. Latest work 29 Dec BAN: Fire Of Love (Trevor Patel), Jersey King (Tousif Khan), 1-30 1000 In 1-13.5 600 In 43, They Moved Together.",
        "similar": "Nearest trip: 12 Dec 26 BAN 1200M Class 2, 6/8 beaten 6.5 vs GLORIOUSNESS.",
        "form": [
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
          },
          {
            "date": "30 Jul 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "5",
            "field": "12",
            "beaten": "6L",
            "wt": "61",
            "odds": "20",
            "winner": "STORM SHADOW"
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
        "last5": "1-9-1-2-2-.",
        "tissue": "12/1",
        "rank": 5,
        "verdict": "Last: 24 Oct 26 MYS 1200M 2/16 beaten 0.75 at 10 off 71, 56kg. 70 days out. HCP 72. Latest work 29 Dec BAN: Careless Whisper (J H Arul), Vibrant Queen (Saqlain S), 1-22 1200 To 600 In 40 They Jumped Out Well.",
        "similar": "Nearest trip: 24 Oct 26 MYS 1200M Class 2, 2/16 beaten 0.75 vs FLIGHT ON.",
        "form": [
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
          },
          {
            "date": "10 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "0",
            "field": "12",
            "beaten": "0L",
            "wt": "60",
            "odds": "",
            "winner": "FLAMING SWORD"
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
        "last5": "4-2-1-11-1-.",
        "tissue": "29/10",
        "rank": 2,
        "verdict": "Last: 12 Dec 26 BAN 1200M 1/8 beaten won at 40 off 67, 54kg. 21 days out. 5kg claim. HCP 84. Latest work 27 Sep BAN: Gloriousness (Suraj Narredu) 39.5 Moved Well.",
        "similar": "Nearest trip: 12 Dec 26 BAN 1200M Class 2, 1/8 beaten 0 vs GLORIOUSNESS.",
        "form": [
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
          },
          {
            "date": "30 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 3",
            "pos": "2",
            "field": "12",
            "beaten": "3L",
            "wt": "57.5",
            "odds": "6",
            "winner": "VIBRANT QUEEN"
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
        "last5": "2-5-2-9-4-.",
        "tissue": "24/1",
        "rank": 12,
        "verdict": "Last: 28 Nov 26 BAN 1500M 4/5 beaten 18.75 at 25 off 75, 57.5kg. 35 days out. HCP 34. Latest work 29 Dec BAN: Power Of Beauty (J H Arul) 1-29.5 1000 In 1-14 600 In 43.5 Moved On The Bit.",
        "similar": "Nearest trip: 15 Oct 26 MYS 1400M Class 2, 9/10 beaten 10.75 vs SASSY SARAH.",
        "form": [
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
          },
          {
            "date": "26 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "5",
            "field": "10",
            "beaten": "7.5L",
            "wt": "57",
            "odds": "6",
            "winner": "AQUASTIC"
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
        "last5": "5-1-1-1-.",
        "tissue": "12/1",
        "rank": 6,
        "verdict": "Last: 11 Dec 26 BAN 1300M 1/8 beaten won at 70/100 off 57, 60kg. 22 days out. HCP 72. Latest work 29 Dec BAN: Born To Rise (Suraj Narredu) 41.5 Moved Well.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1300M Class 3, 1/8 beaten 0 vs BORN TO RISE.",
        "form": [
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
          },
          {
            "date": "25 Jul 26",
            "venue": "BAN",
            "dist": "1100m",
            "cls": "Maiden",
            "pos": "1",
            "field": "10",
            "beaten": "won",
            "wt": "56",
            "odds": "5/2",
            "winner": "BORN TO RISE"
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
        "last5": "7-8-4-6-8-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 12 Dec 26 BAN 1200M 8/8 beaten 10.25 at 30 off 74, 57.5kg. 21 days out. HCP 59. Latest work 28 Dec BAN: Magnus (Rayan Ahmed), Don Carlos (Tousif Khan), 1-14 600 In 46 They Were Handy And Level.",
        "similar": "Nearest trip: 12 Dec 26 BAN 1200M Class 2, 8/8 beaten 10.25 vs GLORIOUSNESS.",
        "form": [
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
          },
          {
            "date": "25 Sep 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "8",
            "field": "12",
            "beaten": "15.75L",
            "wt": "59",
            "odds": "",
            "winner": "SICYON"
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
        "last5": "2-11-1-3-4-.",
        "tissue": "31/4",
        "rank": 3,
        "verdict": "Last: 26 Jul 26 BAN 1200M 4/10 beaten 5 at 11/2 off 73, 56.5kg. 160 days out. 5kg claim. HCP 76. Latest work 29 Dec BAN: Rodney (Anish Anamo Hangal) 1-43 1200 To 600 In 50.5 Good Jump.",
        "similar": "Nearest trip: 26 Jul 26 BAN 1200M Class 2, 4/10 beaten 5 vs AQUASTIC.",
        "form": [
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
          },
          {
            "date": "02 Mar 25",
            "venue": "CHE",
            "dist": "2400m",
            "cls": "Term Race",
            "pos": "11",
            "field": "13",
            "beaten": "34.75L",
            "wt": "57",
            "odds": "30",
            "winner": "REDEFINED"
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
        "last5": "6-7-1-2-1-.",
        "tissue": "67/5",
        "rank": 7,
        "verdict": "Last: 31 Aug 26 HYD 1200M 1/8 beaten won at 6/10 off 65, 61kg. 124 days out. HCP 71. Latest work 25 Dec BAN: Perfect Attitude (Antony Raj) 1-26 1000/1-9, 600/42 Impressed",
        "similar": "Nearest trip: 31 Aug 26 HYD 1200M Class 3, 1/8 beaten 0 vs PERFECT ATTITUDE.",
        "form": [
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
          },
          {
            "date": "20 Jun 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 3",
            "pos": "7",
            "field": "10",
            "beaten": "8.5L",
            "wt": "55",
            "odds": "6",
            "winner": "GLORIOUS STRIDES"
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
        "last5": "2-1-4-4-4-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 12 Dec 26 BAN 1200M 4/8 beaten 2.5 at 10 off 68, 54.5kg. 21 days out. HCP 62. Latest work 08 Dec BAN: Bellucci (Rozario), Felisa (Arvind Kumar N), 40 They level",
        "similar": "Nearest trip: 12 Dec 26 BAN 1200M Class 2, 4/8 beaten 2.5 vs GLORIOUSNESS.",
        "form": [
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
          },
          {
            "date": "26 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "0",
            "field": "10",
            "beaten": "0L",
            "wt": "54",
            "odds": "",
            "winner": "AQUASTIC"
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
        "last5": "3-7-9-9-5-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 12 Dec 26 BAN 1200M 5/8 beaten 3 at 40 off 68, 54.5kg. 21 days out. HCP 61. Latest work 08 Dec BAN: N R I Ace (Sameer Qureshi) 43.5 Stretched",
        "similar": "Nearest trip: 12 Dec 26 BAN 1200M Class 2, 5/8 beaten 3 vs GLORIOUSNESS.",
        "form": [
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
          },
          {
            "date": "08 Oct 26",
            "venue": "MYS",
            "dist": "1200m",
            "cls": "Class 2",
            "pos": "7",
            "field": "12",
            "beaten": "6L",
            "wt": "57",
            "odds": "13/10",
            "winner": "GOLD RIDE"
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
        "last5": "5-7-10-4-9-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 12 Dec 26 BAN 1400M 9/9 beaten 15 at 20 off 63, 61.5kg. 21 days out. 3.5kg claim. HCP 50. Latest work 08 Dec BAN: All Attraction (Salman Khan) 39.5 Pushed",
        "similar": "Nearest trip: 12 Dec 26 BAN 1400M Class 3, 9/9 beaten 15 vs FINAL CALL.",
        "form": [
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
          },
          {
            "date": "15 Oct 26",
            "venue": "MYS",
            "dist": "1400m",
            "cls": "Class 2",
            "pos": "7",
            "field": "10",
            "beaten": "8L",
            "wt": "54.5",
            "odds": "10",
            "winner": "SASSY SARAH"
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
        "last5": "8-4-10-1-5-.",
        "tissue": "5/2",
        "rank": 1,
        "verdict": "Last: 11 Dec 26 BAN 1100M 5/10 beaten 9 at 15 off 34, 57kg. 22 days out. 5kg claim. HCP 31. Latest work 27 Dec BAN: Dasadyu (Md Ashraf Reza) 43 Stretched.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1100M Class 4, 5/10 beaten 9 vs ROUTING RUN.",
        "form": [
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
          },
          {
            "date": "30 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "4",
            "field": "9",
            "beaten": "9L",
            "wt": "62.5",
            "odds": "5",
            "winner": "SWEET WINNER"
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
        "last5": "1-4-5-7-4-.",
        "tissue": "24/1",
        "rank": 7,
        "verdict": "Last: 11 Dec 26 BAN 1100M 4/10 beaten 8.25 at 20 off 28, 54kg. 22 days out. HCP 11. Latest work 22 Dec BAN: Bezawada Sultan (Ganesh Shingade), Mericle Beauty (Kiran Rai P), 1-18.5 1200 To 600 In 39.5 Level Jump And Former Extended And Finished 8 Lengths Ahead.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1100M Class 4, 4/10 beaten 8.25 vs ROUTING RUN.",
        "form": [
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
          },
          {
            "date": "28 Jun 26",
            "venue": "BAN",
            "dist": "1400m",
            "cls": "Class 4",
            "pos": "4",
            "field": "8",
            "beaten": "16.5L",
            "wt": "58.5",
            "odds": "20",
            "winner": "STEELY CHALLENGE"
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
        "last5": "6-12-7-.",
        "tissue": "24/1",
        "rank": 11,
        "verdict": "Last: 11 Dec 26 BAN 1100M 7/9 beaten 19 at 25 off 30, 56.5kg. 22 days out. HCP -2. Latest work 08 Dec BAN: Nimbus Speed (Tousif Khan), Grandworld (Bharat Mal), 1-15 600/45 Former 6 lengths ahead",
        "similar": "Nearest trip: 11 Dec 26 BAN 1100M Class 4, 7/9 beaten 19 vs ZAKHAROVA.",
        "form": [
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
          },
          {
            "date": "11 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Term Race",
            "pos": "12",
            "field": "12",
            "beaten": "28.75L",
            "wt": "56",
            "odds": "20",
            "winner": "SEIZE THE GREY"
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
        "last5": "8-6-.",
        "tissue": "24/1",
        "rank": 8,
        "verdict": "Last: 11 Dec 26 BAN 1200M 6/10 beaten 10 at 20 off 30, 57kg. 22 days out. HCP 10. Latest work 24 Dec BAN: Signs Of Change (Laxman), Bonifacio (Dashrath Singh), 1-14 600 In 41.5 They Impressed.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1200M Maiden, 6/10 beaten 10 vs MANDALAY.",
        "form": [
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
        "last5": "9-6-3-3-4-.",
        "tissue": "5/2",
        "rank": 2,
        "verdict": "Last: 25 Dec 26 BAN 1200M 4/12 beaten 2 at 12 off 27, 59kg. 8 days out. HCP 31. Latest work 17 Jul BAN: Black Rainforest (Rb) 44 Stretched.",
        "similar": "Nearest trip: 25 Dec 26 BAN 1200M Class 4, 4/12 beaten 2 vs APPROVAL.",
        "form": [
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
          },
          {
            "date": "08 Nov 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "12",
            "beaten": "9.25L",
            "wt": "54",
            "odds": "20",
            "winner": "JADE MOUNTAIN"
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
        "last5": "-",
        "tissue": "21/5",
        "rank": 3,
        "verdict": "Last: 13 Nov 26 BAN 1200M 0/11 beaten 0 at ? off 27, 53.5kg. 50 days out. HCP 27. Latest work 26 Dec BAN: Icing (Anish Anamo Hangal) 45 Pushed.",
        "similar": "Nearest trip: 13 Nov 26 BAN 1200M Class 4, 0/11 beaten 0 vs RAVISHING QUEEN.",
        "form": [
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
        "last5": "5-2-6-4-3-.",
        "tissue": "24/1",
        "rank": 10,
        "verdict": "Last: 11 Dec 26 BAN 1200M 3/8 beaten 9.25 at 5 off 26, 53kg. 22 days out. HCP 4. Latest work 20 Nov BAN: Windcleaver (Vishwa V) 43 Stretched.",
        "similar": "Nearest trip: 11 Dec 26 BAN 1200M Class 4, 3/8 beaten 9.25 vs ANNABELLE.",
        "form": [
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
          },
          {
            "date": "30 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 5",
            "pos": "2",
            "field": "9",
            "beaten": "0.5L",
            "wt": "62",
            "odds": "8",
            "winner": "SWEET WINNER"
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
        "last5": "-",
        "tissue": "43/8",
        "rank": 4,
        "verdict": "No published form. First starter or unraced on the IndiaRace card. HCP 25.",
        "similar": "No race form.",
        "form": [],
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
        "last5": "10-6-6-4-.",
        "tissue": "85/8",
        "rank": 5,
        "verdict": "Last: 12 Dec 26 BAN 1200M 4/8 beaten 16 at 12 off 25, 62.5kg. 21 days out. 3.5kg claim. HCP 19. Latest work 23 Sep BAN: Bay View (Rb) 1-35 1200 To 600 In 43 Good Jump.",
        "similar": "Nearest trip: 12 Dec 26 BAN 1200M Class 5, 4/8 beaten 16 vs JAILER.",
        "form": [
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
          },
          {
            "date": "19 Jul 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Maiden",
            "pos": "10",
            "field": "12",
            "beaten": "21L",
            "wt": "54.5",
            "odds": "15",
            "winner": "EMINENT GOLD"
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
        "last5": "3-6-6-9-.",
        "tissue": "24/1",
        "rank": 12,
        "verdict": "Last: 31 Jul 26 BAN 1200M 0/11 beaten 0 at ? off 23, 52kg. 155 days out. HCP -7. Latest work 26 Jul BAN: Double Your Money (M Naveen), Sweet Winner (Ashhad Asbar), 1-8 600 In 39 They Moved Well.",
        "similar": "Nearest trip: 31 Jul 26 BAN 1200M Class 4, 0/11 beaten 0 vs CARAT LOVE.",
        "form": [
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
          },
          {
            "date": "03 May 26",
            "venue": "BAN",
            "dist": "1200m",
            "cls": "Class 4",
            "pos": "6",
            "field": "9",
            "beaten": "8.25L",
            "wt": "52.5",
            "odds": "15",
            "winner": "JADE MOUNTAIN"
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
        "last5": "8-5-7-5-6-.",
        "tissue": "145/8",
        "rank": 6,
        "verdict": "Last: 18 Dec 26 BAN 1200M 6/8 beaten 8.25 at 10 off 25, 57.5kg. 15 days out. HCP 14. Latest work 01 Sep BAN: Dr Ash (M Naveen) 1-34 1200 To 600 In 47 Good Jump.",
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
        "last5": "7-3-.",
        "tissue": "24/1",
        "rank": 9,
        "verdict": "Last: 13 Jun 26 BAN 1400M 3/8 beaten 16.5 at 3 off 22, 61kg. 203 days out. 3.5kg claim. HCP 9. Latest work 26 Dec BAN: Ice Queen (Salman Khan) 39 Stretched.",
        "similar": "Nearest trip: 13 Jun 26 BAN 1400M Class 5, 3/8 beaten 16.5 vs COSMIC QUEEN.",
        "form": [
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
            "days": 156,
            "card": "185",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1600,
            "rtg": 43,
            "cls": "Class 3",
            "wt": 51.5
          },
          "l1": {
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
          "nty": 0.75,
          "open": null,
          "tissue": "3/5",
          "rank": 1,
          "speed": 12.21,
          "track": 85,
          "distDelta": -100,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 48,
          "dp": 3,
          "days": 22,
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
            "days": 55,
            "card": "8",
            "pos": 8,
            "odds": "25",
            "btl": 8.75,
            "lto": 16,
            "distM": 1400,
            "rtg": 33,
            "cls": "Class 4",
            "wt": 56.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.84,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 4,
          "dp": 6,
          "days": 43,
          "tone": "plain",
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
            "days": 43,
            "card": "17",
            "pos": 7,
            "odds": "5",
            "btl": 7.5,
            "lto": 15,
            "distM": 1200,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 55
          },
          "l1": {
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
          "nty": 4.5,
          "open": null,
          "tissue": "227/10",
          "rank": 6,
          "speed": 12.66,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -1.5,
          "cls": "Class 4",
          "hcp": 21,
          "dp": 3,
          "days": 22,
          "tone": "plain",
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
            "days": 43,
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
          "nty": 2.5,
          "open": null,
          "tissue": "11/2",
          "rank": 2,
          "speed": 12.33,
          "track": 85,
          "distDelta": -100,
          "wtDelta": -5,
          "cls": "Class 4",
          "hcp": 34,
          "dp": 2,
          "days": 15,
          "tone": "pick",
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
            "days": 36,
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
          "nty": 5,
          "open": null,
          "tissue": "11/2",
          "rank": 3,
          "speed": 12.22,
          "track": 85,
          "distDelta": -100,
          "wtDelta": -4.5,
          "cls": "Class 4",
          "hcp": 34,
          "dp": 2,
          "days": 15,
          "tone": "pick",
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
            "days": 43,
            "card": "23",
            "pos": 7,
            "odds": "30",
            "btl": 19.5,
            "lto": -14,
            "distM": 1300,
            "rtg": 29,
            "cls": "Class 4",
            "wt": 54.5
          },
          "l1": {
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
          "nty": 6,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.78,
          "track": 85,
          "distDelta": 100,
          "wtDelta": -3.5,
          "cls": "Class 4",
          "hcp": -2,
          "dp": 3,
          "days": 21,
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
            "days": 78,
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
          "nty": null,
          "open": null,
          "tissue": "77/10",
          "rank": 4,
          "speed": 12.41,
          "track": 85,
          "distDelta": 100,
          "wtDelta": -9,
          "cls": "Class 5",
          "hcp": 31,
          "dp": 2,
          "days": 15,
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
            "days": 22,
            "card": "46",
            "pos": 4,
            "odds": "13/4",
            "btl": 5.75,
            "lto": 25,
            "distM": 1500,
            "rtg": 21,
            "cls": "Class 5",
            "wt": 60.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "77/8",
          "rank": 5,
          "speed": 12.43,
          "track": 85,
          "distDelta": -100,
          "wtDelta": -8,
          "cls": "Class 5",
          "hcp": 29,
          "dp": 1,
          "days": 8,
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
          7
        ],
        "hcpRtg": [
          1,
          4,
          5,
          7
        ],
        "speed": [
          1,
          5,
          4,
          7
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
            "days": 35,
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
          "l1": {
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
          "nty": 2.5,
          "open": null,
          "tissue": "7/5",
          "rank": 2,
          "speed": 12.4,
          "track": 85,
          "distDelta": 100,
          "wtDelta": 1,
          "cls": "Class 4",
          "hcp": 50,
          "dp": 2,
          "days": 15,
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
            "days": 167,
            "card": "162",
            "pos": 5,
            "odds": "6",
            "btl": 6.75,
            "lto": 19,
            "distM": 1400,
            "rtg": 43,
            "cls": "Class 3",
            "wt": 51.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "6/5",
          "rank": 1,
          "speed": 12.25,
          "track": 85,
          "distDelta": 100,
          "wtDelta": 1.5,
          "cls": "Class 4",
          "hcp": 51,
          "dp": 22,
          "days": 155,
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
            "days": 357,
            "card": "67",
            "pos": 6,
            "odds": "9/2",
            "btl": 5.5,
            "lto": 8,
            "distM": 1400,
            "rtg": 17,
            "cls": "Class 5",
            "wt": 54.5
          },
          "l1": {
            "days": 310,
            "card": "135",
            "pos": 1,
            "odds": "7",
            "btl": 0,
            "lto": 40,
            "distM": 1200,
            "rtg": 15,
            "cls": "Class 5",
            "wt": 55
          },
          "nty": null,
          "open": null,
          "tissue": "11/2",
          "rank": 3,
          "speed": 11.87,
          "track": 50,
          "distDelta": -100,
          "wtDelta": 5,
          "cls": "Class 5",
          "hcp": 40,
          "dp": 44,
          "days": 310,
          "tone": "pick",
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
            "days": 155,
            "card": "192",
            "pos": 8,
            "odds": "10",
            "btl": 10.75,
            "lto": 27,
            "distM": 1400,
            "rtg": 40,
            "cls": "Class 4",
            "wt": 60
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 13.34,
          "track": 70,
          "distDelta": 300,
          "wtDelta": -1,
          "cls": "Class 4",
          "hcp": 9,
          "dp": 10,
          "days": 70,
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
            "days": 21,
            "card": "63",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1400,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 58.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 13.01,
          "track": 85,
          "distDelta": 100,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 1,
          "dp": 1,
          "days": 8,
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
            "days": 188,
            "card": "119",
            "pos": 2,
            "odds": "10",
            "btl": 4.75,
            "lto": 33,
            "distM": 1400,
            "rtg": 32,
            "cls": "Class 4",
            "wt": 60
          },
          "l1": {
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
          "nty": 1.8,
          "open": null,
          "tissue": "149/8",
          "rank": 5,
          "speed": 12.82,
          "track": 85,
          "distDelta": 100,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 29,
          "dp": 24,
          "days": 167,
          "tone": "risk",
          "hcpKg": 0
        },
        {
          "cloth": 7,
          "draw": 4,
          "name": "STALINGRAD",
          "filly": false,
          "trainer": "K Pradeep Annaiah",
          "jockey": "N Arvind Kumar",
          "age": "5y b g",
          "wt": 57.5,
          "al": "",
          "bnc": 35,
          "rtgCh": null,
          "l2": {
            "days": 181,
            "card": "134",
            "pos": 7,
            "odds": "9/4",
            "btl": 18,
            "lto": -11,
            "distM": 1800,
            "rtg": 35,
            "cls": "Class 4",
            "wt": 57.5
          },
          "l1": {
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
          "nty": 2.75,
          "open": null,
          "tissue": "49/5",
          "rank": 4,
          "speed": 12.37,
          "track": 85,
          "distDelta": 300,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 35,
          "dp": 22,
          "days": 156,
          "tone": "risk",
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
            "days": 55,
            "card": "7",
            "pos": 7,
            "odds": "20",
            "btl": 10.25,
            "lto": 24,
            "distM": 1200,
            "rtg": 37,
            "cls": "Class 4",
            "wt": 58.5
          },
          "l1": {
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
          "nty": 3.5,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.73,
          "track": 85,
          "distDelta": 100,
          "wtDelta": -3.5,
          "cls": "Class 4",
          "hcp": 19,
          "dp": 3,
          "days": 21,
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
          7
        ],
        "hcpRtg": [
          2,
          1,
          3,
          7
        ],
        "speed": [
          3,
          2,
          7,
          1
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
            "days": 55,
            "card": "7",
            "pos": 1,
            "odds": "2",
            "btl": 0,
            "lto": 43,
            "distM": 1200,
            "rtg": 43,
            "cls": "Class 4",
            "wt": 61.5
          },
          "l1": {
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
          "nty": 3,
          "open": null,
          "tissue": "12/5",
          "rank": 3,
          "speed": 12.14,
          "track": 85,
          "distDelta": -600,
          "wtDelta": 3.5,
          "cls": "Class 3",
          "hcp": 48,
          "dp": 5,
          "days": 36,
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
            "days": 69,
            "card": "108",
            "pos": 3,
            "odds": "15",
            "btl": 10.75,
            "lto": 38,
            "distM": 1800,
            "rtg": 58,
            "cls": "Class 3",
            "wt": 59
          },
          "l1": {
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
          "nty": 5,
          "open": null,
          "tissue": "7/4",
          "rank": 1,
          "speed": 12.53,
          "track": 85,
          "distDelta": -600,
          "wtDelta": -0.5,
          "cls": "Class 3",
          "hcp": 50,
          "dp": 3,
          "days": 21,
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
            "days": 94,
            "card": "60",
            "pos": 11,
            "odds": "10",
            "btl": 45.5,
            "lto": "###",
            "distM": 1200,
            "rtg": 51,
            "cls": "Class 3",
            "wt": 55.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.59,
          "track": 85,
          "distDelta": -400,
          "wtDelta": 1,
          "cls": "Class 3",
          "hcp": 16,
          "dp": 6,
          "days": 43,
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
            "days": 21,
            "card": "58",
            "pos": 5,
            "odds": "2",
            "btl": 4,
            "lto": 43,
            "distM": 1400,
            "rtg": 51,
            "cls": "Class 3",
            "wt": 55.5
          },
          "l1": {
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
          "nty": 7,
          "open": null,
          "tissue": "71/5",
          "rank": 5,
          "speed": 12.25,
          "track": 85,
          "distDelta": -400,
          "wtDelta": 1,
          "cls": "Class 3",
          "hcp": 33,
          "dp": 1,
          "days": 8,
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
            "days": 174,
            "card": "150",
            "pos": 7,
            "odds": "20",
            "btl": 10,
            "lto": 8,
            "distM": 2000,
            "rtg": 43,
            "cls": "Term Race",
            "wt": 54.5
          },
          "l1": {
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
          "nty": 1.8,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.62,
          "track": 70,
          "distDelta": -400,
          "wtDelta": -3.5,
          "cls": "Term Race",
          "hcp": 2,
          "dp": 15,
          "days": 106,
          "tone": "risk",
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
            "days": 35,
            "card": "37",
            "pos": 2,
            "odds": "17/4",
            "btl": 1.5,
            "lto": 52,
            "distM": 1600,
            "rtg": 41,
            "cls": "Class 4",
            "wt": 60.5
          },
          "l1": {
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
          "nty": 2.5,
          "open": null,
          "tissue": "41/4",
          "rank": 4,
          "speed": 12.61,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -9,
          "cls": "Class 4",
          "hcp": 36,
          "dp": 3,
          "days": 21,
          "tone": "plain",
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
            "days": 50,
            "card": "10",
            "pos": 2,
            "odds": "17/4",
            "btl": 2.75,
            "lto": 46,
            "distM": 1600,
            "rtg": 40,
            "cls": "Class 4",
            "wt": 60
          },
          "l1": {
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
          "nty": 2.5,
          "open": null,
          "tissue": "21/10",
          "rank": 2,
          "speed": 12.42,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -9,
          "cls": "Class 4",
          "hcp": 49,
          "dp": 3,
          "days": 21,
          "tone": "pick",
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
            "days": 43,
            "card": "19",
            "pos": 1,
            "odds": "9",
            "btl": 0,
            "lto": 30,
            "distM": 1300,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 57.5
          },
          "l1": {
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
          "nty": 6,
          "open": null,
          "tissue": "39/2",
          "rank": 6,
          "speed": null,
          "track": 85,
          "distDelta": -400,
          "wtDelta": -5,
          "cls": "Term Race",
          "hcp": 30,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": 0
        }
      ],
      "picks": {
        "win": 2,
        "plc": 7,
        "upset": 1,
        "lto": [
          2,
          7,
          1,
          6
        ],
        "hcpRtg": [
          2,
          7,
          1,
          6
        ],
        "speed": [
          1,
          4,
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
            "days": 55,
            "card": "3",
            "pos": 6,
            "odds": "20",
            "btl": 11.75,
            "lto": 10,
            "distM": 1400,
            "rtg": 44,
            "cls": "Class 3",
            "wt": 52
          },
          "l1": {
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
          "nty": 6,
          "open": null,
          "tissue": "1/1",
          "rank": 1,
          "speed": 12.41,
          "track": 85,
          "distDelta": 100,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 48,
          "dp": 3,
          "days": 22,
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
            "days": 168,
            "card": "156",
            "pos": 8,
            "odds": "20",
            "btl": 8.25,
            "lto": 20,
            "distM": 1200,
            "rtg": 43,
            "cls": "Class 3",
            "wt": 51.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 13.05,
          "track": 85,
          "distDelta": 100,
          "wtDelta": -1,
          "cls": "Class 4",
          "hcp": 17,
          "dp": 3,
          "days": 22,
          "tone": "plain",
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
            "days": 50,
            "card": "11",
            "pos": 2,
            "odds": "12",
            "btl": 4.5,
            "lto": 37,
            "distM": 1200,
            "rtg": 38,
            "cls": "Class 4",
            "wt": 59
          },
          "l1": {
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
          "nty": 6,
          "open": null,
          "tissue": "43/10",
          "rank": 2,
          "speed": 12.45,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 38,
          "dp": 3,
          "days": 22,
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
            "days": 55,
            "card": "6",
            "pos": 7,
            "odds": "9",
            "btl": 20.5,
            "lto": "###",
            "distM": 1400,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 55.5
          },
          "l1": {
            "days": 22,
            "card": "49",
            "pos": 1,
            "odds": "9/2",
            "btl": 0,
            "lto": 38,
            "distM": 1100,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 55
          },
          "nty": 2.75,
          "open": null,
          "tissue": "43/10",
          "rank": 3,
          "speed": 11.93,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 4,
          "cls": "Class 4",
          "hcp": 38,
          "dp": 3,
          "days": 22,
          "tone": "pick",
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
            "days": 22,
            "card": "51",
            "pos": 1,
            "odds": "7",
            "btl": 0,
            "lto": 31,
            "distM": 1200,
            "rtg": 31,
            "cls": "Maiden",
            "wt": 55.5
          },
          "l1": {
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
          "nty": 2.5,
          "open": null,
          "tissue": "97/10",
          "rank": 4,
          "speed": null,
          "track": 85,
          "distDelta": 100,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 31,
          "dp": 1,
          "days": 8,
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "183/8",
          "rank": 6,
          "speed": 12.78,
          "track": 85,
          "distDelta": 100,
          "wtDelta": -1,
          "cls": "Maiden",
          "hcp": 23,
          "dp": 24,
          "days": 167,
          "tone": "risk",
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
            "days": 244,
            "card": "11",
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.3,
          "track": 85,
          "distDelta": 100,
          "wtDelta": 0.5,
          "cls": "Class 4",
          "hcp": 21,
          "dp": 22,
          "days": 155,
          "tone": "risk",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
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
          "nty": 1.3,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.27,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 1,
          "cls": "Class 4",
          "hcp": 19,
          "dp": 3,
          "days": 22,
          "tone": "plain",
          "hcpKg": 0
        },
        {
          "cloth": 9,
          "draw": 7,
          "name": "LIFT YOURSELF",
          "filly": false,
          "trainer": "Sriram Komandur",
          "jockey": "M Rajesh Kumar",
          "age": "4y b c",
          "wt": 54,
          "al": "",
          "bnc": 28,
          "rtgCh": -2,
          "l2": {
            "days": 35,
            "card": "35",
            "pos": 5,
            "odds": "20",
            "btl": 9.5,
            "lto": 11,
            "distM": 1200,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 57
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 12.56,
          "track": 85,
          "distDelta": 100,
          "wtDelta": -3,
          "cls": "Maiden",
          "hcp": 13,
          "dp": 3,
          "days": 22,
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
            "days": 524,
            "card": "153",
            "pos": 7,
            "odds": "20",
            "btl": 14.25,
            "lto": 2,
            "distM": 1200,
            "rtg": null,
            "cls": "Maiden",
            "wt": 56
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 11,
          "speed": 12.8,
          "track": 85,
          "distDelta": 100,
          "wtDelta": -1,
          "cls": "Class 4",
          "hcp": 6,
          "dp": 28,
          "days": 196,
          "tone": "risk",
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
            "days": 22,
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
          "nty": null,
          "open": null,
          "tissue": "27/2",
          "rank": 5,
          "speed": 12.81,
          "track": 85,
          "distDelta": 300,
          "wtDelta": -10,
          "cls": "Class 5",
          "hcp": 28,
          "dp": 2,
          "days": 15,
          "tone": "plain",
          "hcpKg": -5
        }
      ],
      "picks": {
        "win": 1,
        "plc": 3,
        "upset": 4,
        "lto": [
          1,
          3,
          4,
          6
        ],
        "hcpRtg": [
          1,
          3,
          4,
          5
        ],
        "speed": [
          4,
          8,
          7,
          1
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
            "days": 70,
            "card": "102",
            "pos": 7,
            "odds": "12",
            "btl": 12.25,
            "lto": 87,
            "distM": 1200,
            "rtg": 107,
            "cls": "Term Race",
            "wt": 57
          },
          "l1": {
            "days": 69,
            "card": "112",
            "pos": 1,
            "odds": "10",
            "btl": 0,
            "lto": 115,
            "distM": 1600,
            "rtg": 107,
            "cls": "Term Race",
            "wt": 57
          },
          "nty": 3.5,
          "open": null,
          "tissue": "33/10",
          "rank": 2,
          "speed": 12.29,
          "track": 70,
          "distDelta": 200,
          "wtDelta": 4.5,
          "cls": "Term Race",
          "hcp": 115,
          "dp": 10,
          "days": 69,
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
            "days": 69,
            "card": "110",
            "pos": 2,
            "odds": "9/4",
            "btl": 0.75,
            "lto": 130,
            "distM": 1400,
            "rtg": 120,
            "cls": "Term Race",
            "wt": 60
          },
          "l1": {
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
          "nty": 0.45,
          "open": null,
          "tissue": "8/5",
          "rank": 1,
          "speed": 11.71,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -0.5,
          "cls": "For Horses",
          "hcp": 120,
          "dp": 6,
          "days": 43,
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
            "days": 55,
            "card": "5",
            "pos": 1,
            "odds": "2",
            "btl": 0,
            "lto": 105,
            "distM": 1400,
            "rtg": 105,
            "cls": "For Horses",
            "wt": 59.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "95/8",
          "rank": 5,
          "speed": 11.93,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -0.5,
          "cls": "For Horses",
          "hcp": 104,
          "dp": 6,
          "days": 43,
          "tone": "plain",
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
            "days": 55,
            "card": "5",
            "pos": 3,
            "odds": "12",
            "btl": 2.75,
            "lto": 96,
            "distM": 1400,
            "rtg": 91,
            "cls": "For Horses",
            "wt": 60
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.5,
          "track": 85,
          "distDelta": 200,
          "wtDelta": -2,
          "cls": "For Horses",
          "hcp": 61,
          "dp": 3,
          "days": 22,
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
            "days": 92,
            "card": "111",
            "pos": 1,
            "odds": "13/4",
            "btl": 0,
            "lto": 77,
            "distM": 1800,
            "rtg": 77,
            "cls": "Term Race",
            "wt": 51
          },
          "l1": {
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
          "nty": 4.5,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.79,
          "track": 70,
          "distDelta": 600,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 89,
          "dp": 7,
          "days": 48,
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
            "days": 43,
            "card": "21",
            "pos": 2,
            "odds": "20",
            "btl": 1.5,
            "lto": 95,
            "distM": 1200,
            "rtg": 100,
            "cls": "For Horses",
            "wt": 54
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "15/4",
          "rank": 4,
          "speed": 11.91,
          "track": 70,
          "distDelta": -200,
          "wtDelta": -8.5,
          "cls": "Class 1",
          "hcp": 114,
          "dp": 2,
          "days": 17,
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
            "days": 99,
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
            "days": 15,
            "card": "68",
            "pos": 1,
            "odds": "12",
            "btl": 0,
            "lto": 97,
            "distM": 1200,
            "rtg": 92,
            "cls": "Class 1",
            "wt": 56
          },
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 11.98,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -2.5,
          "cls": "Class 1",
          "hcp": 97,
          "dp": 2,
          "days": 15,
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
            "days": 43,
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
          "nty": null,
          "open": null,
          "tissue": "33/10",
          "rank": 3,
          "speed": 12.01,
          "track": 85,
          "distDelta": -200,
          "wtDelta": -8,
          "cls": "Class 1",
          "hcp": 115,
          "dp": 2,
          "days": 15,
          "tone": "pick",
          "hcpKg": -2
        }
      ],
      "picks": {
        "win": 2,
        "plc": 1,
        "upset": 8,
        "lto": [
          2,
          1,
          8,
          6
        ],
        "hcpRtg": [
          2,
          1,
          8,
          6
        ],
        "speed": [
          2,
          6,
          3,
          7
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "47/10",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "47/10",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "47/10",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "17/8",
          "rank": 1,
          "speed": 12.7,
          "track": 85,
          "distDelta": -100,
          "wtDelta": 1,
          "cls": "Maiden",
          "hcp": 6,
          "dp": 2,
          "days": 15,
          "tone": "pick",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "47/10",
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "47/10",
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
        }
      ],
      "picks": {
        "win": 4,
        "plc": 1,
        "upset": 2,
        "lto": [
          4
        ],
        "hcpRtg": [
          4,
          1,
          2,
          3
        ],
        "speed": [
          4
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
            "days": 79,
            "card": "88",
            "pos": 2,
            "odds": "4",
            "btl": 1.75,
            "lto": 38,
            "distM": 2000,
            "rtg": 32,
            "cls": "Class 4",
            "wt": 58.5
          },
          "l1": {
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
          "nty": 6,
          "open": null,
          "tissue": "23/1",
          "rank": 3,
          "speed": 12.35,
          "track": 85,
          "distDelta": -600,
          "wtDelta": 0,
          "cls": "Class 4",
          "hcp": 34,
          "dp": 3,
          "days": 21,
          "tone": "pick",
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
            "days": 55,
            "card": "6",
            "pos": 1,
            "odds": "4",
            "btl": 0,
            "lto": 31,
            "distM": 1400,
            "rtg": 31,
            "cls": "Maiden",
            "wt": 55.5
          },
          "l1": {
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
          "nty": 6,
          "open": null,
          "tissue": "24/1",
          "rank": 6,
          "speed": 12.51,
          "track": 85,
          "distDelta": -800,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 23,
          "dp": 5,
          "days": 36,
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
            "days": 125,
            "card": "61",
            "pos": 1,
            "odds": "10",
            "btl": 0,
            "lto": 27,
            "distM": 1800,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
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
          "nty": 2.75,
          "open": null,
          "tissue": "49/10",
          "rank": 2,
          "speed": 12.31,
          "track": 85,
          "distDelta": -600,
          "wtDelta": -2,
          "cls": "Class 4",
          "hcp": 48,
          "dp": 3,
          "days": 21,
          "tone": "pick",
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
            "days": 90,
            "card": "128",
            "pos": 2,
            "odds": "7",
            "btl": 2,
            "lto": 47,
            "distM": 2000,
            "rtg": 55,
            "cls": "Term Race",
            "wt": 54.5
          },
          "l1": {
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
          "nty": 0.65,
          "open": null,
          "tissue": "1/4",
          "rank": 1,
          "speed": 12.29,
          "track": 85,
          "distDelta": -800,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 65,
          "dp": 5,
          "days": 36,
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
            "days": 63,
            "card": "146",
            "pos": 1,
            "odds": "10",
            "btl": 0,
            "lto": 26,
            "distM": 1400,
            "rtg": 26,
            "cls": "Maiden",
            "wt": 54.5
          },
          "l1": {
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
          "nty": 6,
          "open": null,
          "tissue": "24/1",
          "rank": 5,
          "speed": 12.45,
          "track": 50,
          "distDelta": -800,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 24,
          "dp": 4,
          "days": 27,
          "tone": "plain",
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
            "days": 70,
            "card": "104",
            "pos": 11,
            "odds": "15",
            "btl": 23.5,
            "lto": "###",
            "distM": 2000,
            "rtg": 42,
            "cls": "Term Race",
            "wt": 54.5
          },
          "l1": {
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
          "nty": 6,
          "open": null,
          "tissue": "24/1",
          "rank": 4,
          "speed": 12.41,
          "track": 70,
          "distDelta": -800,
          "wtDelta": 0,
          "cls": "Term Race",
          "hcp": 32,
          "dp": 4,
          "days": 27,
          "tone": "plain",
          "hcpKg": 10
        }
      ],
      "picks": {
        "win": 4,
        "plc": 3,
        "upset": 1,
        "lto": [
          4,
          3,
          1,
          6
        ],
        "hcpRtg": [
          4,
          3,
          1,
          6
        ],
        "speed": [
          4,
          3,
          1,
          6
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
            "days": 113,
            "card": "25",
            "pos": 1,
            "odds": "7/10",
            "btl": 0,
            "lto": 70,
            "distM": 1200,
            "rtg": 70,
            "cls": "Class 2",
            "wt": 55
          },
          "l1": {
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
          "nty": 6,
          "open": null,
          "tissue": "11/8",
          "rank": 1,
          "speed": 11.89,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0.5,
          "cls": "Class 2",
          "hcp": 89,
          "dp": 3,
          "days": 21,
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
            "days": 43,
            "card": "22",
            "pos": 2,
            "odds": "13/4",
            "btl": 0.5,
            "lto": 79,
            "distM": 1200,
            "rtg": 73,
            "cls": "Class 2",
            "wt": 58.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "69/8",
          "rank": 4,
          "speed": 12.25,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -0.5,
          "cls": "Class 2",
          "hcp": 75,
          "dp": 3,
          "days": 21,
          "tone": "plain",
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
            "days": 78,
            "card": "96",
            "pos": 2,
            "odds": "19/10",
            "btl": 1.25,
            "lto": 67,
            "distM": 1200,
            "rtg": 69,
            "cls": "Class 2",
            "wt": 55
          },
          "l1": {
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
          "nty": 6,
          "open": null,
          "tissue": "12/1",
          "rank": 5,
          "speed": 12.13,
          "track": 70,
          "distDelta": 0,
          "wtDelta": 1.5,
          "cls": "Class 2",
          "hcp": 72,
          "dp": 10,
          "days": 70,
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
            "days": 70,
            "card": "103",
            "pos": 11,
            "odds": "20",
            "btl": 14.75,
            "lto": 36,
            "distM": 1200,
            "rtg": 67,
            "cls": "Class 2",
            "wt": 54
          },
          "l1": {
            "days": 21,
            "card": "62",
            "pos": 1,
            "odds": "40",
            "btl": 0,
            "lto": 74,
            "distM": 1200,
            "rtg": 67,
            "cls": "Class 2",
            "wt": 54
          },
          "nty": null,
          "open": null,
          "tissue": "29/10",
          "rank": 2,
          "speed": 11.89,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 3,
          "cls": "Class 2",
          "hcp": 84,
          "dp": 3,
          "days": 21,
          "tone": "pick",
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
            "days": 79,
            "card": "89",
            "pos": 9,
            "odds": "45/100",
            "btl": 10.75,
            "lto": 58,
            "distM": 1400,
            "rtg": 75,
            "cls": "Class 2",
            "wt": 58.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 12,
          "speed": 12.74,
          "track": 85,
          "distDelta": 300,
          "wtDelta": -1,
          "cls": "Class 2",
          "hcp": 34,
          "dp": 5,
          "days": 35,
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
            "days": 50,
            "card": "11",
            "pos": 1,
            "odds": "35/100",
            "btl": 0,
            "lto": 43,
            "distM": 1200,
            "rtg": 43,
            "cls": "Class 4",
            "wt": 61.5
          },
          "l1": {
            "days": 22,
            "card": "54",
            "pos": 1,
            "odds": "70/100",
            "btl": 0,
            "lto": 72,
            "distM": 1300,
            "rtg": 57,
            "cls": "Class 3",
            "wt": 60
          },
          "nty": 0.25,
          "open": null,
          "tissue": "12/1",
          "rank": 6,
          "speed": 11.92,
          "track": 85,
          "distDelta": 100,
          "wtDelta": -4,
          "cls": "Class 3",
          "hcp": 72,
          "dp": 3,
          "days": 22,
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
            "days": 43,
            "card": "22",
            "pos": 6,
            "odds": "9",
            "btl": 2.5,
            "lto": 81,
            "distM": 1200,
            "rtg": 76,
            "cls": "Class 2",
            "wt": 60
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 12.46,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -1.5,
          "cls": "Class 2",
          "hcp": 59,
          "dp": 3,
          "days": 21,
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
            "days": 217,
            "card": "58",
            "pos": 3,
            "odds": "5",
            "btl": 11,
            "lto": 51,
            "distM": 1400,
            "rtg": 73,
            "cls": "Class 2",
            "wt": 56.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "31/4",
          "rank": 3,
          "speed": 12.16,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -0.5,
          "cls": "Class 2",
          "hcp": 76,
          "dp": 23,
          "days": 160,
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
            "days": 160,
            "card": "179",
            "pos": 2,
            "odds": "11/4",
            "btl": 0.75,
            "lto": 65,
            "distM": 1200,
            "rtg": 58,
            "cls": "Class 3",
            "wt": 59
          },
          "l1": {
            "days": 124,
            "card": "69",
            "pos": 1,
            "odds": "6/10",
            "btl": 0,
            "lto": 71,
            "distM": 1200,
            "rtg": 65,
            "cls": "Class 3",
            "wt": 61
          },
          "nty": 6,
          "open": null,
          "tissue": "67/5",
          "rank": 7,
          "speed": 12.23,
          "track": 70,
          "distDelta": 0,
          "wtDelta": -5.5,
          "cls": "Class 3",
          "hcp": 71,
          "dp": 18,
          "days": 124,
          "tone": "risk",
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
            "days": 43,
            "card": "22",
            "pos": 4,
            "odds": "7",
            "btl": 2,
            "lto": 66,
            "distM": 1200,
            "rtg": 68,
            "cls": "Class 2",
            "wt": 56
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.03,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -1.5,
          "cls": "Class 2",
          "hcp": 62,
          "dp": 3,
          "days": 21,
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
            "days": 43,
            "card": "22",
            "pos": 9,
            "odds": "15",
            "btl": 10.25,
            "lto": 54,
            "distM": 1200,
            "rtg": 70,
            "cls": "Class 2",
            "wt": 57
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 12.06,
          "track": 85,
          "distDelta": 0,
          "wtDelta": -1.5,
          "cls": "Class 2",
          "hcp": 61,
          "dp": 3,
          "days": 21,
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
            "days": 55,
            "card": "4",
            "pos": 4,
            "odds": "20",
            "btl": 4.5,
            "lto": 71,
            "distM": 1200,
            "rtg": 65,
            "cls": "Class 3",
            "wt": 62.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 11,
          "speed": 12.8,
          "track": 85,
          "distDelta": 200,
          "wtDelta": -11.5,
          "cls": "Class 3",
          "hcp": 50,
          "dp": 3,
          "days": 21,
          "tone": "plain",
          "hcpKg": -3.5
        }
      ],
      "picks": {
        "win": 1,
        "plc": 4,
        "upset": 8,
        "lto": [
          1,
          4,
          3,
          6
        ],
        "hcpRtg": [
          1,
          4,
          8,
          2
        ],
        "speed": [
          1,
          4,
          6,
          10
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
            "days": 107,
            "card": "31",
            "pos": 1,
            "odds": "2",
            "btl": 0,
            "lto": 23,
            "distM": 1200,
            "rtg": 23,
            "cls": "Class 5",
            "wt": 61.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "5/2",
          "rank": 1,
          "speed": 12.63,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 3,
          "cls": "Class 4",
          "hcp": 31,
          "dp": 3,
          "days": 22,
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
            "days": 161,
            "card": "171",
            "pos": 7,
            "odds": "5",
            "btl": 12.25,
            "lto": -2,
            "distM": 1400,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 54.5
          },
          "l1": {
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
          "nty": 1.2,
          "open": null,
          "tissue": "24/1",
          "rank": 7,
          "speed": 12.59,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 3,
          "cls": "Class 4",
          "hcp": 11,
          "dp": 3,
          "days": 22,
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
            "days": 43,
            "card": "16",
            "pos": 0,
            "odds": null,
            "btl": 0,
            "lto": "###",
            "distM": 1100,
            "rtg": 30,
            "cls": "Maiden",
            "wt": 57
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 11,
          "speed": 13.08,
          "track": 85,
          "distDelta": 0,
          "wtDelta": 0.5,
          "cls": "Class 4",
          "hcp": -2,
          "dp": 3,
          "days": 22,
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
            "days": 50,
            "card": "15",
            "pos": 8,
            "odds": "40",
            "btl": 15,
            "lto": 0,
            "distM": 1200,
            "rtg": 30,
            "cls": "Class 4",
            "wt": 55
          },
          "l1": {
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
          "nty": 3.5,
          "open": null,
          "tissue": "24/1",
          "rank": 8,
          "speed": 12.64,
          "track": 85,
          "distDelta": 100,
          "wtDelta": 0,
          "cls": "Maiden",
          "hcp": 10,
          "dp": 3,
          "days": 22,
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
            "days": 36,
            "card": "24",
            "pos": 3,
            "odds": "5",
            "btl": 0.75,
            "lto": 26,
            "distM": 1100,
            "rtg": 27,
            "cls": "Class 4",
            "wt": 55
          },
          "l1": {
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
          "nty": 3.5,
          "open": null,
          "tissue": "5/2",
          "rank": 2,
          "speed": 12.31,
          "track": 85,
          "distDelta": 100,
          "wtDelta": -2.5,
          "cls": "Class 4",
          "hcp": 31,
          "dp": 1,
          "days": 8,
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "21/5",
          "rank": 3,
          "speed": null,
          "track": 85,
          "distDelta": 100,
          "wtDelta": 3,
          "cls": "Class 4",
          "hcp": 27,
          "dp": 7,
          "days": 50,
          "tone": "pick",
          "hcpKg": 0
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
            "days": 36,
            "card": "24",
            "pos": 4,
            "odds": "9/2",
            "btl": 1.25,
            "lto": 27,
            "distM": 1100,
            "rtg": 28,
            "cls": "Class 4",
            "wt": 55.5
          },
          "l1": {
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
          "nty": 3.5,
          "open": null,
          "tissue": "24/1",
          "rank": 10,
          "speed": 12.62,
          "track": 85,
          "distDelta": 100,
          "wtDelta": 3,
          "cls": "Class 4",
          "hcp": 4,
          "dp": 3,
          "days": 22,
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
            "days": null,
            "card": "",
            "pos": "###",
            "odds": null,
            "btl": null,
            "lto": "###"
          },
          "nty": null,
          "open": null,
          "tissue": "43/8",
          "rank": 4,
          "speed": null,
          "track": 40,
          "distDelta": null,
          "wtDelta": null,
          "cls": "Class 4",
          "hcp": 25,
          "dp": null,
          "days": null,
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
            "days": 43,
            "card": "16",
            "pos": 6,
            "odds": "40",
            "btl": 15.25,
            "lto": -1,
            "distM": 1100,
            "rtg": 27,
            "cls": "Maiden",
            "wt": 55.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "85/8",
          "rank": 5,
          "speed": 12.95,
          "track": 85,
          "distDelta": 100,
          "wtDelta": -8,
          "cls": "Class 5",
          "hcp": 19,
          "dp": 3,
          "days": 21,
          "tone": "plain",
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
            "days": 196,
            "card": "100",
            "pos": 9,
            "odds": "9/2",
            "btl": 13.75,
            "lto": -7,
            "distM": 1200,
            "rtg": 25,
            "cls": "Class 4",
            "wt": 52.5
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 12,
          "speed": null,
          "track": 85,
          "distDelta": 100,
          "wtDelta": 2.5,
          "cls": "Class 4",
          "hcp": -7,
          "dp": 22,
          "days": 155,
          "tone": "risk",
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
            "days": 22,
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
          "nty": null,
          "open": null,
          "tissue": "145/8",
          "rank": 6,
          "speed": 12.67,
          "track": 85,
          "distDelta": 100,
          "wtDelta": -3,
          "cls": "Class 4",
          "hcp": 14,
          "dp": 2,
          "days": 15,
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
            "days": 244,
            "card": "10",
            "pos": 7,
            "odds": "25",
            "btl": 11.75,
            "lto": 13,
            "distM": 1400,
            "rtg": 22,
            "cls": "Class 5",
            "wt": 61
          },
          "l1": {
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
          "nty": null,
          "open": null,
          "tissue": "24/1",
          "rank": 9,
          "speed": 13.62,
          "track": 85,
          "distDelta": 300,
          "wtDelta": -7,
          "cls": "Class 5",
          "hcp": 9,
          "dp": 29,
          "days": 203,
          "tone": "risk",
          "hcpKg": -3.5
        }
      ],
      "picks": {
        "win": 1,
        "plc": 5,
        "upset": 6,
        "lto": [
          5,
          1,
          11,
          9
        ],
        "hcpRtg": [
          1,
          5,
          6,
          8
        ],
        "speed": [
          5,
          2,
          7,
          1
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
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 3,
        "night": 4.5,
        "morning": null,
        "opening": null,
        "call": "watch"
      },
      {
        "cloth": 4,
        "night": 2.5,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 5,
        "morning": null,
        "opening": null,
        "call": "neg"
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
        "cloth": 1,
        "night": 2.5,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": 1.8,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 7,
        "night": 2.75,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 8,
        "night": 3.5,
        "morning": null,
        "opening": null,
        "call": "neg"
      }
    ],
    "3": [
      {
        "cloth": 1,
        "night": 3,
        "morning": null,
        "opening": null,
        "call": "watch"
      },
      {
        "cloth": 2,
        "night": 5,
        "morning": null,
        "opening": null,
        "call": "watch"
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
        "night": 1.8,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 6,
        "night": 2.5,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 7,
        "night": 2.5,
        "morning": null,
        "opening": null,
        "call": "watch"
      },
      {
        "cloth": 8,
        "night": 6,
        "morning": null,
        "opening": null,
        "call": "neg"
      }
    ],
    "4": [
      {
        "cloth": 1,
        "night": 6,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 3,
        "night": 6,
        "morning": null,
        "opening": null,
        "call": "neg"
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
        "night": 2.5,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 8,
        "night": 1.3,
        "morning": null,
        "opening": null,
        "call": "pos"
      }
    ],
    "5": [
      {
        "cloth": 1,
        "night": 3.5,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 2,
        "night": 0.45,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 4.5,
        "morning": null,
        "opening": null,
        "call": "neg"
      }
    ],
    "7": [
      {
        "cloth": 1,
        "night": 6,
        "morning": null,
        "opening": null,
        "call": "watch"
      },
      {
        "cloth": 2,
        "night": 6,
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
        "cloth": 4,
        "night": 0.65,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 5,
        "night": 6,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 6,
        "night": 6,
        "morning": null,
        "opening": null,
        "call": "neg"
      }
    ],
    "8": [
      {
        "cloth": 1,
        "night": 6,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 3,
        "night": 6,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 6,
        "night": 0.25,
        "morning": null,
        "opening": null,
        "call": "pos"
      },
      {
        "cloth": 9,
        "night": 6,
        "morning": null,
        "opening": null,
        "call": "neg"
      }
    ],
    "9": [
      {
        "cloth": 2,
        "night": 1.2,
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
        "cloth": 5,
        "night": 3.5,
        "morning": null,
        "opening": null,
        "call": "neg"
      },
      {
        "cloth": 7,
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
    9
  ]
};
