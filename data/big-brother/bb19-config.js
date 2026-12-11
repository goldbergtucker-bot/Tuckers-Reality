/* ==========================================================================
   Big Brother 19 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 19 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb19", {
  castSize: 17,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000"
  },

  cast: [
    { gender: "m", first: "Paul", last: "Abrahamian", photo: "assets/big-brother/seasons/bb19/paul-abrahamian.jpg", special: "Returning Houseguest (Big Brother 18): gives out the friendship bracelets" },
    { gender: "m", first: "Josh", last: "Martinez", photo: "assets/big-brother/seasons/bb19/josh-martinez.jpg" },
    { gender: "f", first: "Christmas", last: "Abbott", photo: "assets/big-brother/seasons/bb19/christmas-abbott.jpg" },
    { gender: "m", first: "Kevin", last: "Schlehuber", photo: "assets/big-brother/seasons/bb19/kevin-schlehuber.jpg" },
    { gender: "f", first: "Alex", last: "Ow", photo: "assets/big-brother/seasons/bb19/alex-ow.jpg" },
    { gender: "f", first: "Raven", last: "Walton", photo: "assets/big-brother/seasons/bb19/raven-walton.jpg" },
    { gender: "m", first: "Jason", last: "Dent", photo: "assets/big-brother/seasons/bb19/jason-dent.jpg" },
    { gender: "m", first: "Matt", last: "Clines", photo: "assets/big-brother/seasons/bb19/matt-clines.jpg" },
    { gender: "m", first: "Mark", last: "Jansen", photo: "assets/big-brother/seasons/bb19/mark-jansen.jpg" },
    { gender: "f", first: "Elena", last: "Davies", photo: "assets/big-brother/seasons/bb19/elena-davies.jpg" },
    { gender: "m", first: "Cody", last: "Nickson", photo: "assets/big-brother/seasons/bb19/cody-nickson.jpg" },
    { gender: "f", first: "Jessica", last: "Graf", photo: "assets/big-brother/seasons/bb19/jessica-graf.jpg" },
    { gender: "m", first: "Ramses", last: "Soto", photo: "assets/big-brother/seasons/bb19/ramses-soto.jpg" },
    { gender: "f", first: "Dominique", last: "Cooper", photo: "assets/big-brother/seasons/bb19/dominique-cooper.jpg" },
    { gender: "f", first: "Jillian", last: "Parker", photo: "assets/big-brother/seasons/bb19/jillian-parker.jpg" },
    { gender: "f", first: "Megan", last: "Lowder", photo: "assets/big-brother/seasons/bb19/megan-lowder.jpg" },
    { gender: "m", first: "Cameron", last: "Heard", photo: "assets/big-brother/seasons/bb19/cameron-heard.jpg" }
  ],

  format: {
    "jurySize": 9,
    "finalHohParts": 3,
    "doubleEvictions": [
      7,
      10
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "garden": {
      "prize": "$25,000",
      "text": "In the Garden of Temptation, {name} is the first to press the button and takes {prize}. The catch: {name} has to throw the first Head of Household competition."
    },
    "night1": {
      "giver": "Paul Abrahamian",
      "bracelets": 8,
      "goldenApple": true,
      "comp": {
        "name": "Tempted by the Fruit",
        "type": "luck",
        "desc": "A Hit The Road competition for the houseguests without a friendship bracelet. The winner is safe, everyone else picks an apple, and three of the apples are poisonous: whoever picks one is nominated."
      },
      "elimComp": {
        "name": "Night 1 Elimination",
        "type": "physical",
        "desc": "The three nominees face off. The loser is evicted."
      }
    },
    "den": {
      "1": {
        "kind": "pendant",
        "evictions": 3,
        "curseBy": 3,
        "text": "America sends {name} into the Den of Temptation. {name} accepts the Pendant of Protection and is safe from the next three evictions."
      },
      "2": {
        "kind": "ring",
        "text": "America sends {name} into the Den of Temptation. {name} accepts the Ring of Replacement: once this season, {name} can take a randomly drawn player's spot in a Veto competition."
      },
      "3": {
        "kind": "hex",
        "evictions": 4,
        "text": "America sends {name} into the Den of Temptation. {name} accepts the Halting Hex and can cancel any one of the next four evictions."
      }
    },
    "mvp": {
      "weeks": {
        "5": "temptation",
        "6": "temptation",
        "7": "temptation"
      }
    },
    "returnTwist": {
      "week": 4,
      "method": "showdown",
      "first": 4,
      "title": "Battle Back",
      "sidebar": "Battle Back",
      "pageTitle": "Battle Back Result",
      "rounds": [
        {
          "name": "Maze Race",
          "type": "physical",
          "desc": "The first four evictees race to steer a ball through a maze with a rope-and-pulley rig. The top two advance, and the bottom two are out of the game for good.",
          "advance": 2
        },
        {
          "name": "Billboard Bashers",
          "type": "physical",
          "desc": "The two remaining evictees use slingshots to knock down the paddles on a billboard. The winner advances to the final round and the loser is out for good.",
          "advance": 1
        }
      ],
      "finalChoices": [
        {
          "name": "Maze Race (New Maze)",
          "type": "physical",
          "desc": "The final round on a different maze. If the evictee wins, they re-enter the house; if the houseguest challenger wins, nobody returns."
        },
        {
          "name": "Billboard Bashers (Spinning Billboards)",
          "type": "physical",
          "desc": "The final round with the billboards spinning. If the evictee wins, they re-enter the house; if the houseguest challenger wins, nobody returns."
        }
      ],
      "text": "The first four evicted houseguests battle for one spot back in the house."
    },
    "tree": {
      "weeks": [
        8,
        9,
        10
      ],
      "apples": [
        "saveFriend",
        "elimVotes",
        "secondVeto",
        "bounty",
        "noHoh"
      ],
      "bounty": "$5,000"
    },
    "haveNots": {
      "weekly": {
        "method": "hohPicks",
        "count": 4,
        "label": "Have-Not",
        "sidebar": "Have-Nots",
        "title": "Have-Nots",
        "untilFinal": 6,
        "punishmentText": "The Have-Nots eat slop, take cold showers and sleep in the Have-Not room for the week."
      }
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Hangs in the Balance",
        "type": "physical",
        "desc": "Teams swing on ropes to grab apples, then the last two teams send one player each to balance apples on a tree. The last one standing wins."
      },
      "pov": {
        "name": "Fin to Win",
        "type": "physical",
        "desc": "Players drain water timers and stack starfish on shelves. The most starfish wins."
      }
    },
    "2": {
      "hoh": {
        "name": "Sugar Shot",
        "type": "physical",
        "desc": "Players collect tickets from falling candy, then use them to shoot balls at a board. The first to hit the center heart wins."
      },
      "pov": {
        "name": "Path of Least Resistance",
        "type": "mental",
        "desc": "Players move through five rooms answering questions; right answers open faster paths. The fastest finish wins.",
        "type2": "physical"
      }
    },
    "3": {
      "hoh": {
        "name": "Space Cadets",
        "type": "endurance",
        "desc": "Players hold handles to stay on the side of a space station. The last one standing wins."
      },
      "pov": {
        "name": "Temple of Temptation",
        "type": "physical",
        "desc": "Players walk a suspended beam to hit a statue for points; falling resets the count. The first to 50 wins."
      }
    },
    "4": {
      "hoh": {
        "name": "What's The Hold Up",
        "type": "endurance",
        "desc": "Players balance red traffic discs on boards with sticks. Dropping your disc eliminates you."
      },
      "pov": {
        "name": "BB Juicy Blast",
        "type": "mental",
        "desc": "Players watch sequences of smoothie ingredients, then answer questions about them. Wrong answers are eliminated."
      }
    },
    "5": {
      "hoh": {
        "name": "Inked & Evicted",
        "type": "mental",
        "desc": "Questions about photos of the evicted houseguests. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Under the Weather",
        "type": "mental",
        "desc": "Standing in a simulated storm, players fill in blanks with evicted houseguests' names before the teleprompter scrolls past."
      },
      "temptation": {
        "name": "Bowlerina",
        "type": "physical",
        "desc": "Players spin 15 times to earn bowling time, then knock down four pins. The fastest wins immunity and the slowest becomes a third nominee."
      }
    },
    "6": {
      "hoh": {
        "name": "Gravestone Golf",
        "type": "physical",
        "desc": "Players putt eyeballs down a course. The highest-numbered slot wins."
      },
      "pov": {
        "name": "OTEV the Possessed Piglet",
        "type": "mental",
        "desc": "Players find shoes with the right number and return to kneel on stumps; there is one stump fewer than players, so the last back is eliminated.",
        "type2": "physical"
      },
      "temptation": {
        "name": "Strangest Things",
        "type": "physical",
        "desc": "Players search a blacked-out house for items matching scrambled phrases. The fastest wins immunity and the slowest becomes a third nominee.",
        "type2": "mental"
      }
    },
    "7": {
      "hoh": {
        "name": "Hocus Focus",
        "type": "mental",
        "desc": "Questions about magic performances. Wrong answers are eliminated."
      },
      "pov": {
        "name": "BB Adventure Tours",
        "type": "physical",
        "desc": "Players shoot arrows at a numbered map. The lowest score each round is eliminated, and the last player holding the Veto wins."
      },
      "temptation": {
        "name": "Where Were You?",
        "type": "mental",
        "desc": "When a sound plays, players stand on the spot of the house blueprint where they were at the time. The most points wins immunity and the fewest becomes a third nominee."
      }
    },
    "7de": {
      "hoh": {
        "name": "Let It Slide",
        "type": "physical",
        "desc": "Head-to-head shuffleboard: the disc closest to the edge without falling off wins each match."
      },
      "pov": {
        "name": "Kenya Solve It",
        "type": "mental",
        "desc": "Players solve three puzzles in a row. The first to finish and buzz in wins."
      }
    },
    "8": {
      "hoh": {
        "name": "Tales From Decrypt",
        "type": "mental",
        "desc": "A bracket of head-to-head matches decrypting messages. The last player standing wins."
      },
      "pov": {
        "name": "Home Zing Home",
        "type": "physical",
        "desc": "Players pour water down slippery lanes into bowls. The first to fill the big bowl and grab the ball wins."
      }
    },
    "9": {
      "hoh": {
        "name": "Everyone's A Wiener",
        "type": "endurance",
        "desc": "Players brace themselves with handholds and footholds inside a giant hot dog bun. The last one standing wins."
      },
      "pov": {
        "name": "Hide and Go Veto",
        "type": "mental",
        "desc": "Players hide locked Veto cards, then search for each other's. The best-hidden card wins."
      }
    },
    "10": {
      "hoh": {
        "name": "Ready, Set, Woah!",
        "type": "physical",
        "desc": "Players hold down buttons until \"go\" appears, then sprint to hit an open button. The last to hit one is eliminated."
      },
      "pov": {
        "name": "Punch, Slap, Kick",
        "type": "mental",
        "desc": "Players take punches, slaps and kicks and answer questions for points over six rounds, with a tiebreaker if needed.",
        "type2": "endurance"
      }
    },
    "10de": {
      "hoh": {
        "name": "Fake News",
        "type": "mental",
        "desc": "Players decide whether headlines read aloud are real or fake. The most points after seven questions wins."
      },
      "pov": {
        "name": "Lime Drop",
        "type": "physical",
        "desc": "Players race down lanes, find limes in a ball pit and drop four into a tube before hitting their button."
      }
    },
    "11": {
      "hoh": {
        "name": "The Revengers",
        "type": "mental",
        "desc": "Players identify characters from a movie trailer and place them in front. The most points after seven questions wins."
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": "Players zip-line past comic covers, then recreate them on a computer while ignoring decoys. The fastest wins.",
        "type2": "physical"
      }
    },
    "F4": {
      "hoh": {
        "name": "What The Bleep?",
        "type": "mental",
        "desc": "Players judge whether Julie's guesses for the bleeped-out words are true or false. The most points after seven questions wins."
      },
      "pov": {
        "name": "Back to the Veto",
        "type": "mental",
        "desc": "Players dial in the right day for events in the season. Three strikes eliminate you."
      }
    },
    "F5": {
      "hoh": {
        "name": "The Revengers",
        "type": "mental",
        "desc": "Players identify characters from a movie trailer and place them in front. The most points after seven questions wins."
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "type2": "physical",
        "desc": "Players zip-line past comic covers, then recreate them on a computer while ignoring decoys. The fastest wins."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Tail of the Unicorn",
        "type": "endurance",
        "desc": "The final three stay on a cloud while holding a unicorn's tail. The last one standing wins Part 1."
      },
      {
        "name": "Knock 'Em Down",
        "type": "mental",
        "desc": "The two players who lost Part 1 read clues on scrolls and knock down the houseguests who don't fit. The faster correct finish wins."
      },
      {
        "name": "The Scales Of Just Us",
        "type": "mental",
        "desc": "The finalists guess how the jurors completed statements. The most points after eight questions wins the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "Summer of Temptation",
      "sidebar": "The Twist",
      "text": "This summer is all about temptation. Every offer comes with a reward and a price. When one houseguest takes the money, Paul from Big Brother 18 comes back as a 17th houseguest and takes someone's spot on Night 1. For the first three weeks, America sends one houseguest at a time into the Den of Temptation."
    }
  ],

  social: {}
});
