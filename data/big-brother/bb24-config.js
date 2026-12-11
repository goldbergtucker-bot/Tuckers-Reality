/* ==========================================================================
   Big Brother 24 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 24 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb24", {
  castSize: 16,

  prize: "$750,000",
  americasFavorite: {
    "prize": "$50,000"
  },

  cast: [
    { gender: "f", first: "Alyssa", last: "Snider", photo: "assets/big-brother/seasons/bb24/alyssa-snider.jpg" },
    { gender: "f", first: "Ameerah", last: "Jones", photo: "assets/big-brother/seasons/bb24/ameerah-jones.jpg" },
    { gender: "f", first: "Brittany", last: "Hoopes", photo: "assets/big-brother/seasons/bb24/brittany-hoopes.jpg" },
    { gender: "m", first: "Daniel", last: "Durston", photo: "assets/big-brother/seasons/bb24/daniel-durston.jpg" },
    { gender: "f", first: "Indy", last: "Santos", photo: "assets/big-brother/seasons/bb24/indy-santos.jpg" },
    { gender: "f", first: "Jasmine", last: "Davis", photo: "assets/big-brother/seasons/bb24/jasmine-davis.jpg" },
    { gender: "m", first: "Joseph", last: "Abdin", photo: "assets/big-brother/seasons/bb24/joseph-abdin.jpg" },
    { gender: "m", first: "Kyle", last: "Capener", photo: "assets/big-brother/seasons/bb24/kyle-capener.jpg" },
    { gender: "m", first: "Michael", last: "Bruner", photo: "assets/big-brother/seasons/bb24/michael-bruner.jpg" },
    { gender: "m", first: "Monte", last: "Taylor", photo: "assets/big-brother/seasons/bb24/monte-taylor.jpg" },
    { gender: "f", first: "Nicole", last: "Layog", photo: "assets/big-brother/seasons/bb24/nicole-layog.jpg" },
    { gender: "f", first: "Paloma", last: "Aguilar", photo: "assets/big-brother/seasons/bb24/paloma-aguilar.jpg" },
    { gender: "m", first: "Joe", last: "Pucciarelli", nick: "Pooch", photo: "assets/big-brother/seasons/bb24/joe-pucciarelli.jpg" },
    { gender: "f", first: "Taylor", last: "Hale", photo: "assets/big-brother/seasons/bb24/taylor-hale.jpg" },
    { gender: "m", first: "Terrance", last: "Higgins", photo: "assets/big-brother/seasons/bb24/terrance-higgins.jpg" },
    { gender: "m", first: "Matt", last: "Turner", nick: "Turner", photo: "assets/big-brother/seasons/bb24/matt-turner.jpg" }
  ],

  format: {
    "jurySize": 9,
    "finalHohParts": 3,
    "doubleEvictions": [
      9
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "backstage": {
      "week": 1,
      "count": 3,
      "comp": {
        "name": "Hit The Road",
        "type": "physical",
        "desc": "The houseguest evicted by the house vote faces one of the two backstage houseguests who weren't given immunity. The loser is that night's evictee."
      }
    },
    "besties": {
      "weeks": [
        3,
        4,
        5
      ],
      "title": "Festie Besties",
      "sidebar": "Festie Besties",
      "pairs": [
        [
          "Alyssa Snider",
          "Indy Santos"
        ],
        [
          "Brittany Hoopes",
          "Michael Bruner"
        ],
        [
          "Daniel Durston",
          "Kyle Capener"
        ],
        [
          "Jasmine Davis",
          "Matt Turner"
        ],
        [
          "Joseph Abdin",
          "Monte Taylor"
        ],
        [
          "Nicole Layog",
          "Taylor Hale"
        ],
        [
          "Ameerah Jones",
          "Terrance Higgins"
        ]
      ],
      "text": "The houseguests are paired into Festie Besties. The HoH's set is safe, and the HoH nominates a whole set. Three sets play for the Veto, and using it on one member saves the whole set. When a Bestie is evicted, the one left behind joins another set."
    },
    "splitHouse": {
      "week": 7,
      "names": [
        "Big BroChella",
        "Dyre Fest"
      ],
      "title": "Split House",
      "sidebar": "Split House",
      "text": "The house is split in two! The two HoHs draft five-person groups schoolyard-style. Big BroChella lives inside and Dyre Fest lives outside, with no contact. Each house has its own nominations, Veto and eviction.",
      "endText": "Both houses have evicted a houseguest. The Split House twist is over, and the houseguests are back together."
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
        "name": "Drumming for Power",
        "type": "mental",
        "desc": "Three groups each play a different ticket challenge (counting numbers, placing jewelry and holding on to shirts). The three group winners then race to finish a puzzle, and the first to finish becomes Head of Household.",
        "type2": "physical"
      },
      "pov": {
        "name": "Ren Fest",
        "type": "physical",
        "desc": "How this competition was played is not documented in the sources reviewed."
      }
    },
    "2": {
      "hoh": {
        "name": "The BB Pie Fest",
        "type": "mental",
        "desc": "Played in two parts. First, pairs race an obstacle course out of the backstage area, and the first seven to finish move on. Then players search pies with only their mouths for \"T\" or \"F\" answers to questions; the first correct answer each round moves on.",
        "type2": "physical"
      },
      "pov": {
        "name": "Mermaid Fest",
        "type": "physical",
        "desc": "Players use their heads to push pearls up ramps into the holes of a bowling lane. The first to fill all three holes wins."
      }
    },
    "3": {
      "hoh": {
        "name": "Get Lit",
        "type": "physical",
        "desc": "A musical-chairs game: players hold buttons until the music stops, then race to sit in a chair. Letting go early or sitting last eliminates you."
      },
      "pov": {
        "name": "Woodstack",
        "type": "physical",
        "desc": "A Co-Power of Veto for the Festie Bestie groups: one partner runs for puzzle pieces while the other is lifted up a pole to build the puzzle on top. The first group to finish shares the Veto.",
        "type2": "mental"
      }
    },
    "4": {
      "hoh": {
        "name": "The Invitation",
        "type": "physical",
        "desc": "Played in two parts. First, players search 1,500 falling envelopes for invitations, and the first eight to find one move on. Then they play table shuffleboard with glasses of fake blood, and the most points wins."
      },
      "pov": {
        "name": "Trippy Watch Party",
        "type": "mental",
        "desc": "A Co-Power of Veto: one bestie watches a story while the other eats a messy dish, then answers questions about it. The winning group shares the Veto."
      }
    },
    "5": {
      "hoh": {
        "name": "Mind Your Step",
        "type": "physical",
        "desc": "Players run a balance-beam obstacle course. The fastest finish wins."
      },
      "pov": {
        "name": "OTEV the Singing Stageroach",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed.",
        "type2": "physical"
      }
    },
    "6": {
      "hoh": {
        "name": "Conspiracy Fest",
        "type": "endurance",
        "desc": "Houseguests hold on to a wall. The last one hanging on wins."
      },
      "pov": {
        "name": "Punkaroo",
        "type": "physical",
        "desc": "Players score points with a ball. The lowest score each round is eliminated."
      }
    },
    "7": {
      "hoh": {
        "name": "Do You See The VIP?",
        "type": "physical",
        "desc": "First place becomes Head of Household of Big BroChella, inside the house. Second place becomes Head of Household of Dyre Fest, outside the house."
      },
      "pov": [
        {
          "name": "One, Two, Three, VIP",
          "type": "mental",
          "desc": "A variation of \"Stay or Fold\" played inside the house: players estimate answers and choose each round to stay in or fold."
        },
        {
          "name": "Lunch Is Served",
          "type": "physical",
          "desc": "Dyre Fest's Power of Veto competition: move 50 styrofoam containers."
        }
      ]
    },
    "8": {
      "hoh": {
        "name": "Carni-Small",
        "type": "physical",
        "desc": "Players stack 21 mini energy drinks in a set order. The fastest finish wins."
      },
      "pov": {
        "name": "Pride Slide",
        "type": "physical",
        "desc": "Players slide across a slippery slope to fill a large container with wine. The first to fill it wins."
      }
    },
    "9": {
      "hoh": {
        "name": "Burning Bot",
        "type": "physical",
        "desc": "Players carry puzzle pieces across the yard and assemble them on a platform. The first to finish wins.",
        "type2": "mental"
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": "Players zip-line past comic covers, then recreate them while ignoring decoys. The fastest wins.",
        "type2": "physical"
      }
    },
    "9de": {
      "hoh": {
        "name": "Laser Focus",
        "type": "mental",
        "desc": "Players memorize and repeat sequences of colors. The best performer wins."
      },
      "pov": {
        "name": "Amp It Up",
        "type": "physical",
        "desc": "Players untangle their cables by climbing through a turntable and plug them into an amp. The first to plug in wins."
      }
    },
    "10": {
      "hoh": {
        "name": "Horror Fest Lockdown",
        "type": "physical",
        "desc": "In complete darkness, players block six doors. The fastest time wins."
      },
      "pov": {
        "name": "Snooze Fest",
        "type": "mental",
        "desc": "Players assemble 27 gears to make a cuckoo clock work. The fastest finish wins.",
        "type2": "physical"
      }
    },
    "F4": {
      "hoh": {
        "name": "Fashion Fest",
        "type": "mental",
        "desc": "How this competition was played is not documented in the sources reviewed."
      },
      "pov": {
        "name": "Mathletes",
        "type": "mental",
        "desc": "Players work out the dates of events from photos and add them up. The highest correct total wins."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Wiener-Palooza",
        "type": "endurance",
        "desc": "An endurance competition. The last houseguest standing wins Part 1."
      },
      {
        "name": "Festival Lineup",
        "type": "mental",
        "desc": "The two players who lost Part 1 face off head to head. The full format is not documented in the sources reviewed."
      },
      {
        "name": "Jury Fest",
        "type": "mental",
        "desc": "A live question round about the jurors. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "Welcome to BB Fest",
      "sidebar": "The Twist",
      "text": "Big Brother 24 is a festival. On move-in day, one houseguest draws the golden ticket to become the Backstage Boss and sends three others backstage."
    }
  ],

  social: {}
});
