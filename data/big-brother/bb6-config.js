/* ==========================================================================
   Big Brother 6 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 6 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb6", {
  castSize: 14,

  prize: "$500,000",

  cast: [
    { gender: "f", first: "Maggie", last: "Ausburn", photo: "assets/big-brother/seasons/bb6/maggie-ausburn.jpg" },
    { gender: "f", first: "Ivette", last: "Corredero", photo: "assets/big-brother/seasons/bb6/ivette-corredero.jpg" },
    { gender: "f", first: "Janelle", last: "Pierzina", photo: "assets/big-brother/seasons/bb6/janelle-pierzina.jpg" },
    { gender: "f", first: "April", last: "Lewis", photo: "assets/big-brother/seasons/bb6/april-lewis.jpg" },
    { gender: "m", first: "Howie", last: "Gordon", photo: "assets/big-brother/seasons/bb6/howie-gordon.jpg" },
    { gender: "m", first: "Beau", last: "Beasley", photo: "assets/big-brother/seasons/bb6/beau-beasley.jpg" },
    { gender: "m", first: "James", last: "Rhine", photo: "assets/big-brother/seasons/bb6/james-rhine.jpg" },
    { gender: "f", first: "Rachel", last: "Plencner", photo: "assets/big-brother/seasons/bb6/rachel-plencner.jpg" },
    { gender: "f", first: "Jennifer", last: "Vasquez", photo: "assets/big-brother/seasons/bb6/jennifer-vasquez.jpg" },
    { gender: "m", first: "Kaysar", last: "Ridha", photo: "assets/big-brother/seasons/bb6/kaysar-ridha.jpg" },
    { gender: "f", first: "Sarah", last: "Hrejsa", photo: "assets/big-brother/seasons/bb6/sarah-hrejsa.jpg" },
    { gender: "m", first: "Eric", last: "Littmann", photo: "assets/big-brother/seasons/bb6/eric-littmann.jpg" },
    { gender: "m", first: "Michael", last: "Donnellan", photo: "assets/big-brother/seasons/bb6/michael-donnellan.jpg" },
    { gender: "f", first: "Ashlea", last: "Evans", photo: "assets/big-brother/seasons/bb6/ashlea-evans.jpg" }
  ],

  format: {
    "jurySize": 7,
    "finalHohParts": 3,
    "doubleEvictions": [
      7,
      9
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "haveNots": {
      "weekly": {
        "compName": "Food Competition",
        "label": "PB&J",
        "punishment": "on peanut butter and jelly",
        "sidebar": "Food Competition",
        "title": "Food Competition",
        "count": 3,
        "untilFinal": 6,
        "desc": "The houseguests play for their groceries. The losers eat only peanut butter and jelly for the week."
      }
    },
    "returnTwist": {
      "week": 6,
      "first": 4,
      "exclude": [
        "Ashlea Evans"
      ],
      "method": "america",
      "sidebar": "Returning Houseguest",
      "text": "America has voted to bring one of the early evictees back into the game."
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Surfboard Endurance",
        "type": "endurance",
        "desc": "Houseguests balance on surfboards. The last one standing becomes the first Head of Household."
      },
      "pov": {
        "name": "Rec-Tangled",
        "type": "physical",
        "desc": "Houseguests work through a tangled course to reach the Veto."
      }
    },
    "2": {
      "hoh": {
        "name": "Fast & Easy",
        "type": "mental",
        "desc": "A fast-paced quiz."
      },
      "pov": {
        "name": "High and Dry",
        "type": "physical",
        "desc": "Houseguests try to stay high and dry."
      }
    },
    "3": {
      "hoh": {
        "name": "Majority Rules",
        "type": "mental",
        "desc": "Answer with the majority of the house or be eliminated."
      },
      "pov": {
        "name": "Knight Moves",
        "type": "mental",
        "desc": "Houseguests move across a giant board like chess knights."
      }
    },
    "4": {
      "hoh": {
        "name": "Power Roller",
        "type": "physical",
        "desc": "Houseguests roll a ball toward a target."
      },
      "pov": {
        "name": "Couch Potato",
        "type": "endurance",
        "desc": "Houseguests stay on the couch as long as they can."
      }
    },
    "5": {
      "hoh": {
        "name": "Eliminator",
        "type": "mental",
        "desc": "A quiz where correct answers let you eliminate your rivals."
      },
      "pov": {
        "name": "A Lotta Pinata",
        "type": "physical",
        "desc": "Houseguests bash pinatas to find what's inside."
      }
    },
    "6": {
      "hoh": {
        "name": "Pressure Cooker",
        "type": "endurance",
        "desc": "Houseguests keep their hand on a button. The last one holding on wins."
      },
      "pov": {
        "name": "Coast for the Most",
        "type": "physical",
        "desc": "Houseguests push a cart up a ramp and let it coast as far as they can."
      }
    },
    "7": {
      "hoh": {
        "name": "Face the Facts",
        "type": "mental",
        "desc": "A quiz about the faces of the season."
      },
      "pov": {
        "name": "Goal For It",
        "type": "physical",
        "desc": "A hockey-themed shootout."
      }
    },
    "7de": {
      "hoh": {
        "name": "On the House",
        "type": "mental",
        "desc": "A fast quiz about the house."
      },
      "pov": {
        "name": "Get Your Pairings Straight",
        "type": "mental",
        "desc": "Houseguests match pairs as fast as they can."
      }
    },
    "8": {
      "hoh": {
        "name": "High/Low",
        "type": "mental",
        "desc": "Houseguests guess whether each answer is higher or lower."
      },
      "pov": {
        "name": "Playing Dirty",
        "type": "physical",
        "desc": "Houseguests dig through mud for keys that open the safes."
      }
    },
    "9": {
      "hoh": {
        "name": "Playing It Straight",
        "type": "mental",
        "desc": "Houseguests answer questions about the season."
      },
      "pov": {
        "name": "Roll Me a Veto",
        "type": "luck",
        "desc": "A game of rolling dice."
      }
    },
    "9de": {
      "hoh": {
        "name": "Magnetic Attraction",
        "type": "mental",
        "desc": "A quiz played on a magnetic board."
      },
      "pov": {
        "name": "Morph-O-Matic",
        "type": "mental",
        "desc": "Houseguests work out which two houseguests' faces are blended into each picture."
      }
    },
    "10": {
      "hoh": {
        "name": "Before or After",
        "type": "mental",
        "desc": "Did one event happen before or after another?"
      },
      "pov": {
        "name": "Missing Link",
        "type": "mental",
        "desc": "The final four's Veto: link the missing pieces of the season."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "The Key to Being Safe",
        "type": "endurance",
        "desc": "The final three balance on a giant combination dial while holding a key over their heads. Let go or step off and you're out."
      },
      {
        "name": "Pad-Locked",
        "type": "mental",
        "desc": "The two players who lost Part 1 work out a combination from past events and open an oversized lock."
      },
      {
        "name": "Jury Statements",
        "type": "mental",
        "desc": "The finalists guess how the evicted houseguests finished sentences about them. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "Summer of Secrets",
      "sidebar": "The Twist",
      "text": "Summer of Secrets: every houseguest has a secret partner they knew before the game. Partners play as individuals, but if both reach the final two, the winner takes home $1,000,000 and the runner-up $250,000. The pairs are April and Jennifer, Ashlea and Janelle, Beau and Ivette, Eric and Maggie, Howie and Rachel, Kaysar and Michael, and James and Sarah."
    }
  ],

  social: {
    "relationships": {
      "April Lewis|Jennifer Vasquez": 4,
      "Ashlea Evans|Janelle Pierzina": 4,
      "Beau Beasley|Ivette Corredero": 4,
      "Eric Littmann|Maggie Ausburn": 4,
      "Howie Gordon|Rachel Plencner": 4,
      "Kaysar Ridha|Michael Donnellan": 4,
      "James Rhine|Sarah Hrejsa": 4
    }
  }
});
