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
      "8": {
        "text": "{hoh} opens Pandora's Box and is locked inside with a TV to watch the house while money falls from the sky. {hoh} stays locked in until the houseguests let them out.",
        "houseCost": 0.03
      },
      "9": {
        "kind": "forfeitPov",
        "text": "{hoh} opens Pandora's Box and spends time with someone special from home, but must give up a spot in this week's Power of Veto competition. The house is tormented by costumed guests.",
        "houseCost": 0.04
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
        "desc": "The houseguests play for their food. The losers become Have-Nots for the week.",
        "name": "Wk 1: Big Brother Rave; Wk 3: Backyard Bash; Wk 6: Chaosserole",
        "names": {
          "1": {
            "name": "Big Brother Rave"
          },
          "3": {
            "name": "Backyard Bash"
          },
          "6": {
            "name": "Chaosserole"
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
        "name": "The Wedgie",
        "type": "endurance",
        "desc": "Houseguests hang on in oversized underwear hooked to a giant toilet seat. The last one holding on wins."
      },
      "pov": {
        "name": "Pop Goes the Veto",
        "type": "physical",
        "desc": "Houseguests pop pimples on a giant face to collect letter tiles. The longest correctly spelled word wins."
      }
    },
    "2": {
      "hoh": {
        "name": "Most Likely To…",
        "type": "mental",
        "desc": "Houseguests guess which clique viewers picked for each scenario. A right answer eliminates a rival; a wrong answer eliminates you."
      },
      "pov": {
        "name": "The Big Brother Mint",
        "type": "mental",
        "desc": "Houseguests have two minutes to make exact change for an amount. The one farthest off is eliminated each round."
      }
    },
    "3": {
      "hoh": {
        "name": "Buzzworthy",
        "type": "physical",
        "desc": "Houseguests launch a ball toward honeycomb-shaped buckets. The ball closest to the center wins."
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
        "desc": "Houseguests sit on giant graduation caps while foam diplomas swing at them. The last one still on their cap wins."
      },
      "pov": {
        "name": "Vini Vidi Veto",
        "type": "mental",
        "desc": "Houseguests estimate quantities and decide each round whether to stay in or fold. The farthest answer is eliminated."
      }
    },
    "5": {
      "hoh": {
        "name": "Say What",
        "type": "mental",
        "desc": "True-or-false questions about messages sent in by fans. Each wrong answer eliminates someone."
      },
      "pov": {
        "name": "BB Farms",
        "type": "physical",
        "desc": "Houseguests reach through a fence to move twelve eggs to the other side. The first to finish wins."
      }
    },
    "6": {
      "hoh": {
        "name": "Hit the Road",
        "type": "mental",
        "desc": "Head-to-head questions about past competitions. Each round's winner picks the next pair, and the last player left wins."
      },
      "pov": false
    },
    "7": {
      "hoh": {
        "name": "HOH Invitational Golf Tournament",
        "type": "physical",
        "desc": "Houseguests putt toward a hole. Missed balls roll onto a wheel of numbers, and the highest number each round is eliminated."
      },
      "pov": {
        "name": "Before or After",
        "type": "mental",
        "desc": "Houseguests decide whether one house event happened before or after another. Wrong answers are eliminated."
      }
    },
    "8": {
      "hoh": {
        "name": "Can Do",
        "type": "physical",
        "desc": "Houseguests drop aluminum cans into a plastic tube. The first to fit 24 cans wins."
      },
      "pov": {
        "name": "Let's Get Bananas",
        "type": "mental",
        "desc": "Otev the ape poses riddles, and houseguests search bananas labeled with evicted players' names for the answer. The slowest or wrong player each round is eliminated.",
        "type2": "physical"
      }
    },
    "9": {
      "hoh": {
        "name": "The S'More the Merrier",
        "type": "physical",
        "desc": "Houseguests carry cups of hot chocolate across the backyard to fill a jar. The first to fill it and grab the ball inside wins."
      },
      "pov": {
        "name": "Blast Off",
        "type": "mental",
        "desc": "Houseguests work out which two houseguests' faces make up each alien face. The fastest correct answers win."
      }
    },
    "F4": {
      "hoh": {
        "name": "Fact or Fiction",
        "type": "mental",
        "desc": "True-or-false questions about the season."
      },
      "pov": {
        "name": "Veto Block Party",
        "type": "mental",
        "desc": "Houseguests match name blocks to twenty clues. The fastest to finish correctly wins."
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
        "desc": "The two players who lost Part 1 drop balls bearing past Heads of Household into numbered holes in the order they reigned. The most correct wins."
      },
      {
        "name": "Jury Statements",
        "type": "mental",
        "desc": "The finalists guess how the jury members finished statements, choosing A or B. The winner becomes the Final Head of Household."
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
