/* ==========================================================================
   Big Brother 25 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 25 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb25", {
  castSize: 17,

  prize: "$750,000",
  americasFavorite: {
    "prize": "$50,000"
  },

  cast: [
    { gender: "m", first: "Jag", last: "Bains", photo: "assets/big-brother/seasons/bb25/jag-bains.jpg" },
    { gender: "m", first: "Matt", last: "Klotz", photo: "assets/big-brother/seasons/bb25/matt-klotz.jpg" },
    { gender: "f", first: "Bowie Jane", last: "Ball", photo: "assets/big-brother/seasons/bb25/bowie-jane-ball.jpg" },
    { gender: "f", first: "Felicia", last: "Cannon", photo: "assets/big-brother/seasons/bb25/felicia-cannon.jpg" },
    { gender: "f", first: "Cirie", last: "Fields", photo: "assets/big-brother/seasons/bb25/cirie-fields.jpg", special: "17th Houseguest (secret entry after the Nomination Competitions)" },
    { gender: "f", first: "America", last: "Lopez", photo: "assets/big-brother/seasons/bb25/america-lopez.jpg" },
    { gender: "f", first: "Blue", last: "Kim", photo: "assets/big-brother/seasons/bb25/blue-kim.jpg" },
    { gender: "m", first: "Cory", last: "Wurtenberger", photo: "assets/big-brother/seasons/bb25/cory-wurtenberger.jpg" },
    { gender: "m", first: "Cameron", last: "Hardin", photo: "assets/big-brother/seasons/bb25/cameron-hardin.jpg" },
    { gender: "f", first: "Mecole", last: "Hayes", photo: "assets/big-brother/seasons/bb25/mecole-hayes.jpg" },
    { gender: "m", first: "Jared", last: "Fields", photo: "assets/big-brother/seasons/bb25/jared-fields.jpg" },
    { gender: "f", first: "Izzy", last: "Gleicher", photo: "assets/big-brother/seasons/bb25/izzy-gleicher.jpg" },
    { gender: "m", first: "Red", last: "Utley", photo: "assets/big-brother/seasons/bb25/red-utley.jpg" },
    { gender: "m", first: "Hisam", last: "Goueli", photo: "assets/big-brother/seasons/bb25/hisam-goueli.jpg" },
    { gender: "f", first: "Reilly", last: "Smedley", photo: "assets/big-brother/seasons/bb25/reilly-smedley.jpg" },
    { gender: "f", first: "Kirsten", last: "Elwin", photo: "assets/big-brother/seasons/bb25/kirsten-elwin.jpg" },
    { gender: "m", first: "Luke", last: "Valentine", photo: "assets/big-brother/seasons/bb25/luke-valentine.jpg" }
  ],

  format: {
    "jurySize": 7,
    "finalHohParts": 3,
    "doubleEvictions": [
      7,
      12
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "nomComps": {
      "week": 1,
      "exclude": [
        "Cirie Fields"
      ],
      "genders": [
        "f",
        "m",
        "f",
        "m"
      ],
      "comps": [
        {
          "name": "Kicking Butt",
          "type": "physical",
          "desc": "Humili-verse. Do a set of reps against the clock. The last finisher is nominated.",
          "verse": "Humili-verse"
        },
        {
          "name": "Puzzling Headlines",
          "type": "mental",
          "desc": "Scramble-verse. Pass puzzle pieces through a barrier and solve the puzzle. The last finisher is nominated.",
          "verse": "Scramble-verse"
        },
        {
          "name": "Goo-Pocalypse",
          "type": "mental",
          "desc": "Comic-verse. Watch a sequence of patterns and repeat it. The last finisher is nominated.",
          "verse": "Comic-verse"
        },
        {
          "name": "Hold On Fright",
          "type": "endurance",
          "desc": "Scary-verse. Hang on to a sideways moving wall. The first to fall is nominated.",
          "verse": "Scary-verse",
          "loserText": "{name} is also dragged into the Nether Region for a few hours."
        }
      ],
      "lateTitle": "The 17th Houseguest",
      "lateSidebar": "17th Houseguest",
      "lateText": "After the Nomination Competitions, a surprise 17th houseguest joins the game: Survivor legend Cirie Fields. Her son, Jared Fields, is already in the house."
    },
    "nether": {
      "week": 2,
      "title": "The Nether Region",
      "sidebar": "Nether Region",
      "sidebar2": "Nether Region 2"
    },
    "gifts": {
      "4": {
        "name": "Power of Invincibility",
        "kind": "invincibility",
        "evictions": 2,
        "pick": "americaTop",
        "players": 4,
        "sidebar": "Power of Invincibility",
        "title": "BB Power of Invincibility",
        "comp": {
          "name": "Power Path",
          "type": "physical",
          "desc": "Roll balls down a winding track and try to land them in the holes. America voted for the four players."
        },
        "text": "{name} wins the Power of Invincibility! At either of the next two evictions, {name} can secretly save the evicted houseguest (or themselves) and bring them straight back into the game, or let the power expire."
      }
    },
    "zombies": {
      "week": 7,
      "title": "Big Brother Zombies",
      "sidebar": "BB Zombies",
      "rumble": {
        "name": "Resurrection Rumble",
        "type": "physical",
        "desc": "Three rounds on a giant seesaw, moving balls from one end to the other. The winner decides which zombie plays Do or Die."
      },
      "doOrDie": {
        "name": "Do or Die",
        "type": "physical",
        "desc": "A solo, timed competition: pull two ropes to roll a ball up the board into the zombie's hand. Finish in time and your game is resurrected; fail and the other zombie comes back instead."
      }
    },
    "comicWeek": {
      "week": 11,
      "invisible": true,
      "multiplicity": true,
      "invisibleName": "Power of Invisibility",
      "pov2": {
        "name": "Time to Take Flight",
        "type": "luck",
        "desc": "The first Veto winner hangs in the air for as long as possible. Everyone else guesses how long they'll last, and the closest guess wins the second Power of Veto."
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
        "punishmentText": "Before leaving the Humili-verse Have-Not room, a Have-Not spins a wheel to see how many times the butt-kicking machine gets them.",
        "counts": {
          "1": 4,
          "3": 3,
          "4": 3
        },
        "allWeeks": [
          6
        ],
        "allText": "It's Humili-week! Every houseguest except the Head of Household is a Have-Not, taking turns sleeping in the Have-Not room.",
        "weeks": [
          1,
          3,
          4,
          6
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
        "name": "Crash Course in Comics",
        "type": "mental",
        "desc": "Comic-verse. Find the one correct path across the board and reach the buzzer before time runs out."
      },
      "pov": {
        "name": "Atomic Wedgie",
        "type": "physical",
        "desc": "Humili-verse. Ride a bucking podium to earn time, then race to stack objects on a pedestal before the clock runs out."
      }
    },
    "2": {
      "hoh": {
        "name": "Escape The Nether Region",
        "type": "luck",
        "desc": "Scary-verse. A game of hide and seek: each hiding zone only holds so many houseguests, and anyone caught is out.",
        "type2": "mental"
      },
      "pov": {
        "name": "Twisted Tasks",
        "type": "mental",
        "desc": "Scramble-verse Power of Veto competition."
      }
    },
    "3": {
      "hoh": {
        "name": "Snot-a-Winner",
        "type": "physical",
        "desc": "Humili-verse. Shoot for the highest point value."
      },
      "pov": {
        "name": "Cock-a-Doodle Zoom",
        "type": "physical",
        "desc": "Comic-verse. Crawl through goo to collect items. The winner has to wear a superhero chicken costume for a week."
      }
    },
    "4": {
      "hoh": {
        "name": "Revenge of the Pressure Cooker",
        "type": "endurance",
        "desc": "Scary-verse. Houseguests hold a button inside a box. The last one still holding on wins."
      },
      "pov": {
        "name": "Artifact Stack",
        "type": "physical",
        "desc": "Comic-verse Power of Veto competition."
      }
    },
    "5": {
      "hoh": {
        "name": "BB Odd Couples",
        "type": "mental",
        "desc": "Scramble-verse. Look at a picture, buzz in first and answer correctly to knock out the other players."
      },
      "pov": {
        "name": "Sludge Stackers",
        "type": "physical",
        "desc": "Comic-verse. Use oversized tweezers to stack tiny objects into a tower."
      }
    },
    "6": {
      "hoh": {
        "name": "Name That Toot",
        "type": "mental",
        "desc": "Humili-verse. Watch a performance, then answer questions about it."
      },
      "pov": {
        "name": "Buddy Ball",
        "type": "luck",
        "desc": "Pick, keep or swap prizes, punishments and the Power of Veto.",
        "type2": "mental"
      }
    },
    "7": {
      "hoh": {
        "name": "Attack of the 50 Foot Meatball",
        "type": "endurance",
        "desc": "Comic-verse. Hang on to a moving wall for as long as possible."
      },
      "pov": {
        "name": "Sweaty Scrimmage",
        "type": "physical",
        "desc": "Scramble-verse. Collect a product from a bucket, slide down your lane and fill a container to free a ball."
      }
    },
    "7de": {
      "hoh": {
        "name": "Soul Mates",
        "type": "mental",
        "desc": "Scary-verse. Look at a dating-profile picture, buzz in first and answer correctly."
      },
      "pov": {
        "name": "Monster Kill",
        "type": "physical",
        "desc": "Race over obstacles to grab objects and bring them back to your station."
      }
    },
    "9": {
      "hoh": {
        "name": "We Come in Pieces",
        "type": "mental",
        "desc": "Comic-verse. Pass puzzle pieces through a barrier and complete the puzzle on the other side in the fastest time."
      },
      "pov": {
        "name": "BB Exorcism",
        "type": "mental",
        "desc": "Scary-verse. Search the dark house for the objects that complete the mission.",
        "type2": "physical"
      }
    },
    "10": {
      "hoh": {
        "name": "Humili-Gram",
        "type": "mental",
        "desc": "Humili-verse. Watch a set of video clips, then answer questions about them."
      },
      "pov": {
        "name": "OTEV the Zinging Robot",
        "type": "mental",
        "desc": "Scramble-verse. Listen to OTEV's riddle, find the answer in the yard and get back. The last one back each round is out."
      }
    },
    "11": {
      "hoh": {
        "name": "BB Comics",
        "type": "mental",
        "desc": "Comic-verse. Look through a window at a series of comics and recreate them below."
      },
      "pov": {
        "name": "Superhero Training Academy",
        "type": "endurance",
        "desc": "Hold on to a rope while your disc spins and an arm tries to knock you off. The last one standing wins the first Power of Veto."
      }
    },
    "12": {
      "hoh": {
        "name": "Johnny Mac: Demented Dentist",
        "type": "mental",
        "desc": "Scary-verse. Read the clues and match each houseguest to the right stand."
      },
      "pov": {
        "name": "Embarrassing Expedition",
        "type": "mental",
        "desc": "Humili-verse. Put the photos in the order they happened in the fastest time."
      }
    },
    "12de": {
      "hoh": {
        "name": "Triple Feature",
        "type": "mental",
        "desc": "Scramble-verse. Look at a set of movie posters and pick the right one from the clues."
      },
      "pov": {
        "name": "Drive-In Drop",
        "type": "physical",
        "desc": "Aim balls down a tube before time runs out."
      }
    },
    "F5": {
      "hoh": {
        "name": "Superhero Smackdown",
        "type": "physical",
        "desc": "Comic-verse. Roll balls across a platform and knock them into place in the fastest time."
      },
      "pov": {
        "name": "Swamp Slasher",
        "type": "physical",
        "desc": "Scary-verse. Stack items on a small podium, then race back to stack more without the tower falling."
      }
    },
    "F4": {
      "hoh": {
        "name": "Chenbot Volume #1",
        "type": "mental",
        "desc": "Comic-verse. Watch a performance by the Chenbot, then answer questions about it."
      },
      "pov": {
        "name": "Scrambled Timeline",
        "type": "mental",
        "desc": "Scramble-verse. Work out on which day each event of the season happened."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "When Universes Collide",
        "type": "endurance",
        "desc": "All multiverses. Swing back and forth on a disc and hang on to your rope. The last one hanging on wins Part 1."
      },
      {
        "name": "Multiverse Mix-Up",
        "type": "mental",
        "desc": "The two players who lost Part 1 put the season's competitions in the order they happened."
      },
      {
        "name": "Jury Verse",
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
      "title": "The BB Multiverse",
      "sidebar": "The Twist",
      "text": "Danielle Reyes, Britney Haynes and Frankie Grande broke into the Big Brother house with a time laser and accidentally cracked open the BB Multiverse. Four universes (the Scramble-verse, the Humili-verse, the Comic-verse and the Scary-verse) can twist the game at any time. On premiere night the houseguests compete to avoid being nominated before any HoH is crowned."
    },
    {
      "week": 2,
      "after": "start",
      "title": "The Nether Region",
      "sidebar": "Nether Region Twist",
      "text": "The houseguests will send each other into the Nether Region this week. The runner-up in the HoH competition sends someone in, and that houseguest is safe. Later, they have to send someone else in, who can't be picked to play for the Veto."
    },
    {
      "week": 3,
      "after": "hoh",
      "title": "Snot-a-Winner",
      "sidebar": "Snotted",
      "feature": "hoh",
      "text": "Humili-verse punishment: for 24 hours, {hoh} gets snotted at random times and has to pick another houseguest to take it with them every time."
    },
    {
      "week": 3,
      "after": "pov",
      "title": "Cock-a-Doodle Zoom",
      "sidebar": "Chicken Costume",
      "feature": "pov",
      "text": "Comic-verse punishment: {pov} has to wear a superhero chicken costume for a week."
    },
    {
      "week": 4,
      "after": "start",
      "title": "BB Power of Invincibility",
      "sidebar": "Invincibility Vote",
      "text": "America votes for a Comic-verse superpower. The four houseguests with the most votes will play a secret competition for the Power of Invincibility."
    },
    {
      "week": 6,
      "after": "start",
      "title": "Humili-week",
      "sidebar": "Humili-week",
      "text": "Week 6 is Humili-week. Everyone except the new HoH is a Have-Not, the houseguests have to announce every trip to the bathroom, and at the nomination ceremony the HoH names who is safe by hitting them in the face with a pie."
    },
    {
      "week": 7,
      "after": "start",
      "title": "Scary Week",
      "sidebar": "Scary Week",
      "text": "The jury is going old school: it will have seven members instead of nine. Scary Week ends with a Double Eviction, and the two houseguests evicted that night are in for a scare."
    },
    {
      "week": 11,
      "after": "start",
      "title": "BB Comic-Week",
      "sidebar": "Comic-Week",
      "text": "BB Comic-Week unleashes superpowers all week long: the Power of Invisibility (the HoH is secret) and the Power of Multiplicity (two Powers of Veto)."
    }
  ],

  social: {
    "relationships": {
      "Cirie Fields|Jared Fields": 6
    }
  }
});
