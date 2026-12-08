/* ==========================================================================
   Big Brother 23 — season configuration.
   Only this file holds Big Brother 23 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb23", {
  castSize: 16,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb23/first-last.jpg" },
  cast: [
    { first: "Xavier", last: "Prather", photo: "assets/big-brother/seasons/bb23/xavier-prather.jpg" },
    { first: "Derek", last: "Frazier", photo: "assets/big-brother/seasons/bb23/derek-frazier.jpg" },
    { first: "Azah", last: "Awasum", photo: "assets/big-brother/seasons/bb23/azah-awasum.jpg" },
    { first: "Kyland", last: "Young", photo: "assets/big-brother/seasons/bb23/kyland-young.jpg" },
    { first: "Hannah", last: "Chaddha", photo: "assets/big-brother/seasons/bb23/hannah-chaddha.jpg" },
    { first: "Tiffany", last: "Mitchell", photo: "assets/big-brother/seasons/bb23/tiffany-mitchell.jpg" },
    { first: "Alyssa", last: "Lopez", photo: "assets/big-brother/seasons/bb23/alyssa-lopez.jpg" },
    { first: "Claire", last: "Rehfuss", photo: "assets/big-brother/seasons/bb23/claire-rehfuss.jpg" },
    { first: "Sarah Beth", last: "Steagall", photo: "assets/big-brother/seasons/bb23/sarah-beth-steagall.jpg" },
    { first: "Derek", last: "Xiao", photo: "assets/big-brother/seasons/bb23/derek-xiao.jpg" },
    { first: "Britini", last: "D'Angelo", photo: "assets/big-brother/seasons/bb23/britini-dangelo.jpg" },
    { first: "Christian", last: "Birkenberger", photo: "assets/big-brother/seasons/bb23/christian-birkenberger.jpg" },
    { first: "Whitney", last: "Williams", photo: "assets/big-brother/seasons/bb23/whitney-williams.jpg" },
    { first: "Brent", last: "Champagne", photo: "assets/big-brother/seasons/bb23/brent-champagne.jpg" },
    { first: "Frenchie", last: "French", photo: "assets/big-brother/seasons/bb23/frenchie-french.jpg" },
    { first: "Travis", last: "Long", photo: "assets/big-brother/seasons/bb23/travis-long.jpg" }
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
