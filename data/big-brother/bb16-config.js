/* ==========================================================================
   Big Brother 16 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 16 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb16", {
  castSize: 16,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000"
  },

  cast: [
    { gender: "m", first: "Derrick", last: "Levasseur", photo: "assets/big-brother/seasons/bb16/derrick-levasseur.jpg" },
    { gender: "m", first: "Cody", last: "Calafiore", photo: "assets/big-brother/seasons/bb16/cody-calafiore.jpg" },
    { gender: "f", first: "Victoria", last: "Rafaeli", photo: "assets/big-brother/seasons/bb16/victoria-rafaeli.jpg" },
    { gender: "m", first: "Caleb", last: "Reynolds", photo: "assets/big-brother/seasons/bb16/caleb-reynolds.jpg" },
    { gender: "m", first: "Frankie", last: "Grande", photo: "assets/big-brother/seasons/bb16/frankie-grande.jpg" },
    { gender: "f", first: "Christine", last: "Brecht", photo: "assets/big-brother/seasons/bb16/christine-brecht.jpg" },
    { gender: "f", first: "Nicole", last: "Franzel", photo: "assets/big-brother/seasons/bb16/nicole-franzel.jpg" },
    { gender: "m", first: "Donny", last: "Thompson", photo: "assets/big-brother/seasons/bb16/donny-thompson.jpg" },
    { gender: "m", first: "Zach", last: "Rance", photo: "assets/big-brother/seasons/bb16/zach-rance.jpg" },
    { gender: "m", first: "Hayden", last: "Voss", photo: "assets/big-brother/seasons/bb16/hayden-voss.jpg" },
    { gender: "f", first: "Jocasta", last: "Odom", photo: "assets/big-brother/seasons/bb16/jocasta-odom.jpg" },
    { gender: "f", first: "Amber", last: "Borzotra", photo: "assets/big-brother/seasons/bb16/amber-borzotra.jpg" },
    { gender: "f", first: "Brittany", last: "Martinez", photo: "assets/big-brother/seasons/bb16/brittany-martinez.jpg" },
    { gender: "m", first: "Devin", last: "Shepherd", photo: "assets/big-brother/seasons/bb16/devin-shepherd.jpg" },
    { gender: "f", first: "Paola", last: "Shea", photo: "assets/big-brother/seasons/bb16/paola-shea.jpg" },
    { gender: "f", first: "Joey", last: "Van Pelt", photo: "assets/big-brother/seasons/bb16/joey-van-pelt.jpg" }
  ],

  format: {
    "jurySize": 9,
    "finalHohParts": 3,
    "doubleEvictions": [
      6,
      10
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "botb": {
      "weeks": 8
    },
    "teamAmerica": {
      "names": [
        "Donny Thompson",
        "Derrick Levasseur",
        "Frankie Grande"
      ],
      "weeks": 8,
      "prize": "$5,000",
      "text": "America has chosen a secret team: Team America. Each week they work together on a task from America, and every completed task pays each member $5,000."
    },
    "returnTwist": {
      "week": 9,
      "method": "comp",
      "pool": "jurors",
      "first": 4,
      "title": "Battle Back",
      "compSidebar": "Battle Back",
      "sidebar": "Returning Juror",
      "comp": {
        "name": "Comeback Fight",
        "type": "physical",
        "desc": "The first four jurors battle for one spot back in the house."
      },
      "text": "The first four jurors fight for a chance to get back into the game."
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
        "name": "Go Fly a Kite",
        "type": "endurance",
        "desc": ""
      },
      "pov": {
        "name": "Miami Lice",
        "type": "mental",
        "desc": "A spelling Veto."
      },
      "botb": {
        "name": "The Pouring 20s",
        "type": "physical",
        "desc": "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them."
      }
    },
    "2": {
      "hoh": {
        "name": "BB Rager",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "Big Brother Galaxy",
        "type": "physical",
        "desc": ""
      },
      "botb": {
        "name": "We Did What?!",
        "type": "mental",
        "desc": "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them."
      }
    },
    "3": {
      "hoh": {
        "name": "Underwater Polo",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "Tumblin' Dice",
        "type": "luck",
        "desc": ""
      },
      "botb": {
        "name": "Abraca-BOB-ra",
        "type": "mental",
        "desc": "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them."
      }
    },
    "4": {
      "hoh": {
        "name": "Deviled Eggs",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "BB Cup",
        "type": "physical",
        "desc": ""
      },
      "botb": {
        "name": "Knight Moves",
        "type": "mental",
        "desc": "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them."
      }
    },
    "5": {
      "hoh": {
        "name": "Country Hits",
        "type": "mental",
        "desc": ""
      },
      "botb": {
        "name": "Wedding Cake Take",
        "type": "physical",
        "desc": "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them."
      }
    },
    "6": {
      "hoh": {
        "name": "Getting Loopy",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": ""
      },
      "botb": {
        "name": "Domino Effect",
        "type": "physical",
        "desc": "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them."
      }
    },
    "6de": {
      "hoh": {
        "name": "Mathcathlon",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Best of Duck",
        "type": "physical",
        "desc": ""
      }
    },
    "7": {
      "hoh": {
        "name": "BB Tourn-eye-ment",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "OTEV the Pissed-Off Penguin",
        "type": "mental",
        "desc": ""
      },
      "botb": {
        "name": "Moving the Chain",
        "type": "physical",
        "desc": "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them."
      }
    },
    "8": {
      "hoh": {
        "name": "Dead of Household",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Zingbot Reboot",
        "type": "mental",
        "desc": ""
      },
      "botb": {
        "name": "Big Black Box",
        "type": "mental",
        "desc": "The four nominees play in pairs. The winning pair comes off the block and dethrones the HoH who nominated them."
      }
    },
    "9": {
      "hoh": {
        "name": "Punching for Days",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "BBB Scorpion",
        "type": "mental",
        "desc": ""
      }
    },
    "10": {
      "hoh": {
        "name": "Sloppy the Snowman",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "BB Blast Inc",
        "type": "mental",
        "desc": ""
      }
    },
    "11": {
      "hoh": {
        "name": "Seed Saw",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "BB Freakshow",
        "type": "mental",
        "desc": ""
      }
    },
    "F4": {
      "hoh": {
        "name": "Foggy Memory",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Stalking the Veto",
        "type": "mental",
        "desc": ""
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Fly High or Bye-Bye",
        "type": "endurance",
        "desc": "The final three hold on to hang gliders hanging from a ledge. The last one holding on wins Part 1."
      },
      {
        "name": "BBgypt",
        "type": "physical",
        "desc": "The two players who lost Part 1 scale a pyramid wall to find the evicted houseguests' names and place the nominees by week."
      },
      {
        "name": "The Scales of Just-Us",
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
      "title": "Two Heads of Household",
      "sidebar": "The Twist",
      "text": "Two Heads of Household each nominate two houseguests. The four nominees compete in pairs in the Battle of the Block, and the winning pair is safe and dethrones the HoH who nominated them."
    },
    {
      "week": 9,
      "after": "start",
      "title": "Battle of the Block Is Over",
      "sidebar": "The Twist",
      "text": "There is now only one Head of Household each week, and no more Battle of the Block."
    }
  ],

  social: {}
});
