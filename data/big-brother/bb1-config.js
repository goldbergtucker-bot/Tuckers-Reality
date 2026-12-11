/* ==========================================================================
   Big Brother 1 — season configuration.
   Structure, competitions and twists follow the real season (sources: the
   Big Brother Wiki and Wikipedia season pages). Descriptions are written
   for this simulator. Only this file holds Big Brother 1 data.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb1", {
  castSize: 10,

  prize: "$500,000",
  prizes: { second: "$100,000", third: "$50,000" },

  cast: [
    { gender: "m", first: "Eddie", last: "McGee", photo: "assets/big-brother/seasons/bb1/eddie-mcgee.jpg" },
    { gender: "m", first: "Josh", last: "Souza", photo: "assets/big-brother/seasons/bb1/josh-souza.jpg" },
    { gender: "m", first: "Curtis", last: "Kin", photo: "assets/big-brother/seasons/bb1/curtis-kin.jpg" },
    { gender: "f", first: "Jamie", last: "Kern", photo: "assets/big-brother/seasons/bb1/jamie-kern.jpg" },
    { gender: "m", first: "George", last: "Boswell", photo: "assets/big-brother/seasons/bb1/george-boswell.jpg" },
    { gender: "f", first: "Cassandra", last: "Waldon", photo: "assets/big-brother/seasons/bb1/cassandra-waldon.jpg" },
    { gender: "f", first: "Brittany", last: "Petros", photo: "assets/big-brother/seasons/bb1/brittany-petros.jpg" },
    { gender: "f", first: "Karen", last: "Fowler", photo: "assets/big-brother/seasons/bb1/karen-fowler.jpg" },
    { gender: "f", first: "Jean", last: "Jordan", photo: "assets/big-brother/seasons/bb1/jean-jordan.jpg" },
    { gender: "m", first: "William", last: "Collins", photo: "assets/big-brother/seasons/bb1/william-collins.jpg" }
  ],

  format: {
    "style": "bb1",
    "jurySize": 0
  },

  /* ---------------- Season twists ---------------- */
  special: {},

  /* ---------------- Week-by-week competitions ----------------
     Keys: "1", "2", ... for each week, "9de" for a Double Eviction round,
     and "F4" (etc.) for the week when that many houseguests remain. */
  weeks: {
    "1": {
      "task": {
        "name": "Word Puzzle",
        "type": "mental",
        "desc": "Day 2: the house solves a word puzzle that reveals where its grocery money is hidden."
      }
    },
    "2": {
      "task": {
        "name": "1,000-Mile Bike Ride",
        "type": "endurance",
        "desc": "Day 9: taking turns, the houseguests ride a stationary bike for a combined 1,000 miles, with 50% of the weekly budget wagered."
      }
    },
    "3": {
      "task": {
        "name": "Domino Logo",
        "type": "physical",
        "desc": "Day 20: the house sets up 12,100 dominoes in the shape of the show's logo and topples them with one push, with 20% wagered.",
        "type2": "mental"
      }
    },
    "4": {
      "task": {
        "name": "Poem and Jump Rope",
        "type": "physical",
        "desc": "The house writes a poem about the game and keeps a jump rope going while it is recited, with 30% wagered.",
        "type2": "mental"
      },
      "luxury": {
        "name": "Pie Challenge",
        "type": "endurance",
        "desc": "The house bakes eight raspberry and eight blueberry pies, then teams race to eat theirs. The first team to finish decides how the allowance is spent."
      }
    },
    "5": {
      "task": {
        "name": "U.S. Highways",
        "type": "mental",
        "desc": "The house memorizes the major U.S. highways and names routes between cities, with 20% wagered."
      },
      "luxury": {
        "name": "Sumo Wrestling",
        "type": "physical",
        "desc": "A sumo wrestling match for a luxury massage."
      }
    },
    "6": {
      "task": {
        "name": "Juggling",
        "type": "physical",
        "desc": "At least one houseguest has to be juggling at all times, dropping no more than two balls, with 50% wagered."
      },
      "luxury": {
        "name": "Mr. and Miss Big Brother 2000",
        "type": "luck",
        "desc": "The house names a \"Mr. and Miss Big Brother 2000\". The winners get a dinner of their choice."
      }
    }
  },

  competitions: {
    "finalHoh": []
  },

  /* Twist announcements shown in the weekly sidebar */
  twists: [
    {
      "week": 1,
      "after": "start",
      "title": "The Rules",
      "sidebar": "The Rules",
      "text": "Welcome to the first season of Big Brother. There's no Head of Household and no Power of Veto. Each houseguest secretly nominates two others, and the houseguests with the most nominations are marked for banishment (all of them, if there's a tie). America then votes on who is banished. When three houseguests remain, America votes for the winner: $500,000 to the winner, $100,000 to the runner-up and $50,000 to third place."
    }
  ],

  social: {}
});
