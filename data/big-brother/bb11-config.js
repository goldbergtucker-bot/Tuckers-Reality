/* ==========================================================================
   Big Brother 11 — season configuration.
   Only this file holds Big Brother 11 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb11", {
  castSize: 13,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb11/first-last.jpg" },
  cast: [
    { first: "Jordan", last: "Lloyd", photo: "assets/big-brother/seasons/bb11/jordan-lloyd.jpg" },
    { first: "Natalie", last: "Martinez", photo: "assets/big-brother/seasons/bb11/natalie-martinez.jpg" },
    { first: "Kevin", last: "Campbell", photo: "assets/big-brother/seasons/bb11/kevin-campbell.jpg" },
    { first: "Michele", last: "Noonan", photo: "assets/big-brother/seasons/bb11/michele-noonan.jpg" },
    { first: "Jeff", last: "Schroeder", photo: "assets/big-brother/seasons/bb11/jeff-schroeder.jpg" },
    { first: "Russell", last: "Kairouz", photo: "assets/big-brother/seasons/bb11/russell-kairouz.jpg" },
    { first: "Lydia", last: "Tavera", photo: "assets/big-brother/seasons/bb11/lydia-tavera.jpg" },
    { first: "Chima", last: "Simone", photo: "assets/big-brother/seasons/bb11/chima-simone.jpg" },
    { first: "Jessie", last: "Godderz", photo: "assets/big-brother/seasons/bb11/jessie-godderz.jpg" },
    { first: "Ronnie", last: "Talbott", photo: "assets/big-brother/seasons/bb11/ronnie-talbott.jpg" },
    { first: "Casey", last: "Turner", photo: "assets/big-brother/seasons/bb11/casey-turner.jpg" },
    { first: "Laura", last: "Crosby", photo: "assets/big-brother/seasons/bb11/laura-crosby.jpg" },
    { first: "Braden", last: "Bacha", photo: "assets/big-brother/seasons/bb11/braden-bacha.jpg" }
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
