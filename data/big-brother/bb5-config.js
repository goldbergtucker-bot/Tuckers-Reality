/* ==========================================================================
   Big Brother 5 — season configuration.
   Only this file holds Big Brother 5 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb5", {
  castSize: 14,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb5/first-last.jpg" },
  cast: [
    { gender: "m", first: "Drew", last: "Daniel", photo: "assets/big-brother/seasons/bb5/drew-daniel.jpg" },
    { gender: "m", first: "Cowboy", last: "Ellis", photo: "assets/big-brother/seasons/bb5/cowboy-ellis.jpg" },
    { gender: "f", first: "Diane", last: "Henry", photo: "assets/big-brother/seasons/bb5/diane-henry.jpg" },
    { gender: "f", first: "Nakomis", last: "Dedmon", photo: "assets/big-brother/seasons/bb5/nakomis-dedmon.jpg" },
    { gender: "f", first: "Karen", last: "Ganci", photo: "assets/big-brother/seasons/bb5/karen-ganci.jpg" },
    { gender: "m", first: "Marvin", last: "Latimer", photo: "assets/big-brother/seasons/bb5/marvin-latimer.jpg" },
    { gender: "f", first: "Adria", last: "Klein", photo: "assets/big-brother/seasons/bb5/adria-klein.jpg" },
    { gender: "f", first: "Natalie", last: "Carroll", photo: "assets/big-brother/seasons/bb5/natalie-carroll.jpg" },
    { gender: "m", first: "Will", last: "Wikle", photo: "assets/big-brother/seasons/bb5/will-wikle.jpg" },
    { gender: "m", first: "Jase", last: "Wirey", photo: "assets/big-brother/seasons/bb5/jase-wirey.jpg" },
    { gender: "m", first: "Scott", last: "Long", photo: "assets/big-brother/seasons/bb5/scott-long.jpg" },
    { gender: "f", first: "Holly", last: "King", photo: "assets/big-brother/seasons/bb5/holly-king.jpg" },
    { gender: "f", first: "Lori", last: "Valenti", photo: "assets/big-brother/seasons/bb5/lori-valenti.jpg" },
    { gender: "m", first: "Mike", last: "Lubinski", photo: "assets/big-brother/seasons/bb5/mike-lubinski.jpg" }
  ],

  // Season rules. Remove the // in front of a line to override the default.
  format: {
    // jurySize: 7,
    // vetoPlayers: 6,
    // doubleEvictions: [],      // e.g. [7] = Double Eviction after Week 7
    // luxuryCompWeeks: [],
    // finalHohParts: 3,
    // outgoingHohCanPlay: false
  },

  // Competition names in the order they happened (optional).
  // Strings or { name: "...", type: "physical|mental|endurance|luck" }.
  competitions: {
    hoh: [],
    pov: [],
    luxury: []
  },

  // Season-specific twists (optional). Each entry adds an event to the week:
  //   { week: 1, after: "hoh", title: "The Twist", text: "Describe what happened." }
  // `after` can be: start, hoh, noms, vetoSelect, pov, vetoCeremony, eviction.
  // For twists that change the game, add `run: function (api) { ... }` — see README.md.
  twists: []
});
