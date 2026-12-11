/* ==========================================================================
   Big Brother 2 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 2 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb2", {
  castSize: 12,

  prize: "$500,000",

  cast: [
    { gender: "m", first: "Will", last: "Kirby", photo: "assets/big-brother/seasons/bb2/will-kirby.jpg" },
    { gender: "f", first: "Nicole", last: "Schaffrich", photo: "assets/big-brother/seasons/bb2/nicole-schaffrich.jpg" },
    { gender: "f", first: "Monica", last: "Bailey", photo: "assets/big-brother/seasons/bb2/monica-bailey.jpg" },
    { gender: "m", first: "Hardy", last: "Ames-Hill", photo: "assets/big-brother/seasons/bb2/hardy-ames-hill.jpg" },
    { gender: "m", first: "Bunky", last: "Miller", photo: "assets/big-brother/seasons/bb2/bunky-miller.jpg" },
    { gender: "f", first: "Krista", last: "Stegall", photo: "assets/big-brother/seasons/bb2/krista-stegall.jpg" },
    { gender: "m", first: "Kent", last: "Blackwelder", photo: "assets/big-brother/seasons/bb2/kent-blackwelder.jpg" },
    { gender: "m", first: "Mike", last: "Malin", photo: "assets/big-brother/seasons/bb2/mike-malin.jpg" },
    { gender: "f", first: "Shannon", last: "Dragoo", photo: "assets/big-brother/seasons/bb2/shannon-dragoo.jpg" },
    { gender: "f", first: "Autumn", last: "Daly", photo: "assets/big-brother/seasons/bb2/autumn-daly.jpg" },
    { gender: "f", first: "Sheryl", last: "Braxton", photo: "assets/big-brother/seasons/bb2/sheryl-braxton.jpg" },
    { gender: "m", first: "Justin", last: "Sebik", photo: "assets/big-brother/seasons/bb2/justin-sebik.jpg" }
  ],

  format: {
    "jurySize": 9,
    "finalHohParts": 3,
    "veto": false
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "juryVoid": true,
    "haveNots": {
      "weekly": {
        "compName": "Food Competition",
        "label": "PB&J",
        "punishment": "on peanut butter and jelly",
        "sidebar": "Food Competition",
        "title": "Food Competition",
        "count": 3,
        "untilFinal": 6,
        "desc": "The houseguests play for their groceries. The losers eat only peanut butter and jelly for the week.",
        "name": "Wk 1: All Stuffed Up; Wk 2: Pound of Flesh; Wk 3: Catch of the Day; Wk 4: Food Pyramid; Wk 5: The Perfect Meal; Wk 6: A Is For Apple; Wk 7: An Offer Almost Too Good to Refuse; Wk 8: Big Brother Jenga; Wk 9: Shop 'til You Drop",
        "names": {
          "1": {
            "name": "All Stuffed Up"
          },
          "2": {
            "name": "Pound of Flesh"
          },
          "3": {
            "name": "Catch of the Day"
          },
          "4": {
            "name": "Food Pyramid"
          },
          "5": {
            "name": "The Perfect Meal"
          },
          "6": {
            "name": "A Is For Apple"
          },
          "7": {
            "name": "An Offer Almost Too Good to Refuse"
          },
          "8": {
            "name": "Big Brother Jenga"
          },
          "9": {
            "name": "Shop 'til You Drop"
          }
        }
      }
    }
  },

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "hoh": {
        "name": "Wheel Of First Impressions",
        "type": "luck",
        "desc": "A wheel picks two adjectives, and the spinner names the two housemates who fit them best. The rest of the house votes on which of the two stays in. Players are voted out one by one until the last houseguest left becomes Head of Household."
      }
    },
    "2": {
      "hoh": {
        "name": "To the Mat",
        "type": "mental",
        "desc": "Blindfolded houseguests answer questions about their housemates by stepping off their mat or staying on it. A wrong answer eliminates you; the last houseguest left wins."
      }
    },
    "3": {
      "hoh": {
        "name": "By the Numbers",
        "type": "mental",
        "desc": "Houseguests answer questions with a number by raising paddles. The closest answers survive each round."
      }
    },
    "4": {
      "hoh": {
        "name": "Higher/Lower",
        "type": "mental",
        "desc": "Houseguests stand on a three-step staircase. For each question they step up or down to show whether the real answer is higher or lower than the number given. Wrong answers are eliminated."
      }
    },
    "5": {
      "hoh": {
        "name": "Face the Facts",
        "type": "mental",
        "desc": "Houseguests turn a cube printed with their housemates' faces to answer questions about the evicted houseguests and the outgoing Head of Household. Wrong answers are eliminated."
      }
    },
    "6": {
      "hoh": {
        "name": "Pushing It to the Limit",
        "type": "physical",
        "desc": "A shuffleboard-style game: houseguests slide a key down a long two-lane board toward markers for each room. The key that stops closest to the Head of Household room wins."
      }
    },
    "7": {
      "hoh": {
        "name": "Big Brother Road Trip",
        "type": "mental",
        "desc": "Played in two rounds. First, houseguests answer questions with state names by steering remote-control cars into poles. The survivors then drive the cars through an obstacle course with one obstacle for each evicted houseguest's home state.",
        "type2": "physical"
      }
    },
    "F4": {
      "hoh": {
        "name": "Strange Bedfellows",
        "type": "endurance",
        "desc": "The final four lie on a water bed holding their key. The last houseguest still holding on becomes Head of Household."
      }
    },
    "8": {
      "hoh": {
        "name": "Extra Week Head of Household",
        "type": "mental",
        "desc": "This week only exists in the simulation. On the real show one houseguest left without a normal eviction, so there was no matching competition. The label is internal, not a real competition name."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Final HoH Part 1",
        "type": "mental",
        "desc": "The final three hear an adjective a former houseguest used and pick which housemate it describes. Each right answer scores a point."
      },
      {
        "name": "Final HoH Part 2",
        "type": "physical",
        "desc": "A six-minute obstacle course of household chores. Each finished task scores a point, and the two highest combined scores after Parts 1 and 2 go to the final round."
      },
      {
        "name": "Final HoH Part 3",
        "type": "mental",
        "desc": "The two finalists answer seven questions about the evicted houseguests' experiences in the house. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "A New Format",
      "sidebar": "The Twist",
      "text": "For the first time, the houseguests run the game. Each week a Head of Household nominates two houseguests, and the rest of the house votes one of them out. The outgoing HoH can't win the next HoH competition, and there is no Power of Veto this season."
    },
    {
      "week": 1,
      "after": "start",
      "title": "The Jury",
      "sidebar": "The Jury",
      "text": "Nine evicted houseguests come back to vote for the winner (on the real show, the tenth non-finalist was expelled and never voted). Before the jury votes, each finalist can void the vote of one juror."
    }
  ],

  social: {}
});
