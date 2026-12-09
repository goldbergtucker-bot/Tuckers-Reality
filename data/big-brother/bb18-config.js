/* ==========================================================================
   Big Brother 18 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 18 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb18", {
  castSize: 16,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000"
  },

  cast: [
    { gender: "f", first: "Nicole", last: "Franzel", photo: "assets/big-brother/seasons/bb18/nicole-franzel.jpg", special: "Returning Houseguest (Big Brother 16)" },
    { gender: "m", first: "James", last: "Huling", photo: "assets/big-brother/seasons/bb18/james-huling.jpg", special: "Returning Houseguest (Big Brother 17)" },
    { gender: "f", first: "Da'Vonne", last: "Rogers", photo: "assets/big-brother/seasons/bb18/davonne-rogers.jpg", special: "Returning Houseguest (Big Brother 17)" },
    { gender: "m", first: "Frank", last: "Eudy", photo: "assets/big-brother/seasons/bb18/frank-eudy.jpg", special: "Returning Houseguest (Big Brother 14)" },
    { gender: "m", first: "Paul", last: "Abrahamian", photo: "assets/big-brother/seasons/bb18/paul-abrahamian.jpg" },
    { gender: "m", first: "Corey", last: "Brooks", photo: "assets/big-brother/seasons/bb18/corey-brooks.jpg" },
    { gender: "m", first: "Victor", last: "Arroyo", photo: "assets/big-brother/seasons/bb18/victor-arroyo.jpg" },
    { gender: "f", first: "Natalie", last: "Negrotti", photo: "assets/big-brother/seasons/bb18/natalie-negrotti.jpg" },
    { gender: "f", first: "Michelle", last: "Meyer", photo: "assets/big-brother/seasons/bb18/michelle-meyer.jpg" },
    { gender: "m", first: "Paulie", last: "Calafiore", photo: "assets/big-brother/seasons/bb18/paulie-calafiore.jpg" },
    { gender: "f", first: "Bridgette", last: "Dunning", photo: "assets/big-brother/seasons/bb18/bridgette-dunning.jpg" },
    { gender: "f", first: "Zakiyah", last: "Everette", photo: "assets/big-brother/seasons/bb18/zakiyah-everette.jpg" },
    { gender: "f", first: "Tiffany", last: "Rousso", photo: "assets/big-brother/seasons/bb18/tiffany-rousso.jpg" },
    { gender: "f", first: "Bronte", last: "D'Acquisto", photo: "assets/big-brother/seasons/bb18/bronte-dacquisto.jpg" },
    { gender: "m", first: "Jozea", last: "Flores", photo: "assets/big-brother/seasons/bb18/jozea-flores.jpg" },
    { gender: "m", first: "Glenn", last: "Garcia", photo: "assets/big-brother/seasons/bb18/glenn-garcia.jpg" }
  ],

  format: {
    "jurySize": 9,
    "finalHohParts": 3,
    "doubleEvictions": [
      7,
      12
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "teams": {
      "weeks": 4,
      "title": "The Teams",
      "sidebar": "The Teams",
      "fixed": [
        {
          "name": "Category 4",
          "members": [
            "Bridgette Dunning",
            "Frank Eudy",
            "Michelle Meyer",
            "Paulie Calafiore"
          ]
        },
        {
          "name": "Big Sister",
          "members": [
            "Da'Vonne Rogers",
            "Jozea Flores",
            "Paul Abrahamian",
            "Zakiyah Everette"
          ]
        },
        {
          "name": "Team Unicorn",
          "members": [
            "Bronte D'Acquisto",
            "James Huling",
            "Natalie Negrotti",
            "Victor Arroyo"
          ]
        },
        {
          "name": "Freakazoids",
          "members": [
            "Corey Brooks",
            "Glenn Garcia",
            "Nicole Franzel",
            "Tiffany Rousso"
          ]
        }
      ],
      "text": "The houseguests are split into four teams. When someone from your team is Head of Household, your whole team is safe."
    },
    "mvp": {
      "weeks": {
        "1": "roadkill",
        "2": "roadkill",
        "3": "roadkill",
        "4": "roadkill"
      }
    },
    "returnTwist": [
      {
        "week": 6,
        "method": "comp",
        "first": 5,
        "title": "Battle Back",
        "compSidebar": "Battle Back",
        "sidebar": "Battle Back",
        "comp": {
          "name": "Battle Back",
          "type": "physical",
          "desc": "The first five evicted houseguests face off in a series of duels. The last one standing re-enters the house."
        },
        "text": "The first five evicted houseguests battle for one spot back in the house."
      },
      {
        "week": 11,
        "method": "comp",
        "pool": "jurors",
        "title": "Jury Re-Entry",
        "compSidebar": "Jury Re-Entry",
        "sidebar": "Jury Re-Entry",
        "comp": {
          "name": "Welcome to Loch Mess",
          "type": "endurance",
          "desc": "An endurance competition among the jurors. The winner re-enters the house."
        },
        "text": "The jurors compete for one spot back in the game."
      }
    ],
    "roundTrip": {
      "week": 6,
      "lastWeek": 9,
      "text": "{name} solves the clues to the secret room and finds the Round Trip Ticket. If evicted while it's valid, {name} goes straight back into the house."
    },
    "gifts": {
      "6": {
        "name": "Never Not Pass",
        "kind": "flavor",
        "sidebar": "America's Care Package",
        "title": "America's Care Package",
        "text": "America sends {name} the Never Not Pass: {name} can't be a Have-Not for the rest of the season."
      },
      "8": {
        "name": "Super Safety",
        "kind": "safety",
        "sidebar": "America's Care Package",
        "title": "America's Care Package",
        "text": "America sends {name} Super Safety: {name} is immune this week but has to wear a costume."
      },
      "9": {
        "name": "Co-HoH",
        "kind": "coHoh",
        "sidebar": "America's Care Package",
        "title": "America's Care Package",
        "text": "America makes {name} Co-Head of Household. {name} will name one of this week's nominees."
      },
      "10": {
        "name": "BB Bribe",
        "kind": "flavor",
        "sidebar": "America's Care Package",
        "title": "America's Care Package",
        "text": "America sends {name} a $5,000 BB Bribe."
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
        "name": "Hit the Road",
        "type": "physical",
        "desc": "A team competition played in three parts. The winner of the last part becomes the first Head of Household."
      },
      "roadkill": {
        "name": "BB Roadkill",
        "type": "physical",
        "desc": "An RV competition. The winner secretly names a third nominee, and must name a replacement if that nominee is saved by the Veto."
      }
    },
    "2": {
      "hoh": {
        "name": "Berry Balanced",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "Toe-zarks",
        "type": "physical",
        "desc": ""
      },
      "roadkill": {
        "name": "BB Roadkill",
        "type": "physical",
        "desc": "An RV competition. The winner secretly names a third nominee, and must name a replacement if that nominee is saved by the Veto."
      }
    },
    "3": {
      "hoh": {
        "name": "Kiss My Ace",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Vetolicious",
        "type": "mental",
        "desc": ""
      },
      "roadkill": {
        "name": "BB Roadkill",
        "type": "physical",
        "desc": "An RV competition. The winner secretly names a third nominee, and must name a replacement if that nominee is saved by the Veto."
      }
    },
    "4": {
      "hoh": {
        "name": "Euro Trippin",
        "type": "mental",
        "desc": ""
      },
      "roadkill": {
        "name": "BB Roadkill",
        "type": "physical",
        "desc": "An RV competition. The winner secretly names a third nominee, and must name a replacement if that nominee is saved by the Veto."
      }
    },
    "5": {
      "hoh": {
        "name": "Head of Household Endurance",
        "type": "endurance",
        "desc": "An endurance competition. The last houseguest holding on wins."
      }
    },
    "6": {
      "hoh": {
        "name": "Perfect Shot",
        "type": "physical",
        "desc": ""
      }
    },
    "7": {
      "hoh": {
        "name": "Harsh Hashtags",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Hide and Go Veto",
        "type": "luck",
        "desc": ""
      }
    },
    "7de": {
      "hoh": {
        "name": "Statcathlon",
        "type": "mental",
        "desc": ""
      },
      "pov": {
        "name": "Veto Time",
        "type": "mental",
        "desc": ""
      }
    },
    "8": {
      "hoh": {
        "name": "Hollywood Squirrels",
        "type": "mental",
        "desc": ""
      }
    },
    "9": {
      "hoh": {
        "name": "Black Box",
        "type": "mental",
        "desc": ""
      }
    },
    "11": {
      "hoh": {
        "name": "Poached Eggs",
        "type": "physical",
        "desc": ""
      }
    },
    "12": {
      "hoh": {
        "name": "BB Slide in Theatre",
        "type": "mental",
        "desc": ""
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
        "desc": ""
      },
      "pov": {
        "name": "Cover Your Bases",
        "type": "mental",
        "desc": ""
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Hang In There Kitty",
        "type": "endurance",
        "desc": "The final three follow a laser to one of three endurance stations and have 15 seconds to climb on. Falling off, or failing to get on in time, knocks you out."
      },
      {
        "name": "Snap Shot",
        "type": "mental",
        "desc": "The two players who lost Part 1 read a clue, put three houseguests in a roller-coaster car, push it down the track and snap a photo with them in frame."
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
      "title": "Battle Back",
      "sidebar": "The Twist",
      "text": "This summer, evicted houseguests will get a chance to battle their way back into the game."
    }
  ],

  social: {}
});
