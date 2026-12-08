/* ==========================================================================
   Big Brother 1 — season configuration.
   Only this file holds Big Brother 1 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb1", {
  castSize: 10,
  // NOTE: Big Brother 1 used a different format from later seasons. Until its
  // rules are added, it runs on the standard HoH / Veto / house-vote format.

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb1/first-last.jpg" },
  cast: [
    { gender: "m", first: "Eddie", last: "McGee", photo: "assets/big-brother/seasons/bb1/eddie-mcgee.jpg" },
    { gender: "m", first: "Josh", last: "Souza", photo: "assets/big-brother/seasons/bb1/josh-souza.jpg" },
    { gender: "m", first: "Curtis", last: "Kin", photo: "assets/big-brother/seasons/bb1/curtis-kin.jpg" },
    { gender: "f", first: "Jamie", last: "Kern", photo: "assets/big-brother/seasons/bb1/jamie-kern.jpg" },
    { gender: "m", first: "George", last: "Boswell", photo: "assets/big-brother/seasons/bb1/george-boswell.jpg" },
    { gender: "f", first: "Cassandra", last: "Waldon", photo: "assets/big-brother/seasons/bb1/cassandra-waldon.jpg" },
    { gender: "f", first: "Brittany", last: "Petros", photo: "assets/big-brother/seasons/bb1/brittany-petros.jpg" },
    { gender: "f", first: "Karen", last: "Fowler", photo: "assets/big-brother/seasons/bb1/karen-fowler.jpg" },
    { gender: "f", first: "Jean", last: "Jordan", photo: "assets/big-brother/seasons/bb1/jean-jordan.jpg" },
    { gender: "m", first: "William", last: "Collins", photo: "assets/big-brother/seasons/bb1/william-collins.jpg" }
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
