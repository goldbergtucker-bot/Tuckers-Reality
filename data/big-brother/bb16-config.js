/* ==========================================================================
   Big Brother 16 — season configuration.
   Only this file holds Big Brother 16 data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb16", {
  castSize: 16,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb16/first-last.jpg" },
  cast: [
    { first: "Derrick", last: "Levasseur", photo: "assets/big-brother/seasons/bb16/derrick-levasseur.jpg" },
    { first: "Cody", last: "Calafiore", photo: "assets/big-brother/seasons/bb16/cody-calafiore.jpg" },
    { first: "Victoria", last: "Rafaeli", photo: "assets/big-brother/seasons/bb16/victoria-rafaeli.jpg" },
    { first: "Caleb", last: "Reynolds", photo: "assets/big-brother/seasons/bb16/caleb-reynolds.jpg" },
    { first: "Frankie", last: "Grande", photo: "assets/big-brother/seasons/bb16/frankie-grande.jpg" },
    { first: "Christine", last: "Brecht", photo: "assets/big-brother/seasons/bb16/christine-brecht.jpg" },
    { first: "Nicole", last: "Franzel", photo: "assets/big-brother/seasons/bb16/nicole-franzel.jpg" },
    { first: "Donny", last: "Thompson", photo: "assets/big-brother/seasons/bb16/donny-thompson.jpg" },
    { first: "Zach", last: "Rance", photo: "assets/big-brother/seasons/bb16/zach-rance.jpg" },
    { first: "Hayden", last: "Voss", photo: "assets/big-brother/seasons/bb16/hayden-voss.jpg" },
    { first: "Jocasta", last: "Odom", photo: "assets/big-brother/seasons/bb16/jocasta-odom.jpg" },
    { first: "Amber", last: "Borzotra", photo: "assets/big-brother/seasons/bb16/amber-borzotra.jpg" },
    { first: "Brittany", last: "Martinez", photo: "assets/big-brother/seasons/bb16/brittany-martinez.jpg" },
    { first: "Devin", last: "Shepherd", photo: "assets/big-brother/seasons/bb16/devin-shepherd.jpg" },
    { first: "Paola", last: "Shea", photo: "assets/big-brother/seasons/bb16/paola-shea.jpg" },
    { first: "Joey", last: "Van Pelt", photo: "assets/big-brother/seasons/bb16/joey-van-pelt.jpg" }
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
