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
        "desc": "A team competition: retrieve apples while keeping your balance."
      },
      "pov": {
        "name": "Fin to Win",
        "type": "physical",
        "desc": ""
      }
    },
    "2": {
      "hoh": {
        "name": "Sugar Shot",
        "type": "physical",
        "desc": "Toss a ball for tickets."
      },
      "pov": {
        "name": "Path of Least Resistance",
        "type": "physical",
        "desc": "A timed maze."
      }
    },
    "3": {
      "hoh": {
        "name": "Space Cadets",
        "type": "endurance",
        "desc": "Keep your balance on a foothold."
      },
      "pov": {
        "name": "Temple of Temptation",
        "type": "physical",
        "desc": "A race for points, with temptations along the way."
      }
    },
    "4": {
      "hoh": {
        "name": "What's the Hold Up?",
        "type": "endurance",
        "desc": "Keep a disk balanced."
      },
      "pov": {
        "name": "BB Juicy Blast",
        "type": "mental",
        "desc": "A sequence-memory challenge."
      }
    },
    "5": {
      "hoh": {
        "name": "Inked and Evicted",
        "type": "mental",
        "desc": "A quiz about the evicted houseguests."
      },
      "pov": {
        "name": "Under the Weather",
        "type": "mental",
        "desc": "Read a teleprompter through a storm."
      },
      "temptation": {
        "name": "Bowlerina",
        "type": "physical",
        "desc": "The optional Temptation Competition. The winner is safe for the week, and whoever finishes last becomes a third nominee."
      }
    },
    "6": {
      "hoh": {
        "name": "Gravestone Golf",
        "type": "physical",
        "desc": "Putt for the highest-scoring slot."
      },
      "pov": {
        "name": "OTEV the Possessed Piglet",
        "type": "mental",
        "desc": ""
      },
      "temptation": {
        "name": "Strangest Things",
        "type": "physical",
        "desc": "The optional Temptation Competition. The winner is safe for the week, and whoever finishes last becomes a third nominee."
      }
    },
    "7": {
      "hoh": {
        "name": "Hocus Focus",
        "type": "mental",
        "desc": "A magic-themed quiz."
      },
      "pov": {
        "name": "BB Adventure Tour",
        "type": "physical",
        "desc": "An arrow game."
      },
      "temptation": {
        "name": "Where Were You?",
        "type": "physical",
        "desc": "The optional Temptation Competition. The winner is safe for the week, and whoever finishes last becomes a third nominee."
      }
    },
    "7de": {
      "hoh": {
        "name": "Let It Slide",
        "type": "physical",
        "desc": "A game of shuffleboard."
      },
      "pov": {
        "name": "Kenya-Solve It",
        "type": "mental",
        "desc": "A set of puzzles."
      }
    },
    "8": {
      "hoh": {
        "name": "Tales from Decrypt",
        "type": "mental",
        "desc": "A decryption bracket."
      },
      "pov": {
        "name": "Home Zing Home",
        "type": "physical",
        "desc": "A pouring race."
      }
    },
    "9": {
      "hoh": {
        "name": "Everyone's a Wiener",
        "type": "physical",
        "desc": "Climb a stack of hot dog buns."
      },
      "pov": {
        "name": "Hide and Go Veto",
        "type": "luck",
        "desc": ""
      }
    },
    "10": {
      "hoh": {
        "name": "Ready, Set, Whoa",
        "type": "physical",
        "desc": "A race to the button."
      },
      "pov": {
        "name": "Punch Slap Kick",
        "type": "physical",
        "desc": ""
      }
    },
    "10de": {
      "hoh": {
        "name": "Fake News",
        "type": "mental",
        "desc": "True or false: are the headlines real?"
      },
      "pov": {
        "name": "Lime Drop",
        "type": "physical",
        "desc": ""
      }
    },
    "11": {
      "hoh": {
        "name": "The Revengers",
        "type": "mental",
        "desc": "A quiz about movie trailers."
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": ""
      }
    },
    "F4": {
      "hoh": {
        "name": "What the Bleep?",
        "type": "mental",
        "desc": "Guess the censored words in each clip."
      },
      "pov": {
        "name": "Back to the Veto",
        "type": "mental",
        "desc": "Guess the day of each event on a time machine."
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
        "desc": "The two players who lost Part 1 read scrolls and knock down the houseguests who don't fit each clue. The fastest time wins."
      },
      {
        "name": "Scales of Just-Us",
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
