/* ==========================================================================
   Big Brother 3 — season configuration.
   Only this file holds Big Brother 3 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb3", {
  castSize: 12,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb3/first-last.jpg" },
  cast: [
    { gender: "m", first: "Lisa", last: "Donahue", photo: "assets/big-brother/seasons/bb3/lisa-donahue.jpg" },
    { gender: "f", first: "Danielle", last: "Reyes", photo: "assets/big-brother/seasons/bb3/danielle-reyes.jpg" },
    { gender: "m", first: "Jason", last: "Guy", photo: "assets/big-brother/seasons/bb3/jason-guy.jpg" },
    { gender: "f", first: "Amy", last: "Crews", photo: "assets/big-brother/seasons/bb3/amy-crews.jpg" },
    { gender: "m", first: "Marcellas", last: "Reynolds", photo: "assets/big-brother/seasons/bb3/marcellas-reynolds.jpg" },
    { gender: "m", first: "Roddy", last: "Mancuso", photo: "assets/big-brother/seasons/bb3/roddy-mancuso.jpg" },
    { gender: "m", first: "Gerry", last: "Lancaster", photo: "assets/big-brother/seasons/bb3/gerry-lancaster.jpg" },
    { gender: "f", first: "Kiki", last: "Berti", photo: "assets/big-brother/seasons/bb3/kiki-berti.jpg" },
    { gender: "m", first: "Josh", last: "Feinberg", photo: "assets/big-brother/seasons/bb3/josh-feinberg.jpg" },
    { gender: "m", first: "Eric", last: "Ouellette", photo: "assets/big-brother/seasons/bb3/eric-ouellette.jpg" },
    { gender: "f", first: "Tonya", last: "Paoni", photo: "assets/big-brother/seasons/bb3/tonya-paoni.jpg" },
    { gender: "f", first: "Lori", last: "Olson", photo: "assets/big-brother/seasons/bb3/lori-olson.jpg" }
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
