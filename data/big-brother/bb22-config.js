/* ==========================================================================
   Big Brother 22 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 22 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb22", {
  castSize: 16,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000"
  },

  cast: [
    { gender: "m", first: "Cody", last: "Calafiore", photo: "assets/big-brother/seasons/bb22/cody-calafiore.jpg", special: "All-Star (Big Brother 16)" },
    { gender: "m", first: "Enzo", last: "Palumbo", photo: "assets/big-brother/seasons/bb22/enzo-palumbo.jpg", special: "All-Star (Big Brother 12)" },
    { gender: "f", first: "Nicole", last: "Franzel", photo: "assets/big-brother/seasons/bb22/nicole-franzel.jpg", special: "All-Star (Big Brother 16 & 18)" },
    { gender: "f", first: "Christmas", last: "Abbott", photo: "assets/big-brother/seasons/bb22/christmas-abbott.jpg", special: "All-Star (Big Brother 19)" },
    { gender: "m", first: "Memphis", last: "Garrett", photo: "assets/big-brother/seasons/bb22/memphis-garrett.jpg", special: "All-Star (Big Brother 10)" },
    { gender: "m", first: "Tyler", last: "Crispen", photo: "assets/big-brother/seasons/bb22/tyler-crispen.jpg", special: "All-Star (Big Brother 20)" },
    { gender: "f", first: "Dani", last: "Briones", photo: "assets/big-brother/seasons/bb22/dani-briones.jpg", special: "All-Star (Big Brother 8 & 13)" },
    { gender: "m", first: "David", last: "Alexander", photo: "assets/big-brother/seasons/bb22/david-alexander.jpg", special: "All-Star (Big Brother 21)" },
    { gender: "m", first: "Kevin", last: "Campbell", photo: "assets/big-brother/seasons/bb22/kevin-campbell.jpg", special: "All-Star (Big Brother 11)" },
    { gender: "f", first: "Da'Vonne", last: "Rogers", photo: "assets/big-brother/seasons/bb22/davonne-rogers.jpg", special: "All-Star (Big Brother 17 & 18)" },
    { gender: "m", first: "Ian", last: "Terry", photo: "assets/big-brother/seasons/bb22/ian-terry.jpg", special: "All-Star (Big Brother 14)" },
    { gender: "f", first: "Bayleigh", last: "Dayton", photo: "assets/big-brother/seasons/bb22/bayleigh-dayton.jpg", special: "All-Star (Big Brother 20)" },
    { gender: "m", first: "Kaysar", last: "Ridha", photo: "assets/big-brother/seasons/bb22/kaysar-ridha.jpg", special: "All-Star (Big Brother 6 & 7)" },
    { gender: "f", first: "Janelle", last: "Pierzina", photo: "assets/big-brother/seasons/bb22/janelle-pierzina.jpg", special: "All-Star (Big Brother 6, 7 & 14)" },
    { gender: "f", first: "Nicole", last: "Anthony", photo: "assets/big-brother/seasons/bb22/nicole-anthony.jpg", special: "All-Star (Big Brother 21)" },
    { gender: "f", first: "Keesha", last: "Smith", photo: "assets/big-brother/seasons/bb22/keesha-smith.jpg", special: "All-Star (Big Brother 10)" }
  ],

  format: {
    "jurySize": 9,
    "finalHohParts": 3,
    "tripleEvictions": [
      8
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "safetySuite": {
      "weeks": [
        1,
        2,
        3
      ]
    },
    "gifts": {
      "5": [
        {
          "name": "Disruptor",
          "kind": "selfSave",
          "anyNominee": true,
          "weeks": 3,
          "pick": "comp",
          "sidebar": "BB Basement",
          "title": "BB Basement: Disruptor",
          "comp": {
            "name": "The Basement of Power",
            "type": "physical",
            "desc": "Players search a dark basement for power icons and match them to podiums. Each match wins a hidden power.",
            "type2": "mental"
          },
          "text": "{name} wins the Disruptor in the BB Basement. After any of the next three nomination ceremonies, {name} can secretly save a nominee, and the HoH names a replacement. Unless {name} saves themselves, {name} stays vulnerable."
        },
        {
          "name": "Replay",
          "kind": "replay",
          "untilWeek": 8,
          "pick": "nextPlace",
          "sidebar": "Replay",
          "title": "BB Basement: Replay",
          "text": "{name} also wins in the BB Basement and takes the Replay: in one of the next three HoH competitions, {name} can let the outgoing Head of Household play."
        },
        {
          "name": "Blocker",
          "kind": "blocker",
          "untilWeek": 7,
          "pick": "nextPlace",
          "sidebar": "Blocker",
          "title": "BB Basement: Blocker",
          "text": "{name} also wins in the BB Basement and takes the Blocker: at one of the next three Veto meetings, after the Veto is used, {name} can block themselves or someone else from being named the replacement nominee."
        }
      ]
    },
    "haveNots": {
      "weekly": {
        "method": "outgoingPick",
        "count": 4,
        "label": "Have-Not",
        "sidebar": "Have-Nots",
        "title": "Have-Nots",
        "untilFinal": 6,
        "punishmentText": "The Have-Nots eat slop, take cold showers and sleep in the Have-Not room for the week.",
        "compWeeks": [
          6
        ],
        "compName": "Have-Not Competition",
        "desc": "The houseguests compete, and the losers become the Have-Nots for the week.",
        "weeks": [
          1,
          2,
          3,
          4,
          6,
          7,
          8,
          9,
          10,
          11,
          12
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
        "name": "Star Steppin'",
        "type": "physical",
        "desc": "Move-in groups race a ball through a maze to find items, then the fastest runners cross unsteady pedestals in a timed final."
      },
      "pov": {
        "name": "It's Bananas",
        "type": "physical",
        "desc": "Players rock on a giant banana to earn time, then stack fruit cutouts. The best stack wins."
      },
      "safety": {
        "name": "Don't Miss A Beat",
        "type": "mental",
        "desc": "Players rebuild a song remix by pressing seven buttons in the right order. The fastest wins safety and gives a +1 safety.",
        "type2": "physical"
      }
    },
    "2": {
      "hoh": {
        "name": "Big Brother Watch Party",
        "type": "mental",
        "desc": "True-or-false questions in a watch-party skit."
      },
      "pov": {
        "name": "All-Starry Night",
        "type": "endurance",
        "desc": "Players hold a ball steady on a slanted surface. The last to let it fall wins."
      },
      "safety": {
        "name": "Gettin' Tipsy",
        "type": "physical",
        "desc": "Players set drinks on colored tables so the tables balance. The fastest wins safety and gives a +1 safety."
      }
    },
    "3": {
      "hoh": {
        "name": "Mug Shots",
        "type": "physical",
        "desc": "Players push mugs toward targets. The most points in the fastest time wins."
      },
      "pov": {
        "name": "Cupcake Clash",
        "type": "mental",
        "desc": "A head-to-head bracket: players sort cupcakes in a Tower of Hanoi pattern.",
        "type2": "physical"
      },
      "safety": {
        "name": "Stealing Safety",
        "type": "physical",
        "desc": "Players move a large ball past lasers and back to the start without setting off the alarm. The fastest wins safety and gives a +1 safety."
      }
    },
    "4": {
      "hoh": {
        "name": "Carnival Quick Shot",
        "type": "physical",
        "desc": "Players race to sink three balls into holes. The top finishers in each group play a final round, and the first to finish wins."
      },
      "pov": {
        "name": "Face the Puppetmaster",
        "type": "endurance",
        "desc": "Players hold on to ropes tied to their limbs while the ropes are pulled. The last one holding on wins."
      }
    },
    "5": {
      "hoh": {
        "name": "Filter Face-Off",
        "type": "mental",
        "desc": "Head to head, players compare how many photos are in categories on the Memory Wall. A wrong answer eliminates you."
      },
      "pov": {
        "name": "Mathcathalon",
        "type": "mental",
        "desc": "Players hold two buttons and let go depending on whether each equation equals 13. The last one left wins.",
        "type2": "endurance"
      }
    },
    "6": {
      "hoh": {
        "name": "Power Trip",
        "type": "endurance",
        "desc": "Players hold on to a billboard. The last one standing wins."
      },
      "pov": {
        "name": "Microbrews",
        "type": "physical",
        "desc": "Players use tweezers to stack 15 tiny beer cans into a five-level pyramid. The first to finish wins."
      }
    },
    "7": {
      "hoh": {
        "name": "Hydrant Hustle",
        "type": "physical",
        "desc": "Players collect puzzle pieces and build a fire hydrant. The first to finish wins.",
        "type2": "mental"
      },
      "pov": {
        "name": "Tiger Zing",
        "type": "physical",
        "desc": "Players navigate a maze to find alien tigers and put them in cages. The fastest wins."
      }
    },
    "8": {
      "hoh": {
        "name": "Going for the Green",
        "type": "physical",
        "desc": "Players putt for points. The lowest score on one side splits $10,000, and the lowest on the other side wins HoH."
      },
      "pov": {
        "name": "OTEV the Psychedelic Salamander",
        "type": "mental",
        "desc": "Players dig through a pile of clothes for the shirt with the right evicted houseguests' names. The last to find it each round is eliminated.",
        "type2": "physical"
      }
    },
    "8de": {
      "hoh": {
        "name": "It's All About Will",
        "type": "mental",
        "desc": "True-or-false questions narrated by Will Kirby. A wrong answer eliminates you."
      },
      "pov": {
        "name": "Ice in Your Veins",
        "type": "physical",
        "desc": "Players cross a balance beam turning an ice puzzle into a fire picture. Falling off eliminates you.",
        "type2": "mental"
      }
    },
    "8te": {
      "hoh": {
        "name": "It's All About You",
        "type": "mental",
        "desc": "True-or-false questions about the previous competition. A wrong answer eliminates you."
      },
      "pov": {
        "name": "Feet to the Fire",
        "type": "physical",
        "desc": "Players carry puzzle pieces one at a time across a balance beam to build a fire picture. Falling off eliminates you.",
        "type2": "mental"
      }
    },
    "9": {
      "hoh": {
        "name": "Namaste Off the Block",
        "type": "endurance",
        "desc": "Players hold three buttons while doing yoga poses; letting go speeds up the clock. The lowest time wins."
      },
      "pov": {
        "name": "Snapshot Shuffle",
        "type": "mental",
        "desc": "Players collect six photos of evicted houseguests at a baseball game and put them in order. The fastest wins.",
        "type2": "physical"
      }
    },
    "10": {
      "hoh": {
        "name": "Stashing Pumpkins",
        "type": "physical",
        "desc": "Players carry pumpkins across a teeter-totter in a basket; dropping one means starting over."
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": "Players zip-line past comic covers, then recreate them while ignoring decoys. The fastest wins.",
        "type2": "physical"
      }
    },
    "F4": {
      "hoh": {
        "name": "Knight Moves",
        "type": "mental",
        "desc": "A chess-style game: players move in knight patterns, and anyone without a legal move is eliminated."
      },
      "pov": {
        "name": "The Fast and the Furriest",
        "type": "mental",
        "desc": "Players run in a hamster wheel while answering questions. Three strikes eliminate you.",
        "type2": "endurance"
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "BB Scary Go Round",
        "type": "endurance",
        "desc": "The final three balance on swinging disks under slime and rain. The winner goes straight to Part 3."
      },
      {
        "name": "Camera Hogs",
        "type": "physical",
        "desc": "The two players who lost Part 1 take three clean photos with cutouts of evicted houseguests while avoiding pigs.",
        "type2": "mental"
      },
      {
        "name": "Vinyl Exam",
        "type": "mental",
        "desc": "The finalists spot the false statement in jury videos. The first to eight points wins the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "All-Stars",
      "sidebar": "The Twist",
      "text": "Sixteen All-Stars are back to play again. For the first three weeks, the Safety Suite gives one houseguest, and a +1 of their choosing, safety for the week."
    },
    {
      "week": 8,
      "after": "eviction",
      "title": "Triple Eviction",
      "sidebar": "Triple Eviction",
      "text": "It's a Triple Eviction! Two more houseguests will leave tonight."
    }
  ],

  social: {}
});
