/* ==========================================================================
   Big Brother 5 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 5 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb5", {
  castSize: 14,

  prize: "$500,000",

  cast: [
    { gender: "m", first: "Cowboy", last: "Ellis", photo: "assets/big-brother/seasons/bb5/cowboy-ellis.jpg", special: "Half-Sibling (Project DNA)" },
    { gender: "f", first: "Nakomis", last: "Dedmon", photo: "assets/big-brother/seasons/bb5/nakomis-dedmon.jpg", special: "Half-Sibling (Project DNA)" },
    { gender: "f", first: "Adria", last: "Klein", photo: "assets/big-brother/seasons/bb5/adria-klein.jpg", special: "Twin Twist (Project DNA)" },
    { gender: "f", first: "Natalie", last: "Carroll", photo: "assets/big-brother/seasons/bb5/natalie-carroll.jpg", special: "Twin Twist (Project DNA)" },
    { gender: "m", first: "Drew", last: "Daniel", photo: "assets/big-brother/seasons/bb5/drew-daniel.jpg" },
    { gender: "f", first: "Diane", last: "Henry", photo: "assets/big-brother/seasons/bb5/diane-henry.jpg" },
    { gender: "f", first: "Karen", last: "Ganci", photo: "assets/big-brother/seasons/bb5/karen-ganci.jpg" },
    { gender: "m", first: "Marvin", last: "Latimer", photo: "assets/big-brother/seasons/bb5/marvin-latimer.jpg" },
    { gender: "m", first: "Will", last: "Wikle", photo: "assets/big-brother/seasons/bb5/will-wikle.jpg" },
    { gender: "m", first: "Jase", last: "Wirey", photo: "assets/big-brother/seasons/bb5/jase-wirey.jpg" },
    { gender: "m", first: "Scott", last: "Long", photo: "assets/big-brother/seasons/bb5/scott-long.jpg" },
    { gender: "f", first: "Holly", last: "King", photo: "assets/big-brother/seasons/bb5/holly-king.jpg" },
    { gender: "f", first: "Lori", last: "Valenti", photo: "assets/big-brother/seasons/bb5/lori-valenti.jpg" },
    { gender: "m", first: "Mike", last: "Lubinski", photo: "assets/big-brother/seasons/bb5/mike-lubinski.jpg" }
  ],

  format: {
    "jurySize": 7,
    "finalHohParts": 3,
    "doubleEvictions": [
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
    "lateEntry": {
      "name": "Natalie Carroll",
      "partner": "Adria Klein",
      "week": 5,
      "title": "Project DNA: The Twins",
      "sidebar": "The Twin Twist",
      "text": "The twin twist is revealed! Adria and Natalie have been secretly switching places as one houseguest. They made it to the reveal, so from now on both twins play as individuals.",
      "failText": "Because Adria was evicted before the twins could be revealed, her twin {name} is out of the game too.",
      "failNote": "Twin Twist"
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Treadmills of Terror",
        "type": "endurance",
        "desc": "Houseguests answer questions while walking on treadmills. A wrong answer knocks you out."
      },
      "pov": {
        "name": "Flaringo Toss",
        "type": "physical",
        "desc": "A head-to-head ring-toss duel on plastic flamingos."
      }
    },
    "2": {
      "hoh": {
        "name": "Majority Rules",
        "type": "mental",
        "desc": "Answer with the majority of the house or be eliminated."
      },
      "pov": {
        "name": "Snag the Veto",
        "type": "physical",
        "desc": "Houseguests untangle a long rope to pull out the Veto."
      }
    },
    "3": {
      "hoh": {
        "name": "High/Low",
        "type": "mental",
        "desc": "Houseguests step up or down a staircase depending on whether the answer is higher or lower."
      },
      "pov": {
        "name": "Bluff Me a Veto",
        "type": "mental",
        "desc": "Houseguests bet on whether their opponents are telling the truth about questionnaire answers."
      }
    },
    "4": {
      "hoh": {
        "name": "I Have a Secret",
        "type": "endurance",
        "desc": "Houseguests hold a finger on a button for as long as they can. This one lasted nearly nine hours."
      },
      "pov": {
        "name": "This Little Piggy",
        "type": "luck",
        "desc": "Houseguests drop chips into piggy banks, trying to get closest to 20 without going over."
      }
    },
    "5": {
      "hoh": {
        "name": "Home Is Where the Answer Is",
        "type": "mental",
        "desc": "True-or-false questions about the house. The last houseguest standing wins."
      },
      "pov": {
        "name": "Pop Goes the Veto",
        "type": "physical",
        "desc": "Houseguests throw darts at balloons with their opponents' faces. Lose all your balloons and you're out."
      }
    },
    "6": {
      "hoh": {
        "name": "The Puck Stops Here",
        "type": "physical",
        "desc": "Shuffleboard: slide your puck closest to the blue spot."
      },
      "pov": {
        "name": "A Very Veto Christmas",
        "type": "luck",
        "desc": "Houseguests trade wrapped gifts worth Veto points. The highest total wins."
      }
    },
    "7": {
      "hoh": {
        "name": "Who Said It?",
        "type": "mental",
        "desc": "Houseguests identify which evicted houseguest made each statement. The last one standing wins."
      },
      "pov": {
        "name": "Mug Shot",
        "type": "mental",
        "desc": "Houseguests identify the three faces blended into each of six pictures."
      }
    },
    "8": {
      "hoh": {
        "name": "Putting for Power",
        "type": "physical",
        "desc": "A round of mini golf, then the most putts sunk in 60 seconds."
      },
      "pov": {
        "name": "Ice Ice Veto",
        "type": "physical",
        "desc": "Houseguests free a medallion from a block of ice."
      }
    },
    "9": {
      "hoh": {
        "name": "Chemical Reaction",
        "type": "mental",
        "desc": "Houseguests answer questions by pouring chemicals. A correct answer turns blue."
      },
      "pov": {
        "name": "Bounced",
        "type": "physical",
        "desc": "The fastest to bounce balls into a hoop wins."
      }
    },
    "9de": {
      "hoh": {
        "name": "Ready, Set, Gone",
        "type": "mental",
        "desc": "Houseguests answer questions about items that have gone missing from the house."
      },
      "pov": {
        "name": "Caged",
        "type": "mental",
        "desc": "Houseguests build a device to unlock their cage."
      }
    },
    "10": {
      "hoh": {
        "name": "Before or After",
        "type": "mental",
        "desc": "Did one event happen before or after another? Wrong answers are eliminated."
      },
      "pov": {
        "name": "Socket to Me",
        "type": "mental",
        "desc": "Houseguests link the season's Power of Veto winners in order. The fastest time wins."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Earthquake",
        "type": "endurance",
        "desc": "The final three hold on to their keys on a shaking platform. The last one holding on wins Part 1."
      },
      {
        "name": "Twisted Twosomes",
        "type": "mental",
        "desc": "The two players who lost Part 1 face off in a puzzle about pairs of houseguests."
      },
      {
        "name": "Encore Presentation",
        "type": "mental",
        "desc": "The finalists answer questions about the jury members. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "Project DNA",
      "sidebar": "The Twist",
      "text": "Project DNA: some of the houseguests are connected by blood. Cowboy and Nakomis are half-siblings who don't know it yet, and \"Adria\" is really twin sisters secretly taking turns in the house. If the twins last until Week 5, both can play as individuals."
    },
    {
      "week": 9,
      "after": "eviction",
      "title": "Double Eviction",
      "sidebar": "Fast Forward",
      "text": "Fast Forward! A whole week of competitions and a second eviction happen tonight."
    }
  ],

  social: {}
});
