/* ==========================================================================
   Big Brother 7: All-Stars — season configuration.
   Only this file holds Big Brother 7: All-Stars data; editing it cannot affect other seasons.
   Anything left out falls back to data/big-brother/defaults.js.
   ========================================================================== */
RealitySim.registerSeason("big-brother", "bb7", {
  castSize: 14,

  // Houseguests, in any order (the simulator sorts them alphabetically).
  // Photos: put each image at the path shown (square, about 160x160). Missing photos
  // automatically show a generated portrait instead.
  // Example entry:
  //   { first: "First", last: "Last", photo: "assets/big-brother/seasons/bb7/first-last.jpg" },
  cast: [
    { first: "Mike", last: "Malin", photo: "assets/big-brother/seasons/bb7/mike-malin.jpg" },
    { first: "Erika", last: "Landin", photo: "assets/big-brother/seasons/bb7/erika-landin.jpg" },
    { first: "Janelle", last: "Pierzina", photo: "assets/big-brother/seasons/bb7/janelle-pierzina.jpg" },
    { first: "Will", last: "Kirby", photo: "assets/big-brother/seasons/bb7/will-kirby.jpg" },
    { first: "George", last: "Boswell", photo: "assets/big-brother/seasons/bb7/george-boswell.jpg" },
    { first: "Danielle", last: "Reyes", photo: "assets/big-brother/seasons/bb7/danielle-reyes.jpg" },
    { first: "James", last: "Rhine", photo: "assets/big-brother/seasons/bb7/james-rhine.jpg" },
    { first: "Howie", last: "Gordon", photo: "assets/big-brother/seasons/bb7/howie-gordon.jpg" },
    { first: "Marcellas", last: "Reynolds", photo: "assets/big-brother/seasons/bb7/marcellas-reynolds.jpg" },
    { first: "Kaysar", last: "Ridha", photo: "assets/big-brother/seasons/bb7/kaysar-ridha.jpg" },
    { first: "Diane", last: "Henry", photo: "assets/big-brother/seasons/bb7/diane-henry.jpg" },
    { first: "Jase", last: "Wirey", photo: "assets/big-brother/seasons/bb7/jase-wirey.jpg" },
    { first: "Nakomis", last: "Dedmon", photo: "assets/big-brother/seasons/bb7/nakomis-dedmon.jpg" },
    { first: "Alison", last: "Irwin", photo: "assets/big-brother/seasons/bb7/alison-irwin.jpg" }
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
