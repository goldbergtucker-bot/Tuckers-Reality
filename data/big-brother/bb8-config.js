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
        "desc": "The houseguests play for their groceries. The losers eat Big Brother Slop for the week."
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
        "type": "endurance",
        "desc": "Houseguests compete in pairs. One partner answers questions while the other spins on a giant mushroom, and wrong answers make it spin faster."
      },
      "pov": {
        "name": "Hide and Seek Veto",
        "type": "mental",
        "desc": "Houseguests hide a box, then hunt for everyone else's. The last box left unfound wins."
      }
    },
    "2": {
      "hoh": {
        "name": "Majority Rules",
        "type": "mental",
        "desc": "Pick which of two houseguests the majority will choose. The minority is out each round."
      },
      "pov": {
        "name": "Cutthroat Christmas",
        "type": "physical",
        "desc": "A curling-style game with a giant stone."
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
        "type": "physical",
        "desc": "Houseguests balance a martini glass on their head while standing on a pedestal."
      }
    },
    "4": {
      "hoh": {
        "name": "Eliminator",
        "type": "mental",
        "desc": "A quiz about the evicted houseguests. Correct answers let you eliminate others."
      },
      "pov": {
        "name": "Vincent Van Veto",
        "type": "mental",
        "desc": "Houseguests solve picture puzzles."
      }
    },
    "5": {
      "hoh": {
        "name": "Times Up",
        "type": "endurance",
        "desc": "Houseguests hang upside down on pendulums. Falling or lifting your torso knocks you out."
      },
      "pov": {
        "name": "The Numbers Don't Lie",
        "type": "mental",
        "desc": "Houseguests bid hours of their time for the Veto."
      }
    },
    "6": {
      "hoh": {
        "name": "Let's Make a Duel",
        "type": "mental",
        "desc": "Two at a time, houseguests guess which evicted houseguest said something."
      },
      "pov": {
        "name": "Shot For Shot",
        "type": "physical",
        "desc": "Houseguests down drinks, then play croquet."
      }
    },
    "7": {
      "hoh": {
        "name": "Strange Visitors",
        "type": "mental",
        "desc": "True-or-false questions about the strangers who visited the house."
      },
      "pov": {
        "name": "Big Brother Speedway",
        "type": "mental",
        "desc": "Houseguests guess percentages to race their cars forward."
      }
    },
    "8": {
      "hoh": {
        "name": "Tanks For the Memories",
        "type": "mental",
        "desc": "A memory quiz. A wrong answer drops you into a tank of water."
      },
      "pov": {
        "name": "Catscratch Veto",
        "type": "physical",
        "desc": "Houseguests claw through a cat-themed challenge."
      }
    },
    "9": {
      "hoh": {
        "name": "Big Brother Tea Party",
        "type": "physical",
        "desc": "Houseguests carry cups of tea across the yard to fill their jar."
      },
      "pov": {
        "name": "Janelle-O-Vision",
        "type": "mental",
        "desc": "Houseguests identify the faces swirled into each picture."
      }
    },
    "9de": {
      "hoh": {
        "name": "Before or After",
        "type": "mental",
        "desc": "Did one event happen before or after another?"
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
        "desc": "Questions about photos from past competitions."
      },
      "pov": {
        "name": "Big Brother Decoder",
        "type": "mental",
        "desc": "The final four decode a series of clues."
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
