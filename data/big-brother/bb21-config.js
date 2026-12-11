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
      10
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
        "name": "The Search for Camp BB",
        "type": "physical",
        "desc": "The banished houseguests race through a dark forest back to camp. The first three back re-enter the game; the last is evicted."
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
        "name": "Path to Redemption",
        "type": "physical",
        "desc": "The Camp Comeback houseguests roll balls into a receptacle. The first to sink six within three minutes returns to the game."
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
        "method": "hohPicks",
        "count": 4,
        "label": "Have-Not",
        "sidebar": "Have-Nots",
        "title": "Have-Nots",
        "untilFinal": 6,
        "punishmentText": "The Have-Nots eat slop, take cold showers and sleep in the Have-Not room for the week.",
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
        "desc": "Pairs hang on to logs suspended in the air. Falling off eliminates you; the last one on wins."
      },
      "pov": {
        "name": "Food Fight",
        "type": "physical",
        "desc": "Players catch falling food. The most points wins."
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
        "desc": "Players stack plastic frogs while keeping a water clock running. The most frogs wins.",
        "type2": "endurance"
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
        "desc": "Players throw arrows at a target. The highest-scoring ring wins."
      },
      "pov": {
        "name": "The Haunting of Kaitlyn Herman",
        "type": "mental",
        "desc": "In Kaitlyn's \"Nightmare World\", players assemble the pieces of her body. The first to finish wins.",
        "type2": "physical"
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
        "desc": "Questions about Big Brother merit patches. The first correct answer wins."
      },
      "pov": {
        "name": "Take It Off",
        "type": "physical",
        "desc": "On a jet ski, players strip off layers while holding down buttons; letting go speeds up the clock. The fastest time wins.",
        "type2": "endurance"
      }
    },
    "5": {
      "hoh": {
        "name": "Pose In Ivy",
        "type": "endurance",
        "desc": "Players hold ropes in the air. Those who fall draw chips; the last one standing wins."
      },
      "pov": {
        "name": "Counting Sheep",
        "type": "mental",
        "desc": "Head to head, players herd numbered sheep that add up to a target number."
      }
    },
    "6": {
      "hoh": {
        "name": "Camp Expo",
        "type": "mental",
        "desc": "Players study photos, then answer true-or-false questions. Wrong answers are eliminated."
      },
      "pov": {
        "name": "Tossed In Space",
        "type": "physical",
        "desc": "Players catapult objects into scoring zones; the lowest score each round takes a prize or punishment. The winner earns a Golden Power of Veto."
      }
    },
    "7": {
      "hoh": {
        "name": "Time Me A River",
        "type": "mental",
        "desc": "Players paddle a canoe across the yard, aiming to take exactly nine seconds. The closest time wins."
      },
      "pov": {
        "name": "OTEV the Paranoid Pigeon",
        "type": "mental",
        "desc": "Players slide down, find items that match past competitions and climb back up. The last to reach the top each round is eliminated.",
        "type2": "physical"
      },
      "temptation": {
        "name": "Egg-scape the Coop",
        "type": "physical",
        "desc": "The three houseguests America picked move eggs through chicken wire and knock down boards spelling SAFE. The first to finish wins immunity."
      }
    },
    "8": {
      "hoh": {
        "name": "Aug-Toberfest",
        "type": "physical",
        "desc": "Players slide across a slippery path to fill a stein and get the ball out. The first to do it wins."
      },
      "pov": {
        "name": "Coral Grief",
        "type": "physical",
        "desc": "Players balance sea creatures on a moving structure. The first to hang all ten and ring in wins."
      }
    },
    "9": {
      "hoh": {
        "name": "Prank Shot",
        "type": "physical",
        "desc": "Players roll a ball along a narrowing plank over the numbers 1 to 50. The highest number wins, and the lowest scorers are punished."
      },
      "pov": {
        "name": "Free The Zing!",
        "type": "physical",
        "desc": "Players use a lever and pulley to knock out cameras and free Zingbot. The fastest wins."
      }
    },
    "10": {
      "hoh": {
        "name": "Hold On Fright",
        "type": "endurance",
        "desc": "Players hang on to a wall. The last one hanging on wins."
      },
      "pov": {
        "name": "Hide and Go Veto",
        "type": "mental",
        "desc": "Players hide life preservers, then search for each other's. The one whose preserver is never found wins."
      }
    },
    "11": {
      "hoh": {
        "name": "BB Flix & Chill",
        "type": "mental",
        "desc": "Players work out a movie from clues and posters. The first to five points wins."
      },
      "pov": {
        "name": "BB Comics",
        "type": "mental",
        "desc": "Players memorize comic covers from a zip line, then identify them. The fastest time wins.",
        "type2": "physical"
      }
    },
    "11de": {},
    "F4": {
      "hoh": {
        "name": "Crash and Turn",
        "type": "endurance",
        "desc": "Players stand on a pedestal on a moving wire while a foam truck hits them. The last one standing wins."
      },
      "pov": {
        "name": "Win and You're In",
        "type": "mental",
        "desc": "Players match houseguests to statements over three rounds. The fastest total time wins."
      }
    },
    "10de": {
      "hoh": {
        "name": "On Thin Ice",
        "type": "mental",
        "desc": "Players build a puzzle of an ice rink, then score a goal with a hockey stick. The first to finish wins.",
        "type2": "physical"
      },
      "pov": {
        "name": "What The Bleep?",
        "type": "mental",
        "desc": "Players choose the right word for bleeped clips of the evicted houseguests. The most points wins."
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
        "name": "The Jury Is Out",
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
