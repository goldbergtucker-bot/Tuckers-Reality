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
        "desc": "The house wagers part of its shopping budget on solving a word puzzle together."
      }
    },
    "2": {
      "task": {
        "name": "Potato Clock",
        "type": "mental",
        "desc": "The house has to build a working clock powered by potatoes."
      },
      "luxury": {
        "name": "Sumo Match",
        "type": "physical",
        "desc": "Houseguests suit up for a sumo match. The winner gets a massage."
      }
    },
    "3": {
      "task": {
        "name": "1,000-Mile Bike Ride",
        "type": "endurance",
        "desc": "Taking turns, the houseguests have to ride 1,000 miles on a stationary bike."
      }
    },
    "4": {
      "task": {
        "name": "Domino Setup",
        "type": "mental",
        "desc": "The house has to set up a long chain of dominoes that falls all the way to the end."
      },
      "luxury": {
        "name": "Mr. and Miss Big Brother 2000",
        "type": "luck",
        "desc": "The houseguests crown a Mr. and Miss Big Brother 2000. The winners get a dinner."
      }
    },
    "5": {
      "task": {
        "name": "Juggling",
        "type": "physical",
        "desc": "The houseguests have to learn to juggle well enough to pass the task."
      }
    },
    "6": {
      "task": {
        "name": "Pie-Eating Challenge",
        "type": "endurance",
        "desc": "Teams race to eat eight pies. The first team to finish decides how the weekly allowance is spent."
      },
      "luxury": {
        "name": "Trip to the Emmys",
        "type": "luck",
        "desc": "One houseguest wins a trip to the Emmys."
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
