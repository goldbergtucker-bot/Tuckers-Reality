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
      "weeks": 4,
      "prize": "$50,000",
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
        "desc": "The houseguests play for their food. The losers become Have-Nots for the week.",
        "name": "Wk 1: Sweet Tooth; Wk 2: BB Stick ‘Em Up; Wk 7: The Good, the Bad, and the Ugly",
        "names": {
          "1": {
            "name": "Sweet Tooth"
          },
          "2": {
            "name": "BB Stick ‘Em Up"
          },
          "7": {
            "name": "The Good, the Bad, and the Ugly"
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
        "name": "Hot Dog! We Have a Weiner",
        "type": "physical",
        "desc": "Teams send a rider onto a giant hot dog dragged across the backyard. The last rider still on when it crosses wins Head of Household for their team.",
        "type2": "endurance"
      },
      "pov": {
        "name": "Cinco de Mayo(nnaise)",
        "type": "physical",
        "desc": "Houseguests break open mayonnaise-filled piñatas for letter tiles and spell the longest word they can.",
        "type2": "mental"
      }
    },
    "2": {
      "hoh": {
        "name": "Majority Rules",
        "type": "mental",
        "desc": "Answer with the majority of the house or be eliminated."
      },
      "pov": {
        "name": "Big Brother Stockades",
        "type": "mental",
        "desc": "Locked in stockades, houseguests hold a briefcase and drop it when they think an hour has passed. The closest to an hour without going over wins.",
        "type2": "endurance"
      }
    },
    "3": {
      "hoh": {
        "name": "Hang Ten",
        "type": "endurance",
        "desc": "Houseguests balance on surfboards that slide in and out of a wall. The last one standing wins; the first five off win food, and the last four become Have-Nots."
      },
      "pov": {
        "name": "Veto of Fortune",
        "type": "mental",
        "desc": "Houseguests estimate quantities and decide each round whether to stay in or fold. The farthest answer each round is eliminated."
      }
    },
    "4": {
      "hoh": {
        "name": "BB Knockouts",
        "type": "mental",
        "desc": "Head-to-head questions about earlier competitions. Each round's winner picks the next pair, and the last player standing wins."
      },
      "pov": {
        "name": "The Wizards of Pinball",
        "type": "physical",
        "desc": "Houseguests shoot a giant pinball toward the center of the field. The farthest ball each round is eliminated."
      }
    },
    "5": {
      "hoh": {
        "name": "True Colors",
        "type": "endurance",
        "desc": "Houseguests stand on giant paint cans holding a railing. The last one standing wins, and the first to drop becomes the week's only Have-Not."
      },
      "pov": {
        "name": "Lover's Lane",
        "type": "physical",
        "desc": "Bowling: a houseguest knocks down as many pins as they can in 45 seconds, then challenges another. The challenger is eliminated if they can't beat the score."
      }
    },
    "6": {
      "hoh": {
        "name": "Oh What A Tangled Web",
        "type": "physical",
        "desc": "Houseguests race to untangle a rope from a web of obstacles. The first to finish wins."
      },
      "pov": {
        "name": "Ready Set Zing!",
        "type": "mental",
        "desc": "Houseguests move back and forth along a platform to solve a puzzle set by Zingbot, who roasts them along the way. The first to solve it wins.",
        "type2": "physical"
      }
    },
    "7": {
      "hoh": {
        "name": "Big Brother Says",
        "type": "mental",
        "desc": "True-or-false questions about an earlier game of Simon Says. A wrong answer eliminates you."
      },
      "pov": {
        "name": "Big Brother Zoo",
        "type": "endurance",
        "desc": "Houseguests accept punishments or prizes in exchange for Veto points. The most points wins."
      }
    },
    "7de": {
      "hoh": {
        "name": "Delivering the Goods",
        "type": "physical",
        "desc": "Houseguests dig through packing peanuts for the names of two particular houseguests. The first to find them wins."
      },
      "pov": {
        "name": "Before or After",
        "type": "mental",
        "desc": "Houseguests step up or down a staircase to show whether one event happened before or after another. Wrong answers are eliminated."
      }
    },
    "8": {
      "hoh": {
        "name": "Big Brother Blackjack",
        "type": "physical",
        "desc": "Houseguests roll balls onto a grid, trying to land on two cards that add up to 21. The least successful player each round is eliminated."
      },
      "pov": {
        "name": "OTEV the Broadway Clam",
        "type": "mental",
        "desc": "Otev sings about two houseguests, and players search for the CD named after them. The last to find it each round is eliminated.",
        "type2": "physical"
      }
    },
    "9": {
      "hoh": {
        "name": "Big Brother Christmas",
        "type": "physical",
        "desc": "Using only their fingers through a fence, houseguests move ornaments into cups shaped like a Christmas tree. The first to finish with the star on top wins."
      },
      "pov": {
        "name": "Big Brother Marquee",
        "type": "mental",
        "desc": "Houseguests match movie posters of the evicted houseguests to two facts about each. The first to get the right order wins."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Rumble in the Big Brother Jungle",
        "type": "endurance",
        "desc": "The final three hang on to swings that slam into a wall. The last one holding on wins Part 1."
      },
      {
        "name": "It's Alive",
        "type": "mental",
        "desc": "The two players who lost Part 1 identify the faces blended into each alien."
      },
      {
        "name": "Jury Statements",
        "type": "mental",
        "desc": "The finalists finish sentences said by the jury members, with a tiebreaker if needed. The winner becomes the Final Head of Household."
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
