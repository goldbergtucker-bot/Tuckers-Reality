/* ==========================================================================
   Big Brother 9 — season configuration.
   Only this file holds Big Brother 9 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb9", {
  castSize: 16,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb9/first-last.jpg" },
  cast: [
    { first: "Adam", last: "Jasinski", photo: "assets/big-brother/seasons/bb9/adam-jasinski.jpg" },
    { first: "Ryan", last: "Quicksall", photo: "assets/big-brother/seasons/bb9/ryan-quicksall.jpg" },
    { first: "Sheila", last: "Kennedy", photo: "assets/big-brother/seasons/bb9/sheila-kennedy.jpg" },
    { first: "Sharon", last: "Obermueller", photo: "assets/big-brother/seasons/bb9/sharon-obermueller.jpg" },
    { first: "Natalie", last: "Cunial", photo: "assets/big-brother/seasons/bb9/natalie-cunial.jpg" },
    { first: "James", last: "Zinkand", photo: "assets/big-brother/seasons/bb9/james-zinkand.jpg" },
    { first: "Joshuah", last: "Welch", photo: "assets/big-brother/seasons/bb9/joshuah-welch.jpg" },
    { first: "Chelsia", last: "Hart", photo: "assets/big-brother/seasons/bb9/chelsia-hart.jpg" },
    { first: "Matt", last: "McDonald", photo: "assets/big-brother/seasons/bb9/matt-mcdonald.jpg" },
    { first: "Allison", last: "Nichols", photo: "assets/big-brother/seasons/bb9/allison-nichols.jpg" },
    { first: "Alex", last: "Coladonato", photo: "assets/big-brother/seasons/bb9/alex-coladonato.jpg" },
    { first: "Amanda", last: "Hansen", photo: "assets/big-brother/seasons/bb9/amanda-hansen.jpg" },
    { first: "Jen", last: "Diturno", photo: "assets/big-brother/seasons/bb9/jen-diturno.jpg" },
    { first: "Parker", last: "Somerville", photo: "assets/big-brother/seasons/bb9/parker-somerville.jpg" },
    { first: "Neil", last: "Garcia", photo: "assets/big-brother/seasons/bb9/neil-garcia.jpg" },
    { first: "Jacob", last: "Heald", photo: "assets/big-brother/seasons/bb9/jacob-heald.jpg" }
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
