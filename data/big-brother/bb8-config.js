/* ==========================================================================
   Big Brother 8 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 8 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb8", {
  castSize: 14,

  prize: "$500,000",

  cast: [
    { gender: "m", first: "Dick", last: "Donato", photo: "assets/big-brother/seasons/bb8/dick-donato.jpg", special: "Enemy Twist" },
    { gender: "f", first: "Daniele", last: "Donato", photo: "assets/big-brother/seasons/bb8/daniele-donato.jpg", special: "Enemy Twist" },
    { gender: "m", first: "Eric", last: "Stein", photo: "assets/big-brother/seasons/bb8/eric-stein.jpg", special: "America's Player" },
    { gender: "f", first: "Jessica", last: "Hughbanks", photo: "assets/big-brother/seasons/bb8/jessica-hughbanks.jpg", special: "Enemy Twist" },
    { gender: "m", first: "Dustin", last: "Erikstrup", photo: "assets/big-brother/seasons/bb8/dustin-erikstrup.jpg", special: "Enemy Twist" },
    { gender: "m", first: "Joe", last: "Barber", photo: "assets/big-brother/seasons/bb8/joe-barber.jpg", special: "Enemy Twist" },
    { gender: "f", first: "Carol", last: "Journey", photo: "assets/big-brother/seasons/bb8/carol-journey.jpg", special: "Enemy Twist" },
    { gender: "m", first: "Zach", last: "Swerdzewski", photo: "assets/big-brother/seasons/bb8/zach-swerdzewski.jpg" },
    { gender: "f", first: "Jameka", last: "Cameron", photo: "assets/big-brother/seasons/bb8/jameka-cameron.jpg" },
    { gender: "f", first: "Amber", last: "Siyavus", photo: "assets/big-brother/seasons/bb8/amber-siyavus.jpg" },
    { gender: "f", first: "Jen", last: "Johnson", photo: "assets/big-brother/seasons/bb8/jen-johnson.jpg" },
    { gender: "f", first: "Kail", last: "Harbick", photo: "assets/big-brother/seasons/bb8/kail-harbick.jpg" },
    { gender: "m", first: "Nick", last: "Starcevic", photo: "assets/big-brother/seasons/bb8/nick-starcevic.jpg" },
    { gender: "m", first: "Mike", last: "Dutz", photo: "assets/big-brother/seasons/bb8/mike-dutz.jpg" }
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
        "label": "Slop",
        "punishment": "on slop",
        "sidebar": "Food Competition",
        "title": "Food Competition",
        "count": 3,
        "untilFinal": 6,
        "desc": "The houseguests play for their groceries. The losers eat Big Brother Slop for the week.",
        "name": "Wk 1: Butter Me Up; Wk 2: Name That Pie; Wk 3: Mission InPastaBowl; Wk 4: Humpty Scramble; Wk 6: For Those About to Slop; Wk 7: Slop Pong",
        "names": {
          "1": {
            "name": "Butter Me Up"
          },
          "2": {
            "name": "Name That Pie"
          },
          "3": {
            "name": "Mission InPastaBowl"
          },
          "4": {
            "name": "Humpty Scramble"
          },
          "6": {
            "name": "For Those About to Slop"
          },
          "7": {
            "name": "Slop Pong"
          }
        }
      }
    },
    "americasPlayer": {
      "name": "Eric Stein",
      "text": "{name} is secretly America's Player. All season, America gives him tasks, including who he must vote to evict, and he earns money for each one he completes."
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Mushroom Madness",
        "type": "mental",
        "desc": "Pairs compete together: one partner answers questions while the other spins on a giant mushroom that speeds up after every wrong answer. The last pair left decides the Head of Household.",
        "type2": "endurance"
      },
      "pov": {
        "name": "Hide and Seek Veto",
        "type": "mental",
        "desc": "Each houseguest hides a box somewhere in the house, then everyone searches for the others' boxes. The player whose box is never found wins."
      }
    },
    "2": {
      "hoh": {
        "name": "Majority Rules",
        "type": "mental",
        "desc": "Houseguests pick which of two housemates the majority will choose for each scenario. Anyone in the minority is eliminated each round."
      },
      "pov": {
        "name": "Cutthroat Christmas",
        "type": "physical",
        "desc": "A curling-style game: houseguests slide stones toward the center of a target, and the farthest stone each round is eliminated."
      }
    },
    "3": {
      "hoh": {
        "name": "Getting Schooled",
        "type": "mental",
        "desc": "A school-themed true-or-false quiz. A wrong answer means elimination."
      },
      "pov": {
        "name": "Mad Hatter",
        "type": "endurance",
        "desc": "Houseguests stand on pedestals balancing martini glasses on their heads. The last one who hasn't dropped their glass wins."
      }
    },
    "4": {
      "hoh": {
        "name": "Eliminator",
        "type": "mental",
        "desc": "Questions about the evicted houseguests. A right answer lets you eliminate a rival; a wrong answer eliminates you."
      },
      "pov": {
        "name": "Vincent Van Veto",
        "type": "mental",
        "desc": "Houseguests solve picture puzzles of Big Brother phrases. Right answers earn \"Van Veto Bucks\", wrong answers eliminate you, and the most Bucks wins."
      }
    },
    "5": {
      "hoh": {
        "name": "Times Up",
        "type": "endurance",
        "desc": "Houseguests hang upside down on rocking pendulums. Falling or raising your torso above the bar eliminates you; the last one left wins."
      },
      "pov": {
        "name": "The Numbers Don't Lie",
        "type": "mental",
        "desc": "Houseguests bid how many hours they would spend doing an unpleasant task. Each round the highest and lowest bids are eliminated."
      }
    },
    "6": {
      "hoh": {
        "name": "Let's Make a Duel",
        "type": "mental",
        "desc": "Two at a time, houseguests guess which evicted houseguest made a Diary Room statement. Each round's winner picks the next pair to duel."
      },
      "pov": {
        "name": "Shot For Shot",
        "type": "physical",
        "desc": "Houseguests drink unpleasant mixtures to earn croquet shots, then play croquet with the shots they earned. The highest score wins.",
        "type2": "endurance"
      }
    },
    "7": {
      "hoh": {
        "name": "Strange Visitors",
        "type": "mental",
        "desc": "True-or-false questions about the strangers who visited the house. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Big Brother Speedway",
        "type": "mental",
        "desc": "Houseguests guess the percentages from a viewer poll to move their cars around a track. The farthest guess each round is eliminated."
      }
    },
    "8": {
      "hoh": {
        "name": "Tanks For the Memories",
        "type": "mental",
        "desc": "Questions about what the first five evictees said. A wrong answer drops you into a tank of water and out of the game."
      },
      "pov": {
        "name": "Catscratch Veto",
        "type": "mental",
        "desc": "Houseguests solve riddles by finding the matching rubber rat in the backyard. The last to bring back the right answer each round is eliminated.",
        "type2": "physical"
      }
    },
    "9": {
      "hoh": {
        "name": "Big Brother Tea Party",
        "type": "physical",
        "desc": "Houseguests carry cups of tea across the backyard to fill a jar. The first to fill it and grab the ball inside wins."
      },
      "pov": {
        "name": "Janelle-O-Vision",
        "type": "mental",
        "desc": "Houseguests work out which two houseguests' faces are swirled together in each picture. The most correct answers wins."
      }
    },
    "9de": {
      "hoh": {
        "name": "Before or After",
        "type": "mental",
        "desc": "Houseguests decide whether one house event happened before or after another. The most points wins."
      },
      "pov": {
        "name": "Niagara Balls",
        "type": "physical",
        "desc": "Houseguests collect five green balls from a waterfall of balls."
      }
    },
    "10": {
      "hoh": {
        "name": "Picture This",
        "type": "mental",
        "desc": "Questions about photos from earlier competitions shown on the Memory Wall. The most correct answers wins."
      },
      "pov": {
        "name": "Big Brother Decoder",
        "type": "mental",
        "desc": "The final four match clues to faces, then turn a knob to show how many seconds they have spent in the house. The first to finish correctly wins."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "The Bunny Hop",
        "type": "endurance",
        "desc": "The final three stand on pedestals holding the house key and jump a spinning turnstile. The last one standing wins Part 1."
      },
      {
        "name": "Chain of Commands",
        "type": "physical",
        "desc": "The two players who lost Part 1 dive into a water tank for puzzle pieces and lay a path from the season's first HoH to its last."
      },
      {
        "name": "Jury Statements",
        "type": "mental",
        "desc": "The finalists guess how the jury members felt about past evictions. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "Enemies",
      "sidebar": "The Twist",
      "text": "Three of the houseguests are walking into the house with an enemy. Dick and Daniele are an estranged father and daughter, Dustin and Joe are exes, and Jessica and Carol are former friends turned rivals."
    }
  ],

  social: {
    "relationships": {
      "Daniele Donato|Dick Donato": -2,
      "Dustin Erikstrup|Joe Barber": -3,
      "Carol Journey|Jessica Hughbanks": -3
    }
  }
});
