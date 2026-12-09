/* ==========================================================================
   Big Brother 3 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 3 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb3", {
  castSize: 12,

  prize: "$500,000",

  cast: [
    { gender: "m", first: "Lisa", last: "Donahue", photo: "assets/big-brother/seasons/bb3/lisa-donahue.jpg" },
    { gender: "f", first: "Danielle", last: "Reyes", photo: "assets/big-brother/seasons/bb3/danielle-reyes.jpg" },
    { gender: "m", first: "Jason", last: "Guy", photo: "assets/big-brother/seasons/bb3/jason-guy.jpg" },
    { gender: "f", first: "Amy", last: "Crews", photo: "assets/big-brother/seasons/bb3/amy-crews.jpg" },
    { gender: "m", first: "Marcellas", last: "Reynolds", photo: "assets/big-brother/seasons/bb3/marcellas-reynolds.jpg" },
    { gender: "m", first: "Roddy", last: "Mancuso", photo: "assets/big-brother/seasons/bb3/roddy-mancuso.jpg" },
    { gender: "m", first: "Gerry", last: "Lancaster", photo: "assets/big-brother/seasons/bb3/gerry-lancaster.jpg" },
    { gender: "f", first: "Kiki", last: "Berti", photo: "assets/big-brother/seasons/bb3/kiki-berti.jpg" },
    { gender: "m", first: "Josh", last: "Feinberg", photo: "assets/big-brother/seasons/bb3/josh-feinberg.jpg" },
    { gender: "m", first: "Eric", last: "Ouellette", photo: "assets/big-brother/seasons/bb3/eric-ouellette.jpg" },
    { gender: "f", first: "Tonya", last: "Paoni", photo: "assets/big-brother/seasons/bb3/tonya-paoni.jpg" },
    { gender: "f", first: "Lori", last: "Olson", photo: "assets/big-brother/seasons/bb3/lori-olson.jpg" }
  ],

  format: {
    "jurySize": 10,
    "finalHohParts": 3,
    "vetoSelf": false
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
    "returnTwist": {
      "week": 6,
      "first": 4,
      "method": "comp",
      "title": "Return Competition",
      "compSidebar": "Return Competition",
      "comp": {
        "name": "Back in the Game",
        "type": "physical",
        "desc": "The first four evicted houseguests compete for a chance to re-enter the house."
      },
      "text": "Four evicted houseguests have one chance to get back into the game."
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Wheel of First Impressions",
        "type": "luck",
        "desc": "Houseguests pick which of two housemates fits a description, then a spin of the wheel knocks players out."
      },
      "pov": {
        "name": "Saving Face",
        "type": "physical",
        "desc": "Houseguests throw balls at cutouts of their housemates' faces."
      }
    },
    "2": {
      "hoh": {
        "name": "In the House",
        "type": "mental",
        "desc": "Houseguests match items to the rooms of the house."
      },
      "pov": {
        "name": "An Offer You Can't Refuse",
        "type": "luck",
        "desc": "Houseguests trade sealed boxes, hoping to end up holding the Veto."
      }
    },
    "3": {
      "hoh": {
        "name": "One Step Beyond",
        "type": "mental",
        "desc": "A blindfolded true-or-false quiz. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Pool Sharks",
        "type": "physical",
        "desc": "Houseguests knock balls printed with their housemates' faces into a pool."
      }
    },
    "4": {
      "hoh": {
        "name": "Face Off",
        "type": "mental",
        "desc": "An elimination quiz about the house. A wrong answer knocks you out."
      },
      "pov": {
        "name": "Turnover",
        "type": "mental",
        "desc": "Houseguests step from square to square until they have no legal move left."
      }
    },
    "5": {
      "hoh": {
        "name": "Gutter Ball",
        "type": "physical",
        "desc": "Houseguests roll a ball down a long runway, trying to stop it as close to the end as possible."
      },
      "pov": {
        "name": "Clockwork",
        "type": "mental",
        "desc": "Houseguests put snapshots of the season's events in the right order."
      }
    },
    "6": {
      "pov": {
        "name": "Slippery Proposition",
        "type": "physical",
        "desc": "Houseguests slide on their stomachs down a slick track, trying to stop closest to the line."
      }
    },
    "7": {
      "hoh": {
        "name": "Who Said It?",
        "type": "mental",
        "desc": "Houseguests match quotes to the evicted houseguests who said them."
      },
      "pov": {
        "name": "Gnome Drop",
        "type": "mental",
        "desc": "Correct answers let houseguests cut the ropes holding their rivals' gnomes."
      }
    },
    "8": {
      "hoh": {
        "name": "Evicted Statements",
        "type": "mental",
        "desc": "A true-or-false quiz about what the evicted houseguests said on their way out."
      },
      "pov": {
        "name": "Big Brother Charm School",
        "type": "physical",
        "desc": "Houseguests race through an obstacle course while balancing the Veto."
      }
    },
    "9": {
      "hoh": {
        "name": "Freeze Frame",
        "type": "mental",
        "desc": "Houseguests watch clips from the season and predict what happens next."
      },
      "pov": {
        "name": "Laser Labyrinth",
        "type": "physical",
        "desc": "The first Golden Power of Veto. Houseguests cross a maze of lasers while stepping on the faces of evicted houseguests. This Veto can be used on its holder.",
        "golden": true
      }
    },
    "10": {
      "hoh": {
        "name": "...And Then There Were Four",
        "type": "mental",
        "desc": "The final four guess numbers about each other. The closest answer wins."
      },
      "pov": false
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "HoH Lifeboat",
        "type": "endurance",
        "desc": "The final three hold on to a key while sitting in a lifeboat in the pool. The last one holding on wins Part 1."
      },
      {
        "name": "Household Chores",
        "type": "physical",
        "desc": "The two players who lost Part 1 race through a set of household chores."
      },
      {
        "name": "Jury Statements",
        "type": "mental",
        "desc": "The finalists predict how the evicted houseguests answered questions about them. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "The Power of Veto",
      "sidebar": "The Twist",
      "text": "New this season: the Power of Veto. Its winner can remove one nominee from the block, and the HoH must name a replacement. For now, a nominee who wins the Veto can't use it on themselves."
    },
    {
      "week": 9,
      "after": "start",
      "title": "The Golden Power of Veto",
      "sidebar": "The Twist",
      "text": "From now on, the Veto is the Golden Power of Veto, and its holder can use it on themselves."
    },
    {
      "week": 10,
      "after": "start",
      "title": "No Veto",
      "sidebar": "The Twist",
      "text": "There is no Power of Veto at the final four. The Head of Household's nominations are final."
    }
  ],

  social: {}
});
