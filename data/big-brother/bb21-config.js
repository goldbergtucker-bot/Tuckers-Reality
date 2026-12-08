/* ==========================================================================
   Big Brother 21 — season configuration.
   Only this file holds Big Brother 21 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb21", {
  castSize: 16,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb21/first-last.jpg" },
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
