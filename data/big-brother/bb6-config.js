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
    ],
    "vetoDraw": "choose"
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
        "desc": "The houseguests play for their groceries. The losers eat only peanut butter and jelly for the week.",
        "name": "Wk 2: Snack Shack from Hell; Wk 3: Will Spell for Food; Wk 4: Matching the Munchies; Wk 5: Conveyer Belch",
        "names": {
          "2": {
            "name": "Snack Shack from Hell"
          },
          "3": {
            "name": "Will Spell for Food"
          },
          "4": {
            "name": "Matching the Munchies",
            "type": "mental",
            "desc": "Houseguests match the names of food items to fill in the blanks of a situation. Each right match wins food for one day of the week."
          },
          "5": {
            "name": "Conveyer Belch"
          }
        }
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
        "name": "Wipe Out",
        "type": "endurance",
        "desc": "Teammates stand on a surfboard, and anyone who steps off is out. The last team still on the board wins, and its last member standing becomes Head of Household."
      },
      "pov": {
        "name": "Rec-Tangled",
        "type": "physical",
        "desc": "Teams of two untangle a Veto symbol from knotted string and hang it on a pole. The first to finish wins."
      }
    },
    "2": {
      "hoh": {
        "name": "Fast & Easy",
        "type": "mental",
        "desc": "A fast quiz: answering wrong, or answering last, eliminates you."
      },
      "pov": {
        "name": "High and Dry",
        "type": "physical",
        "desc": "Head to head, houseguests ride a zip line carrying cups of water to fill a box. The first to float the ball out of the box wins."
      }
    },
    "3": {
      "hoh": {
        "name": "Majority Rules",
        "type": "mental",
        "desc": "Houseguests try to answer with the majority of the house. Anyone in the minority is eliminated, with a tiebreaker round at the end."
      },
      "pov": {
        "name": "Knight Moves",
        "type": "mental",
        "desc": "Houseguests move in L-shaped steps like chess knights across a life-size chessboard. A player with no move left is out; the last one standing wins."
      }
    },
    "4": {
      "hoh": {
        "name": "Power Roller",
        "type": "physical",
        "desc": "Houseguests roll balls down a strip, aiming for the last hole. Dropping into a side hole eliminates you."
      },
      "pov": {
        "name": "Couch Potato",
        "type": "physical",
        "desc": "Houseguests throw tennis balls at a television to change its channel and land on the right show."
      }
    },
    "5": {
      "hoh": {
        "name": "Eliminator",
        "type": "mental",
        "desc": "Houseguests buzz in to answer questions about house events. A correct answer lets you eliminate a rival."
      },
      "pov": {
        "name": "A Lotta Piñata",
        "type": "luck",
        "desc": "Houseguests drop candy into piñatas bearing each player's name. The piñata with the most candy without going over twenty wins."
      }
    },
    "6": {
      "hoh": {
        "name": "Pressure Cooker",
        "type": "endurance",
        "desc": "Houseguests keep a hand on a button inside a glass box. It lasts over 14 hours; eliminated players pick a reward or punishment box."
      },
      "pov": {
        "name": "Coast for the Most",
        "type": "physical",
        "desc": "Houseguests throw coasters printed with evicted houseguests' faces onto a layered platform, scoring points for the right landings. The most points wins."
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
        "desc": "A hockey-themed veto: houseguests shoot pucks into a set of goals, and the fastest time wins."
      }
    },
    "7de": {
      "hoh": {
        "name": "On the House",
        "type": "mental",
        "desc": "Houseguests answer questions about items in the house. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Get Your Pairings",
        "type": "mental",
        "desc": "Houseguests match pictures of houseguests to their secret partners. The fastest correct matches win."
      }
    },
    "8": {
      "hoh": {
        "name": "High, Low",
        "type": "mental",
        "desc": "Houseguests step up or down a staircase to show whether a number is higher or lower than the true answer. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Playing Dirty",
        "type": "physical",
        "desc": "Houseguests dig through mud for keys that unlock Veto symbols. The first to unlock three wins; a fourth symbol opens a safe in the house."
      }
    },
    "9": {
      "hoh": {
        "name": "Playing It Straight",
        "type": "physical",
        "desc": "Houseguests roll a bowling ball down a long lane. The ball that rolls farthest without falling off wins."
      },
      "pov": {
        "name": "Roll Me a Veto",
        "type": "mental",
        "desc": "Hosted by Holly King: houseguests wager on whether they can answer questions about past events. The highest total wins.",
        "type2": "luck"
      }
    },
    "9de": {
      "hoh": {
        "name": "Magnetic Attraction",
        "type": "mental",
        "desc": "Houseguests answer questions about past comments by sliding magnets to one side of a board. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Morph 'O' Matic",
        "type": "mental",
        "desc": "Houseguests work out which three houseguests were blended into each picture. The fastest correct answers win."
      }
    },
    "10": {
      "hoh": {
        "name": "Before or After",
        "type": "mental",
        "desc": "Did one event happen before or after another?"
      },
      "pov": {
        "name": "The Missing Link",
        "type": "mental",
        "desc": "Houseguests build a chain of evicted houseguests' faces from clues that each have more than one possible answer. The fastest correct chain wins."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "The Key to Being Safe",
        "type": "endurance",
        "desc": "The final three balance on a giant dial while holding a key overhead. Dropping the key or stepping off eliminates you."
      },
      {
        "name": "Pad-Locked",
        "type": "mental",
        "desc": "The two players who lost Part 1 work out a combination from past events and open an oversized lock."
      },
      {
        "name": "Jury Statements",
        "type": "mental",
        "desc": "The finalists guess how the evicted houseguests finished sentences about them, with a tiebreaker if needed. The winner becomes the Final Head of Household."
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
