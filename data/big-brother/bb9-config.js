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
        "desc": "The houseguests play for their groceries. The losers eat Big Brother Slop for the week.",
        "name": "Wk 2: What a Catch!; Wk 3: Big Aspara-Guess!; Wk 4: A Little 'Fon Will 'Due' Ya!; Wk 7: To Slop or Not to Slop; Wk 8: A True Big Brother Mash",
        "names": {
          "2": {
            "name": "What a Catch!"
          },
          "3": {
            "name": "Big Aspara-Guess!"
          },
          "4": {
            "name": "A Little 'Fon Will 'Due' Ya!"
          },
          "7": {
            "name": "To Slop or Not to Slop"
          },
          "8": {
            "name": "A True Big Brother Mash"
          }
        }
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
        "desc": "Couples hang from a zip line, one partner holding the other. The last couple still hanging on becomes the Power Couple."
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
        "desc": "Couples answer questions about each other's likes and dislikes. The most matching answers wins."
      },
      "pov": {
        "name": "In Sickness and in Health",
        "type": "physical",
        "desc": "One partner holds down a button while the other spins a giant heart. The first couple to reach 300 spins without letting go wins.",
        "type2": "endurance"
      }
    },
    "2": {
      "hoh": {
        "name": "Big Brother Democracy",
        "type": "mental",
        "desc": "Couples try to match the house majority on which of two punishments or prizes it chose. The most points wins."
      },
      "pov": {
        "name": "Communication Breakdown",
        "type": "physical",
        "desc": "Couples dig through barrels of packing peanuts for cables, then connect their pole to a generator. The first couple to power up wins.",
        "type2": "mental"
      }
    },
    "3": {
      "hoh": {
        "name": "Words of Love",
        "type": "mental",
        "desc": "Questions about the love quotes on the house walls. Right answers let you eliminate rivals until two face off."
      },
      "pov": {
        "name": "Cupid is as Cupid Does",
        "type": "physical",
        "desc": "The men run puzzle pieces to the women, who are lifted in harnesses to assemble a puzzle. The first couple to finish wins.",
        "type2": "mental"
      }
    },
    "4": {
      "hoh": {
        "name": "Time After Time",
        "type": "mental",
        "desc": "True-or-false statements about whether one event happened before or after another. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Color of Veto",
        "type": "physical",
        "desc": "Houseguests shoot a ball with an oversized pool cue toward the center of a giant table. The farthest ball each round is eliminated."
      }
    },
    "5": {
      "hoh": {
        "name": "Big Brother Disco",
        "type": "endurance",
        "desc": "Houseguests stand on spinning disco balls. The last one still standing wins."
      },
      "pov": {
        "name": "Trapped in the Cage",
        "type": "physical",
        "desc": "Houseguests carry 500 blocks from a cage to their tube across balance beams. Dropping a block or falling off eliminates you.",
        "type2": "endurance"
      }
    },
    "6": {
      "hoh": {
        "name": "En Garde",
        "type": "mental",
        "desc": "Two at a time, houseguests duel over which evicted houseguest made a Diary Room statement. Each round's winner picks the next pair."
      },
      "pov": {
        "name": "Club Evel",
        "type": "physical",
        "desc": "Houseguests drink unpleasant mixtures to earn croquet shots, then play croquet with them. The highest score wins.",
        "type2": "endurance"
      }
    },
    "7": {
      "hoh": {
        "name": "Big Brother Election",
        "type": "mental",
        "desc": "Questions based on the results of an online viewer poll. The most correct answers wins."
      },
      "pov": {
        "name": "Big Brother Boardwalk",
        "type": "mental",
        "desc": "Houseguests estimate quantities and decide each round whether to stay in or fold. The closest answer scores; the farthest is eliminated."
      }
    },
    "8": {
      "hoh": {
        "name": "More...or Less",
        "type": "mental",
        "desc": "For each false numerical statement, houseguests say whether the real answer is more or less. The first to seven points wins."
      },
      "pov": {
        "name": "The Rainmaker",
        "type": "mental",
        "desc": "Houseguests find rocks in the backyard marking when earlier events happened. The last to bring back the right answer each round is eliminated.",
        "type2": "physical"
      }
    },
    "9": {
      "hoh": {
        "name": "Glass Houses",
        "type": "endurance",
        "desc": "Houseguests hang from a bar or rope inside glass boxes suspended in the air. The last one hanging on wins."
      },
      "pov": {
        "name": "PoTV",
        "type": "mental",
        "desc": "Houseguests use remote controls to change channels on an oversized TV until the screens form the right image. The fastest wins."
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
        "desc": "Houseguests put the jury members' faces on headless jockeys and pin two facts to each. The first to finish correctly wins."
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
        "desc": "The two players who lost Part 1 turn a hamster wheel strapped to their necks to steer a ball through a maze. The fastest wins."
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
