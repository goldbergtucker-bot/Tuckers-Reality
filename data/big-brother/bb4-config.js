/* ==========================================================================
   Big Brother 4 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 4 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb4", {
  castSize: 13,

  prize: "$500,000",

  cast: [
    { gender: "f", first: "Jun", last: "Song", photo: "assets/big-brother/seasons/bb4/jun-song.jpg" },
    { gender: "f", first: "Alison", last: "Irwin", photo: "assets/big-brother/seasons/bb4/alison-irwin.jpg" },
    { gender: "m", first: "Robert", last: "Roman", photo: "assets/big-brother/seasons/bb4/robert-roman.jpg" },
    { gender: "f", first: "Erika", last: "Landin", photo: "assets/big-brother/seasons/bb4/erika-landin.jpg" },
    { gender: "m", first: "Jee", last: "Choe", photo: "assets/big-brother/seasons/bb4/jee-choe.jpg" },
    { gender: "m", first: "Jack", last: "Owens", photo: "assets/big-brother/seasons/bb4/jack-owens.jpg" },
    { gender: "m", first: "Justin", last: "Giovinco", photo: "assets/big-brother/seasons/bb4/justin-giovinco.jpg" },
    { gender: "m", first: "Nathan", last: "Marlow", photo: "assets/big-brother/seasons/bb4/nathan-marlow.jpg" },
    { gender: "f", first: "Dana", last: "Varela", photo: "assets/big-brother/seasons/bb4/dana-varela.jpg" },
    { gender: "m", first: "David", last: "Lane", photo: "assets/big-brother/seasons/bb4/david-lane.jpg" },
    { gender: "f", first: "Michelle", last: "Maradie", photo: "assets/big-brother/seasons/bb4/michelle-maradie.jpg" },
    { gender: "f", first: "Amanda", last: "Craig", photo: "assets/big-brother/seasons/bb4/amanda-craig.jpg" },
    { gender: "m", first: "Scott", last: "Weintraub", photo: "assets/big-brother/seasons/bb4/scott-weintraub.jpg" }
  ],

  format: {
    "jurySize": 7,
    "finalHohParts": 3,
    "vetoPlayers": 99,
    "vetoFirst": [
      7,
      8
    ],
    "diamondVeto": [
      "F4"
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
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
        "name": "Wk 1: X Marks The Spot; Wk 2: Clash Of The Casseroles; Wk 3: Paratroopers; Wk 4: Laying Pipe; Wk 5: 50 Ways To Cook A Houseguest; Wk 6: Clambake From Hell; Wk 8: Big Brother Ball Room; Wk 9: Mexotic Dinner",
        "names": {
          "1": {
            "name": "X Marks The Spot"
          },
          "2": {
            "name": "Clash Of The Casseroles"
          },
          "3": {
            "name": "Paratroopers"
          },
          "4": {
            "name": "Laying Pipe"
          },
          "5": {
            "name": "50 Ways To Cook A Houseguest"
          },
          "6": {
            "name": "Clambake From Hell"
          },
          "8": {
            "name": "Big Brother Ball Room"
          },
          "9": {
            "name": "Mexotic Dinner"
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
        "name": "Who's Ya Chum?",
        "type": "endurance",
        "desc": "Houseguests compete with a partner in an endurance challenge. The last pair standing wins, and the Head of Household is chosen from that pair."
      },
      "pov": {
        "name": "Feeling Knotty",
        "type": "physical",
        "desc": "Houseguests race to untie a tangle of knots."
      }
    },
    "2": {
      "hoh": {
        "name": "Majority Rules",
        "type": "mental",
        "desc": "Houseguests predict how the majority of the house will answer each question. Anyone in the minority is eliminated."
      },
      "pov": {
        "name": "Duck Ball",
        "type": "physical",
        "desc": "Houseguests try to land balls in a target of rubber ducks."
      }
    },
    "3": {
      "hoh": {
        "name": "Everything In 3's",
        "type": "mental",
        "desc": "Houseguests face off three at a time in rounds of questions. The player who answers best in each group moves on."
      },
      "pov": {
        "name": "Niagara Balls",
        "type": "physical",
        "desc": "Houseguests collect balls from a stream of falling water."
      }
    },
    "4": {
      "hoh": {
        "name": "Around The Water Cooler",
        "type": "physical",
        "desc": "Houseguests have one minute to stack as many cans as they can by dropping them into a tube. The tallest stack wins."
      },
      "pov": {
        "name": "Snake In The Grass",
        "type": "luck",
        "desc": "Houseguests search the backyard for hidden snakes."
      }
    },
    "5": {
      "hoh": {
        "name": "Who Said It?",
        "type": "mental",
        "desc": "Houseguests guess which evicted houseguest made each statement."
      },
      "pov": {
        "name": "Quoridor",
        "type": "mental",
        "desc": "A strategy board game: race your pawn across the board while blocking your opponents with walls."
      }
    },
    "6": {
      "hoh": {
        "name": "Steel Cage Match",
        "type": "endurance",
        "desc": "Houseguests stay inside a cage. Leaving it means elimination."
      },
      "pov": {
        "name": "Video Veto",
        "type": "mental",
        "desc": "Houseguests answer questions about video clips."
      }
    },
    "7": {
      "hoh": {
        "name": "Black HoHle",
        "type": "mental",
        "desc": "A quiz played in the dark."
      },
      "pov": {
        "name": "An Offer You Can't Refuse",
        "type": "luck",
        "desc": "Houseguests turn down prizes for a shot at the Veto. Choices along the way can put the whole house on peanut butter and jelly."
      }
    },
    "8": {
      "hoh": {
        "name": "Disappearing Act",
        "type": "mental",
        "desc": "One houseguest leaves the house, and the rest must work out where they went."
      },
      "pov": {
        "name": "Where in the World is Jun?",
        "type": "mental",
        "desc": "Houseguests have to work out where Jun went during her trip out of the house."
      }
    },
    "F4": {
      "hoh": {
        "name": "Dearly Departed",
        "type": "mental",
        "desc": "Questions about the evicted houseguests."
      },
      "pov": {
        "name": "Final Veto",
        "type": "mental",
        "desc": "The season's last veto competition. The winner holds the Diamond Power of Veto, which lets them save a nominee and name the replacement themselves."
      }
    },
    "9": {
      "hoh": {
        "name": "Extra Week Head of Household",
        "type": "mental",
        "desc": "This week only exists in the simulation. On the real show one houseguest left without a normal eviction, so there was no matching competition. The label is internal, not a real competition name."
      },
      "pov": {
        "name": "Extra Week Power of Veto",
        "type": "mental",
        "desc": "This week only exists in the simulation. On the real show one houseguest left without a normal eviction, so there was no matching competition. The label is internal, not a real competition name."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "On The House",
        "type": "endurance",
        "desc": "The final three hold on to their keys on the roof of the house. The last one holding on wins Part 1."
      },
      {
        "name": "Unexpected Relations",
        "type": "mental",
        "desc": "The two players who lost Part 1 face off in a challenge about events that happened in the house."
      },
      {
        "name": "Exact Match",
        "type": "mental",
        "desc": "The finalists answer questions about the exes in the house. The most correct answers wins, with a tiebreaker if needed. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "The X-Factor",
      "sidebar": "The Twist",
      "text": "The X-Factor: five of the houseguests are about to come face to face with an ex. Jun and Jee, Alison and Justin, Erika and Robert, David and Michelle, and Amanda and Scott all have history."
    },
    {
      "week": 7,
      "after": "start",
      "title": "Veto Before Nominations",
      "sidebar": "The Twist",
      "text": "For the first time, the Power of Veto competition is held before the nomination ceremony. This happens again in Week 8, so the Head of Household knows who holds the Veto before naming nominees."
    }
  ],

  social: {
    "relationships": {
      "Jun Song|Jee Choe": -1,
      "Alison Irwin|Justin Giovinco": -1,
      "Erika Landin|Robert Roman": -1,
      "David Lane|Michelle Maradie": -1,
      "Amanda Craig|Scott Weintraub": -1
    }
  }
});
