/* ==========================================================================
   Big Brother 27 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 27 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb27", {
  castSize: 17,

  prize: "$750,000",
  americasFavorite: {
    "prize": "$50,000"
  },

  cast: [
    { gender: "m", first: "Adrian", last: "Rocha", photo: "assets/big-brother/seasons/bb27/adrian-rocha.jpg" },
    { gender: "f", first: "Amy", last: "Bingham", photo: "assets/big-brother/seasons/bb27/amy-bingham.jpg", special: "Secret Accomplice (working with The Mastermind)" },
    { gender: "f", first: "Ashley", last: "Hollis", photo: "assets/big-brother/seasons/bb27/ashley-hollis.jpg" },
    { gender: "f", first: "Ava", last: "Pearl", photo: "assets/big-brother/seasons/bb27/ava-pearl.jpg" },
    { gender: "m", first: "Jimmy", last: "Heagerty", photo: "assets/big-brother/seasons/bb27/jimmy-heagerty.jpg" },
    { gender: "f", first: "Katherine", last: "Woodman", photo: "assets/big-brother/seasons/bb27/katherine-woodman.jpg" },
    { gender: "m", first: "Keanu", last: "Soto", photo: "assets/big-brother/seasons/bb27/keanu-soto.jpg" },
    { gender: "f", first: "Kelley", last: "Jorgensen", photo: "assets/big-brother/seasons/bb27/kelley-jorgensen.jpg" },
    { gender: "f", first: "Lauren", last: "Domingue", photo: "assets/big-brother/seasons/bb27/lauren-domingue.jpg" },
    { gender: "f", first: "Mickey", last: "Lee", photo: "assets/big-brother/seasons/bb27/mickey-lee.jpg" },
    { gender: "f", first: "Morgan", last: "Pope", photo: "assets/big-brother/seasons/bb27/morgan-pope.jpg" },
    { gender: "m", first: "Rylie", last: "Jeffries", photo: "assets/big-brother/seasons/bb27/rylie-jeffries.jpg" },
    { gender: "m", first: "Vince", last: "Panaro", photo: "assets/big-brother/seasons/bb27/vince-panaro.jpg" },
    { gender: "m", first: "Will", last: "Williams", photo: "assets/big-brother/seasons/bb27/will-williams.jpg" },
    { gender: "m", first: "Zach", last: "Cornell", photo: "assets/big-brother/seasons/bb27/zach-cornell.jpg" },
    { gender: "m", first: "Zae", last: "Frederich", photo: "assets/big-brother/seasons/bb27/zae-frederich.jpg" },
    { gender: "f", first: "Rachel", last: "Reilly", photo: "assets/big-brother/seasons/bb27/rachel-reilly.jpg", special: "Mystery Houseguest (returning player, enters after the premiere competitions)" }
  ],

  format: {
    "jurySize": 7,
    "finalHohParts": 3,
    "doubleEvictions": [
      10,
      11
    ],
    "deMinActive": 4
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "mastermind": {
      "mysterySlot": 16,
      "accompliceSlot": 1,
      "powersUntil": 8,
      "introText": "The Mastermind has kidnapped Julie and stolen the HoH Relic! The houseguests split into two groups of eight: one group must save Julie, and the other must reclaim the Relic.",
      "groups": [
        {
          "kind": "relic",
          "name": "Reclaim the Relic",
          "comp": {
            "name": "Reclaim the Relic",
            "type": "luck",
            "desc": "Search the house for the right item to reclaim the HoH Relic.",
            "type2": "mental"
          },
          "text": "{name} reclaims the HoH Relic and will choose the four houseguests who play in the first Head of Household competition."
        },
        {
          "kind": "buyOff",
          "name": "BB Buy-Off",
          "comp": {
            "name": "Save Julie",
            "type": "physical",
            "desc": "Build a bridge from two planks of different lengths to reach Julie and save her."
          },
          "text": "{name} saves Julie and wins $10,000. Secretly, {name} can use the money once before the jury phase to buy their way off the block."
        }
      ],
      "mysteryText": "A returning player has been hiding in plain sight: {name} joins the game as the Mystery Houseguest!",
      "accompliceText": "One of the 16 new houseguests is The Mastermind's Secret Accomplice. If the house names them with a majority vote, they're evicted on the spot. If not, they join the game as the 17th houseguest and their identity stays secret.",
      "buyOffText": "{name} pays the $10,000 to {hoh} and buys their way off the block. {hoh} must name a replacement on the spot.",
      "expireText": "The jury phase begins, so the unused powers expire: {list}."
    },
    "secretPowers": {
      "week": 2,
      "powers": [
        {
          "kind": "interrogation",
          "name": "HOH Interrogation Power",
          "text": "Once before the jury phase, {name} can try to take over another player's HoH. The HoH then interrogates the house: if they work out who it is, they stay in power; if not, they're dethroned and {name} becomes HoH."
        },
        {
          "kind": "competitor",
          "name": "Mystery Competitor Power",
          "text": "If {name} is nominated before the jury phase, {name} can summon a former houseguest to take one of the randomly drawn Veto spots. If they win, {name} gets the Power of Veto."
        },
        {
          "kind": "mysteryVeto",
          "name": "Mystery Veto Power",
          "text": "Once before the jury phase, at the end of a Veto meeting, {name} can play a solo Veto competition for a second Power of Veto."
        }
      ],
      "guest": {
        "name": "Kaycee Clark",
        "desc": "Big Brother 20 winner",
        "skill": {
          "physical": 0.85,
          "mental": 0.7,
          "endurance": 0.8
        }
      },
      "mysteryVetoComp": {
        "name": "The Case of the Mystery Veto",
        "type": "mental",
        "desc": "A solo competition: pass the puzzle pieces through a barrier and finish the puzzle before time runs out."
      },
      "introText": "Hidden inside this Head of Household competition are three secret powers. Each player goes for HoH or for one of the powers. The outgoing HoH can only go for a power."
    },
    "aiArena": {
      "weeks": [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10
      ],
      "name": "BB Block Buster",
      "comps": {
        "1": {
          "name": "Ransom Note",
          "type": "mental",
          "desc": "Unscramble the words to reveal the hidden phrase."
        },
        "2": {
          "name": "Puzzling Prints",
          "type": "mental",
          "desc": "Fit a set of shapes into the right outline in the fastest time.",
          "type2": "physical"
        },
        "3": {
          "name": "Study The Study",
          "type": "mental",
          "desc": "Race to find what's different in the pictures and mark the right answer."
        },
        "4": {
          "name": "Safe Crackers",
          "type": "physical",
          "desc": "Roll balls down a winding track and land them in the holes."
        },
        "5": {
          "name": "Jumbo Gemstones",
          "type": "mental",
          "desc": "Rearrange the giant discs so they match and are in order."
        },
        "6": {
          "name": "Settle the Score",
          "type": "physical",
          "desc": "Roll a ball down a ramp full of obstacles for the highest score."
        },
        "7": {
          "name": "Hilltop Heist",
          "type": "mental",
          "desc": "Move blocks around to guide the ball to the goal.",
          "type2": "physical"
        },
        "8": {
          "name": "Forensic Frenzy",
          "type": "physical",
          "desc": "Get the right number of coloured balls into your container the fastest."
        },
        "9": {
          "name": "Key to Safety",
          "type": "physical",
          "desc": "Untie a series of knots in the fastest time."
        },
        "10": {
          "name": "Steal Power Orbs for the Mastermind So He Can Bring His Lair On-Line",
          "type": "physical",
          "desc": "Aim balls down a tube before time runs out."
        }
      },
      "endText": "That was the final BB Block Buster of the season. From now on the Head of Household nominates two houseguests."
    },
    "whiteLocust": {
      "week": 9,
      "immunity": {
        "name": "Survive the White Locust",
        "type": "physical",
        "desc": "Shoot as close to the target as you can. The winner is safe and starts the call-out chain."
      },
      "chain": {
        "name": "Mastermind's Maniacal Maze",
        "type": "physical",
        "desc": "Move an object through a maze to release it before time runs out."
      },
      "introText": "Welcome to the White Locust Resort, hosted by Tyler Crispen. By the end of the stay, one houseguest won't be checking out.",
      "chainText": "The safety winner calls someone out. They must finish the maze in time or be evicted on the spot; if they make it, they call out the next player, who gets less time. The fastest finisher becomes the new Head of Household."
    },
    "haveNots": {
      "weekly": {
        "method": "hohPicks",
        "count": 4,
        "label": "Have-Not",
        "sidebar": "Have-Nots",
        "title": "Have-Nots",
        "untilFinal": 6,
        "punishmentText": "The Have-Nots eat slop, take cold showers and sleep in the Have-Not room for the week.",
        "counts": {
          "1": 4,
          "2": 3,
          "3": 2,
          "7": 3,
          "8": 3
        },
        "weeks": [
          1,
          2,
          3,
          7,
          8
        ]
      }
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Destroy the Lair",
        "type": "physical",
        "desc": "Balance a set of objects without touching the ground. Only the four houseguests chosen by the Relic winner play.",
        "type2": "endurance"
      },
      "pov": {
        "name": "Campsite Caper",
        "type": "mental",
        "desc": "Read the clues and match the right houseguest or item to each stand."
      }
    },
    "2": {
      "hoh": {
        "name": "BB Break In",
        "type": "physical",
        "desc": "Search inside a black box for objects and have the most when time runs out. Some players go for a secret power instead of HoH."
      },
      "pov": {
        "name": "Caught Creepin",
        "type": "luck",
        "desc": "Wait for the word \"go\" and don't be the last one across the finish.",
        "type2": "physical"
      }
    },
    "3": {
      "hoh": {
        "name": "Twin Witness News",
        "type": "mental",
        "desc": "Watch a short performance, then answer questions about it."
      },
      "pov": {
        "name": "Basement Break In",
        "type": "physical",
        "desc": "Get through a maze of lasers while guiding an object to the finish."
      }
    },
    "4": {
      "hoh": {
        "name": "Killer Carnival",
        "type": "mental",
        "desc": "Find the one correct path and reach the buzzer before time runs out, while the rules change from round to round.",
        "type2": "luck"
      },
      "pov": {
        "name": "Flee the Scene",
        "type": "luck",
        "desc": "In heats, guess the correct path of tiles to reach the end."
      }
    },
    "5": {
      "hoh": {
        "name": "Jack the Dipper",
        "type": "mental",
        "desc": "Look at a picture, buzz in first and answer correctly to knock out the other players."
      },
      "pov": {
        "name": "Elusive Target",
        "type": "physical",
        "desc": "Shoot at a target for the highest score, then keep or swap the prizes, punishments and the Power of Veto.",
        "type2": "luck"
      }
    },
    "6": {
      "hoh": {
        "name": "The Party Slasher",
        "type": "luck",
        "desc": "Work out which of the hiding spots is safe. Pick the wrong one and you're out."
      },
      "pov": {
        "name": "OTEV the Hog Father",
        "type": "mental",
        "desc": "Listen to OTEV's riddle, find the answer and get back. The last one back each round is out."
      }
    },
    "7": {
      "hoh": {
        "name": "Mystere Express",
        "type": "endurance",
        "desc": "Hang on to a moving wall for as long as you can."
      },
      "pov": {
        "name": "Wine to Die For",
        "type": "luck",
        "desc": "Guess who drank the \"poisoned\" drink.",
        "type2": "mental"
      }
    },
    "8": {
      "hoh": {
        "name": "Mystere Moments",
        "type": "mental",
        "desc": "Watch a set of videos, then answer questions about them."
      },
      "pov": {
        "name": "Charcuterie Protection Agency",
        "type": "physical",
        "desc": "Stack objects and solve a puzzle while keeping your hourglass timer refilled.",
        "type2": "mental"
      }
    },
    "9": {
      "hoh": {
        "name": "Mastermind's Maniacal Maze",
        "type": "physical",
        "desc": "Move an object through a maze to release it."
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": "Look through a window at a series of comics and recreate them below."
      }
    },
    "10": {
      "hoh": {
        "name": "The Last Zing: The True Story of Zingbot's Demise",
        "type": "mental",
        "desc": "A Zingbot-themed competition: watch the story of Zingbot's demise, then answer questions about it."
      },
      "pov": {
        "name": "BB CSI",
        "type": "physical",
        "desc": "Balance on a giant seesaw while moving balls from one end to the other."
      }
    },
    "10de": {
      "hoh": {
        "name": "Wretched Reactor",
        "type": "physical",
        "desc": "Roll balls across a flat platform and knock them off in the fastest time."
      },
      "pov": {
        "name": "Masterfind",
        "type": "mental",
        "desc": "Watch a short performance, then answer questions about it."
      }
    },
    "F5": {
      "hoh": {
        "name": "Torturous Trial",
        "type": "endurance",
        "desc": "Use a long, flexible pole to hold an object up against a plaque for as long as you can."
      },
      "pov": {
        "name": "Masterpieces",
        "type": "physical",
        "desc": "Use oversized tweezers to stack tiny objects into a tower."
      }
    },
    "F4": {
      "hoh": {
        "name": "ForensiScope",
        "type": "luck",
        "desc": "Roll a die so it lands on a specific face on the final platform.",
        "type2": "physical"
      },
      "pov": {
        "name": "Organized Crime",
        "type": "mental",
        "desc": "Work out on which day each event of the season happened."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Locate the Lair",
        "type": "endurance",
        "desc": "Hang on to a moving object as it swings back and forth. The last one holding on wins Part 1."
      },
      {
        "name": "Unmask the Mastermind",
        "type": "physical",
        "desc": "The two players who lost Part 1 knock down giant billboards, then rebuild the puzzle to unmask The Mastermind.",
        "type2": "mental"
      },
      {
        "name": "Perjury Duty",
        "type": "mental",
        "desc": "Finish the statements the jurors made. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "A Summer of Mystery",
      "sidebar": "The Twist",
      "text": "The Big Brother house has become a suspense-filled hotel full of secrets and hidden passageways, and The Mastermind is behind it all."
    },
    {
      "week": 1,
      "after": "start",
      "title": "BB Block Buster",
      "sidebar": "Block Buster Twist",
      "text": "The Head of Household nominates three houseguests. On eviction night the final nominees play the BB Block Buster, and the winner is safe."
    },
    {
      "week": 9,
      "after": "start",
      "title": "The Mastermind's Month of Mayhem",
      "sidebar": "Month of Mayhem",
      "text": "With less than a month to go and nine houseguests left, The Mastermind will take three \"sacrifices\" to make sure only three houseguests are left on finale night."
    },
    {
      "week": 10,
      "after": "start",
      "title": "Double Eviction",
      "sidebar": "Mayhem: Part 2",
      "text": "The Mastermind strikes again: after the final Block Buster eviction, a Double Eviction follows straight away."
    },
    {
      "week": 11,
      "after": "start",
      "title": "The Mastermind's Sanctum",
      "sidebar": "The Sanctum",
      "text": "The Mastermind takes control of the week. Every competition and ceremony happens in his Sanctum at random times, the nominees are named with voodoo dolls, and the voters publicly stab the doll of the houseguest they want to evict. There are two evictions this week."
    }
  ],

  social: {}
});
