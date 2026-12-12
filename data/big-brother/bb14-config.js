/* ==========================================================================
   Big Brother 14 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 14 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb14", {
  castSize: 16,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000"
  },

  cast: [
    { gender: "m", first: "Dan", last: "Gheesling", photo: "assets/big-brother/seasons/bb14/dan-gheesling.jpg", special: "Coach (Big Brother 10)" },
    { gender: "f", first: "Britney", last: "Haynes", photo: "assets/big-brother/seasons/bb14/britney-haynes.jpg", special: "Coach (Big Brother 12)" },
    { gender: "m", first: "Mike", last: "Malin", photo: "assets/big-brother/seasons/bb14/mike-malin.jpg", special: "Coach (Big Brother 2 & 7)" },
    { gender: "f", first: "Janelle", last: "Pierzina", photo: "assets/big-brother/seasons/bb14/janelle-pierzina.jpg", special: "Coach (Big Brother 6 & 7)" },
    { gender: "m", first: "Ian", last: "Terry", photo: "assets/big-brother/seasons/bb14/ian-terry.jpg" },
    { gender: "f", first: "Danielle", last: "Murphree", photo: "assets/big-brother/seasons/bb14/danielle-murphree.jpg" },
    { gender: "m", first: "Shane", last: "Meaney", photo: "assets/big-brother/seasons/bb14/shane-meaney.jpg" },
    { gender: "f", first: "Jenn", last: "Arroyo", photo: "assets/big-brother/seasons/bb14/jenn-arroyo.jpg" },
    { gender: "m", first: "Joe", last: "Arvin", photo: "assets/big-brother/seasons/bb14/joe-arvin.jpg" },
    { gender: "m", first: "Frank", last: "Eudy", photo: "assets/big-brother/seasons/bb14/frank-eudy.jpg" },
    { gender: "f", first: "Ashley", last: "Iocco", photo: "assets/big-brother/seasons/bb14/ashley-iocco.jpg" },
    { gender: "m", first: "Wil", last: "Heuser", photo: "assets/big-brother/seasons/bb14/wil-heuser.jpg" },
    { gender: "f", first: "JoJo", last: "Spatafora", photo: "assets/big-brother/seasons/bb14/jojo-spatafora.jpg" },
    { gender: "m", first: "Willie", last: "Hantz", photo: "assets/big-brother/seasons/bb14/willie-hantz.jpg" },
    { gender: "f", first: "Kara", last: "Monaco", photo: "assets/big-brother/seasons/bb14/kara-monaco.jpg" },
    { gender: "f", first: "Jodi", last: "Rollins", photo: "assets/big-brother/seasons/bb14/jodi-rollins.jpg" }
  ],

  format: {
    "jurySize": 7,
    "finalHohParts": 3,
    "doubleEvictions": [
      6,
      8
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "coaches": {
      "resetWeek": 4,
      "title": "The Coaches",
      "sidebar": "The Coaches",
      "list": [
        {
          "coach": "Britney Haynes",
          "players": [
            "Shane Meaney",
            "Willie Hantz",
            "JoJo Spatafora"
          ]
        },
        {
          "coach": "Mike Malin",
          "players": [
            "Frank Eudy",
            "Ian Terry",
            "Jenn Arroyo"
          ]
        },
        {
          "coach": "Janelle Pierzina",
          "players": [
            "Wil Heuser",
            "Ashley Iocco",
            "Joe Arvin"
          ]
        },
        {
          "coach": "Dan Gheesling",
          "players": [
            "Kara Monaco",
            "Danielle Murphree",
            "Jodi Rollins"
          ]
        }
      ],
      "text": "Four former houseguests are back as coaches, each mentoring a team of three new players. Coaches can't win the game, but a coach whose player wins takes home $100,000. Each week the coaches compete, and the winner can give one of their players immunity.",
      "comp": {
        "name": "Coaches' Competition",
        "type": "mental",
        "desc": "The coaches compete each week. The winner can give immunity to one of their players."
      },
      "resetSidebar": "The Reset",
      "resetTitle": "The Reset",
      "resetText": "Game reset! America has voted to let the coaches play. The coaches join the game as regular houseguests, and the teams are no more.",
      "compsByWeek": {
        "1": {
          "name": "Big Brother Derby",
          "type": "luck",
          "desc": "The first coaches-only competition. How it was played is not documented in the sources reviewed."
        },
        "2": {
          "name": "Phat Stacks",
          "type": "physical",
          "desc": "A coaches-only competition. How it was played is not documented in the sources reviewed."
        },
        "3": {
          "name": "Feel The Burn",
          "type": "endurance",
          "desc": "In the Big Brother gym, the coaches do as many repetitions of an exercise as they can. The coach with the fewest each round is out and opens a locker that may hold a prize."
        }
      }
    },
    "pandora": {
      "F8": {
        "kind": "goldenBall",
        "text": "{hoh} opens Pandora's Box and wins cubes of cash, but is locked in the box for an hour. Quarters rain on the house for a crane game hiding the Golden Ball of Veto.",
        "houseCost": 0.03
      },
      "F7": {
        "text": "{hoh} opens Pandora's Box and gets presents, a hammock and $1,000.",
        "houseCost": 0.03
      },
      "F5": {
        "text": "{hoh} opens Pandora's Box and gets video messages from home.",
        "houseCost": 0.02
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
        "name": "Wk 5: Ex-Squeeze Me?",
        "names": {
          "5": {
            "name": "Ex-Squeeze Me?"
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
        "name": "Teddy Bear Madness",
        "type": "physical",
        "desc": "Teammates jump across moving mattresses to grab life-sized teddy bears, with one substitution allowed after 20 minutes. The winning team's coach picks the first Head of Household, and the last team faces the Night 1 eviction."
      },
      "pov": {
        "name": "Loose Change",
        "type": "mental",
        "desc": "Houseguests hunt for coin props (dollars, quarters and nickels) and throw them into a machine. The first to reach exactly $1.30 wins."
      }
    },
    "2": {
      "hoh": {
        "name": "Big Brother Break-In",
        "type": "mental",
        "desc": "A burglar-themed quiz. A wrong answer knocks you out."
      },
      "pov": {
        "name": "Memory Chip",
        "type": "physical",
        "desc": "Dressed as salsa chips, houseguests dive into pools of salsa for menu item names, then put them in the right order on their menu. The most correct in the fastest time wins.",
        "type2": "mental"
      }
    },
    "3": {
      "hoh": {
        "name": "On Thin Ice",
        "type": "physical",
        "desc": "Houseguests shoot balls down an ice rink into slots, each worth a different score. The highest score wins."
      },
      "pov": {
        "name": "The Juggler",
        "type": "physical",
        "desc": "Houseguests keep two balls rolling back and forth on two ramps at the same time. Dropping a ball eliminates you; the last one left wins."
      }
    },
    "4": {
      "hoh": {
        "name": "Walk The Plank",
        "type": "endurance",
        "desc": "Houseguests hold on to a bar while standing on a plank. Falling off eliminates you; it lasted nearly four hours."
      },
      "pov": {
        "name": "Field of Veto",
        "type": "physical",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "5": {
      "hoh": {
        "name": "Big Brother Battle of the Bands",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "Son of Zingbot",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "6": {
      "hoh": {
        "name": "Swamped",
        "type": "physical",
        "desc": "Houseguests race to fill a Head of Household jug with liquid and release its cork. The first to do it wins; two other jugs hold safety and a cash prize."
      },
      "pov": {
        "name": "Candy Counter",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "6de": {
      "hoh": {
        "name": "Before or After",
        "type": "mental",
        "desc": "Houseguests decide whether one house event happened before or after another. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Somewhere Over The Veto",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "7": {
      "pov": {
        "name": "Draw Something",
        "type": "mental",
        "desc": "A competition based on the drawing-and-guessing app Draw Something: players guess what is being drawn. The full scoring is not documented in the sources reviewed."
      },
      "hoh": {
        "name": "Pull Some Strings",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "8": {
      "hoh": {
        "name": "Soak Up the Sun",
        "type": "endurance",
        "desc": "Houseguests hold on to a rope that moves around a giant sun on the ground. The last one holding on wins."
      },
      "pov": {
        "name": "OTEV the Absent Minded Alien",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "8de": {
      "hoh": {
        "name": "Make Your Case",
        "type": "mental",
        "desc": "A quiz decided by a tiebreaker question between the last three players. The full format is not documented in the sources reviewed."
      },
      "pov": {
        "name": "Swimming With Sharks",
        "type": "physical",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "9": {
      "hoh": {
        "name": "Memory Lane",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "Time Flies",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "F4": {
      "hoh": {
        "name": "Photographic Memory",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "Atomic Veto",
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
        "name": "Hook, Line and Sinker",
        "type": "endurance",
        "desc": "An endurance competition modeled on BB10's \"King of the Jungle\": the final three hang on to ropes. The last one holding on wins Part 1."
      },
      {
        "name": "Climb Time",
        "type": "physical",
        "desc": "How this competition was played is not documented in the sources reviewed."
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
