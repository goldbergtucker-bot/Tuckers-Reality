/* ==========================================================================
   Big Brother 10 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 10 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb10", {
  castSize: 13,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000",
    "title": "America's Favorite Juror",
    "jurorsOnly": true
  },

  cast: [
    { gender: "m", first: "Dan", last: "Gheesling", photo: "assets/big-brother/seasons/bb10/dan-gheesling.jpg" },
    { gender: "m", first: "Memphis", last: "Garrett", photo: "assets/big-brother/seasons/bb10/memphis-garrett.jpg" },
    { gender: "m", first: "Jerry", last: "MacDonald", photo: "assets/big-brother/seasons/bb10/jerry-macdonald.jpg" },
    { gender: "f", first: "Keesha", last: "Smith", photo: "assets/big-brother/seasons/bb10/keesha-smith.jpg" },
    { gender: "f", first: "Renny", last: "Martyn", photo: "assets/big-brother/seasons/bb10/renny-martyn.jpg" },
    { gender: "m", first: "Bryan", last: "Ollie", photo: "assets/big-brother/seasons/bb10/bryan-ollie.jpg" },
    { gender: "f", first: "Michelle", last: "Costa", photo: "assets/big-brother/seasons/bb10/michelle-costa.jpg" },
    { gender: "f", first: "April", last: "Dowling", photo: "assets/big-brother/seasons/bb10/april-dowling.jpg" },
    { gender: "f", first: "Libra", last: "Thompson", photo: "assets/big-brother/seasons/bb10/libra-thompson.jpg" },
    { gender: "m", first: "Jessie", last: "Godderz", photo: "assets/big-brother/seasons/bb10/jessie-godderz.jpg" },
    { gender: "f", first: "Angie", last: "Swindell", photo: "assets/big-brother/seasons/bb10/angie-swindell.jpg" },
    { gender: "m", first: "Steven", last: "Daigle", photo: "assets/big-brother/seasons/bb10/steven-daigle.jpg" },
    { gender: "m", first: "Brian", last: "Hart", photo: "assets/big-brother/seasons/bb10/brian-hart.jpg" }
  ],

  format: {
    "jurySize": 7,
    "finalHohParts": 3,
    "doubleEvictions": [
      7
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "haveNots": {
      "weekly": {
        "compName": "Food Competition",
        "label": "Slop",
        "punishment": "on the slop diet",
        "sidebar": "Food Competition",
        "title": "Food Competition",
        "count": 3,
        "untilFinal": 6,
        "desc": "The houseguests play for their food. The losers eat slop for the week.",
        "name": "Wk 1: Buggin' Out; Wk 2: Stop Your Wining!; Wk 3: BB Valley High Sock Hop; Wk 5: In the News; Wk 6: Big Brother Rock, Paper, Scissors",
        "names": {
          "1": {
            "name": "Buggin' Out"
          },
          "2": {
            "name": "Stop Your Wining!"
          },
          "3": {
            "name": "BB Valley High Sock Hop"
          },
          "5": {
            "name": "In the News"
          },
          "6": {
            "name": "Big Brother Rock, Paper, Scissors"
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
      "pov": {
        "name": "Sweet Dreams, Honey",
        "type": "physical",
        "desc": "Houseguests crawl through honey and dig through pillows for five stuffed bears. The first to find all five wins."
      },
      "hoh": {
        "name": "Houseguests First Impression Votes",
        "type": "luck",
        "desc": "Not a competition: before moving in, each houseguest secretly voted for who they most wanted as Head of Household. The votes were revealed after they entered the house."
      }
    },
    "2": {
      "hoh": {
        "name": "Majority Rules",
        "type": "mental",
        "desc": "Houseguests pick which of two housemates the majority will choose. The minority is eliminated each round; a tie eliminates no one."
      },
      "pov": {
        "name": "License to Veto",
        "type": "mental",
        "desc": "Houseguests spot the three license plates that spell out a phrase. Wrong answers are out."
      }
    },
    "3": {
      "hoh": {
        "name": "Alien Abduction",
        "type": "mental",
        "desc": "Head-to-head questions about the objects the aliens abducted. Each round's winner picks the next pair, and the last player left wins."
      },
      "pov": {
        "name": "The Garden of Veto",
        "type": "mental",
        "desc": "Dressed as flowers, houseguests stand in soil beds while water is poured on them, and step out when they think an hour has passed. The closest to an hour without going over wins.",
        "type2": "endurance"
      }
    },
    "4": {
      "hoh": {
        "name": "Livin' On the Edge",
        "type": "endurance",
        "desc": "Houseguests hold a bar on a slanted wall. The last one hanging on wins."
      },
      "pov": {
        "name": "Big Brother Slapshot",
        "type": "physical",
        "desc": "Houseguests hit hockey pucks toward a goal. The puck farthest from the center each round is eliminated."
      }
    },
    "5": {
      "hoh": {
        "name": "Rude Awakening",
        "type": "mental",
        "desc": "True-or-false questions about fan messages. A wrong answer means elimination."
      },
      "pov": {
        "name": "Cry Me a Veto",
        "type": "physical",
        "desc": "Houseguests chop onions into a Veto box or a prize box. The heaviest Veto box wins."
      }
    },
    "6": {
      "hoh": {
        "name": "Diary Room Confession",
        "type": "mental",
        "desc": "Houseguests guess which evicted houseguest made each Diary Room quote. A right guess eliminates a rival; a wrong guess eliminates you."
      },
      "pov": {
        "name": "Haunted Yard",
        "type": "mental",
        "desc": "Houseguests estimate quantities and decide each round whether to stay in or fold. The closest answer scores a point; the farthest is eliminated."
      }
    },
    "7": {
      "hoh": {
        "name": "King of the Jungle",
        "type": "endurance",
        "desc": "Houseguests hang on to rope swings. The last one holding on wins."
      },
      "pov": {
        "name": "One Giant Leap",
        "type": "physical",
        "desc": "Houseguests ride a zip line to collect puzzle pieces, then build the puzzle. Heats lead to a final, and the first to finish wins.",
        "type2": "mental"
      }
    },
    "7de": {
      "hoh": {
        "name": "Big Brother Headlines",
        "type": "mental",
        "desc": "Houseguests guess which housemate viewers matched to each news headline. The most points after seven questions wins."
      },
      "pov": {
        "name": "Veto In a Haystack",
        "type": "physical",
        "desc": "Houseguests dig through barrels of hay for two Veto medallions. The first to find both wins."
      }
    },
    "8": {
      "hoh": {
        "name": "Days Go Bye",
        "type": "physical",
        "desc": "Houseguests roll a skee-ball up a ramp to land on the date an event happened. Each day off is a penalty point, and the fewest points wins.",
        "type2": "mental"
      },
      "pov": {
        "name": "Rock A Bye Veto",
        "type": "mental",
        "desc": "Houseguests match faces. The fastest time wins."
      }
    },
    "9": {
      "hoh": {
        "name": "Freeze Frame",
        "type": "mental",
        "desc": "Questions about images from earlier competitions."
      },
      "pov": {
        "name": "Stairway to Veto",
        "type": "mental",
        "desc": "Each step of a staircase holds a fact; houseguests match every fact to the right housemate. The first to finish correctly wins."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "On a Wing and Prayer",
        "type": "endurance",
        "desc": "The final three stand on top of model airplanes. The last one still standing wins Part 1."
      },
      {
        "name": "BB Knockout",
        "type": "physical",
        "desc": "The two players who lost Part 1 knock over cardboard cutouts of the houseguests until only the final nominees are left standing. The fastest wins."
      },
      {
        "name": "Jury Statements",
        "type": "mental",
        "desc": "The finalists finish sentences said by the jury members. The winner becomes the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "Back to Basics",
      "sidebar": "The Twist",
      "text": "Big Brother is going back to basics. No couples, no secret pairs, no twists: just thirteen strangers playing the game."
    }
  ],

  social: {}
});
