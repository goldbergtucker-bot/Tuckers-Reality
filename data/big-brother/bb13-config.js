/* ==========================================================================
   Big Brother 13 — season configuration.
   Only this file holds Big Brother 13 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb13", {
  castSize: 14,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb13/first-last.jpg" },
  cast: [
    { first: "Rachel", last: "Reilly", photo: "assets/big-brother/seasons/bb13/rachel-reilly.jpg" },
    { first: "Porsche", last: "Briggs", photo: "assets/big-brother/seasons/bb13/porsche-briggs.jpg" },
    { first: "Adam", last: "Poch", photo: "assets/big-brother/seasons/bb13/adam-poch.jpg" },
    { first: "Jordan", last: "Lloyd", photo: "assets/big-brother/seasons/bb13/jordan-lloyd.jpg" },
    { first: "Kalia", last: "Booker", photo: "assets/big-brother/seasons/bb13/kalia-booker.jpg" },
    { first: "Shelly", last: "Moore", photo: "assets/big-brother/seasons/bb13/shelly-moore.jpg" },
    { first: "Jeff", last: "Schroeder", photo: "assets/big-brother/seasons/bb13/jeff-schroeder.jpg" },
    { first: "Daniele", last: "Donato", photo: "assets/big-brother/seasons/bb13/daniele-donato.jpg" },
    { first: "Brendon", last: "Villegas", photo: "assets/big-brother/seasons/bb13/brendon-villegas.jpg" },
    { first: "Lawon", last: "Exum", photo: "assets/big-brother/seasons/bb13/lawon-exum.jpg" },
    { first: "Dominic", last: "Briones", photo: "assets/big-brother/seasons/bb13/dominic-briones.jpg" },
    { first: "Cassi", last: "Colvin", photo: "assets/big-brother/seasons/bb13/cassi-colvin.jpg" },
    { first: "Keith", last: "Henderson", photo: "assets/big-brother/seasons/bb13/keith-henderson.jpg" },
    { first: "Dick", last: "Donato", photo: "assets/big-brother/seasons/bb13/dick-donato.jpg" }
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
