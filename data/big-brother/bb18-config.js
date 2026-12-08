/* ==========================================================================
   Big Brother 18 — season configuration.
   Only this file holds Big Brother 18 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb18", {
  castSize: 16,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb18/first-last.jpg" },
  cast: [
    { gender: "f", first: "Nicole", last: "Franzel", photo: "assets/big-brother/seasons/bb18/nicole-franzel.jpg" },
    { gender: "m", first: "Paul", last: "Abrahamian", photo: "assets/big-brother/seasons/bb18/paul-abrahamian.jpg" },
    { gender: "m", first: "James", last: "Huling", photo: "assets/big-brother/seasons/bb18/james-huling.jpg" },
    { gender: "m", first: "Corey", last: "Brooks", photo: "assets/big-brother/seasons/bb18/corey-brooks.jpg" },
    { gender: "m", first: "Victor", last: "Arroyo", photo: "assets/big-brother/seasons/bb18/victor-arroyo.jpg" },
    { gender: "f", first: "Natalie", last: "Negrotti", photo: "assets/big-brother/seasons/bb18/natalie-negrotti.jpg" },
    { gender: "f", first: "Michelle", last: "Meyer", photo: "assets/big-brother/seasons/bb18/michelle-meyer.jpg" },
    { gender: "m", first: "Paulie", last: "Calafiore", photo: "assets/big-brother/seasons/bb18/paulie-calafiore.jpg" },
    { gender: "f", first: "Bridgette", last: "Dunning", photo: "assets/big-brother/seasons/bb18/bridgette-dunning.jpg" },
    { gender: "f", first: "Zakiyah", last: "Everette", photo: "assets/big-brother/seasons/bb18/zakiyah-everette.jpg" },
    { gender: "f", first: "Da'Vonne", last: "Rogers", photo: "assets/big-brother/seasons/bb18/davonne-rogers.jpg" },
    { gender: "m", first: "Frank", last: "Eudy", photo: "assets/big-brother/seasons/bb18/frank-eudy.jpg" },
    { gender: "f", first: "Tiffany", last: "Rousso", photo: "assets/big-brother/seasons/bb18/tiffany-rousso.jpg" },
    { gender: "f", first: "Bronte", last: "D'Acquisto", photo: "assets/big-brother/seasons/bb18/bronte-dacquisto.jpg" },
    { gender: "m", first: "Jozea", last: "Flores", photo: "assets/big-brother/seasons/bb18/jozea-flores.jpg" },
    { gender: "m", first: "Glenn", last: "Garcia", photo: "assets/big-brother/seasons/bb18/glenn-garcia.jpg" }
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
