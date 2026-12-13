/* ==========================================================================
   Big Brother 26 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 26 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb26", {
  castSize: 16,

  prize: "$750,000",
  americasFavorite: {
    "prize": "$50,000"
  },

  cast: [
    { gender: "f", first: "Angela", last: "Murray", photo: "assets/big-brother/seasons/bb26/angela-murray.jpg" },
    { gender: "m", first: "Cam", last: "Sullivan-Brown", photo: "assets/big-brother/seasons/bb26/cam-sullivan-brown.jpg" },
    { gender: "f", first: "Chelsie", last: "Baham", photo: "assets/big-brother/seasons/bb26/chelsie-baham.jpg" },
    { gender: "m", first: "Joseph", last: "Rodriguez", photo: "assets/big-brother/seasons/bb26/joseph-rodriguez.jpg" },
    { gender: "m", first: "Kimo", last: "Apaka", photo: "assets/big-brother/seasons/bb26/kimo-apaka.jpg" },
    { gender: "f", first: "Makensy", last: "Manbeck", photo: "assets/big-brother/seasons/bb26/makensy-manbeck.jpg" },
    { gender: "f", first: "Rubina", last: "Bernabe", photo: "assets/big-brother/seasons/bb26/rubina-bernabe.jpg" },
    { gender: "m", first: "Tucker", last: "Des Lauriers", photo: "assets/big-brother/seasons/bb26/tucker-des-lauriers.jpg" },
    { gender: "f", first: "Brooklyn", last: "Rivera", photo: "assets/big-brother/seasons/bb26/brooklyn-rivera.jpg" },
    { gender: "m", first: "Cedric", last: "Hodges", photo: "assets/big-brother/seasons/bb26/cedric-hodges.jpg" },
    { gender: "m", first: "Kenney", last: "Kelley", photo: "assets/big-brother/seasons/bb26/kenney-kelley.jpg" },
    { gender: "f", first: "Leah", last: "Peters", photo: "assets/big-brother/seasons/bb26/leah-peters.jpg" },
    { gender: "f", first: "Lisa", last: "Weintraub", photo: "assets/big-brother/seasons/bb26/lisa-weintraub.jpg" },
    { gender: "m", first: "Matt", last: "Hardeman", photo: "assets/big-brother/seasons/bb26/matt-hardeman.jpg" },
    { gender: "m", first: "Quinn", last: "Martin", photo: "assets/big-brother/seasons/bb26/quinn-martin.jpg" },
    { gender: "f", first: "T'kor", last: "Clottey", photo: "assets/big-brother/seasons/bb26/tkor-clottey.jpg" }
  ],

  format: {
    "jurySize": 7,
    "finalHohParts": 3,
    "doubleEvictions": [
      10
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "ainsley": {
      "week": 1,
      "powerWeeks": 4,
      "yesChance": 0.4,
      "voteText": "Each houseguest votes on whether AINSLEY should become the 17th houseguest.",
      "revealText": "It was a test. AINSLEY is the Big Brother Artificial Intelligence Network Self Learning Entity, and there is no 17th houseguest. The houseguests who voted yes play for an Upgrade; the ones who voted no play to avoid a Downgrade.",
      "upgrades": [
        {
          "kind": "americasVeto",
          "name": "America's Power of Veto",
          "comp": {
            "name": "Color Calibration",
            "type": "mental",
            "desc": "Upgrade Competition. Reproduce the order of the colours shown to you."
          },
          "text": "{name} is upgraded and wins America's Power of Veto. At one of the first four Veto meetings, {name} can take a nominee off the block, and America votes for the replacement."
        },
        {
          "kind": "deepfake",
          "name": "Deepfake HOH",
          "comp": {
            "name": "AI Chip Install",
            "type": "physical",
            "desc": "Upgrade Competition. Install foam blocks into the walls while the room rotates around you."
          },
          "text": "{name} is upgraded and wins the Deepfake HOH. During the first four weeks, {name} can secretly take over the nominations for a week, with a deepfake of the HoH announcing them."
        }
      ],
      "downgrades": [
        {
          "name": "Fear Facer",
          "type": "mental",
          "desc": "Downgrade Competition. Read the clues and match the right emotion to each face. The player with the fewest correct is downgraded."
        },
        {
          "name": "Facial Recognition",
          "type": "physical",
          "desc": "Downgrade Competition. Move discs into pockets using only your face. The player who does worst is downgraded."
        }
      ],
      "mascotText": "{names} {verb} downgraded to BB Mascots for Week 1. Mascots wear costumes and cheer on the others, and can't play in the HoH or Veto competitions or vote at the eviction, but they can still be nominated."
    },
    "aiArena": {
      "weeks": [
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      "name": "AI Arena",
      "comps": {
        "1": {
          "name": "Glitch in the System",
          "type": "mental",
          "desc": "Watch 16 glitching videos of the houseguests at once and work out who appears the most."
        },
        "2": {
          "name": "Security Race",
          "type": "mental",
          "desc": "Fit a set of shapes into the right outline in the fastest time.",
          "type2": "physical"
        },
        "3": {
          "name": "Data Dump",
          "type": "physical",
          "desc": "Catch the balls an air machine blows around and collect them in your tube."
        },
        "4": {
          "name": "Upload, Download",
          "type": "physical",
          "desc": "Roll five balls down a ramp into a sticky area, then roll five more to knock them the rest of the way."
        },
        "5": {
          "name": "Digital Decryption",
          "type": "luck",
          "desc": "The format of this competition isn't documented on the Big Brother Wiki, so the simulator treats it as anyone's game."
        },
        "6": {
          "name": "Puzzling Password",
          "type": "mental",
          "desc": "Build a 10-digit passcode, then find the encryption key with the right code."
        },
        "7": {
          "name": "Bandwidth Boosters",
          "type": "physical",
          "desc": "Untie a series of knots in the fastest time."
        }
      },
      "endText": "That was the last AI Arena. From now on the Head of Household nominates two houseguests."
    },
    "instigator": {
      "week": 6,
      "name": "AI Instigator",
      "prizes": [
        "$0",
        "$5,000",
        "$10,000",
        "$20,000"
      ],
      "text": "America has voted {name} the AI Instigator. All week, {name} must secretly spread chaos and misinformation, framing the other houseguests with Deepfake Clones from the Proto Box.",
      "acts": [
        "A Deepfake Clone of {a} appears in the Proto Box and tells the house that {b} is the one to blame.",
        "The Proto Box plays a deepfake of {a} plotting against {b}."
      ]
    },
    "jankie": {
      "week": 9,
      "name": "JANKIE Power of Veto",
      "task": {
        "name": "JANKIE's Knock-Em Down",
        "type": "luck",
        "desc": "A JANKIE carnival game played at the Veto meeting. Complete it to unlock the JANKIE Power of Veto."
      }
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
          "2": 4,
          "5": 3,
          "7": 2
        },
        "weeks": [
          1,
          2,
          5,
          7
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
        "name": "New Rule",
        "type": "physical",
        "desc": "AINSLEY hosts, and the rules change every round. Players shoot as close to the target as they can; the last one standing becomes the first Head of Household."
      },
      "pov": {
        "name": "BB AI Spelling Bee",
        "type": "mental",
        "desc": "Search for letters and spell the longest word you can. Watch out for the hidden delete tiles."
      }
    },
    "2": {
      "hoh": {
        "name": "Animal Obsession",
        "type": "mental",
        "desc": "Watch a short performance, then answer questions about it."
      },
      "pov": {
        "name": "Code Tower",
        "type": "physical",
        "desc": "Balance and stack pieces on a small podium, then race back to stack more without the tower falling."
      }
    },
    "3": {
      "hoh": {
        "name": "Ainsley Land",
        "type": "mental",
        "desc": "Find the one correct path across the board and reach the buzzer before time runs out."
      },
      "pov": {
        "name": "Recharge My Core",
        "type": "physical",
        "desc": "Get through a maze of lasers while guiding an object to the finish."
      }
    },
    "4": {
      "hoh": {
        "name": "Bad AI",
        "type": "mental",
        "desc": "Look at a picture, buzz in first and answer correctly to knock out the other players."
      },
      "pov": {
        "name": "Binary Bridge",
        "type": "luck",
        "desc": "In heats, guess the correct path of tiles to reach the end of the bridge."
      }
    },
    "5": {
      "hoh": {
        "name": "Firewall",
        "type": "endurance",
        "desc": "Hang on to a moving wall for as long as you can."
      },
      "pov": {
        "name": "Hide-N-Go Veto",
        "type": "luck",
        "desc": "Each player hides an item, then has to find someone else's.",
        "type2": "mental"
      }
    },
    "6": {
      "hoh": {
        "name": "Sound Bites",
        "type": "mental",
        "desc": "Watch a short performance, then answer questions about it."
      },
      "pov": {
        "name": "A.I. Apocalypse",
        "type": "physical",
        "desc": "Shoot balls at a target to knock down panels, then keep or swap the prizes, punishments and the Power of Veto.",
        "type2": "luck"
      }
    },
    "7": {
      "hoh": {
        "name": "What Came First?",
        "type": "physical",
        "desc": "Get eggs through a wire cage to their destination."
      },
      "pov": {
        "name": "Bot Builders",
        "type": "physical",
        "desc": "Search inside a black box for robot parts. The player with the most when time runs out wins."
      }
    },
    "8": {
      "hoh": {
        "name": "Ding Cam",
        "type": "mental",
        "desc": "Decide whether an event happened before or after another one."
      },
      "pov": {
        "name": "OTEV the Trash-Talking Trash Panda",
        "type": "mental",
        "desc": "Listen to OTEV's riddle, find the answer in the yard and get back. The last one back each round is out."
      }
    },
    "9": {
      "hoh": {
        "name": "Getting Toasted",
        "type": "endurance",
        "desc": "Use a long, flexible pole to hold an object up against a plaque for as long as you can."
      },
      "pov": {
        "name": "Too Much of a Good Thing",
        "type": "mental",
        "desc": "Fit a set of shapes into the right outline in the fastest time. The runner-up wins the JANKIE Power of Veto.",
        "type2": "physical"
      }
    },
    "10": {
      "hoh": {
        "name": "Eye Candy",
        "type": "physical",
        "desc": "Stack objects and solve a puzzle while keeping your hourglass timer refilled.",
        "type2": "mental"
      },
      "pov": {
        "name": "The Wild Robot",
        "type": "luck",
        "desc": "The format of this competition isn't documented on the Big Brother Wiki, so the simulator treats it as anyone's game."
      }
    },
    "10de": {
      "hoh": {
        "name": "Warning Messages",
        "type": "luck",
        "desc": "The format of this competition isn't documented on the Big Brother Wiki, so the simulator treats it as anyone's game."
      },
      "pov": {
        "name": "Eye in the Sky",
        "type": "physical",
        "desc": "Roll balls down a winding track and try to land them in the holes."
      }
    },
    "F5": {
      "hoh": {
        "name": "Killer Keycard",
        "type": "physical",
        "desc": "Use oversized tweezers to stack tiny objects into a tower."
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": "Look through a window at a series of comics and recreate them below."
      }
    },
    "F4": {
      "hoh": {
        "name": "Hidden Agenda",
        "type": "luck",
        "desc": "The format of this competition isn't documented on the Big Brother Wiki, so the simulator treats it as anyone's game."
      },
      "pov": {
        "name": "Passcode Protectors",
        "type": "mental",
        "desc": "Work out on which day each event of the season happened."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Sever the Source",
        "type": "endurance",
        "desc": "Hang on to a moving object as it swings back and forth to shut down AINSLEY's power source. The last one holding on wins Part 1."
      },
      {
        "name": "Cerebral Shutdown",
        "type": "physical",
        "desc": "The two players who lost Part 1 race to move an object through a maze and power up a neuro-magnetic impulse device to wipe out AINSLEY.",
        "type2": "mental"
      },
      {
        "name": "Data Destruction",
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
      "title": "BB AI",
      "sidebar": "The Twist",
      "text": "Big Brother Artificial Intelligence is taking over the house. AINSLEY, the Artificial Intelligence Network Self Learning Entity, will change the rules of the game as she sees fit."
    },
    {
      "week": 1,
      "after": "start",
      "title": "The AI Arena",
      "sidebar": "AI Arena Twist",
      "text": "Each week the Head of Household nominates three houseguests instead of two. On eviction night the final three nominees compete in the AI Arena, and the winner is safe."
    },
    {
      "week": 7,
      "after": "eviction",
      "title": "Classic Jury",
      "sidebar": "Jury of Seven",
      "text": "The jury will have seven members instead of nine."
    },
    {
      "week": 9,
      "after": "start",
      "title": "JANKIE World",
      "sidebar": "JANKIE World",
      "text": "AINSLEY goes off to see the world and leaves the house with her protégé JANKIE. The houseguests live in the backyard all week, eat only pizza and ice cream, and attend JANKIE's dance parties. The HoH names the nominees in a nomination game, and the runner-up in the Veto competition wins the JANKIE Power of Veto."
    },
    {
      "week": 10,
      "after": "start",
      "title": "Evil AINSLEY",
      "sidebar": "Evil AINSLEY",
      "text": "AINSLEY is back with an evil upgrade. She shuts down JANKIE World, sets Zingbot loose on the houseguests, and before the week is out she will spring a Double Eviction on them."
    }
  ],

  social: {}
});
