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
        "desc": "A multi-part challenge that ends with a puzzle. The Backstage Boss and the backstage houseguests sit out."
      },
      "pov": {
        "name": "Ren Fest",
        "type": "physical",
        "desc": "Houseguests collect rings from artificial horses."
      }
    },
    "2": {
      "hoh": {
        "name": "BB Pie Eating Contest",
        "type": "mental",
        "desc": "Answer true or false by searching a pie with your mouth for the right answer."
      },
      "pov": {
        "name": "Mermaid Fest",
        "type": "physical",
        "desc": "Houseguests push pearls into holes."
      }
    },
    "3": {
      "hoh": {
        "name": "Get Lit",
        "type": "physical",
        "desc": "A musical-chairs contest: be the first to press a lit button."
      },
      "pov": {
        "name": "Woodstack",
        "type": "mental",
        "desc": "A Co-Power of Veto: sets of Festie Besties build a puzzle on a pole, and the winning set shares the Veto."
      }
    },
    "4": {
      "hoh": {
        "name": "The Invitation",
        "type": "mental",
        "desc": "Search envelopes for the right invitation, then play table shuffleboard with glasses of fake blood."
      },
      "pov": {
        "name": "Trippy Watch Party",
        "type": "mental",
        "desc": ""
      }
    },
    "5": {
      "hoh": {
        "name": "Mind Your Step",
        "type": "physical",
        "desc": "A balance-beam course."
      },
      "pov": {
        "name": "Get My Sauce",
        "type": "physical",
        "desc": ""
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
        "desc": "An elimination challenge where houseguests score balls."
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
          "desc": "Big BroChella's Power of Veto competition."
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
        "desc": "Stack 21 mini energy drinks."
      },
      "pov": {
        "name": "BB Rom Com Fest",
        "type": "physical",
        "desc": "Fill a container with wine while sliding."
      }
    },
    "9": {
      "hoh": {
        "name": "Burner Bot",
        "type": "physical",
        "desc": "Carry puzzle pieces across the yard."
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": ""
      }
    },
    "9de": {
      "hoh": {
        "name": "Laser Focus",
        "type": "mental",
        "desc": "A color-sequence memory game."
      },
      "pov": {
        "name": "Amp it Up",
        "type": "physical",
        "desc": "Untangle a cable and plug it into an amp."
      }
    },
    "10": {
      "hoh": {
        "name": "Horror Fest Lockdown",
        "type": "physical",
        "desc": "Block six doors in the dark."
      },
      "pov": {
        "name": "Snooze Fest",
        "type": "mental",
        "desc": "Assemble a cuckoo clock."
      }
    },
    "F4": {
      "hoh": {
        "name": "Fashion Fest",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Math Fest",
        "type": "mental",
        "desc": "Work out the dates of events from photos and add up the days."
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
        "desc": "The two players who lost Part 1 face off."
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
