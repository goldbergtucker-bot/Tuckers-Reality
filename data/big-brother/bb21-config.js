/* ==========================================================================
   Big Brother 21 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 21 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb21", {
  castSize: 16,

  prize: "$500,000",
  americasFavorite: {
    "prize": "$25,000"
  },

  cast: [
    { gender: "m", first: "Jackson", last: "Michie", photo: "assets/big-brother/seasons/bb21/jackson-michie.jpg" },
    { gender: "f", first: "Holly", last: "Allen", photo: "assets/big-brother/seasons/bb21/holly-allen.jpg" },
    { gender: "f", first: "Nicole", last: "Anthony", photo: "assets/big-brother/seasons/bb21/nicole-anthony.jpg" },
    { gender: "m", first: "Cliff", last: "Hogg III", photo: "assets/big-brother/seasons/bb21/cliff-hogg-iii.jpg" },
    { gender: "m", first: "Tommy", last: "Bracco", photo: "assets/big-brother/seasons/bb21/tommy-bracco.jpg" },
    { gender: "f", first: "Christie", last: "Murphy", photo: "assets/big-brother/seasons/bb21/christie-murphy.jpg" },
    { gender: "f", first: "Jessica", last: "Milagros", photo: "assets/big-brother/seasons/bb21/jessica-milagros.jpg" },
    { gender: "m", first: "Nick", last: "Maccarone", photo: "assets/big-brother/seasons/bb21/nick-maccarone.jpg" },
    { gender: "f", first: "Analyse", last: "Talavera", photo: "assets/big-brother/seasons/bb21/analyse-talavera.jpg" },
    { gender: "f", first: "Kathryn", last: "Dunn", photo: "assets/big-brother/seasons/bb21/kathryn-dunn.jpg" },
    { gender: "m", first: "Jack", last: "Matthews", photo: "assets/big-brother/seasons/bb21/jack-matthews.jpg" },
    { gender: "m", first: "Sam", last: "Smith", photo: "assets/big-brother/seasons/bb21/sam-smith.jpg" },
    { gender: "f", first: "Isabella", last: "Wang", photo: "assets/big-brother/seasons/bb21/isabella-wang.jpg" },
    { gender: "f", first: "Kemi", last: "Fakunle", photo: "assets/big-brother/seasons/bb21/kemi-fakunle.jpg" },
    { gender: "m", first: "Ovi", last: "Kabir", photo: "assets/big-brother/seasons/bb21/ovi-kabir.jpg" },
    { gender: "m", first: "David", last: "Alexander", photo: "assets/big-brother/seasons/bb21/david-alexander.jpg" }
  ],

  format: {
    "jurySize": 9,
    "finalHohParts": 3,
    "doubleEvictions": [
      11
    ]
  },

  /* ---------------- Season twists ---------------- */
  special: {
    "campDirector": {
      "banish": 4,
      "noFirstHoh": true,
      "compTitle": "Banished Houseguests",
      "compSidebar": "Banished",
      "comp": {
        "name": "Banished Battle",
        "type": "physical",
        "desc": "The four banished houseguests compete head-to-head. The loser is the first one out."
      },
      "placeNote": "Banished"
    },
    "returnTwist": {
      "week": 4,
      "method": "comp",
      "first": 4,
      "title": "Camp Comeback",
      "compSidebar": "Camp Comeback",
      "sidebar": "Camp Comeback",
      "comp": {
        "name": "Camp Comeback",
        "type": "physical",
        "desc": "The houseguests in Camp Comeback compete for one spot back in the game."
      },
      "text": "The first four houseguests out have been living upstairs in Camp Comeback. Now one of them can win their way back in."
    },
    "gifts": {
      "1": {
        "name": "Nightmare",
        "kind": "nightmare",
        "untilWeek": 6,
        "pick": "comp",
        "players": 5,
        "sidebar": "Whacktivities",
        "title": "Whacktivities: Nightmare",
        "text": "{name} wins the Nightmare power. During the first six nomination ceremonies, {name} can secretly wake the house at night for a new nomination ceremony. The HoH names two new nominees, and the original nominees are immune for the week."
      },
      "2": {
        "name": "Chaos",
        "kind": "chaos",
        "minActive": 6,
        "pick": "comp",
        "players": 5,
        "sidebar": "Whacktivities",
        "title": "Whacktivities: Chaos",
        "text": "{name} wins the Chaos power. Once, right after the Veto players are drawn, {name} can force a redraw. It can be used until six houseguests remain."
      },
      "3": {
        "name": "Panic",
        "kind": "panic",
        "left": 4,
        "pick": "comp",
        "players": 5,
        "sidebar": "Whacktivities",
        "title": "Whacktivities: Panic",
        "text": "{name} wins the Panic power. At one of the next four Veto ceremonies, {name} can turn the Golden Veto into a Diamond Veto, so the Veto holder names the replacement."
      }
    },
    "mvp": {
      "weeks": {
        "7": "fieldTrip",
        "9": "prankster"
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
        "desc": "The houseguests compete for food. The losers become Have-Nots for the week.",
        "weeks": [
          4,
          5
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
        "name": "Color Wars",
        "type": "endurance",
        "desc": "Partners balance on logs."
      },
      "pov": {
        "name": "Food Fight",
        "type": "physical",
        "desc": "Catch the falling food."
      },
      "whack": {
        "name": "This Stinks",
        "type": "mental",
        "desc": "Five houseguests smell three cans and label them. The first to identify all three wins the Nightmare power."
      }
    },
    "2": {
      "hoh": {
        "name": "BB Fireworks Quiztacular",
        "type": "mental",
        "desc": "A red, white and blue quiz. The last one standing wins."
      },
      "pov": {
        "name": "Froggy Style",
        "type": "physical",
        "desc": "Stack plastic frogs against a water clock."
      },
      "whack": {
        "name": "For Goodness Snakes",
        "type": "mental",
        "desc": "Five houseguests match the snakes. The fastest time wins the Chaos power."
      }
    },
    "3": {
      "hoh": {
        "name": "Power Shot",
        "type": "physical",
        "desc": "An arrow toss."
      },
      "pov": {
        "name": "The Haunting of Kaitlyn Herman",
        "type": "mental",
        "desc": "A puzzle."
      },
      "whack": {
        "name": "Madagascar Mayhem",
        "type": "mental",
        "desc": "Five houseguests solve rebus puzzles hidden among hissing cockroaches to spell out a message. The fastest time wins the Panic power."
      }
    },
    "4": {
      "hoh": {
        "name": "Patch Perfect",
        "type": "mental",
        "desc": "Trivia about Big Brother merit patches."
      },
      "pov": {
        "name": "Take It Off",
        "type": "endurance",
        "desc": "Hold a button on a jet ski."
      }
    },
    "5": {
      "hoh": {
        "name": "Pose in Ivy",
        "type": "endurance",
        "desc": "Hold the ropes. The last one standing wins."
      },
      "pov": {
        "name": "Counting Sheep on BB Farm",
        "type": "mental",
        "desc": "Herd sheep that add up to a target number."
      }
    },
    "6": {
      "hoh": {
        "name": "Camp Expo",
        "type": "mental",
        "desc": "True or false about pictures."
      },
      "pov": {
        "name": "Tossed in Space",
        "type": "physical",
        "desc": "A catapult game for the Golden Power of Veto."
      }
    },
    "7": {
      "hoh": {
        "name": "Time Me a River",
        "type": "mental",
        "desc": "Paddle a canoe and stop closest to nine seconds."
      },
      "pov": {
        "name": "OTEV the Paranoid Pigeon",
        "type": "mental",
        "desc": "Slide-and-climb trivia."
      },
      "temptation": {
        "name": "America's Field Trip",
        "type": "physical",
        "desc": "America picks three houseguests to compete. The winner is safe, the runner-up takes a punishment, and the loser becomes a third nominee with no replacement if vetoed."
      }
    },
    "8": {
      "hoh": {
        "name": "Aug-toberfest",
        "type": "physical",
        "desc": "Get the ball out of the stein."
      },
      "pov": {
        "name": "Coral Grief",
        "type": "physical",
        "desc": "Balance the sea creatures."
      }
    },
    "9": {
      "hoh": {
        "name": "Prank Shot",
        "type": "physical",
        "desc": "Roll a ball onto a numbered plank."
      },
      "pov": {
        "name": "Free the Zing",
        "type": "physical",
        "desc": "Work the levers and pulleys."
      }
    },
    "10": {
      "hoh": {
        "name": "Hold on Fright",
        "type": "endurance",
        "desc": "Hang on to the wall."
      },
      "pov": {
        "name": "Hide and Go Veto",
        "type": "luck",
        "desc": ""
      }
    },
    "11": {
      "hoh": {
        "name": "On Thin Ice",
        "type": "mental",
        "desc": "Finish a puzzle rink and score a goal."
      },
      "pov": {
        "name": "What the Bleep?",
        "type": "mental",
        "desc": "Guess the bleeped words."
      }
    },
    "11de": {
      "hoh": {
        "name": "BBFlix & Chill",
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
        "name": "Crash and Turn",
        "type": "physical",
        "desc": ""
      },
      "pov": {
        "name": "Win and You're In",
        "type": "mental",
        "desc": ""
      }
    }
  },

  competitions: {
    "finalHoh": [
      {
        "name": "Raiders of the BB Relics",
        "type": "endurance",
        "desc": "An obstacle course, a 3D puzzle, then 25 coins moved one at a time back to the start. The winner goes straight to Part 3."
      },
      {
        "name": "Foggy Memory",
        "type": "mental",
        "desc": "The two players who lost Part 1 match pictures to Day numbers on a climbing wall. The fastest wall wins."
      },
      {
        "name": "The Jury is Out",
        "type": "mental",
        "desc": "The finalists watch jury videos with three statements each and spot the false one. The most correct answers wins the Final Head of Household."
      }
    ]
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "Camp Comeback",
      "sidebar": "The Twist",
      "text": "Welcome to Camp Big Brother! The first houseguests out won't leave right away. They stay in Camp Comeback, waiting for a chance to get back in. For the first three weeks, five houseguests play a Whacktivity for a secret power."
    }
  ],

  social: {}
});
