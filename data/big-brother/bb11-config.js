/* ==========================================================================
   Big Brother 11 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 11 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb11", {
  castSize: 13,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000"
  },

  cast: [
    { gender: "m", first: "Jessie", last: "Godderz", photo: "assets/big-brother/seasons/bb11/jessie-godderz.jpg", special: "Returning Houseguest (Big Brother 10)" },
    { gender: "f", first: "Jordan", last: "Lloyd", photo: "assets/big-brother/seasons/bb11/jordan-lloyd.jpg" },
    { gender: "f", first: "Natalie", last: "Martinez", photo: "assets/big-brother/seasons/bb11/natalie-martinez.jpg" },
    { gender: "m", first: "Kevin", last: "Campbell", photo: "assets/big-brother/seasons/bb11/kevin-campbell.jpg" },
    { gender: "f", first: "Michele", last: "Noonan", photo: "assets/big-brother/seasons/bb11/michele-noonan.jpg" },
    { gender: "m", first: "Jeff", last: "Schroeder", photo: "assets/big-brother/seasons/bb11/jeff-schroeder.jpg" },
    { gender: "m", first: "Russell", last: "Kairouz", photo: "assets/big-brother/seasons/bb11/russell-kairouz.jpg" },
    { gender: "f", first: "Lydia", last: "Tavera", photo: "assets/big-brother/seasons/bb11/lydia-tavera.jpg" },
    { gender: "f", first: "Chima", last: "Simone", photo: "assets/big-brother/seasons/bb11/chima-simone.jpg" },
    { gender: "m", first: "Ronnie", last: "Talbott", photo: "assets/big-brother/seasons/bb11/ronnie-talbott.jpg" },
    { gender: "m", first: "Casey", last: "Turner", photo: "assets/big-brother/seasons/bb11/casey-turner.jpg" },
    { gender: "f", first: "Laura", last: "Crosby", photo: "assets/big-brother/seasons/bb11/laura-crosby.jpg" },
    { gender: "m", first: "Braden", last: "Bacha", photo: "assets/big-brother/seasons/bb11/braden-bacha.jpg" }
  ],

  format: {
    "jurySize": 7,
    "finalHohParts": 3
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "teams": {
      "weeks": 3,
      "title": "High School Cliques",
      "sidebar": "The Cliques",
      "fixed": [
        {
          "name": "Athletes",
          "members": [
            "Jeff Schroeder",
            "Natalie Martinez",
            "Russell Kairouz",
            "Jessie Godderz"
          ]
        },
        {
          "name": "Brains",
          "members": [
            "Chima Simone",
            "Michele Noonan",
            "Ronnie Talbott"
          ]
        },
        {
          "name": "Offbeats",
          "members": [
            "Casey Turner",
            "Kevin Campbell",
            "Lydia Tavera"
          ]
        },
        {
          "name": "Populars",
          "members": [
            "Braden Bacha",
            "Jordan Lloyd",
            "Laura Crosby"
          ]
        }
      ],
      "text": "The houseguests are split into high school cliques: Athletes, Brains, Offbeats and Populars. When someone from your clique is Head of Household, you can't be nominated.",
      "endSidebar": "Cliques Disbanded",
      "endTitle": "The Cliques Are Over",
      "endText": "The cliques have been disbanded. From now on, every houseguest is on their own."
    },
    "coup": {
      "week": 4,
      "method": "america",
      "evictions": 2,
      "overthrow": true,
      "text": "At either of the next two evictions, the Coup d'État lets its holder overthrow the Head of Household and name two new nominees. The current HoH and the Veto holder can't be nominated, and the overthrown HoH can't vote."
    },
    "pandora": {
      "F4": {
        "text": "{hoh} opens Pandora's Box, and what happened inside stays a secret from the rest of the house.",
        "houseCost": 0.05
      }
    },
    "haveNots": {
      "weekly": {
        "compName": "Have-Not Competition",
        "label": "Have-Not",
        "punishment": "Have-Nots, eating slop, taking cold showers and sleeping on metal beds,",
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
        "name": "The Wedgie",
        "type": "endurance",
        "desc": "Houseguests hang on in oversized underwear hooked to a giant toilet seat. The last one holding on wins."
      },
      "pov": {
        "name": "Pop Goes the Veto!",
        "type": "physical",
        "desc": "Houseguests pop giant pimples for letter tiles. The longest word wins."
      }
    },
    "2": {
      "hoh": {
        "name": "Most Likely To...",
        "type": "mental",
        "desc": "Guess which clique fits each scenario."
      },
      "pov": {
        "name": "Big Brother Mint",
        "type": "mental",
        "desc": "Houseguests make exact change. The farthest off is out each round."
      }
    },
    "3": {
      "hoh": {
        "name": "Buzzworthy",
        "type": "physical",
        "desc": "Land a ball closest to the center of a honeycomb."
      },
      "pov": {
        "name": "When Pigs Fly",
        "type": "physical",
        "desc": "Houseguests dig through mud for truffles. The highest total wins."
      }
    },
    "4": {
      "hoh": {
        "name": "Big Brother Graduation",
        "type": "endurance",
        "desc": "Houseguests stay on a giant graduation cap while foam diplomas fly at them."
      },
      "pov": {
        "name": "Vini Vidi Veto",
        "type": "mental",
        "desc": "Estimate quantities, then decide whether to stay in or fold."
      }
    },
    "5": {
      "hoh": {
        "name": "Say What?",
        "type": "mental",
        "desc": "True-or-false questions about fan messages."
      },
      "pov": {
        "name": "BB Farm",
        "type": "physical",
        "desc": "The first to get twelve eggs through a fence wins."
      }
    },
    "6": {
      "hoh": {
        "name": "BB Invitational Golf Tournament",
        "type": "physical",
        "desc": "Houseguests putt for the cup. A miss means a spin of the wheel, and the highest number is out."
      },
      "pov": {
        "name": "Before or After",
        "type": "mental",
        "desc": "Did one event happen before or after another? A wrong answer means elimination."
      }
    },
    "7": {
      "hoh": {
        "name": "Can Do",
        "type": "physical",
        "desc": "Houseguests race to drop 24 cans into tubes."
      },
      "pov": {
        "name": "Otev the Ape",
        "type": "mental",
        "desc": "Solve Otev's riddle and find the banana."
      }
    },
    "8": {
      "hoh": {
        "name": "The S'more, the Merrier",
        "type": "physical",
        "desc": "Houseguests carry hot chocolate across the yard to fill their jar."
      },
      "pov": {
        "name": "Morphomatic",
        "type": "mental",
        "desc": "Spot the two houseguests whose faces make up each alien face."
      }
    },
    "9": {
      "hoh": {
        "name": "Hit the Road",
        "type": "mental",
        "desc": "Head-to-head trivia."
      }
    },
    "F4": {
      "hoh": {
        "name": "Fact or Fiction",
        "type": "mental",
        "desc": "True-or-false questions about the season."
      },
      "pov": {
        "name": "There Ain't No Party Like a Veto Block Party",
        "type": "mental",
        "desc": "The final four's Veto: match names to blocks. The fastest time wins."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Log Jam",
        "type": "endurance",
        "desc": "The final three hold a key while balancing on a moving log. The last one standing wins Part 1."
      },
      {
        "name": "Heads Will Roll",
        "type": "mental",
        "desc": "The two players who lost Part 1 put the season's HoH winners in order of their reigns in under two minutes."
      },
      {
        "name": "Jury Statements",
        "type": "mental",
        "desc": "The finalists guess how the jury members finished their statements. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "A Returning Houseguest",
      "sidebar": "The Twist",
      "text": "Jessie from Big Brother 10 is back for a second shot, and he's joining the Athletes."
    }
  ],

  social: {}
});
