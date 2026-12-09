/* ==========================================================================
   Big Brother 7 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 7 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb7", {
  castSize: 14,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000",
    "title": "America's Favorite Juror",
    "jurorsOnly": true
  },

  cast: [
    { gender: "m", first: "Mike", last: "Malin", photo: "assets/big-brother/seasons/bb7/mike-malin.jpg", special: "All-Star (Big Brother 2)" },
    { gender: "f", first: "Erika", last: "Landin", photo: "assets/big-brother/seasons/bb7/erika-landin.jpg", special: "All-Star (Big Brother 4)" },
    { gender: "f", first: "Janelle", last: "Pierzina", photo: "assets/big-brother/seasons/bb7/janelle-pierzina.jpg", special: "All-Star (Big Brother 6)" },
    { gender: "m", first: "Will", last: "Kirby", photo: "assets/big-brother/seasons/bb7/will-kirby.jpg", special: "All-Star (Big Brother 2)" },
    { gender: "m", first: "George", last: "Boswell", photo: "assets/big-brother/seasons/bb7/george-boswell.jpg", special: "All-Star (Big Brother 3)" },
    { gender: "f", first: "Danielle", last: "Reyes", photo: "assets/big-brother/seasons/bb7/danielle-reyes.jpg", special: "All-Star (Big Brother 3)" },
    { gender: "m", first: "James", last: "Rhine", photo: "assets/big-brother/seasons/bb7/james-rhine.jpg", special: "All-Star (Big Brother 6)" },
    { gender: "m", first: "Howie", last: "Gordon", photo: "assets/big-brother/seasons/bb7/howie-gordon.jpg", special: "All-Star (Big Brother 6)" },
    { gender: "m", first: "Marcellas", last: "Reynolds", photo: "assets/big-brother/seasons/bb7/marcellas-reynolds.jpg", special: "All-Star (Big Brother 3)" },
    { gender: "m", first: "Kaysar", last: "Ridha", photo: "assets/big-brother/seasons/bb7/kaysar-ridha.jpg", special: "All-Star (Big Brother 6)" },
    { gender: "f", first: "Diane", last: "Henry", photo: "assets/big-brother/seasons/bb7/diane-henry.jpg", special: "All-Star (Big Brother 5)" },
    { gender: "m", first: "Jase", last: "Wirey", photo: "assets/big-brother/seasons/bb7/jase-wirey.jpg", special: "All-Star (Big Brother 5)" },
    { gender: "f", first: "Nakomis", last: "Dedmon", photo: "assets/big-brother/seasons/bb7/nakomis-dedmon.jpg", special: "All-Star (Big Brother 5)" },
    { gender: "f", first: "Alison", last: "Irwin", photo: "assets/big-brother/seasons/bb7/alison-irwin.jpg", special: "All-Star (Big Brother 4)" }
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
    "coup": {
      "week": 4,
      "method": "puzzle",
      "evictions": 4,
      "text": "The Coup d'État lets its holder overturn the Head of Household's nominations at a live eviction and name two new nominees. The HoH and the Veto holder can't be nominated."
    },
    "haveNots": {
      "weekly": {
        "compName": "Food Competition",
        "label": "Slop",
        "punishment": "on slop",
        "sidebar": "Food Competition",
        "title": "Food Competition",
        "count": 3,
        "untilFinal": 6,
        "desc": "The houseguests play for their groceries. The losers eat Big Brother Slop for the week."
      }
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Falling Stars",
        "type": "endurance",
        "desc": "Houseguests try to stay on their platforms while giant boulders knock them off."
      },
      "pov": {
        "name": "One Man's Trash",
        "type": "physical",
        "desc": "Houseguests dig through trash for symbols."
      }
    },
    "2": {
      "hoh": {
        "name": "Alison Rules",
        "type": "mental",
        "desc": "Houseguests try to answer the way Alison would."
      },
      "pov": {
        "name": "Big Brother Golf Classic",
        "type": "physical",
        "desc": "A round of backyard golf."
      }
    },
    "3": {
      "hoh": {
        "name": "Pay Attention",
        "type": "mental",
        "desc": "A quiz about a set of photos."
      },
      "pov": {
        "name": "How Bad Do You Want It?",
        "type": "endurance",
        "desc": "Houseguests take on unpleasant tasks to stay in the game."
      }
    },
    "4": {
      "hoh": {
        "name": "Define & Dismiss",
        "type": "mental",
        "desc": "Pick the right definition or be dismissed."
      },
      "pov": {
        "name": "Torture Test",
        "type": "endurance",
        "desc": "Houseguests endure one unpleasant test after another."
      }
    },
    "5": {
      "hoh": {
        "name": "Caught in a Web",
        "type": "endurance",
        "desc": "Houseguests hold on inside a giant web. The last one hanging on wins."
      },
      "pov": {
        "name": "Grave Mistakes",
        "type": "mental",
        "desc": "Houseguests spot the mistakes on a set of tombstones."
      }
    },
    "6": {
      "hoh": {
        "name": "Ghosts of Big Brother Past",
        "type": "mental",
        "desc": "Trivia about past seasons of Big Brother."
      },
      "pov": {
        "name": "Anything You Can Do",
        "type": "physical",
        "desc": "Houseguests take turns trying to top each other's results."
      }
    },
    "6de": {
      "hoh": {
        "name": "Prom Night",
        "type": "mental",
        "desc": "A fast quiz on prom night."
      },
      "pov": {
        "name": "Gnome Is Where the Veto Is",
        "type": "luck",
        "desc": "Houseguests search for the gnome hiding the Veto."
      }
    },
    "7": {
      "hoh": {
        "name": "Revenge of the Gnomes",
        "type": "mental",
        "desc": "The gnomes are back in a quiz about the season."
      },
      "pov": {
        "name": "Voo Voo Dolls",
        "type": "mental",
        "desc": "Houseguests match voodoo dolls to their housemates."
      }
    },
    "8": {
      "hoh": {
        "name": "But First",
        "type": "mental",
        "desc": "Houseguests judge whether host Julie's claims about the order of events are right."
      },
      "pov": {
        "name": "Two Faced",
        "type": "mental",
        "desc": "Houseguests work out which two faces were combined."
      }
    },
    "8de": {
      "hoh": {
        "name": "Battle of the Sexes",
        "type": "mental",
        "desc": "A quick quiz, men against women."
      },
      "pov": {
        "name": "I'm Knots About You",
        "type": "physical",
        "desc": "Houseguests race to untie knots."
      }
    },
    "9": {
      "hoh": {
        "name": "Big Brother Bowl",
        "type": "physical",
        "desc": "Houseguests roll for the most points."
      },
      "pov": {
        "name": "When the Stars Align",
        "type": "mental",
        "desc": "Houseguests line up the stars of the season in order."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Mount HoH",
        "type": "endurance",
        "desc": "The final three hold on to their keys while hanging on to a giant boulder. The last one holding on wins Part 1."
      },
      {
        "name": "Fly By Night",
        "type": "physical",
        "desc": "The two players who lost Part 1 face off in a night-time challenge."
      },
      {
        "name": "Jury Statements",
        "type": "mental",
        "desc": "The finalists guess how the jury members finished sentences about them. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "All-Stars",
      "sidebar": "The Twist",
      "text": "Fourteen All-Stars from the first six seasons return for a second chance. America voted for eight of them, and producers chose the other six."
    },
    {
      "week": 6,
      "after": "eviction",
      "title": "Double Eviction",
      "sidebar": "Double Eviction",
      "text": "It's a Double Eviction! A whole week happens tonight."
    },
    {
      "week": 8,
      "after": "eviction",
      "title": "Fast Forward",
      "sidebar": "Fast Forward",
      "text": "Fast Forward! A whole week of competitions and a second eviction happen tonight."
    }
  ],

  social: {}
});
