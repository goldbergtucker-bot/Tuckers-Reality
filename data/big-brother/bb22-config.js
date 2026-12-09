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
      "5": {
        "name": "Disruptor",
        "kind": "selfSave",
        "weeks": 3,
        "pick": "comp",
        "sidebar": "BB Basement",
        "title": "BB Basement",
        "comp": {
          "name": "The Basement of Power",
          "type": "physical",
          "desc": "Houseguests compete in the BB Basement for one of three powers."
        },
        "text": "{name} wins the Disruptor in the BB Basement. For the next three weeks, {name} can use it to come off the block once."
      }
    },
    "haveNots": {
      "weekly": {
        "compName": "Have-Not Competition",
        "label": "Have-Not",
        "punishment": "Have-Nots, eating slop, taking cold showers and sleeping on uncomfortable beds,",
        "sidebar": "Have-Nots",
        "title": "Have-Nots",
        "count": 3,
        "untilFinal": 6,
        "desc": "The houseguests compete for food. The losers become Have-Nots for the week."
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
        "desc": "A race across unsteady pedestals."
      },
      "pov": {
        "name": "It's Bananas",
        "type": "physical",
        "desc": "Stack the bananas."
      },
      "safety": {
        "name": "Don't Miss A Beat",
        "type": "physical",
        "desc": "Houseguests who scan their VIP Pass compete for the Safety Suite. The winner is safe and picks a +1 who is also safe, but takes a punishment."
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
        "type": "physical",
        "desc": "Balance a ball on a slanted surface."
      },
      "safety": {
        "name": "Gettin' Tipsy",
        "type": "physical",
        "desc": "Houseguests who scan their VIP Pass compete for the Safety Suite. The winner is safe and picks a +1 who is also safe, but takes a punishment."
      }
    },
    "3": {
      "hoh": {
        "name": "Mug Shots",
        "type": "physical",
        "desc": "Push mugs onto the targets."
      },
      "pov": {
        "name": "Cupcake Clash",
        "type": "mental",
        "desc": "A Tower of Hanoi made of cupcakes."
      },
      "safety": {
        "name": "Stealing Safety",
        "type": "physical",
        "desc": "Houseguests who scan their VIP Pass compete for the Safety Suite. The winner is safe and picks a +1 who is also safe, but takes a punishment."
      }
    },
    "4": {
      "hoh": {
        "name": "Carnival Quick Shot",
        "type": "physical",
        "desc": "Sink three balls, then win the final round."
      },
      "pov": {
        "name": "Face the Puppetmaster",
        "type": "physical",
        "desc": "Pull the ropes."
      }
    },
    "5": {
      "hoh": {
        "name": "Filter Face-Off",
        "type": "mental",
        "desc": "Questions about photo categories."
      },
      "pov": {
        "name": "Mathcathalon",
        "type": "mental",
        "desc": ""
      }
    },
    "6": {
      "hoh": {
        "name": "Power Trip",
        "type": "endurance",
        "desc": "Hang on to the billboard. The first three to fall become Have-Nots."
      },
      "pov": {
        "name": "Microbrews",
        "type": "physical",
        "desc": "Stack micro beer cans."
      }
    },
    "7": {
      "hoh": {
        "name": "Hydrant Hustle",
        "type": "mental",
        "desc": "A puzzle race."
      },
      "pov": {
        "name": "Tiger Zing",
        "type": "physical",
        "desc": "A maze with cages."
      }
    },
    "8": {
      "hoh": {
        "name": "Going for the Green",
        "type": "physical",
        "desc": "A putting competition."
      },
      "pov": {
        "name": "OTEV the Psychedelic Salamander",
        "type": "mental",
        "desc": ""
      }
    },
    "8de": {
      "hoh": {
        "name": "It's All About Will",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Ice in Your Veins",
        "type": "physical",
        "desc": ""
      }
    },
    "8te": {
      "hoh": {
        "name": "It's All About You",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Feet to the Fire",
        "type": "physical",
        "desc": ""
      }
    },
    "9": {
      "hoh": {
        "name": "Namaste Off the Block",
        "type": "endurance",
        "desc": "Yoga poses while holding buttons."
      },
      "pov": {
        "name": "Snapshot Shuffle",
        "type": "mental",
        "desc": ""
      }
    },
    "10": {
      "hoh": {
        "name": "Stashing Pumpkins",
        "type": "physical",
        "desc": "A teeter-totter race."
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": ""
      }
    },
    "F4": {
      "hoh": {
        "name": "Knight Moves",
        "type": "mental",
        "desc": "A chess-style strategy game."
      },
      "pov": {
        "name": "The Fast and the Furriest",
        "type": "physical",
        "desc": "A hamster wheel race."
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
        "type": "mental",
        "desc": "The two players who lost Part 1 recreate photos with the evicted houseguests while avoiding the pigs. The fastest time wins."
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
