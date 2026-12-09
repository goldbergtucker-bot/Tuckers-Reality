/* ==========================================================================
   Big Brother 9 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 9 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb9", {
  castSize: 16,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000",
    "title": "America's Favorite Juror",
    "jurorsOnly": true
  },

  cast: [
    { gender: "m", first: "Adam", last: "Jasinski", photo: "assets/big-brother/seasons/bb9/adam-jasinski.jpg" },
    { gender: "m", first: "Ryan", last: "Quicksall", photo: "assets/big-brother/seasons/bb9/ryan-quicksall.jpg" },
    { gender: "f", first: "Sheila", last: "Kennedy", photo: "assets/big-brother/seasons/bb9/sheila-kennedy.jpg" },
    { gender: "f", first: "Sharon", last: "Obermueller", photo: "assets/big-brother/seasons/bb9/sharon-obermueller.jpg" },
    { gender: "f", first: "Natalie", last: "Cunial", photo: "assets/big-brother/seasons/bb9/natalie-cunial.jpg" },
    { gender: "m", first: "James", last: "Zinkand", photo: "assets/big-brother/seasons/bb9/james-zinkand.jpg" },
    { gender: "m", first: "Joshuah", last: "Welch", photo: "assets/big-brother/seasons/bb9/joshuah-welch.jpg" },
    { gender: "f", first: "Chelsia", last: "Hart", photo: "assets/big-brother/seasons/bb9/chelsia-hart.jpg" },
    { gender: "m", first: "Matt", last: "McDonald", photo: "assets/big-brother/seasons/bb9/matt-mcdonald.jpg" },
    { gender: "f", first: "Allison", last: "Nichols", photo: "assets/big-brother/seasons/bb9/allison-nichols.jpg" },
    { gender: "f", first: "Alex", last: "Coladonato", photo: "assets/big-brother/seasons/bb9/alex-coladonato.jpg" },
    { gender: "f", first: "Amanda", last: "Hansen", photo: "assets/big-brother/seasons/bb9/amanda-hansen.jpg" },
    { gender: "f", first: "Jen", last: "Diturno", photo: "assets/big-brother/seasons/bb9/jen-diturno.jpg" },
    { gender: "m", first: "Parker", last: "Somerville", photo: "assets/big-brother/seasons/bb9/parker-somerville.jpg" },
    { gender: "m", first: "Neil", last: "Garcia", photo: "assets/big-brother/seasons/bb9/neil-garcia.jpg" },
    { gender: "m", first: "Jacob", last: "Heald", photo: "assets/big-brother/seasons/bb9/jacob-heald.jpg" }
  ],

  format: {
    "jurySize": 7,
    "finalHohParts": 3
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "haveNots": {
      "weekly": {
        "compName": "Food Competition",
        "label": "Slop",
        "punishment": "on slop",
        "sidebar": "Food Competition",
        "title": "Food Competition",
        "count": 3,
        "untilFinal": 6,
        "desc": "The houseguests play for their groceries. The losers eat Big Brother Slop for the week."
      }
    },
    "couples": {
      "weeks": 3,
      "endRevote": true,
      "pairs": [
        [
          "Adam Jasinski",
          "Sheila Kennedy"
        ],
        [
          "Alex Coladonato",
          "Amanda Hansen"
        ],
        [
          "Allison Nichols",
          "Ryan Quicksall"
        ],
        [
          "Chelsia Hart",
          "James Zinkand"
        ],
        [
          "Jacob Heald",
          "Sharon Obermueller"
        ],
        [
          "Jen Diturno",
          "Parker Somerville"
        ],
        [
          "Joshuah Welch",
          "Neil Garcia"
        ],
        [
          "Matt McDonald",
          "Natalie Cunial"
        ]
      ],
      "title": "Soulmates",
      "sidebar": "Soulmates",
      "text": "Till death do us part: the houseguests have been paired with a soulmate. Couples compete together, are nominated together and are evicted together.",
      "endText": "The couples twist is over! From now on everyone plays as an individual, and the house votes again to decide which half of the evicted couple goes home.",
      "powerCouple": {
        "name": "Falling For You",
        "type": "endurance",
        "desc": "The couples' first competition. The winners become the Power Couple and immediately evict another couple."
      }
    },
    "returnTwist": {
      "week": 5,
      "method": "houseVote",
      "sidebar": "Returning Houseguest",
      "text": "One evicted houseguest will re-enter the game. America picked a mystery houseguest to face the most recent evictee, and the house decides who comes back."
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Do You Know Your Partner?",
        "type": "mental",
        "desc": "Couples answer questions about each other's likes and dislikes."
      },
      "pov": {
        "name": "In Sickness and in Health",
        "type": "physical",
        "desc": "Couples work together on a spinning heart."
      }
    },
    "2": {
      "hoh": {
        "name": "Big Brother Democracy",
        "type": "mental",
        "desc": "Couples answer questions about how the house voted."
      },
      "pov": {
        "name": "Communication Breakdown",
        "type": "mental",
        "desc": "Couples connect cables and generators to power up."
      }
    },
    "3": {
      "hoh": {
        "name": "Words of Love",
        "type": "mental",
        "desc": "Trivia about love quotes."
      },
      "pov": {
        "name": "Cupid is as Cupid Does",
        "type": "physical",
        "desc": "Couples shoot for the target like Cupid."
      }
    },
    "4": {
      "hoh": {
        "name": "Time After Time",
        "type": "mental",
        "desc": "True-or-false questions about the timeline of the season."
      },
      "pov": {
        "name": "Color of Veto",
        "type": "physical",
        "desc": "A game played on a pool table."
      }
    },
    "5": {
      "hoh": {
        "name": "Big Brother Disco",
        "type": "endurance",
        "desc": "Houseguests hang on through a disco-themed endurance challenge."
      },
      "pov": {
        "name": "Trapped in the Cage",
        "type": "physical",
        "desc": "Houseguests transfer blocks while trapped in a cage."
      }
    },
    "6": {
      "hoh": {
        "name": "En Garde",
        "type": "physical",
        "desc": "A fencing-themed competition."
      },
      "pov": {
        "name": "Club Evel",
        "type": "physical",
        "desc": "Drinks, then croquet."
      }
    },
    "7": {
      "hoh": {
        "name": "Big Brother Election",
        "type": "mental",
        "desc": "Houseguests predict the results of the house's vote."
      },
      "pov": {
        "name": "Big Brother Boardwalk",
        "type": "physical",
        "desc": "Boardwalk games for the Veto."
      }
    },
    "8": {
      "hoh": {
        "name": "More... or Less",
        "type": "mental",
        "desc": "Houseguests guess whether the answer is more or less."
      },
      "pov": {
        "name": "The Rainmaker",
        "type": "physical",
        "desc": "Houseguests collect water to fill their container."
      }
    },
    "9": {
      "hoh": {
        "name": "Glass Houses",
        "type": "endurance",
        "desc": "Houseguests stay inside a glass house. The last one inside wins."
      },
      "pov": {
        "name": "PoTV",
        "type": "mental",
        "desc": "A Veto played on the TV screen."
      }
    },
    "10": {
      "hoh": {
        "name": "Fact or Fiction",
        "type": "mental",
        "desc": "True-or-false questions about the season."
      },
      "pov": {
        "name": "Big Brother Derby",
        "type": "mental",
        "desc": "The final four's Veto, played as a horse race."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Up a Creek",
        "type": "endurance",
        "desc": "The final three hang on to boogie boards against a stream of water. The last one holding on wins Part 1."
      },
      {
        "name": "Who's the Guinea Pig Now?",
        "type": "physical",
        "desc": "The two players who lost Part 1 spin a hamster wheel strapped around their neck to roll a ball through a maze."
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
      "week": 1,
      "after": "start",
      "title": "Secret Relationships",
      "sidebar": "Secrets",
      "text": "Not everything is as it seems: Jacob and Sharon, paired as soulmates, used to date, and Jen and Ryan are secretly dating but were not paired together."
    }
  ],

  social: {
    "relationships": {
      "Jen Diturno|Ryan Quicksall": 5,
      "Jacob Heald|Sharon Obermueller": -1
    }
  }
});
