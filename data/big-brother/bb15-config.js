/* ==========================================================================
   Big Brother 15 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 15 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb15", {
  castSize: 16,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000"
  },

  cast: [
    { gender: "m", first: "Andy", last: "Herren", photo: "assets/big-brother/seasons/bb15/andy-herren.jpg" },
    { gender: "f", first: "GinaMarie", last: "Zimmerman", photo: "assets/big-brother/seasons/bb15/ginamarie-zimmerman.jpg" },
    { gender: "m", first: "Spencer", last: "Clawson", photo: "assets/big-brother/seasons/bb15/spencer-clawson.jpg" },
    { gender: "m", first: "McCrae", last: "Olson", photo: "assets/big-brother/seasons/bb15/mccrae-olson.jpg" },
    { gender: "m", first: "Judd", last: "Daugherty", photo: "assets/big-brother/seasons/bb15/judd-daugherty.jpg" },
    { gender: "f", first: "Elissa", last: "Slater", photo: "assets/big-brother/seasons/bb15/elissa-slater.jpg" },
    { gender: "f", first: "Amanda", last: "Zuckerman", photo: "assets/big-brother/seasons/bb15/amanda-zuckerman.jpg" },
    { gender: "f", first: "Aaryn", last: "Gries", photo: "assets/big-brother/seasons/bb15/aaryn-gries.jpg" },
    { gender: "f", first: "Helen", last: "Kim", photo: "assets/big-brother/seasons/bb15/helen-kim.jpg" },
    { gender: "f", first: "Jessie", last: "Kowalski", photo: "assets/big-brother/seasons/bb15/jessie-kowalski.jpg" },
    { gender: "f", first: "Candice", last: "Stewart", photo: "assets/big-brother/seasons/bb15/candice-stewart.jpg" },
    { gender: "m", first: "Howard", last: "Overby", photo: "assets/big-brother/seasons/bb15/howard-overby.jpg" },
    { gender: "f", first: "Kaitlin", last: "Barnaby", photo: "assets/big-brother/seasons/bb15/kaitlin-barnaby.jpg" },
    { gender: "m", first: "Jeremy", last: "McGuire", photo: "assets/big-brother/seasons/bb15/jeremy-mcguire.jpg" },
    { gender: "m", first: "Nick", last: "Uhas", photo: "assets/big-brother/seasons/bb15/nick-uhas.jpg" },
    { gender: "m", first: "David", last: "Girton", photo: "assets/big-brother/seasons/bb15/david-girton.jpg" }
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
    "mvp": {
      "weeks": {
        "1": "houseguest",
        "2": "houseguest",
        "3": "houseguest",
        "4": "america",
        "5": "america",
        "6": "america"
      }
    },
    "returnTwist": {
      "week": 9,
      "method": "america",
      "pool": "jurors",
      "first": 4,
      "sidebar": "Returning Juror",
      "text": "One of the first four jurors has a chance to get back into the game, and America decides who."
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
        "name": "Popsicle Factory",
        "type": "endurance",
        "desc": "Houseguests hold on to a giant popsicle while being sprayed with colored water."
      },
      "pov": {
        "name": "Honey Pool Spelling",
        "type": "mental",
        "desc": "Houseguests fish blueberries out of a honey pool to spell words."
      }
    },
    "2": {
      "hoh": {
        "name": "BBQ Relay",
        "type": "physical",
        "desc": "Partners race to move barbecue sauce across the yard."
      },
      "pov": {
        "name": "In the Balance",
        "type": "physical",
        "desc": ""
      }
    },
    "3": {
      "hoh": {
        "name": "Overnight Delivery",
        "type": "mental",
        "desc": "A true-or-false quiz about packages delivered overnight."
      },
      "pov": {
        "name": "Keeping Up with the Joneses",
        "type": "physical",
        "desc": "Houseguests bounce on trampolines to recreate an art gallery."
      }
    },
    "4": {
      "hoh": {
        "name": "Big Brother Royalty",
        "type": "mental",
        "desc": "Guess how an online poll described each houseguest."
      },
      "pov": {
        "name": "Big Brother Election",
        "type": "physical",
        "desc": "Houseguests dig through mud for votes, with punishments along the way."
      }
    },
    "5": {
      "hoh": {
        "name": "Roulette Me Win",
        "type": "luck",
        "desc": "Houseguests roll a ball onto a roulette wheel."
      },
      "pov": {
        "name": "Back In Time",
        "type": "mental",
        "desc": "Houseguests solve a dinosaur egg puzzle."
      }
    },
    "6": {
      "hoh": {
        "name": "Bull in a China Shop",
        "type": "endurance",
        "desc": "Houseguests walk a rolling tube while holding a china bull."
      },
      "pov": {
        "name": "Frog Darts",
        "type": "physical",
        "desc": ""
      }
    },
    "6de": {
      "hoh": {
        "name": "Summer School",
        "type": "mental",
        "desc": "Is the answer more or less than the number Julie gives?"
      },
      "pov": {
        "name": "Nailed It",
        "type": "physical",
        "desc": "Houseguests fit nails into slots as fast as they can."
      }
    },
    "7": {
      "hoh": {
        "name": "Cherry on Top",
        "type": "physical",
        "desc": "A bracket: roll a ball down a banana split onto a sundae."
      },
      "pov": {
        "name": "BBB Movie",
        "type": "mental",
        "desc": "Questions about movie tickets."
      }
    },
    "8": {
      "hoh": {
        "name": "Way Off Broadway",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Black Box",
        "type": "mental",
        "desc": "Houseguests search a pitch-black box for a key."
      }
    },
    "9": {
      "hoh": {
        "name": "Off the Wall",
        "type": "physical",
        "desc": "The first houseguest to catch ten balls becomes Head of Household."
      }
    },
    "10": {
      "hoh": {
        "name": "Big Hopportunity",
        "type": "physical",
        "desc": "Houseguests carry eggs through a maze."
      }
    },
    "F4": {
      "hoh": {
        "name": "Before or After",
        "type": "mental",
        "desc": "Did one event happen before or after another?"
      },
      "pov": {
        "name": "Web of (F)Lies",
        "type": "mental",
        "desc": ""
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "The Great E-skate",
        "type": "endurance",
        "desc": ""
      },
      {
        "name": "Crab Grab",
        "type": "physical",
        "desc": ""
      },
      {
        "name": "Jury Statements",
        "type": "mental",
        "desc": "The finalists guess how the jury members finished statements about them. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "The MVP",
      "sidebar": "The Twist",
      "text": "This season, America chooses an MVP each week, who secretly names a third nominee. From Week 4, America nominates the third houseguest directly."
    },
    {
      "week": 7,
      "after": "start",
      "title": "MVP Is Over",
      "sidebar": "The Twist",
      "text": "The MVP twist is over. From now on, only the Head of Household nominates."
    }
  ],

  social: {}
});
