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
        "desc": "Two evicted houseguests race to collect a full set of 14 colored balls. The first to finish returns to the house."
      },
      "text": "America voted for one evicted houseguest to battle the most recent evictee for a spot back in the house."
    },
    "pandora": {
      "8": {
        "text": "{hoh} opens Pandora's Box and wins $10,000 to split with a houseguest of their choice, but the box also brings back the duos for a week.",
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
        "desc": "The houseguests compete for food. The losers become Have-Nots for the week."
      }
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Going Bananas",
        "type": "endurance",
        "desc": "Houseguests hold on to a giant banana while being sprayed with chocolate and whipped cream. The last one holding on wins."
      },
      "pov": {
        "name": "Faster Than a Speeding Veto",
        "type": "physical",
        "desc": "One partner is lifted on a zipline while the other solves a puzzle."
      }
    },
    "2": {
      "hoh": {
        "name": "The Big Brother Open",
        "type": "physical",
        "desc": "Houseguests putt for a hole-in-one. The closest shot wins."
      },
      "pov": {
        "name": "Big Brother Candystore",
        "type": "physical",
        "desc": "Houseguests chew gum and shape a Veto symbol on a balance beam."
      }
    },
    "3": {
      "hoh": {
        "name": "Big Brother Online",
        "type": "mental",
        "desc": "Answer questions about how viewers responded online. A wrong answer knocks you out."
      },
      "pov": {
        "name": "Hot Legs",
        "type": "mental",
        "desc": "Houseguests pull letters out of a giant leg to spell the longest word."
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
        "desc": "Houseguests guess how long a task will take, then try to finish it in that time."
      }
    },
    "5": {
      "hoh": {
        "name": "Check Mate",
        "type": "mental",
        "desc": "Head-to-head questions about the evicted houseguests."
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
        "desc": ""
      },
      "pov": {
        "name": "Big Brother Cornhole",
        "type": "physical",
        "desc": ""
      }
    },
    "7": {
      "hoh": {
        "name": "All Washed Up",
        "type": "physical",
        "desc": "Houseguests carry liquid detergent across a slippery yard to free a ping-pong ball."
      }
    },
    "7de": {
      "hoh": {
        "name": "Before or After",
        "type": "mental",
        "desc": "Did one event happen before or after another?"
      },
      "pov": {
        "name": "Clowning Around",
        "type": "mental",
        "desc": ""
      }
    },
    "8": {
      "hoh": {
        "name": "Snake-Eyes",
        "type": "luck",
        "desc": ""
      }
    },
    "9": {
      "hoh": {
        "name": "Rollin' in the Dough",
        "type": "physical",
        "desc": ""
      }
    },
    "F4": {
      "hoh": {
        "name": "Big Brother Fortune Teller",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Big Brother Jukebox",
        "type": "mental",
        "desc": ""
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
        "name": "Final HoH Part 2",
        "type": "physical",
        "desc": "The two players who lost Part 1 face off in an underwater challenge."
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
