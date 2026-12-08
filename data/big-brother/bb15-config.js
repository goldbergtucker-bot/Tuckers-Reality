/* ==========================================================================
   Big Brother 15 — season configuration.
   Only this file holds Big Brother 15 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb15", {
  castSize: 16,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb15/first-last.jpg" },
  cast: [
    { first: "Andy", last: "Herren", photo: "assets/big-brother/seasons/bb15/andy-herren.jpg" },
    { first: "GinaMarie", last: "Zimmerman", photo: "assets/big-brother/seasons/bb15/ginamarie-zimmerman.jpg" },
    { first: "Spencer", last: "Clawson", photo: "assets/big-brother/seasons/bb15/spencer-clawson.jpg" },
    { first: "McCrae", last: "Olson", photo: "assets/big-brother/seasons/bb15/mccrae-olson.jpg" },
    { first: "Judd", last: "Daugherty", photo: "assets/big-brother/seasons/bb15/judd-daugherty.jpg" },
    { first: "Elissa", last: "Slater", photo: "assets/big-brother/seasons/bb15/elissa-slater.jpg" },
    { first: "Amanda", last: "Zuckerman", photo: "assets/big-brother/seasons/bb15/amanda-zuckerman.jpg" },
    { first: "Aaryn", last: "Gries", photo: "assets/big-brother/seasons/bb15/aaryn-gries.jpg" },
    { first: "Helen", last: "Kim", photo: "assets/big-brother/seasons/bb15/helen-kim.jpg" },
    { first: "Jessie", last: "Kowalski", photo: "assets/big-brother/seasons/bb15/jessie-kowalski.jpg" },
    { first: "Candice", last: "Stewart", photo: "assets/big-brother/seasons/bb15/candice-stewart.jpg" },
    { first: "Howard", last: "Overby", photo: "assets/big-brother/seasons/bb15/howard-overby.jpg" },
    { first: "Kaitlin", last: "Barnaby", photo: "assets/big-brother/seasons/bb15/kaitlin-barnaby.jpg" },
    { first: "Jeremy", last: "McGuire", photo: "assets/big-brother/seasons/bb15/jeremy-mcguire.jpg" },
    { first: "Nick", last: "Uhas", photo: "assets/big-brother/seasons/bb15/nick-uhas.jpg" },
    { first: "David", last: "Girton", photo: "assets/big-brother/seasons/bb15/david-girton.jpg" }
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
