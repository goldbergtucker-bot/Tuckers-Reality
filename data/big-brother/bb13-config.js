/* ==========================================================================
   Big Brother 13 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 13 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb13", {
  castSize: 14,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000"
  },

  cast: [
    { gender: "f", first: "Rachel", last: "Reilly", photo: "assets/big-brother/seasons/bb13/rachel-reilly.jpg", special: "Returning Duo (Big Brother 12)" },
    { gender: "f", first: "Jordan", last: "Lloyd", photo: "assets/big-brother/seasons/bb13/jordan-lloyd.jpg", special: "Returning Duo (Big Brother 11)" },
    { gender: "m", first: "Jeff", last: "Schroeder", photo: "assets/big-brother/seasons/bb13/jeff-schroeder.jpg", special: "Returning Duo (Big Brother 11)" },
    { gender: "f", first: "Daniele", last: "Donato", photo: "assets/big-brother/seasons/bb13/daniele-donato.jpg", special: "Returning Duo (Big Brother 8)" },
    { gender: "m", first: "Brendon", last: "Villegas", photo: "assets/big-brother/seasons/bb13/brendon-villegas.jpg", special: "Returning Duo (Big Brother 12)" },
    { gender: "m", first: "Dick", last: "Donato", photo: "assets/big-brother/seasons/bb13/dick-donato.jpg", special: "Returning Duo (Big Brother 8)" },
    { gender: "f", first: "Porsche", last: "Briggs", photo: "assets/big-brother/seasons/bb13/porsche-briggs.jpg" },
    { gender: "m", first: "Adam", last: "Poch", photo: "assets/big-brother/seasons/bb13/adam-poch.jpg" },
    { gender: "f", first: "Kalia", last: "Booker", photo: "assets/big-brother/seasons/bb13/kalia-booker.jpg" },
    { gender: "f", first: "Shelly", last: "Moore", photo: "assets/big-brother/seasons/bb13/shelly-moore.jpg" },
    { gender: "m", first: "Lawon", last: "Exum", photo: "assets/big-brother/seasons/bb13/lawon-exum.jpg" },
    { gender: "m", first: "Dominic", last: "Briones", photo: "assets/big-brother/seasons/bb13/dominic-briones.jpg" },
    { gender: "f", first: "Cassi", last: "Colvin", photo: "assets/big-brother/seasons/bb13/cassi-colvin.jpg" },
    { gender: "m", first: "Keith", last: "Henderson", photo: "assets/big-brother/seasons/bb13/keith-henderson.jpg" }
  ],

  format: {
    "jurySize": 7,
    "finalHohParts": 3,
    "doubleEvictions": [
      7
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "duos": {
      "weeks": 3,
      "keyUntil": 10,
      "title": "Dynamic Duos",
      "sidebar": "Dynamic Duos",
      "pairs": [
        [
          "Dick Donato",
          "Daniele Donato"
        ],
        [
          "Jeff Schroeder",
          "Jordan Lloyd"
        ],
        [
          "Brendon Villegas",
          "Rachel Reilly"
        ],
        [
          "Keith Henderson",
          "Porsche Briggs"
        ],
        [
          "Cassi Colvin",
          "Shelly Moore"
        ],
        [
          "Adam Poch",
          "Dominic Briones"
        ],
        [
          "Kalia Booker",
          "Lawon Exum"
        ]
      ],
      "text": "Three duos from past seasons are back, and every new houseguest has been paired with a partner. If your partner wins HoH, you're safe, and the HoH nominates a whole duo. When one half of a duo is evicted, the other gets the Golden Key: safe until the final ten, but unable to play for HoH or the Veto."
    },
    "returnTwist": {
      "week": 6,
      "method": "americaComp",
      "title": "Return Competition",
      "compSidebar": "Return Competition",
      "sidebar": "Returning Houseguest",
      "comp": {
        "name": "That's How We Roll",
        "type": "physical",
        "desc": "The evictees race to complete a set of 14 multicolored balls named after the original houseguests. The fastest time re-enters the game."
      },
      "text": "America voted for one evicted houseguest to battle the most recent evictee for a spot back in the house."
    },
    "pandora": {
      "8": {
        "kind": "duoWeek",
        "text": "{hoh} opens Pandora's Box and wins $5,000 for themselves and a houseguest of their choice, who becomes their partner. The box also brings back the duos for one week.",
        "houseCost": 0.04
      }
    },
    "haveNots": {
      "weekly": {
        "compName": "Have-Not Competition",
        "label": "Have-Not",
        "punishment": "Have-Nots, eating slop, taking cold showers and sleeping on uncomfortable beds,",
        "sidebar": "Have-Nots",
        "title": "Have-Nots",
        "count": 3,
        "untilFinal": 6,
        "desc": "The houseguests compete for food. The losers become Have-Nots for the week.",
        "name": "Wk 1: Cows On The Moon; Wk 2: March Of The Ants; Wk 5: Call Your Own Shots",
        "names": {
          "1": {
            "name": "Cows On The Moon",
            "type": "physical",
            "desc": "Teams jump into a milk crater and squeeze milk into jugs. The first two teams to fill six jugs are safe, and the rest become Have-Nots."
          },
          "2": {
            "name": "March Of The Ants",
            "type": "physical",
            "desc": "Duos crawl through an obstacle course in ant costumes carrying crumbs of food. The first duo to finish picks the Have-Nots."
          },
          "5": {
            "name": "Call Your Own Shots"
          }
        }
      }
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Going Banana's",
        "type": "endurance",
        "desc": "Houseguests hold on to a giant banana while being sprayed with chocolate and whipped cream. The last one holding on wins."
      },
      "pov": {
        "name": "Faster Than A Speeding Veto",
        "type": "physical",
        "desc": "One partner is lifted on a zip line while the other solves a puzzle. The first duo to finish wins.",
        "type2": "mental"
      }
    },
    "2": {
      "hoh": {
        "name": "Big Brother Open",
        "type": "physical",
        "desc": "Houseguests take one putt each. The ball that stops closest to a hole-in-one wins."
      },
      "pov": {
        "name": "Big Brother Candystore",
        "type": "physical",
        "desc": "Houseguests chew gum and shape it into a Veto symbol while walking a balance beam. The first to finish wins."
      }
    },
    "3": {
      "hoh": {
        "name": "Big Brother Online",
        "type": "mental",
        "desc": "Questions about how viewers saw the houseguests online. A wrong answer eliminates you; the last one left wins."
      },
      "pov": {
        "name": "Hot Legs",
        "type": "physical",
        "desc": "Houseguests pull lettered hairs from a giant model leg and spell words. The longest correctly spelled word wins.",
        "type2": "mental"
      }
    },
    "4": {
      "hoh": {
        "name": "Big Brother Slalom",
        "type": "endurance",
        "desc": "Houseguests stand on skis that slide from side to side. The last one standing wins."
      },
      "pov": {
        "name": "Time's Up",
        "type": "mental",
        "desc": "Houseguests write down how fast they can finish a task. The slowest estimate has to finish it in that time or be eliminated."
      }
    },
    "5": {
      "hoh": {
        "name": "Check Mate",
        "type": "mental",
        "desc": "Head-to-head questions about the evicted houseguests. Each round's winner picks the next pair, and the last player left wins."
      },
      "pov": {
        "name": "Big Brother Odyssey",
        "type": "physical",
        "desc": "Houseguests roll a ball back and forth along a track. The first to 300 points wins."
      }
    },
    "6": {
      "hoh": {
        "name": "Count on America",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "Big Brother Cornhole",
        "type": "physical",
        "desc": "A cornhole game: houseguests toss bean bags at boards. The full scoring is not documented in the sources reviewed."
      }
    },
    "7": {
      "hoh": {
        "name": "All Washed Up",
        "type": "physical",
        "desc": "Houseguests carry liquid detergent across a slippery yard in small cups to float a ping-pong ball out of a container. The first to grab it wins."
      },
      "pov": {
        "name": "Bride of Zingbot",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "7de": {
      "hoh": {
        "name": "Before or After",
        "type": "mental",
        "desc": "Houseguests decide whether one house event happened before or after another. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Clowning Around",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "8": {
      "hoh": {
        "name": "Snake Eyes",
        "type": "luck",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "Duo Do Over",
        "type": "physical",
        "desc": "A replay of an earlier duo competition from this season. The details are not documented in the sources reviewed."
      }
    },
    "9": {
      "hoh": {
        "name": "Rollin' in the Dough",
        "type": "physical",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "OTEV the Sweet-Toothed Shark",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "F4": {
      "hoh": {
        "name": "Big Brother Fortune Teller",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "Big Brother Jukebox",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "10": {
      "hoh": {
        "name": "Extra Week Head of Household",
        "type": "mental",
        "desc": "This week only exists in the simulation. On the real show one houseguest left without a normal eviction, so there was no matching competition. The label is internal, not a real competition name."
      },
      "pov": {
        "name": "Extra Week Power of Veto",
        "type": "mental",
        "desc": "This week only exists in the simulation. On the real show one houseguest left without a normal eviction, so there was no matching competition. The label is internal, not a real competition name."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Big Brother Mixer",
        "type": "endurance",
        "desc": "The final three hang on inside a giant mixer. The last one holding on wins Part 1."
      },
      {
        "name": "Underwater Maze",
        "type": "physical",
        "desc": "The two players who lost Part 1 face off in an underwater challenge. The details are not documented in the sources reviewed."
      },
      {
        "name": "Jury Statements",
        "type": "mental",
        "desc": "The finalists guess how the jury members finished statements about them. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [],

  social: {}
});
