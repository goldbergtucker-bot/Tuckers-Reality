/* ==========================================================================
   Big Brother 4 — season configuration.
   Only this file holds Big Brother 4 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb4", {
  castSize: 13,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb4/first-last.jpg" },
  cast: [
    { gender: "f", first: "Jun", last: "Song", photo: "assets/big-brother/seasons/bb4/jun-song.jpg" },
    { gender: "f", first: "Alison", last: "Irwin", photo: "assets/big-brother/seasons/bb4/alison-irwin.jpg" },
    { gender: "m", first: "Robert", last: "Roman", photo: "assets/big-brother/seasons/bb4/robert-roman.jpg" },
    { gender: "f", first: "Erika", last: "Landin", photo: "assets/big-brother/seasons/bb4/erika-landin.jpg" },
    { gender: "m", first: "Jee", last: "Choe", photo: "assets/big-brother/seasons/bb4/jee-choe.jpg" },
    { gender: "m", first: "Jack", last: "Owens", photo: "assets/big-brother/seasons/bb4/jack-owens.jpg" },
    { gender: "m", first: "Justin", last: "Giovinco", photo: "assets/big-brother/seasons/bb4/justin-giovinco.jpg" },
    { gender: "m", first: "Nathan", last: "Marlow", photo: "assets/big-brother/seasons/bb4/nathan-marlow.jpg" },
    { gender: "f", first: "Dana", last: "Varela", photo: "assets/big-brother/seasons/bb4/dana-varela.jpg" },
    { gender: "m", first: "David", last: "Lane", photo: "assets/big-brother/seasons/bb4/david-lane.jpg" },
    { gender: "f", first: "Michelle", last: "Maradie", photo: "assets/big-brother/seasons/bb4/michelle-maradie.jpg" },
    { gender: "f", first: "Amanda", last: "Craig", photo: "assets/big-brother/seasons/bb4/amanda-craig.jpg" },
    { gender: "m", first: "Scott", last: "Weintraub", photo: "assets/big-brother/seasons/bb4/scott-weintraub.jpg" }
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
