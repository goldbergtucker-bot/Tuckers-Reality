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
      "week": 6,
      "method": "puzzle",
      "evictions": 3,
      "includeDE": true,
      "overthrow": true,
      "howText": "{name} is the first to solve the secret phrase and wins the Coup d'État.",
      "text": "At any of the next three evictions, the Coup d'État lets its holder overthrow the Head of Household and name two new nominees. The HoH and the Veto holder can't be nominated."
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
        "desc": "The houseguests play for their groceries. The losers eat Big Brother Slop for the week.",
        "name": "Wk 2: Slop 'Til You Drop; Wk 3: Balanced Diet; Wk 4: Food Fight; Wk 6: Big Brother Bakery; Wk 8: Birds and the Bees",
        "names": {
          "2": {
            "name": "Slop 'Til You Drop"
          },
          "3": {
            "name": "Balanced Diet"
          },
          "4": {
            "name": "Food Fight"
          },
          "6": {
            "name": "Big Brother Bakery"
          },
          "8": {
            "name": "Birds and the Bees"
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
        "name": "Falling Stars",
        "type": "endurance",
        "desc": "Houseguests stand on a spinning platform while the other group throws a giant boulder to knock them off. The groups switch, and the last player standing from each group becomes Co-Head of Household.",
        "type2": "physical"
      },
      "pov": {
        "name": "One Man's Trash Is Another Man's Veto",
        "type": "physical",
        "desc": "Houseguests dig through trash from the first six seasons for hidden Veto symbols. The first to find six wins."
      }
    },
    "2": {
      "hoh": {
        "name": "Alison Rules",
        "type": "mental",
        "desc": "Houseguests try to answer questions the way Alison answered them in her interview with Julie. Anyone whose answer differs is eliminated."
      },
      "pov": {
        "name": "Big Brother Golf Classic",
        "type": "physical",
        "desc": "Houseguests hit oversized golf balls around the backyard, earning or giving away balls depending on where they land. The last player with fewer than seven balls wins."
      }
    },
    "3": {
      "hoh": {
        "name": "Pay Attention",
        "type": "mental",
        "desc": "Houseguests study still photos from earlier competitions, then answer questions about them. Wrong answers are eliminated."
      },
      "pov": {
        "name": "How Bad Do You Want It?",
        "type": "endurance",
        "desc": "Houseguests accept punishments to stay in the competition. The last one still willing wins."
      }
    },
    "4": {
      "hoh": {
        "name": "Define & Dismiss",
        "type": "mental",
        "desc": "Questions about quotes and definitions posted around the house. A right answer lets you eliminate a rival; a wrong answer eliminates you."
      },
      "pov": {
        "name": "Torture Test",
        "type": "mental",
        "desc": "Houseguests guess Big Brother phrases read backwards. A right answer lets you hand out punishments, and the first to three correct answers wins."
      }
    },
    "5": {
      "hoh": {
        "name": "Caught In a Web",
        "type": "endurance",
        "desc": "Houseguests lie on a web suspended above the ground. The last one still on wins; the first five to fall each open an egg."
      },
      "pov": {
        "name": "Grave Mistakes",
        "type": "endurance",
        "desc": "Each houseguest stands in a personal grave. Accepting punishments earns points and accepting luxuries costs points. The most points wins."
      }
    },
    "6": {
      "hoh": {
        "name": "The Ghosts of Big Brother Past",
        "type": "mental",
        "desc": "Houseguests answer true-or-false questions about a séance. The last to buzz in each round is eliminated."
      },
      "pov": {
        "name": "Anything You Can Do, I Can Do Veto",
        "type": "physical",
        "desc": "Houseguests bid on how quickly they can complete tasks from past seasons. Failing a task you bid on eliminates you.",
        "type2": "mental"
      }
    },
    "6de": {
      "hoh": {
        "name": "Prom Night",
        "type": "mental",
        "desc": "Questions based on a fan poll. Each correct answer lets you step forward, and the most steps wins."
      },
      "pov": {
        "name": "Gnome Is Where the Veto Is",
        "type": "physical",
        "desc": "Houseguests build a device to retrieve the keys from a gnome in the backyard. The first to finish wins.",
        "type2": "mental"
      }
    },
    "7": {
      "hoh": {
        "name": "Revenge of the Gnomes",
        "type": "mental",
        "desc": "Multiple-choice questions. A wrong answer gets you hit in the face with a pie by the gnomes and knocks you out."
      },
      "pov": {
        "name": "Voo Doo Dolls",
        "type": "mental",
        "desc": "Houseguests hunt for voodoo dolls that match riddle descriptions of their housemates. The last to bring back a doll each round is eliminated.",
        "type2": "physical"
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
        "desc": "Houseguests decide whether each quote was said by a male or a female houseguest. Wrong answers are eliminated."
      },
      "pov": {
        "name": "I'm Knots About Veto",
        "type": "physical",
        "desc": "Houseguests untangle a long rope to free their Veto symbol. The first to free it wins."
      }
    },
    "9": {
      "hoh": {
        "name": "Big Brother Bowl",
        "type": "mental",
        "desc": "Houseguests guess the day each major event happened. Each day off moves them back a step, and the one closest to the end zone wins."
      },
      "pov": {
        "name": "When the Stars Align",
        "type": "mental",
        "desc": "Houseguests solve a pattern of houseguests using clues from a puzzle. The fastest correct answer wins."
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
        "desc": "The two players who lost Part 1 face off head to head."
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
