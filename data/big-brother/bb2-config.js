/* ==========================================================================
   Big Brother 2 — season configuration.
   Only this file holds Big Brother 2 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb2", {
  castSize: 12,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb2/first-last.jpg" },
  cast: [
    { first: "Will", last: "Kirby", photo: "assets/big-brother/seasons/bb2/will-kirby.jpg" },
    { first: "Nicole", last: "Schaffrich", photo: "assets/big-brother/seasons/bb2/nicole-schaffrich.jpg" },
    { first: "Monica", last: "Bailey", photo: "assets/big-brother/seasons/bb2/monica-bailey.jpg" },
    { first: "Hardy", last: "Ames-Hill", photo: "assets/big-brother/seasons/bb2/hardy-ames-hill.jpg" },
    { first: "Bunky", last: "Miller", photo: "assets/big-brother/seasons/bb2/bunky-miller.jpg" },
    { first: "Krista", last: "Stegall", photo: "assets/big-brother/seasons/bb2/krista-stegall.jpg" },
    { first: "Kent", last: "Blackwelder", photo: "assets/big-brother/seasons/bb2/kent-blackwelder.jpg" },
    { first: "Mike", last: "Malin", photo: "assets/big-brother/seasons/bb2/mike-malin.jpg" },
    { first: "Shannon", last: "Dragoo", photo: "assets/big-brother/seasons/bb2/shannon-dragoo.jpg" },
    { first: "Autumn", last: "Daly", photo: "assets/big-brother/seasons/bb2/autumn-daly.jpg" },
    { first: "Sheryl", last: "Braxton", photo: "assets/big-brother/seasons/bb2/sheryl-braxton.jpg" },
    { first: "Justin", last: "Sebik", photo: "assets/big-brother/seasons/bb2/justin-sebik.jpg" }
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
