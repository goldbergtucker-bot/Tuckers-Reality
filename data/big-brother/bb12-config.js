/* ==========================================================================
   Big Brother 12 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 12 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb12", {
  castSize: 13,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000"
  },

  cast: [
    { gender: "f", first: "Annie", last: "Whittington", photo: "assets/big-brother/seasons/bb12/annie-whittington.jpg", special: "The Saboteur" },
    { gender: "m", first: "Hayden", last: "Moss", photo: "assets/big-brother/seasons/bb12/hayden-moss.jpg" },
    { gender: "m", first: "Lane", last: "Elenburg", photo: "assets/big-brother/seasons/bb12/lane-elenburg.jpg" },
    { gender: "m", first: "Enzo", last: "Palumbo", photo: "assets/big-brother/seasons/bb12/enzo-palumbo.jpg" },
    { gender: "f", first: "Britney", last: "Haynes", photo: "assets/big-brother/seasons/bb12/britney-haynes.jpg" },
    { gender: "m", first: "Ragan", last: "Fox", photo: "assets/big-brother/seasons/bb12/ragan-fox.jpg" },
    { gender: "m", first: "Brendon", last: "Villegas", photo: "assets/big-brother/seasons/bb12/brendon-villegas.jpg" },
    { gender: "m", first: "Matt", last: "Hoffman", photo: "assets/big-brother/seasons/bb12/matt-hoffman.jpg" },
    { gender: "f", first: "Kathy", last: "Hillis", photo: "assets/big-brother/seasons/bb12/kathy-hillis.jpg" },
    { gender: "f", first: "Rachel", last: "Reilly", photo: "assets/big-brother/seasons/bb12/rachel-reilly.jpg" },
    { gender: "f", first: "Kristen", last: "Bitting", photo: "assets/big-brother/seasons/bb12/kristen-bitting.jpg" },
    { gender: "m", first: "Andrew", last: "Gordon", photo: "assets/big-brother/seasons/bb12/andrew-gordon.jpg" },
    { gender: "f", first: "Monet", last: "Stunson", photo: "assets/big-brother/seasons/bb12/monet-stunson.jpg" }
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
    "saboteur": {
      "name": "Annie Whittington",
      "weeks": 99,
      "text": "{name} is secretly the Saboteur. Each week, the Saboteur stirs up chaos in the house without being caught.",
      "acts": [
        "The Saboteur sends the house a message claiming {a} and {b} are working together.",
        "A Saboteur video plays on the TV, telling everyone that {a} can't be trusted. {b} isn't so sure.",
        "The Saboteur leaves a note with a fake secret about {a}, and {b} starts to believe it.",
        "The Saboteur gives the house a task. {a} blames {b} when it goes wrong."
      ]
    },
    "pandora": {
      "5": {
        "kind": "diamondVeto",
        "text": "{hoh} opens Pandora's Box and wins the Diamond Power of Veto. At a live eviction, its holder can save a nominee and name the replacement.",
        "newSaboteur": {
          "weeks": 2,
          "prize": "$20,000"
        }
      },
      "6": {
        "text": "{hoh} opens Pandora's Box and spends 24 hours at a spa, while {evictee} moves back into the house for a day.",
        "houseCost": 0.04
      },
      "7": {
        "text": "{hoh} opens Pandora's Box and is locked in a room with a former houseguest while the rest of the house throws a party.",
        "houseCost": 0.02
      },
      "8": {
        "text": "{hoh} opens Pandora's Box and takes three cash prizes, and each one comes with a punishment for the whole house.",
        "houseCost": 0.06
      }
    },
    "haveNots": {
      "weekly": {
        "compName": "Have-Not Competition",
        "label": "Have-Not",
        "punishment": "Have-Nots, eating slop, taking cold showers and sleeping on lawn chairs,",
        "sidebar": "Have-Nots",
        "title": "Have-Nots",
        "count": 3,
        "untilFinal": 6,
        "desc": "The houseguests play for their food. The losers become Have-Nots for the week."
      }
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Hot Dog, We Have a Wiener",
        "type": "physical",
        "desc": "Houseguests ride a giant hot dog across the yard."
      },
      "pov": {
        "name": "Cinco de Mayonnaise",
        "type": "mental",
        "desc": "Houseguests dig letter tiles out of mayonnaise-filled pinatas. The longest word wins."
      }
    },
    "2": {
      "hoh": {
        "name": "Majority Rules",
        "type": "mental",
        "desc": "Answer with the majority of the house or be eliminated."
      },
      "pov": {
        "name": "Stockades",
        "type": "endurance",
        "desc": "Houseguests in stockades drop a briefcase when they think an hour has passed. The closest wins."
      }
    },
    "3": {
      "hoh": {
        "name": "Hang Ten",
        "type": "endurance",
        "desc": "Houseguests stay on a surfboard. The last one standing wins."
      },
      "pov": {
        "name": "Veto of Fortune",
        "type": "luck",
        "desc": "A game-show wheel decides who stays in."
      }
    },
    "4": {
      "hoh": {
        "name": "BB Knockout",
        "type": "mental",
        "desc": "Head-to-head trivia. Lose and you're knocked out."
      },
      "pov": {
        "name": "Wizards of Pinball",
        "type": "physical",
        "desc": "A giant game of pinball."
      }
    },
    "5": {
      "hoh": {
        "name": "True Colors",
        "type": "endurance",
        "desc": "Houseguests stand on paint cans. The last one standing wins."
      },
      "pov": {
        "name": "Lovers Lane",
        "type": "physical",
        "desc": "A bowling competition."
      }
    },
    "6": {
      "hoh": {
        "name": "Oh What a Tangled Web",
        "type": "physical",
        "desc": "Houseguests race to untangle a web of rope."
      },
      "pov": {
        "name": "Zingbot 3000",
        "type": "mental",
        "desc": "Houseguests solve a puzzle while Zingbot roasts them."
      }
    },
    "7": {
      "hoh": {
        "name": "Big Brother Says",
        "type": "mental",
        "desc": "A true-or-false game of Simon Says."
      },
      "pov": {
        "name": "Big Brother Zoo",
        "type": "endurance",
        "desc": "Houseguests take punishments to earn points."
      }
    },
    "7de": {
      "hoh": {
        "name": "Delivering the Goods",
        "type": "physical",
        "desc": "Houseguests dig through packing peanuts for names."
      },
      "pov": {
        "name": "Before or After",
        "type": "mental",
        "desc": "Did one event happen before or after another? Played on a staircase."
      }
    },
    "8": {
      "hoh": {
        "name": "Big Brother Blackjack",
        "type": "luck",
        "desc": "Roll balls to land closest to 21."
      },
      "pov": {
        "name": "Otev the Broadway Clam",
        "type": "mental",
        "desc": "Solve Otev's riddle and find the right CD."
      }
    },
    "9": {
      "hoh": {
        "name": "Big Brother Christmas",
        "type": "physical",
        "desc": "Houseguests get ornaments through a fence."
      },
      "pov": {
        "name": "Big Brother Marquee",
        "type": "mental",
        "desc": "The final four's Veto: match the movie posters."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Rumble in the Big Brother Jungle",
        "type": "endurance",
        "desc": "The final three hang on to swings. The last one holding on wins Part 1."
      },
      {
        "name": "It's Alive",
        "type": "mental",
        "desc": "The two players who lost Part 1 identify the faces blended into each alien."
      },
      {
        "name": "Jury Statements",
        "type": "mental",
        "desc": "The finalists finish sentences said by the jury members. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 5,
      "after": "start",
      "title": "Pandora's Box",
      "sidebar": "Pandora's Box",
      "text": "Pandora's Box is back. Each Head of Household may be tempted to open it, and every reward comes with a price."
    }
  ],

  social: {}
});
