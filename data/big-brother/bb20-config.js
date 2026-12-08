/* ==========================================================================
   Big Brother 20 — season configuration.
   Only this file holds Big Brother 20 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb20", {
  castSize: 16,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb20/first-last.jpg" },
  cast: [
    { gender: "f", first: "Kaycee", last: "Clark", photo: "assets/big-brother/seasons/bb20/kaycee-clark.jpg" },
    { gender: "m", first: "Tyler", last: "Crispen", photo: "assets/big-brother/seasons/bb20/tyler-crispen.jpg" },
    { gender: "m", first: "JC", last: "Mounduix", photo: "assets/big-brother/seasons/bb20/jc-mounduix.jpg" },
    { gender: "f", first: "Angela", last: "Rummans", photo: "assets/big-brother/seasons/bb20/angela-rummans.jpg" },
    { gender: "f", first: "Sam", last: "Bledsoe", photo: "assets/big-brother/seasons/bb20/sam-bledsoe.jpg" },
    { gender: "m", first: "Brett", last: "Robinson", photo: "assets/big-brother/seasons/bb20/brett-robinson.jpg" },
    { gender: "f", first: "Haleigh", last: "Broucher", photo: "assets/big-brother/seasons/bb20/haleigh-broucher.jpg" },
    { gender: "m", first: "Scottie", last: "Salton", photo: "assets/big-brother/seasons/bb20/scottie-salton.jpg" },
    { gender: "m", first: "Fessy", last: "Shafaat", photo: "assets/big-brother/seasons/bb20/fessy-shafaat.jpg" },
    { gender: "f", first: "Rockstar", last: "Lantry", photo: "assets/big-brother/seasons/bb20/rockstar-lantry.jpg" },
    { gender: "f", first: "Bayleigh", last: "Dayton", photo: "assets/big-brother/seasons/bb20/bayleigh-dayton.jpg" },
    { gender: "f", first: "Rachel", last: "Swindler", photo: "assets/big-brother/seasons/bb20/rachel-swindler.jpg" },
    { gender: "f", first: "Kaitlyn", last: "Herman", photo: "assets/big-brother/seasons/bb20/kaitlyn-herman.jpg" },
    { gender: "m", first: "Winston", last: "Hines", photo: "assets/big-brother/seasons/bb20/winston-hines.jpg" },
    { gender: "m", first: "Swaggy C", last: "Williams", photo: "assets/big-brother/seasons/bb20/swaggy-c-williams.jpg" },
    { gender: "m", first: "Steve", last: "Arienta", photo: "assets/big-brother/seasons/bb20/steve-arienta.jpg" }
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
