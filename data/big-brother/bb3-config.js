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
    "vetoSelf": false,
    "vetoPlayers": 99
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
        "desc": "The houseguests play for their groceries. The losers eat only peanut butter and jelly for the week.",
        "name": "Wk 2: Architectural Digestion; Wk 3: Gastronomic Batik; Wk 4: I Can Eat Anything Better Than You; Wk 5: Ballast; Wk 6: Whirlwind Booth; Wk 7: Making the Donuts; Wk 8: Sweet Surprise; Wk 9: Dinner Party From Hell; Wk 10: Squeeze Play",
        "names": {
          "2": {
            "name": "Architectural Digestion"
          },
          "3": {
            "name": "Gastronomic Batik"
          },
          "4": {
            "name": "I Can Eat Anything Better Than You"
          },
          "5": {
            "name": "Ballast"
          },
          "6": {
            "name": "Whirlwind Booth"
          },
          "7": {
            "name": "Making the Donuts"
          },
          "8": {
            "name": "Sweet Surprise"
          },
          "9": {
            "name": "Dinner Party From Hell"
          },
          "10": {
            "name": "Squeeze Play"
          }
        }
      }
    },
    "returnTwist": {
      "week": 6,
      "first": 4,
      "method": "compVote",
      "title": "Return Competition",
      "compSidebar": "Return Competition",
      "comp": {
        "name": "Back in the Game",
        "type": "endurance",
        "desc": "The first four evictees each say how much they would give up to get back in the house. The two who agree to give up the most go to a house vote, and the winner re-enters the game."
      },
      "text": "The first four evicted houseguests battle in competitions for a chance to re-enter. The last two standing face a house vote to decide who comes back."
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Wheel Of First Impressions",
        "type": "luck",
        "desc": "Houseguests pick which of their housemates best fit descriptions, and a spin of the wheel decides who must eliminate one of their picks. The last houseguest standing wins."
      },
      "pov": {
        "name": "Saving Face",
        "type": "physical",
        "desc": "Houseguests shoot balls at cardboard cutouts of their housemates. Three hits eliminate that houseguest's cutout, and the last houseguest standing wins the Silver Power of Veto."
      }
    },
    "2": {
      "hoh": {
        "name": "In the House",
        "type": "mental",
        "desc": "For each item, houseguests pick up the symbol of the room it came from. Wrong answers are eliminated."
      },
      "pov": {
        "name": "An Offer You Can't Refuse",
        "type": "luck",
        "desc": "Houseguests trade sealed boxes back and forth. Whoever is holding the box with the Veto at the end wins it."
      }
    },
    "3": {
      "hoh": {
        "name": "One Step Beyond",
        "type": "mental",
        "desc": "Blindfolded houseguests answer true-or-false questions by raising a paddle. Wrong answers are eliminated, and a tiebreaker decides the winner."
      },
      "pov": {
        "name": "Pool Sharks",
        "type": "physical",
        "desc": "Houseguests knock balls printed with their housemates' faces into the pockets of an oversized pool table. Knocking in a ball eliminates that houseguest; the last one left wins."
      }
    },
    "4": {
      "hoh": {
        "name": "Face Off",
        "type": "mental",
        "desc": "Houseguests use paddles to answer questions about the evicted houseguests. A wrong answer eliminates you, and a tiebreaker decides the winner."
      },
      "pov": {
        "name": "Turnover",
        "type": "mental",
        "desc": "Houseguests take turns stepping onto squares, which flip over behind them. A player with no legal move left is eliminated, and the last one standing wins."
      }
    },
    "5": {
      "hoh": {
        "name": "Gutter Ball",
        "type": "physical",
        "desc": "Houseguests roll balls down a long runway. Any ball that rolls off the runway eliminates its owner, and the ball that stops closest to the end wins."
      },
      "pov": {
        "name": "Clockwork",
        "type": "mental",
        "desc": "Houseguests put snapshots of past house events in the right order. Only a perfect order lets you advance, and the fastest perfect order wins."
      }
    },
    "6": {
      "pov": {
        "name": "A Slippery Proposition",
        "type": "physical",
        "desc": "Houseguests slide on their stomachs down a slick track toward a line. Crossing the line eliminates you, and the closest to the line without crossing wins."
      },
      "hoh": {
        "name": "HouseGuest Soup",
        "type": "endurance",
        "desc": "Houseguests sit in a tub of dirty water. Standing up, leaving the tub or falling asleep eliminates you, and the last houseguest left wins."
      }
    },
    "7": {
      "hoh": {
        "name": "Who Said It?",
        "type": "mental",
        "desc": "Houseguests match quotes to the evicted houseguests who said them. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Gnome Drop",
        "type": "mental",
        "desc": "Each houseguest has a painted gnome hanging by a rope. Answering a multiple-choice question correctly lets you cut a rope; the last houseguest whose gnome is still hanging wins."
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
        "desc": "Houseguests race through an obstacle course while balancing the Veto on their heads. The fastest time wins."
      }
    },
    "9": {
      "hoh": {
        "name": "Freezeframe",
        "type": "mental",
        "desc": "Houseguests watch clips of past house events, frozen before the end, and choose what happened next. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Laser Labyrinth",
        "type": "physical",
        "desc": "The first Golden Power of Veto. Houseguests cross a floor criss-crossed by lasers; touching a beam costs you. The best run wins.",
        "golden": true
      }
    },
    "10": {
      "hoh": {
        "name": "...And Then There Were Four",
        "type": "mental",
        "desc": "The final four answer number-based questions about each other. The closest answers score, and the most points wins."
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
