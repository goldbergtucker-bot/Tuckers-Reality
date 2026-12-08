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
    { gender: "m", first: "Andy", last: "Herren", photo: "assets/big-brother/seasons/bb15/andy-herren.jpg" },
    { gender: "f", first: "GinaMarie", last: "Zimmerman", photo: "assets/big-brother/seasons/bb15/ginamarie-zimmerman.jpg" },
    { gender: "m", first: "Spencer", last: "Clawson", photo: "assets/big-brother/seasons/bb15/spencer-clawson.jpg" },
    { gender: "m", first: "McCrae", last: "Olson", photo: "assets/big-brother/seasons/bb15/mccrae-olson.jpg" },
    { gender: "m", first: "Judd", last: "Daugherty", photo: "assets/big-brother/seasons/bb15/judd-daugherty.jpg" },
    { gender: "f", first: "Elissa", last: "Slater", photo: "assets/big-brother/seasons/bb15/elissa-slater.jpg" },
    { gender: "f", first: "Amanda", last: "Zuckerman", photo: "assets/big-brother/seasons/bb15/amanda-zuckerman.jpg" },
    { gender: "f", first: "Aaryn", last: "Gries", photo: "assets/big-brother/seasons/bb15/aaryn-gries.jpg" },
    { gender: "f", first: "Helen", last: "Kim", photo: "assets/big-brother/seasons/bb15/helen-kim.jpg" },
    { gender: "f", first: "Jessie", last: "Kowalski", photo: "assets/big-brother/seasons/bb15/jessie-kowalski.jpg" },
    { gender: "f", first: "Candice", last: "Stewart", photo: "assets/big-brother/seasons/bb15/candice-stewart.jpg" },
    { gender: "m", first: "Howard", last: "Overby", photo: "assets/big-brother/seasons/bb15/howard-overby.jpg" },
    { gender: "f", first: "Kaitlin", last: "Barnaby", photo: "assets/big-brother/seasons/bb15/kaitlin-barnaby.jpg" },
    { gender: "m", first: "Jeremy", last: "McGuire", photo: "assets/big-brother/seasons/bb15/jeremy-mcguire.jpg" },
    { gender: "m", first: "Nick", last: "Uhas", photo: "assets/big-brother/seasons/bb15/nick-uhas.jpg" },
    { gender: "m", first: "David", last: "Girton", photo: "assets/big-brother/seasons/bb15/david-girton.jpg" }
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
