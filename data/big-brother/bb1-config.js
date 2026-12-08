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
  // Leave empty to use numbered placeholder houseguests.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/bb1/first-last.jpg" },
  cast: [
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
