/* ==========================================================================
   Big Brother 17 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 17 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb17", {
  castSize: 17,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000"
  },

  cast: [
    { gender: "f", first: "Liz", last: "Nolan", photo: "assets/big-brother/seasons/bb17/liz-nolan.jpg", special: "Twin Twist" },
    { gender: "f", first: "Julia", last: "Nolan", photo: "assets/big-brother/seasons/bb17/julia-nolan.jpg", special: "Twin Twist" },
    { gender: "f", first: "Jackie", last: "Ibarra", photo: "assets/big-brother/seasons/bb17/jackie-ibarra.jpg", special: "The Amazing Race 27" },
    { gender: "m", first: "Jeff", last: "Weldon", photo: "assets/big-brother/seasons/bb17/jeff-weldon.jpg", special: "The Amazing Race 27" },
    { gender: "m", first: "Steve", last: "Moses", photo: "assets/big-brother/seasons/bb17/steve-moses.jpg" },
    { gender: "f", first: "Vanessa", last: "Rousso", photo: "assets/big-brother/seasons/bb17/vanessa-rousso.jpg" },
    { gender: "m", first: "John", last: "McGuire", photo: "assets/big-brother/seasons/bb17/john-mcguire.jpg" },
    { gender: "m", first: "Austin", last: "Matelson", photo: "assets/big-brother/seasons/bb17/austin-matelson.jpg" },
    { gender: "m", first: "James", last: "Huling", photo: "assets/big-brother/seasons/bb17/james-huling.jpg" },
    { gender: "f", first: "Meg", last: "Maley", photo: "assets/big-brother/seasons/bb17/meg-maley.jpg" },
    { gender: "f", first: "Becky", last: "Burgess", photo: "assets/big-brother/seasons/bb17/becky-burgess.jpg" },
    { gender: "f", first: "Shelli", last: "Poole", photo: "assets/big-brother/seasons/bb17/shelli-poole.jpg" },
    { gender: "m", first: "Clay", last: "Honeycutt", photo: "assets/big-brother/seasons/bb17/clay-honeycutt.jpg" },
    { gender: "m", first: "Jason", last: "Roy", photo: "assets/big-brother/seasons/bb17/jason-roy.jpg" },
    { gender: "f", first: "Audrey", last: "Middleton", photo: "assets/big-brother/seasons/bb17/audrey-middleton.jpg" },
    { gender: "f", first: "Da'Vonne", last: "Rogers", photo: "assets/big-brother/seasons/bb17/davonne-rogers.jpg" },
    { gender: "m", first: "Jace", last: "Agolli", photo: "assets/big-brother/seasons/bb17/jace-agolli.jpg" }
  ],

  format: {
    "jurySize": 9,
    "finalHohParts": 3,
    "doubleEvictions": [
      7,
      10
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "botb": {
      "weeks": 5
    },
    "lateEntry": {
      "name": "Julia Nolan",
      "partner": "Liz Nolan",
      "week": 6,
      "title": "The Twin Twist",
      "sidebar": "The Twin Twist",
      "text": "The twin twist is revealed! Liz and Julia have been secretly switching places as one houseguest. They lasted five evictions, so from now on both twins play as individuals.",
      "failText": "Because Liz was evicted before the twins could be revealed, her twin {name} is out of the game too.",
      "failNote": "Twin Twist"
    },
    "returnTwist": {
      "week": 10,
      "method": "comp",
      "pool": "jurors",
      "title": "Battle to Return",
      "compSidebar": "Battle to Return",
      "sidebar": "Returning Juror",
      "comp": {
        "name": "Battle to Return",
        "type": "physical",
        "desc": "The jurors spin on ropes while standing on discs alongside the houseguests playing \"Dizzyland\" for HoH. The last juror standing re-enters the game."
      },
      "text": "The jurors battle for a chance to get back into the game."
    },
    "haveNots": {
      "weekly": {
        "method": "hohPicks",
        "count": 4,
        "label": "Have-Not",
        "sidebar": "Have-Nots",
        "title": "Have-Nots",
        "untilFinal": 6,
        "punishmentText": "The Have-Nots eat slop, take cold showers and sleep in the Have-Not room for the week."
      }
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Flying Tomatoes",
        "type": "physical",
        "desc": "Houseguests stand on perches while plastic tomatoes are thrown at them. The first to catch ten, or the last one standing, wins."
      },
      "botb": {
        "name": "Du-BOB",
        "type": "physical",
        "desc": "Pairs balance across beams to move blocks and build a tower that matches a blueprint. The first correct tower wins. The winning pair comes off the block, and the Head of Household who nominated them is dethroned.",
        "type2": "mental"
      },
      "hohGroups": [
        {
          "name": "Flying Tomatoes",
          "type": "physical",
          "desc": "Houseguests stand on perches while plastic tomatoes are thrown at them. The first to catch ten, or the last one standing, wins."
        },
        {
          "name": "UFOh No",
          "type": "endurance",
          "desc": "Houseguests hold on to poles while a harness lifts them. The last one holding on wins."
        }
      ],
      "pov": {
        "name": "Nose-a Scotia",
        "type": "physical",
        "type2": "mental",
        "desc": "Houseguests dig up lettered pieces and spell the highest-scoring word they can."
      }
    },
    "2": {
      "hoh": {
        "name": "Ginger Fever",
        "type": "mental",
        "desc": "In two groups, houseguests race to put together a puzzle. The first to finish in each group becomes Head of Household.",
        "type2": "physical"
      },
      "pov": {
        "name": "High Maintenance",
        "type": "physical",
        "desc": "Head to head, houseguests race to find a missing item in the next room. The last one left wins."
      },
      "botb": {
        "name": "Give Me Props",
        "type": "mental",
        "desc": "Pairs tied together aim nine cameras to match a shot list. The first pair to line them all up wins. The winning pair comes off the block, and the Head of Household who nominated them is dethroned.",
        "type2": "physical"
      }
    },
    "3": {
      "hoh": {
        "name": "Gronk Pong",
        "type": "physical",
        "desc": "Houseguests throw balls into cups worth different points. The two highest scores become Heads of Household."
      },
      "pov": {
        "name": "Gronk and Roll",
        "type": "luck",
        "desc": "Players inside giant dice race around a board game. The last one left wins."
      },
      "botb": {
        "name": "Gronk's A-maze-ing Foam Party",
        "type": "physical",
        "desc": "Players find patterned clothing and guide their partner through a foam maze. The first pair to bring out ten wins. The winning pair comes off the block, and the Head of Household who nominated them is dethroned."
      }
    },
    "4": {
      "hoh": {
        "name": "Bustin' Moves",
        "type": "mental",
        "desc": "True-or-false questions about a dance routine. The last two left become Heads of Household."
      },
      "pov": {
        "name": "Saved by the Smell",
        "type": "mental",
        "desc": "Houseguests answer questions by pouring chemicals. Wrong answers are eliminated, and the last one left wins."
      },
      "botb": {
        "name": "Grunge BOB",
        "type": "physical",
        "desc": "Pairs dig through mud for keys in four zones and unlock a mannequin. The first pair to finish wins. The winning pair comes off the block, and the Head of Household who nominated them is dethroned."
      }
    },
    "5": {
      "hoh": {
        "name": "Pop Till You Drop",
        "type": "mental",
        "desc": "Head to head, houseguests name the past competition hinted at in a pop song. The last two left become Heads of Household."
      },
      "pov": {
        "name": "Get Nutty",
        "type": "physical",
        "desc": "Houseguests roll an acorn back and forth on a ramp. The first to do it 250 times without dropping it wins."
      },
      "botb": {
        "name": "Splashy Headlines",
        "type": "physical",
        "desc": "Players throw paint to reveal letters spelling three names. The first to name them all wins. The winning pair comes off the block, and the Head of Household who nominated them is dethroned.",
        "type2": "mental"
      }
    },
    "6": {
      "hoh": {
        "name": "On the Edge",
        "type": "endurance",
        "desc": "Houseguests stand on a perch against a moving wall. The last one left wins."
      },
      "pov": {
        "name": "Game of Throws",
        "type": "physical",
        "desc": "Houseguests throw darts in elimination rounds. Whoever holds the medallion after five rounds wins."
      }
    },
    "7": {
      "hoh": {
        "name": "Midway Mayhem",
        "type": "physical",
        "desc": "Houseguests skate down an icy path and carry liquid to free balls. Pulling out the Head of Household ball ends the game."
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": "Houseguests recreate a display of comic book covers. The fastest correct copy wins.",
        "type2": "physical"
      }
    },
    "7de": {
      "hoh": {
        "name": "Getting Loopy",
        "type": "mental",
        "desc": "True-or-false questions about looping clips of house events. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Slippery Slope",
        "type": "physical",
        "desc": "Houseguests roll balls into three holes in order. Shots out of order eliminate you."
      }
    },
    "8": {
      "hoh": {
        "name": "Mixed Emojis",
        "type": "mental",
        "desc": "A bracket: in each match, players find the emoji that answers the question. The last one standing wins."
      },
      "pov": {
        "name": "OTEV the Rockin' Roll",
        "type": "mental",
        "desc": "A musical-chairs game: players bring back the answer to OTEV's riddle. The last to return each round is eliminated.",
        "type2": "physical"
      }
    },
    "9": {
      "hoh": {
        "name": "Ready, Set, Woah",
        "type": "mental",
        "desc": "Houseguests hold down buttons until the word \"go\" appears. Letting go early, or pressing last, eliminates you.",
        "type2": "endurance"
      },
      "pov": {
        "name": "Newly Zingle",
        "type": "mental",
        "desc": "Houseguests work out which three houseguests make up each face on a dating app. The first to get all six wins."
      }
    },
    "10": {
      "hoh": {
        "name": "Dizzyland",
        "type": "endurance",
        "desc": "Houseguests spin on ropes while standing on discs. The last houseguest standing becomes Head of Household."
      },
      "pov": {
        "name": "Hide and Go Veto",
        "type": "mental",
        "desc": "Houseguests hide locked boxes, then search for each other's. The best hiding spot wins."
      }
    },
    "10de": {
      "hoh": {
        "name": "BB Road Trip",
        "type": "mental",
        "desc": "True-or-false questions about images from a world tour. The last one left wins."
      },
      "pov": {
        "name": "Boomerang",
        "type": "physical",
        "desc": "Houseguests roll two balls onto a boomerang-shaped board. The highest total wins."
      }
    },
    "11": {
      "hoh": {
        "name": "Starting Lineup",
        "type": "mental",
        "desc": "Houseguests spot the missing houseguest in a rapid series of baseball cards and put together a puzzle. The last to finish each round is eliminated.",
        "type2": "physical"
      },
      "pov": {
        "name": "Bowlerina",
        "type": "physical",
        "desc": "Players spin, then bowl to knock down four pins. The last one standing wins."
      }
    },
    "12": {
      "hoh": {
        "name": "Under the Rainbow",
        "type": "physical",
        "desc": "Houseguests roll eggs over a chicken-wire rainbow into slots. The first to place ten wins."
      },
      "pov": {
        "name": "Life in Pieces",
        "type": "mental",
        "desc": "Houseguests build magnetic puzzles while standing on balance beams. The first to finish wins.",
        "type2": "physical"
      }
    },
    "F4": {
      "hoh": {
        "name": "What The Bleep?",
        "type": "mental",
        "desc": "Houseguests judge whether Julie's guesses for the bleeped-out words are true or false. The highest score after seven clips wins."
      },
      "pov": {
        "name": "Martial Smarts",
        "type": "mental",
        "desc": "Houseguests strike a karate partner to show the right day for each event. Two misses eliminate you.",
        "type2": "physical"
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "How Bout Them Apples",
        "type": "endurance",
        "desc": "The final three sit on apple-shaped balls and get dunked in chocolate. The last one left wins Part 1."
      },
      {
        "name": "Colossal Crossword",
        "type": "mental",
        "desc": "The two players who lost Part 1 climb a wall to collect letters and complete a giant crossword. The faster correct finish wins.",
        "type2": "physical"
      },
      {
        "name": "Scales Of Just Us",
        "type": "mental",
        "desc": "The finalists answer questions about how the jurors completed statements. The most points after eight questions wins."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "Battle of the Block",
      "sidebar": "The Twist",
      "text": "Two Heads of Household each nominate two houseguests. The four nominees compete in pairs, and the winning pair is safe and dethrones the HoH who nominated them."
    },
    {
      "week": 1,
      "after": "start",
      "title": "BB Takeover",
      "sidebar": "BB Takeover",
      "text": "BB Takeover: for the first few weeks, a special guest takes over the house each week and adds a new twist."
    },
    {
      "week": 6,
      "after": "start",
      "title": "One Head of Household",
      "sidebar": "The Twist",
      "text": "The Battle of the Block is over. From now on there is one Head of Household each week."
    }
  ],

  social: {}
});
