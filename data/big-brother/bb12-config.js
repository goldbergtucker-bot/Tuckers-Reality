/* ==========================================================================
   Big Brother 12 — season configuration.
   Only this file holds Big Brother 12 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb12", {
  castSize: 13,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb12/first-last.jpg" },
  cast: [
    { first: "Hayden", last: "Moss", photo: "assets/big-brother/seasons/bb12/hayden-moss.jpg" },
    { first: "Lane", last: "Elenburg", photo: "assets/big-brother/seasons/bb12/lane-elenburg.jpg" },
    { first: "Enzo", last: "Palumbo", photo: "assets/big-brother/seasons/bb12/enzo-palumbo.jpg" },
    { first: "Britney", last: "Haynes", photo: "assets/big-brother/seasons/bb12/britney-haynes.jpg" },
    { first: "Ragan", last: "Fox", photo: "assets/big-brother/seasons/bb12/ragan-fox.jpg" },
    { first: "Brendon", last: "Villegas", photo: "assets/big-brother/seasons/bb12/brendon-villegas.jpg" },
    { first: "Matt", last: "Hoffman", photo: "assets/big-brother/seasons/bb12/matt-hoffman.jpg" },
    { first: "Kathy", last: "Hillis", photo: "assets/big-brother/seasons/bb12/kathy-hillis.jpg" },
    { first: "Rachel", last: "Reilly", photo: "assets/big-brother/seasons/bb12/rachel-reilly.jpg" },
    { first: "Kristen", last: "Bitting", photo: "assets/big-brother/seasons/bb12/kristen-bitting.jpg" },
    { first: "Andrew", last: "Gordon", photo: "assets/big-brother/seasons/bb12/andrew-gordon.jpg" },
    { first: "Monet", last: "Stunson", photo: "assets/big-brother/seasons/bb12/monet-stunson.jpg" },
    { first: "Annie", last: "Whittington", photo: "assets/big-brother/seasons/bb12/annie-whittington.jpg" }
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
