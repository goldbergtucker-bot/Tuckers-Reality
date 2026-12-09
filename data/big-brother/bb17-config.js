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
        "desc": "The jurors battle for one spot back in the house."
      },
      "text": "The jurors battle for a chance to get back into the game."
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
        "desc": "The houseguests compete for food. The losers become Have-Nots for the week."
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
        "desc": ""
      },
      "botb": {
        "name": "Battle of the Block",
        "type": "physical",
        "desc": "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them."
      }
    },
    "2": {
      "hoh": {
        "name": "Ginger Fever",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "High Maintenance",
        "type": "physical",
        "desc": ""
      },
      "botb": {
        "name": "Battle of the Block",
        "type": "physical",
        "desc": "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them."
      }
    },
    "3": {
      "hoh": {
        "name": "Gronk Pong",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "Gronk and Roll",
        "type": "physical",
        "desc": ""
      },
      "botb": {
        "name": "Foam Maze",
        "type": "physical",
        "desc": "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them."
      }
    },
    "4": {
      "hoh": {
        "name": "Bustin' Moves",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "Saved by the Smell",
        "type": "mental",
        "desc": ""
      },
      "botb": {
        "name": "Grunge BoB",
        "type": "physical",
        "desc": "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them."
      }
    },
    "5": {
      "hoh": {
        "name": "Pop Till You Drop",
        "type": "endurance",
        "desc": ""
      },
      "pov": {
        "name": "Get Nutty",
        "type": "physical",
        "desc": ""
      },
      "botb": {
        "name": "Splashy Headlines",
        "type": "mental",
        "desc": "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them."
      }
    },
    "6": {
      "hoh": {
        "name": "On the Edge",
        "type": "endurance",
        "desc": ""
      },
      "pov": {
        "name": "Game of Throws",
        "type": "physical",
        "desc": ""
      }
    },
    "7": {
      "hoh": {
        "name": "Midway Mayhem",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": ""
      }
    },
    "7de": {
      "hoh": {
        "name": "Getting Loopy",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "Slippery Slope",
        "type": "physical",
        "desc": ""
      }
    },
    "8": {
      "hoh": {
        "name": "Mixed Emojis",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "OTEV the Rockin' Roll",
        "type": "mental",
        "desc": ""
      }
    },
    "9": {
      "hoh": {
        "name": "Ready, Set, Whoa",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "Newly Zingle",
        "type": "mental",
        "desc": ""
      }
    },
    "10": {
      "hoh": {
        "name": "Dizzyland",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "Hide and Go Veto",
        "type": "luck",
        "desc": ""
      }
    },
    "10de": {
      "hoh": {
        "name": "BB Road Trip",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Boomerang",
        "type": "physical",
        "desc": ""
      }
    },
    "11": {
      "hoh": {
        "name": "Starting Lineup",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Bowlerina",
        "type": "physical",
        "desc": ""
      }
    },
    "12": {
      "hoh": {
        "name": "Under the Rainbow",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "Life in Pieces",
        "type": "mental",
        "desc": ""
      }
    },
    "F4": {
      "hoh": {
        "name": "What the Bleep?!",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Martial Smarts",
        "type": "mental",
        "desc": ""
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "How 'Bout Them Apples?",
        "type": "endurance",
        "desc": "The final three hold on through a chocolate-dunked apple endurance challenge. The last one holding on wins Part 1."
      },
      {
        "name": "Colossal Crossword",
        "type": "physical",
        "desc": "The two players who lost Part 1 climb a wall, collect letters and complete the crossword."
      },
      {
        "name": "Scales of Just-Us",
        "type": "mental",
        "desc": "The finalists answer questions about how the jurors completed statements. The winner becomes the Final Head of Household."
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
