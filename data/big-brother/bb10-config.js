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
        "desc": "The houseguests play for their food. The losers eat slop for the week."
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
        "desc": "Houseguests dig through honey and pillows for five stuffed bears."
      }
    },
    "2": {
      "hoh": {
        "name": "Majority Rules",
        "type": "mental",
        "desc": "Guess what the majority will answer. The minority is out each round."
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
        "desc": "Head-to-head questions about the objects abducted by aliens."
      },
      "pov": {
        "name": "The Garden of Veto",
        "type": "endurance",
        "desc": "Houseguests stand in soil while water is poured over them, trying to last closest to one hour without going over."
      }
    },
    "4": {
      "hoh": {
        "name": "Livin' On the Edge",
        "type": "endurance",
        "desc": "Houseguests hold a bar on a slanted wall. The last one hanging on wins."
      },
      "pov": {
        "name": "Slap Shot",
        "type": "physical",
        "desc": "Houseguests shoot pucks toward a goal. The farthest shot is out each round."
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
        "name": "Diary Room Confessionals",
        "type": "mental",
        "desc": "Guess which evicted houseguest said each quote. A wrong guess knocks you out."
      },
      "pov": {
        "name": "Haunted Yard",
        "type": "mental",
        "desc": "Houseguests estimate quantities. The farthest guess is out each round."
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
        "desc": "Houseguests zip-line to collect puzzle pieces. The first to finish wins."
      }
    },
    "7de": {
      "hoh": {
        "name": "Big Brother Headlines",
        "type": "mental",
        "desc": "Pick which houseguest fits each headline. The most points after seven questions wins."
      },
      "pov": {
        "name": "Veto in a Haystack",
        "type": "luck",
        "desc": "Houseguests search barrels of hay for two medallions."
      }
    },
    "8": {
      "hoh": {
        "name": "Days Go By",
        "type": "physical",
        "desc": "Houseguests guess the dates of events by rolling skee-balls. The fewest penalty days wins."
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
        "desc": "Houseguests match facts to their housemates on a staircase."
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "On a Wing and a Prayer",
        "type": "endurance",
        "desc": "The final three stand on model airplanes. The last one still standing wins Part 1."
      },
      {
        "name": "Final HoH Round 2",
        "type": "physical",
        "desc": "The two players who lost Part 1 race to knock over cardboard cutouts of the houseguests, leaving only the HoH and the final nominees standing."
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
