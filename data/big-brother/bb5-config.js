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
    ],
    "vetoDraw": "choose"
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
        "name": "Wk 1: Hungry Hungry Helix; Wk 2: Catapoultry; Wk 3: Alphabet Soup; Wk 5: Fast Times and Custard Pie; Wk 6: Backyard Burger Bonanza; Wk 7: Smoothies from Hell",
        "names": {
          "1": {
            "name": "Hungry Hungry Helix"
          },
          "2": {
            "name": "Catapoultry"
          },
          "3": {
            "name": "Alphabet Soup"
          },
          "5": {
            "name": "Fast Times and Custard Pie"
          },
          "6": {
            "name": "Backyard Burger Bonanza"
          },
          "7": {
            "name": "Smoothies from Hell"
          }
        }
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
        "type": "mental",
        "desc": "Houseguests answer questions while their partners walk on treadmills that speed up with every miss. Pairs drop out until one is left, and a tiebreaker question decides the Head of Household.",
        "type2": "endurance"
      },
      "pov": {
        "name": "Flaringo Toss",
        "type": "physical",
        "desc": "Houseguests toss hula hoops at a flamingo, scoring points by where they land. A player who can't match a challenger's score is eliminated."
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
        "name": "High, Low",
        "type": "mental",
        "desc": "Houseguests step up or down a staircase to show whether a stated number is higher or lower than the true answer. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Bluff Me a Veto",
        "type": "mental",
        "desc": "Houseguests read questionnaire answers that may be true or bluffed, and the others bet chips on whether each is true. The most chips after two rounds wins."
      }
    },
    "4": {
      "hoh": {
        "name": "I Have a Secret",
        "type": "endurance",
        "desc": "Houseguests hold a finger on a button over the mouth of a life-size cutout while new rules are added. The last one holding on, after nearly nine hours, wins."
      },
      "pov": {
        "name": "This Little Piggy Won the Veto",
        "type": "luck",
        "desc": "Houseguests drop ten chips among six ceramic pigs. The pig closest to 20 chips without going over decides the winner."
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
        "desc": "Houseguests launch a shuffleboard puck with rubber bands toward a blue target. The closest puck wins."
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
        "name": "Morph 'O' Matic",
        "type": "mental",
        "desc": "Houseguests work out which three houseguests' faces were blended into each of six pictures. The fastest correct answers win."
      }
    },
    "8": {
      "hoh": {
        "name": "Putting for Power",
        "type": "physical",
        "desc": "Houseguests putt in groups on an uphill course. The finalists then have 60 seconds to sink as many balls as they can, and the most wins."
      },
      "pov": {
        "name": "Ice Ice Veto",
        "type": "physical",
        "desc": "Houseguests use a water gun and a toolbox to free the Veto medallion from a block of ice. The first to free it wins."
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
        "type": "physical",
        "desc": "Houseguests build a device to reach the keys that unlock a cage holding the Veto. The first one out wins.",
        "type2": "mental"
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
        "desc": "Houseguests wire together boxes showing the season's Heads of Household, nominees and Veto winners in the right order. The fastest correct chain wins.",
        "type2": "physical"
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
        "desc": "The two players who lost Part 1 face off head to head."
      },
      {
        "name": "Encore Presentation",
        "type": "mental",
        "desc": "The two finalists face off head to head. The winner becomes the Final Head of Household."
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
