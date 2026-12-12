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
      "method": "comp",
      "pool": "jurors",
      "first": 4,
      "title": "Jury Re-Entry",
      "compSidebar": "Jury Re-Entry",
      "sidebar": "Returning Juror",
      "comp": {
        "name": "Jury Re-Entry Competition",
        "type": "endurance",
        "desc": "The first four jurors face off in an endurance competition. The winner re-enters the game."
      },
      "text": "For the first time, evicted jurors get a chance to return. The first four members of the jury face off in an endurance competition."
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
        "name": "Wk 1: Cooler and The Gang; Wk 3: Scary Dairy; Wk 4: Funky Froyo; Wk 5: Unexpectedly Unforgettable; Wk 8: The Black Box",
        "names": {
          "1": {
            "name": "Cooler and The Gang",
            "type": "physical",
            "desc": "Teams swim across the backyard for cans and stack them into a pyramid while teammates hold the stand steady. The last team becomes the Have-Nots."
          },
          "3": {
            "name": "Scary Dairy",
            "type": "physical",
            "desc": "Teams throw buckets of sour milk to their teammates to fill a milk jug. The slowest team becomes the Have-Nots."
          },
          "4": {
            "name": "Funky Froyo",
            "type": "endurance",
            "desc": "Houseguests are weighed, then eat as much frozen yogurt as they can. The team with the least weight gained becomes the Have-Nots."
          },
          "5": {
            "name": "Unexpectedly Unforgettable",
            "type": "mental",
            "desc": "Teams study evidence laid out on a desk, then put it back exactly as it was. The last team to get it right becomes the Have-Nots."
          },
          "8": {
            "name": "The Black Box",
            "type": "physical",
            "desc": "Houseguests crawl through a pitch-black box full of gags to find a key, then get out and stop the timer. The slowest become Have-Nots."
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
        "name": "Popsicle Factory",
        "type": "endurance",
        "desc": "Houseguests hold on to a giant popsicle while being sprayed with colored water."
      },
      "pov": {
        "name": "The American Baking Competition",
        "type": "physical",
        "desc": "Houseguests crawl through honey and pop blueberries to collect letters, then spell the longest word they can.",
        "type2": "mental"
      }
    },
    "2": {
      "hoh": {
        "name": "Big Brother BBQ",
        "type": "physical",
        "desc": "Partners move barbecue sauce across the backyard to fill a bowl and get the ball inside. The first pair to do it wins."
      },
      "pov": {
        "name": "In The Balance",
        "type": "physical",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "3": {
      "hoh": {
        "name": "Overnight Delivery",
        "type": "mental",
        "desc": "True-or-false questions about the \"deliveries\" made in the backyard overnight. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Keeping Up with the Joneses",
        "type": "physical",
        "desc": "Houseguests bounce on a trampoline to see an art gallery over a wall, then recreate it on their side. The fastest correct copy wins.",
        "type2": "mental"
      }
    },
    "4": {
      "hoh": {
        "name": "Big Brother Royalty",
        "type": "mental",
        "desc": "Houseguests pick which housemate fits each description, based on an online viewer poll. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Big Brother Election",
        "type": "endurance",
        "desc": "Houseguests dig through mud for envelopes of \"votes\". Higher-value votes come with punishments, and the most points wins.",
        "type2": "physical"
      }
    },
    "5": {
      "hoh": {
        "name": "Roulette Me Win",
        "type": "luck",
        "desc": "Houseguests roll a ball down a slanted strip onto a spinning roulette wheel. The highest number wins."
      },
      "pov": {
        "name": "Back In Time",
        "type": "mental",
        "desc": "Houseguests solve a puzzle that forms a dinosaur egg. The first to finish wins."
      }
    },
    "6": {
      "hoh": {
        "name": "Bull in a China Shop",
        "type": "endurance",
        "desc": "Houseguests walk on a rolling tube while holding a bull hanging from a rope. When you fall, your bull crashes into a china cabinet; the last one standing wins."
      },
      "pov": {
        "name": "Frog Darts",
        "type": "physical",
        "desc": "Houseguests toss stuffed frogs across a pond onto lily pads worth different points. The lowest score each round is eliminated."
      }
    },
    "6de": {
      "hoh": {
        "name": "Summer School",
        "type": "mental",
        "desc": "Houseguests decide whether there is more or less of an item than the number Julie gives. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Nailed It",
        "type": "physical",
        "desc": "Houseguests fit nails into slots as fast as they can."
      }
    },
    "7": {
      "hoh": {
        "name": "Cherry On Top",
        "type": "physical",
        "desc": "A tournament bracket: houseguests roll a ball down a curved banana to land on top of an ice cream sundae. The winner of each match moves on."
      },
      "pov": {
        "name": "BB 'B' Movie",
        "type": "mental",
        "desc": "On B-movie sets, houseguests answer how many of an item they saw, choosing each round to stay in or fold. The first to win three tickets wins."
      }
    },
    "8": {
      "hoh": {
        "name": "Way Off Broadway",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "OTEV the Brokenhearted Beaver",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "9": {
      "hoh": {
        "name": "Off The Wall",
        "type": "physical",
        "desc": "Houseguests and the first four jurors stand on platforms catching balls thrown at them. The first houseguest to catch ten wins HoH, and the first juror to ten re-enters the game."
      },
      "pov": {
        "name": "Happy Zing Day",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "10": {
      "hoh": {
        "name": "Big Hopportunity",
        "type": "physical",
        "desc": "Houseguests hop through a lettered maze to a wall carrying eggs one at a time. The first to fill a dozen wins."
      },
      "pov": {
        "name": "Bowlerina",
        "type": "physical",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "F4": {
      "hoh": {
        "name": "Before or After",
        "type": "mental",
        "desc": "Houseguests decide whether one house event happened before or after another."
      },
      "pov": {
        "name": "Web of Flies",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "10de": {
      "hoh": {
        "name": "Go Fetch!",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "The BB500",
        "type": "physical",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "11": {
      "hoh": {
        "name": "Pixel This!",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "Friendly Neighborhood Veto",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "The Greatest Skate",
        "type": "endurance",
        "desc": "Wearing roller skates, the final three hold a handle overhead while being spun around in a circle. The last one holding on wins Part 1."
      },
      {
        "name": "Under The Sea",
        "type": "physical",
        "desc": "The two players who lost Part 1 dig up crabs printed with houseguests' faces, then climb a wall to put them in eviction order. The faster correct order wins.",
        "type2": "mental"
      },
      {
        "name": "Tip The Scale",
        "type": "mental",
        "desc": "The finalists guess how the jury members answered questions. The most correct answers wins and becomes the Final Head of Household."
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
